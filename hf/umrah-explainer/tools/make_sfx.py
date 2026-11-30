"""Synthesise original sound effects and mix them into one track timed to the animation cues.

Usage: python3 -I tools/make_sfx.py assets/sfx_mix.wav
All sounds are generated here (no external samples).
"""
import sys, wave
import numpy as np

SR = 44100
DUR = 101.5
rng = np.random.default_rng(7)  # fixed seed: deterministic output


def env(n, attack, decay):
    t = np.arange(n) / SR
    a = np.clip(t / max(attack, 1e-4), 0, 1)
    return a * np.exp(-t / decay)


def pop(f0=880, f1=520, length=0.12):
    n = int(SR * length); t = np.arange(n) / SR
    f = np.linspace(f0, f1, n)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.003, 0.035)


def ding(f=1320, length=1.0):
    n = int(SR * length); t = np.arange(n) / SR
    tone = sum(a * np.sin(2 * np.pi * f * m * t) for m, a in [(1, 1), (2.01, .45), (3.0, .2), (4.2, .1)])
    return tone * env(n, 0.002, 0.28) * 0.6


def whoosh(length=0.42, rise=True):
    n = int(SR * length)
    x = rng.standard_normal(n)
    # one-pole low-pass with sweeping cutoff
    cut = np.linspace(0.02, 0.25, n) if rise else np.linspace(0.25, 0.02, n)
    y = np.zeros(n); acc = 0.0
    for i in range(n):
        acc += cut[i] * (x[i] - acc); y[i] = acc
    shape = np.sin(np.pi * np.linspace(0, 1, n)) ** 2
    return y * shape * 2.2


def tick(length=0.05):
    n = int(SR * length); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * 2400 * t) * 0.6 + rng.standard_normal(n) * 0.25) * env(n, 0.0005, 0.008)


def thud(length=0.3):
    n = int(SR * length); t = np.arange(n) / SR
    f = np.linspace(180, 70, n)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.002, 0.08) * 1.2


def sweep(length=0.9):
    n = int(SR * length); t = np.arange(n) / SR
    f = np.geomspace(300, 1200, n)
    shape = np.sin(np.pi * np.linspace(0, 1, n))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * shape * 0.35 + whoosh(length) * 0.5


W = lambda: whoosh(0.42)
# (time in seconds, sound, gain) -- times match the GSAP cues in index.html
EVENTS = [
    (5.5, pop(700, 500), .5), (6.68, pop(820, 600), .5), (7.86, pop(980, 720), .55),   # dots 1-2-3
    (11.45, W(), .35),                                   # lower third
    (20.85, W(), .35),                                   # "Apa yang menarik?"
    (23.05, whoosh(0.75), .6),                           # studio -> tawaf zoom-through (+ point 01 label)
    (27.09, W(), .3),                                    # timeline card
    (34.58, pop(760, 560), .45), (36.3, pop(860, 640), .45), (38.36, ding(1320), .4),
    (43.27, W(), .3),                                    # contrast card
    (46.74, whoosh(0.4, rise=False), .25),               # mutawif leaves
    (48.3, thud(), .5), (49.0, ding(1568, 0.7), .3),     # x / tick
    (49.4, W(), .25),                                    # staircase card
    (49.68, pop(600, 450), .45), (50.70, pop(720, 540), .45), (51.68, pop(860, 650), .45),
    (54.08, ding(1760), .4),                             # "Faham"
    (56.0, whoosh(0.75), .6),                            # tawaf -> Nabawi zoom-through (+ point 02 label)
    (58.95, W(), .3),                                    # bridge card
    (61.52, tick(), .5), (64.04, tick(), .5), (64.92, tick(), .5),
    (71.9, sweep(), .45),                                # bridge drawn on "kaitkan"
    (76.69, W(), .3),                                    # bag card
    (77.74, pop(800, 600), .4), (78.2, thud(0.2), .3),
    (79.30, pop(880, 660), .4), (79.76, thud(0.2), .3),
    (80.48, pop(960, 720), .4), (80.94, thud(0.2), .3),
    (82.0, whoosh(0.5), .35),                            # "bawa balik"
    (82.5, whoosh(0.75), .6),                            # Nabawi -> tawaf wide
    (83.43, W(), .3),                                    # CTA card
    (96.7, whoosh(0.8, rise=False), .45),                # back to studio
    (85.66, tick(), .5), (88.58, tick(), .5), (92.06, tick(), .5), (95.80, ding(1320, 0.8), .3),
]

mix = np.zeros(int(SR * DUR))
for t0, snd, g in EVENTS:
    i = int(round(t0 * SR)); j = min(len(mix), i + len(snd))
    mix[i:j] += snd[: j - i] * g
peak = np.max(np.abs(mix))
mix = mix / peak * 10 ** (-12 / 20)  # normalise loudest SFX to -12 dBFS
pcm = (np.clip(mix, -1, 1) * 32767).astype(np.int16)
stereo = np.repeat(pcm[:, None], 2, axis=1)
with wave.open(sys.argv[1], "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(stereo.tobytes())
print("wrote", sys.argv[1], len(EVENTS), "events")
