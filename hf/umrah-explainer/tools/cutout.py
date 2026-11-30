"""Cut the presenter out of the footage with MediaPipe selfie segmentation.

Writes a video with alpha (presenter + desk opaque, background transparent).
Usage: python3 -I tools/cutout.py MODEL.tflite IN.mp4 OUT.(webm|mov) [start] [dur]
"""
import subprocess, sys
import numpy as np, cv2, mediapipe as mp
from mediapipe.tasks.python import vision, BaseOptions

model, src, out = sys.argv[1:4]
ss = sys.argv[4] if len(sys.argv) > 4 else "0"
dur = sys.argv[5] if len(sys.argv) > 5 else None
W, H, FPS = 1080, 1920, 30
DESK_Y = 1590          # desk strip is always kept from the original frame
EMA = 0.55             # temporal smoothing of the matte (reduces flicker)

seg = vision.ImageSegmenter.create_from_options(vision.ImageSegmenterOptions(
    base_options=BaseOptions(model_asset_path=model), output_confidence_masks=True))

dec = ["ffmpeg", "-loglevel", "error", "-ss", ss] + (["-t", dur] if dur else []) + [
    "-i", src, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"]
if out.endswith(".mov"):
    enc_codec = ["-c:v", "prores_ks", "-profile:v", "4444", "-pix_fmt", "yuva444p10le"]
else:
    enc_codec = ["-c:v", "libvpx-vp9", "-pix_fmt", "yuva420p", "-b:v", "6M", "-deadline", "realtime", "-cpu-used", "8", "-row-mt", "1"]
enc = ["ffmpeg", "-loglevel", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgba", "-s", f"{W}x{H}",
       "-r", str(FPS), "-i", "-"] + enc_codec + ["-an", out]
pd = subprocess.Popen(dec, stdout=subprocess.PIPE)
pe = subprocess.Popen(enc, stdin=subprocess.PIPE)

prev = None; n = 0
ramp = np.clip((np.arange(H) - (DESK_Y - 40)) / 40.0, 0, 1)[:, None]  # soft blend into the desk strip
while True:
    buf = pd.stdout.read(W * H * 3)
    if len(buf) < W * H * 3:
        break
    img = np.frombuffer(buf, np.uint8).reshape(H, W, 3)
    m = np.squeeze(seg.segment(mp.Image(image_format=mp.ImageFormat.SRGB, data=np.ascontiguousarray(img))).confidence_masks[0].numpy_view()).astype(np.float32)
    prev = m if prev is None else EMA * m + (1 - EMA) * prev
    a = np.clip((prev - 0.35) / 0.3, 0, 1)                    # tighten soft edge
    a = cv2.erode(a, np.ones((3, 3), np.uint8))               # pull halo in
    a = cv2.GaussianBlur(a, (0, 0), 1.6)                      # feather
    a = np.maximum(a, ramp)                                   # keep desk
    rgba = np.dstack([img, (a * 255).astype(np.uint8)])
    pe.stdin.write(rgba.tobytes()); n += 1
pe.stdin.close(); pe.wait(); pd.wait()
print("frames", n, "->", out)
