---
name: video-to-prompt
description: Turn any AI-generated (or real) video into the prompt that would recreate it. Measures shots, cuts, camera moves (pan, tilt, push-in, pull-back, roll, whips, locked-off), speed-ramp candidates and colour/brightness with ffmpeg, makes contact sheets, then writes a timed, beat-by-beat prompt with rig, angle, lens, aperture, movement, lighting and grade, ready for Seedance, Kling, Veo, MAGI-2, Wan or Runway. Use when someone shares a video file and asks "what's the prompt?", "how was this made?", "recreate this", "reverse engineer this video", or wants a video broken down shot by shot.
---

# Video → Prompt

Someone saw a video and wants the prompt. Measure what can be measured, look at what can't, then write the prompt in the `camera-prompts` format.

## 0. Get the file

You need a local video file (mp4/mov/webm). This skill doesn't download from Instagram, TikTok or YouTube; ask the user to save the video and give you the path.

Needs `ffmpeg` and `ffprobe`. If they're missing: macOS `brew install ffmpeg`, Windows `winget install ffmpeg`, Linux `sudo apt install ffmpeg`.

## 1. Measure

```bash
node <this skill folder>/scripts/analyze.mjs "<video>" --out "<video>_analysis"
```

It writes, into the output folder:

- `report.md`: format, shots and cuts, **camera motion timeline**, speed-ramp candidates, look per shot
- `shotNN_<start>-<end>s.jpg`: a contact sheet per shot (left→right, top→bottom, evenly spaced)
- `shotNN_first|mid|last.jpg`: key frames at 720 px for detail
- `report.json`: raw numbers (pan, tilt, zoom, roll and speed every 0.5 s)

## 2. Look

Read `report.md`, then **open every contact sheet and key frame**. The measurements tell you *how* the camera moved; the frames tell you *what* was filmed and with what lens. Trust them in this order:

1. **Frames beat numbers** when they disagree. Motion with confidence `low` usually means a whip, heavy blur, or a subject moving across the frame.
2. A "cut" can be a **whip or through-object transition** inside one take. Check the frames on both sides: same lighting family and a smear of motion means a transition, not an edit.

Work out per beat:

| What | How to judge it from frames |
|---|---|
| **Lens** | Straight lines bending at the edges and big near objects → 14–18 mm. Neutral perspective → 35 mm. Very shallow focus on a face or hands → 50 mm f/1.8. Background squashed close behind the subject → 85 mm+. |
| **Aperture** | Everything sharp → f/8. Soft background → f/2.8. Creamy background, one eye sharp → f/1.4–1.8. |
| **Angle** | Where the horizon sits: low horizon + looking up → worm's-eye or low angle. Tilted horizon → dutch. Straight down → top-down. |
| **Rig** | Perfectly straight glide → dolly or slider. Smooth float with small drift → gimbal. Fast orbits, dives and rolls → FPV drone. Micro-jitter → handheld. Locked to a vehicle with the world streaking → car mount. Face fixed while the world spins → snorricam. |
| **Speed** | Particles, hair, cloth or water hanging in the air → slow motion. Streaky motion blur and fast parallax → fast motion or a whip. Ramp candidates in the report mark where it changes. |
| **Light & grade** | Time of day, key direction, practicals in frame, contrast (low/mid/high key from the report), colour (natural / muted / saturated / black-and-white), grain and halation. |

## 3. Write

Output these four things, in this order:

**A. Breakdown table**

| Beat | Time | What happens | Camera (rig · angle · lens · move) | Speed | Light / look |
|---|---|---|---|---|---|

**B. The prompt**, in the `camera-prompts` skeleton:
- Header line: aspect ratio, genre, place, 24fps, duration.
- "One continuous shot" if there are no real cuts; otherwise number the shots.
- REFERENCES block: describe characters, props and places **generically**, as "the person in image 1". Never write a real person's name or try to recreate a real person's face; the user plugs in their own reference images.
- One BEAT line per beat with all six parts: rig, angle, lens + aperture, movement, speed ramp, action with one tactile detail.
- SOUND, Lighting and Texture lines.

**C. Model notes**: which model fits best for this video and why (long single take → MAGI-2 or Seedance; short clean clips → Kling or Veo, one beat per clip; free/local → Wan).

**D. Not sure about**: 1–3 things you guessed (e.g. "35 mm or 50 mm in beat 3"), so the user knows what to try changing first.

## 4. Rules

- Match the **timing** from the report: beat boundaries at the measured cuts, transitions and ramps.
- Describe what you **see**, not what you'd like. If the original is mid-key and muted, don't write "vibrant neon".
- No real public figures, no brand logos, no copied on-screen text in the prompt.
- If the video is someone's original work, the prompt is for learning and inspiration. Say so if the user wants to repost a copy.

See [`examples/five_films_reverse.md`](examples/five_films_reverse.md) for a full run: measured report → breakdown → prompt.
