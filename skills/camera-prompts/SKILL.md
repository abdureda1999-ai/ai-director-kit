---
name: camera-prompts
description: Write directed, cinematic prompts for AI video models (Seedance, Kling, Veo, MAGI-2, Wan, Runway, Hailuo) as one continuous shot split into timed beats, where every beat names the camera rig, angle, lens in mm, aperture, movement and speed ramp, with locked reference images. Use when someone wants a video prompt that looks directed instead of generated, asks for "cinematic", "weird angles", "speed ramps", "camera movement", "lens", "one take", "oner", or wants to turn a story or beat sheet into a prompt.
---

# Camera Prompts (one take, timed beats)

Most AI videos look generated because the prompt describes a *place* and a *vibe*. Directed videos describe the **camera**: what rig it's on, what lens, where it moves, and when time speeds up or slows down. This skill writes that.

## 1. Before writing

- **Story first.** If there's no one-sentence story and beat sheet yet, run `story-spine` first. Effects go on turning points only.
- **5–7 beats**, in cause → effect order. No flash-forwards unless asked. The hook lands in beat 1 (0–3 s); the payoff in the last beat.
- **References**: character sheet, product/vehicle/prop, landmark. Number them in upload order and refer to them as "image 1", "image 2"…
- **Model + length**: see section 8. If the model can do the whole length in one generation, do that.

## 2. Prompt skeleton (keep this order)

```
Vertical 9:16, photoreal cinematic [genre], [place], 24fps, [N] seconds.
One continuous shot, no cuts. The camera never stops moving; transitions happen through whip pans, speed ramps, push-ins and rig changes.

REFERENCES:
- [Hero] = the person in image [n]: [face, hair, facial hair, eyes, glasses yes/no, outfit, prop]. Keep the face exactly as in image [n] in every beat.
- [Prop/vehicle] = image [n]: [colours, materials, details]. [Its decals are the only readable text.]
- [Landmark] = image [n]: [one line], used in [beat].
- [Side character]: [age, hair, clothes, one prop or habit].

BEAT 1 (0–3s) [NAME]: [rig + angle], [lens mm] at [f-stop], [focus/distortion]. [Action]. SPEED RAMP: [real time → X% slow motion] as [objects] fly past the lens.
BEAT 2 (3–6s) [NAME]: ...
...
BEAT N (..–[end]s) [NAME]: ... The camera settles locked off on the final frame.

SOUND: [ambience + 3–4 specific sounds], no music, no dialogue subtitles.
Lighting: [time of day and how it changes], [practicals], [key/rim].
Texture: Kodak Vision3 500T, fine 35mm grain, soft halation on highlights.
No subtitles, no logos, no on-screen text.
```

## 3. Every beat names six things

1. **Rig**: FPV drone, gimbal, crane, dolly, car or side-mirror mount, dashboard mount, handheld, snorricam, locked-off tripod.
2. **Angle**: worm's-eye from the ground, knee height, eye level, over-the-shoulder, top-down, dutch 15–25°, inside an object looking out.
3. **Lens + aperture** (table below).
4. **Movement**: push-in, pull-back, corkscrew 180°, whip and rise, swing inside, exit through the side, dolly back and drop.
5. **Speed ramp**: real time → 10–25% slow motion on impacts and reactions; 200–300% on travel and reveals; snap back to real time on the payoff.
6. **What happens**, with one tactile detail: sparks, dust, steam, a shoe flying, rice falling.

## 4. Lens cheat sheet

| Lens | Use for | Look |
|---|---|---|
| 14 mm at f/8 | Openings, worm's-eye, crashes | Deep focus, strong distortion |
| 18 mm | Cramped interiors (car, kitchen, lift) | Wide, claustrophobic |
| 24 mm at f/2.8 | Vehicle mounts, action | Slight barrel, motion-blurred background |
| 35 mm | Top-down reveals, geography | Neutral, readable |
| 50 mm at f/1.8 | Hands, food, product close-ups | Very shallow focus |
| 85 mm, low | Endings, hero shots | Strong compression, background stacked behind the hero |
| 100 mm macro / probe 24 mm | Product details, gliding between objects | Tiny world made huge |

## 5. Camera move bank

Never use the same move in two beats in a row.

- **Through-object transition**: the camera passes through glass, a keyhole, a phone lens, steam, a fridge shelf, into the next space.
- **Snorricam**: rig strapped to the character; face locked, world spinning.
- **Barrel roll**: 180–360° roll on the lens axis during a whip or a fall.
- **FPV dive / rise**: down a stairwell, up a façade, skimming a table at 1 cm.
- **Probe macro**: 24 mm probe gliding between fingers, over a camera island, along a cable.
- **Dolly zoom (vertigo)**: background stretches while the subject stays the same size, for the "oh no" moment.
- **Crash zoom / snap focus** on a reaction.
- **Match cut by motion**: a spin or swipe continues into the next space so the take never breaks.
- **Bullet-time orbit** around a frozen impact.
- **Speed ramps** (section 6).

Lead with movement, not location: one line for the setting, three for the camera.

## 6. Speed-ramp phrases

- "SPEED RAMP: real-time impact slams to 10% slow motion as … fly past the lens."
- "SPEED RAMP to 200%: the camera whips backward and rises to …; ramp to real time as …"
- "SPEED RAMP to 300% as … weaves through …, then snaps to 25% slow motion as … scrapes past with an inch to spare."
- One ramp per beat at most. Faces reacting stay in slow motion or real time, never fast.

## 7. Rules that stop it breaking

- **Hook in the first second**: action, not an establishing shot.
- **Identity lock**: describe the face and outfit once under REFERENCES, then "keep the face exactly as in image n in every beat". Never describe a conflicting look later.
- **Text**: "no on-screen text", except decals that exist in a reference image.
- **No real public figures, no brand logos** unless you own them.
- **Long prompts can drop a middle beat**: check the middle of the result first. If identity drifts, split into two generations and join them.
- **Local culture is opt-in**: add culture-specific close-ups (food, objects, gestures) only when the user asks for a specific place.

## 8. Model notes

Check the model's current limits before you write; they change often.

| Model | Good at | Prompt tips |
|---|---|---|
| **MAGI-2** | Long single takes (up to ~30 s), many references | Number references in upload order; the full beat structure works well |
| **Seedance** | Multi-shot sequences, strong motion | Beats can be written as shots; keep 3–5 beats per clip |
| **Kling** | Short clips (5–10 s), clean physics | One or two beats per clip; stitch clips for longer stories |
| **Veo** | Native audio, realism, short clips | Put sounds and any dialogue in the SOUND line; one strong move per clip |
| **Wan (open source)** | Free, local, image-to-video | Keep prompts shorter; describe one movement clearly |
| **Runway / Hailuo** | Stylised motion, quick tests | Short beats, one ramp per clip |

For short-clip models, write the full beat sheet anyway, then generate one beat per clip with the same REFERENCES block on every clip.

## 9. After the render

Check frames at 0, 0.3 and 1 s (the hook must read), the middle beat and the last frame. Then add hook text, SFX on impacts and music, and mix to about −14 LUFS for Reels/TikTok.

See [`examples/santa_cairo.md`](examples/santa_cairo.md) for a full 30-second prompt.
