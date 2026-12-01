# Umrah explainer — Orangy Blues plan (draft, awaiting "ok")

Clip: ~101 s, 9:16, single talking head (presenter: mutawif Shaiful). Overlay only: no cuts, no retime, grade untouched.
Style rules: `.claude/skills/orangy-blues/` (orange `#ff6a1a` + blue `#1f5bff`, kicker words blur in, ONE big
orange-gradient word behind the head, serif-italic words under the chin, one analogy per idea, a different card
layout per section, 2 film burns only, trailer music HIT + DROP, blurred outro).

Times are from the Whisper draft (`preview/transkrip-draf.txt`); they get snapped to voice-energy onsets
(`scripts/voice_env.py`) before building.

## Section plan

| # | Time (s) | Spoken (short) | Kicker / **BIG** / *front* | Analogy visual | Layout | Sound |
|---|---|---|---|---|---|---|
| 1 Hook | 0.0–5.0 | setiap ibadah ada mutawif yang bimbing | "setiap ibadah" / **MUTAWIF** / *yang membimbing* | small figure (mutawif) with a blue guide line leading 3 white figures along a path | — (words only) | music intro bed, lowhit on MUTAWIF |
| | 5.3–8.8 | bukan sekali, bukan dua kali, tapi tiga kali | "bukan sekali" · "bukan dua" / **3 KALI** | counter 1 → 2 (each crossed, stamp) → big orange 3 pops | — | stamp ×2, **HIT** on "tiga" (7.9) + film burn #1 |
| 2 Announce | 9.2–15.5 | Dhia Travel … perjalanan umrah bersama saya | "insya-Allah" / **UMRAH** / *bersama saya* | plane draws a dotted arc KUL → Makkah | dock: Dhia Travel logo tile (logo supplied by you) | glass on logo |
| | 15.5–20.1 | mutawif Shaiful, 4 Januari 2027 | "mutawif" / **SHAIFUL** / *4 Januari 2027* | calendar page flips to 4 JAN | dock continues | shutter on calendar |
| 3 Why | 20.4–23.0 | apa yang menarik tentang Dhia Travel? | "apa yang" / **MENARIK?** | question-mark orb (blue, rings pulse) | — | click |
| | 23.4–31.2 | 3 kali bimbingan umrah bersama mutawif — maksudnya? | "3 kali" / **BIMBINGAN** / *umrah bersama mutawif* | three numbered ihram cards rise | **fan** (3 cards: Umrah 1 / 2 / 3) | bubbly pop per card |
| | 31.6–39.3 | sepanjang di Tanah Suci, saya bimbing … umrah 3 kali | "di Tanah Suci" / **3 UMRAH** / *dibimbing setiap satu* | Kaabah icon with a blue circle drawn around it 3 times (tawaf loop counter) | full-screen B-roll: tawaf still (illustrated bg from v3), circle reveal | shutter, glass |
| 4 Duty | 39.6–43.3 | ini tanggungjawab mutawif | "bagi kami" / **AMANAH** / *tanggungjawab mutawif* | shield with tick | — | lowhit |
| | 43.4–49.1 | bukan sekadar bawa jemaah … biar buat sendiri | "bukan sekadar" / **BAWA** / *lalu ditinggalkan* | bus drops figures, mutawif walks away → red cross stamps | **cascade** (2 cards: "bawa ✓", "tinggalkan ✗") | stamp |
| | 49.5–56.4 | kita bimbing, kita tunjuk, kita terangkan — supaya faham | "bimbing" · "tunjuk" · "terangkan" / **FAHAM** / *setiap ibadah* | 3 icons in a row: hand-guide, pointing finger, speech bubble; then lightbulb lights | **row** (3 tiles on the chest, tilted) | bubbly ×3, glass on bulb |
| 5 Sirah | 56.4–63.5 | bab sirah: kisah perjalanan hidup Rasulullah ﷺ | "bab" / **SIRAH** / *kisah hidup Rasulullah ﷺ* | open book, pages turn (no figurative depiction of the Prophet ﷺ — text and book only) | full-screen B-roll: Masjid Nabawi still (v3 bg), wipe-up reveal | shutter, film burn #2 NOT here |
| | 63.7–69.9 | kisah sahabat, peristiwa penting — bukan sekadar cerita | "para sahabat" / **SEJARAH** / *bukan sekadar cerita* | timeline line with 3 dots lighting up (Hijrah, Badar, Fathu Makkah — confirm which) | **column** (left edge, scrolling labels) | key clicks |
| | 70.0–76.4 | kaitkan dengan kehidupan hari ini — barulah menarik | "kita kaitkan" / **HARI INI** / *barulah menarik* | old scroll morphs into a phone (past → today) | — | riser_short starts ~74 |
| 6 Payoff | 76.8–82.9 | ibadah dapat, ilmu bertambah, pengajaran bawa balik | "ibadah" · "ilmu" / **BAWA BALIK** / *pengajaran* | suitcase: three chips (Ibadah ✓, Ilmu ✓, Pengajaran ✓) fly in, lid closes | **pair** (2 floating cards) | **DROP + boom on "Pergi umrah" (76.8)**, film burn #2, success tick on close |
| 7 CTA | 82.9–92.9 | siapa nak ikut … 4 Jan 2027, Pakej Super Jimat 10H 8M, AirAsia | "siapa nak" / **IKUT?** / *Pakej Super Jimat* | ticket stub prints: date / 10 Hari 8 Malam / AirAsia | **grid2** (date, package, flight, Dhia Travel) | bubbly ×4 |
| Outro | 92.9–101.4 | jom ke Tanah Suci … komen amin, sebarkan | blurred frame; kicker "Jom ke" / **TANAH SUCI** / *bersama Dhia Travel*; then "komen AMIN" | jemaah feedback screenshots enter one by one (only if you supply them); otherwise a single package card | results slides | soft pop per slide, low tail fade |

Layout order check (no repeats back to back): dock → fan → B-roll → cascade → row → B-roll → column → pair → grid2 → outro. ✓

## Music

Trailer / orchestral track from your own licensed library (none is in the repo). Align: **HIT** on "tiga kali" (~7.9 s),
**DROP** on "Pergi umrah, ibadah kita dapat" (~76.8 s). Bed very low under the voice; riser 2–3 s before the drop.
Mix target ≈ −16 LUFS, true peak < −1 dBFS.

## Needed from you before I can build

1. **Raw footage** — it is gitignored and not in this new session; please upload the clip again.
2. Trailer music track (or the name of the track family you use) and SFX files, if you want your own instead of the
   synthesised ones from `tools/make_sfx.py`.
3. Dhia Travel logo (SVG/PNG).
4. Confirm: date "4 Januari 2027" (audio at 1:25 sounds like "4.15 Januari"), flight "AirAsia", and the three
   sirah events for the timeline.
5. Outro: jemaah feedback screenshots (names/avatars will be cropped out) — or say "no outro slides".
