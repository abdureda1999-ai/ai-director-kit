# Example: reversing a 30-second "one man, six films" oner

Input: a 30 s, 9:16 MAGI-2 video in which one character jumps through six film genres.

## 1. What `analyze.mjs` measured

- 9:16, 1080×1920, 25 fps, 30.16 s, audio yes
- 3 "shots": transitions at 14.24 s and 22.24 s (frames show these are whips inside one take, not edits)
- Speed-ramp candidates at 2.5 s, 4.5 s, 10 s, 13.5 s and 25 s
- Black-and-white around 4–9 s
- Motion timeline (shortened):

| Time | Camera | Confidence |
|---|---|---|
| 1–2 s | push-in | medium |
| 2.5–4 s | whip, tilting up | low |
| 5–9.5 s | push-in | high |
| 10–12.5 s | whip, then roll counter-clockwise | low |
| 16.5–19 s | push-in | high |
| 19–22 s | whips, panning right | low |
| 25–26 s | static / locked-off | high |
| 27–30 s | slow tilt/crane down | high |

## 2. Breakdown (measurements + contact sheets)

| Beat | Time | What happens | Camera | Speed | Look |
|---|---|---|---|---|---|
| 1 Western | 0–4 s | Gunslinger in a duster on cracked desert ground; hat flies off toward the lens; tumbleweed | Low angle from the ground, 14–18 mm, deep focus; push-in, then the hat wipes the lens | Ramp into slow motion as the hat lifts (2.5 s) | Bleached noon sun, warm, hazy |
| 2 Classic film | 4–9 s | Same man in a dark suit and red fez by a rainy window, turns to camera; brass coffee pot, old radio | Eye level, 50 mm shallow focus, slow dolly push-in | Real time | Black-and-white (fez stays red), soft window light |
| 3 Space | 9–14 s | Astronaut floating outside a space station, Earth below, a water drop floats past | Through a round porthole/visor, then FPV corkscrew around him | Fast whip in (10 s), roll, then slow | Cold space light, deep blacks |
| 4 Chase | 14–19 s | Man sprints down a city street at dusk between white minibuses; slides across a hood, glass shards hang in the air | Car-hood mount, 24 mm, motion-blurred traffic; push-in to his face | Fast travel, then frozen slow motion on the glass | Orange dusk, streetlights |
| 5 Fantasy | 19–24 s | Flying carpet over the pyramids at golden hour; close-up of tassels and woven pattern | Gimbal tracking alongside, then macro on the tassels | Whips between angles | Warm golden hour, sand haze |
| 6 Real life | 24–30 s | Same man in a plain black hoodie at a street café, phone in hand, glass of tea with mint in the foreground | Low 85 mm at table height, shallow focus; settles locked off, then a slow focus pull and tilt down to the tea | Real time, settles (25 s) | Blue hour, warm practical bulbs |

## 3. The prompt

```
Vertical 9:16, photoreal cinematic, 24fps, 30 seconds. One continuous shot, no cuts. The camera never stops moving; the film changes genre through whip pans, speed ramps and push-ins, and the same man is the hero of every genre.

REFERENCES: The hero = the person in image 1. Keep his face, hair and beard exactly as in image 1 in every beat; only his costume, the world and the film look change.

BEAT 1 (0-4s) WESTERN: Low angle from cracked desert ground at high noon, 16mm at f/8, deep focus, heat haze. The hero in a dusty leather duster and wide-brim hat stands with his hand above his holster as a tumbleweed rolls past. SPEED RAMP: real time slows to 15% as the wind lifts his hat and it flies straight into the lens, wiping the frame.

BEAT 2 (4-9s) CLASSIC FILM: The world is black-and-white except his red fez, 1960s studio look, 50mm at f/1.8, slow dolly push-in. The hero in a dark double-breasted suit stands at a rain-streaked window of an old apartment, then turns and looks at the camera. CLOSE-UP: a brass coffee pot steams beside a vintage radio.

BEAT 3 (9-14s) SPACE: SPEED RAMP to 200% as the camera whips through a round porthole; full colour returns. FPV corkscrew 180 degrees around the hero floating in a white spacesuit outside a space station, 24mm, Earth glowing below. Ramp to 20% slow motion as a drop of water floats past the visor.

BEAT 4 (14-19s) CHASE: Whip pan down into a city street at dusk, hood-mounted 24mm at f/2.8, motion-blurred white minibuses on both sides. The hero in a black leather jacket sprints toward the lens, then slides across the hood. SPEED RAMP: snaps to 10% slow motion as sparks and shattered glass hang in the air around his face.

BEAT 5 (19-24s) FANTASY: Whip pan up into golden hour: gimbal tracking alongside the hero standing on a flying carpet over the desert, the pyramids behind him, his robe whipping in the wind, 35mm. MACRO CLOSE-UP: 100mm on the carpet's gold tassels and woven pattern rippling in the wind.

BEAT 6 (24-30s) BACK TO REAL LIFE: The carpet dives through a cloud and the camera lands at a street café at blue hour, low 85mm at table height, strong background compression. The hero in a plain black hoodie looks at his phone, then up at the lens. A glass of dark tea with a mint leaf steams in the foreground. The camera settles locked off, then slowly racks focus to the tea.

SOUND: desert wind and a whip crack, rain and radio static, breathing inside a helmet, horns and breaking glass, wind over the dunes, café ambience at the end. No music, no dialogue subtitles.
Lighting: each genre has its own look: bleached noon, black-and-white window light, cold space light, orange dusk with streetlights, warm golden hour, blue hour with warm bulbs.
Texture: Kodak Vision3 500T, fine 35mm grain, soft halation. No subtitles, no logos, no on-screen text.
```

## 4. Model notes

A single 30 s take with six worlds needs a long-take model: **MAGI-2** or **Seedance**. On Kling or Veo, generate one beat per clip with the same REFERENCES block and join them on the whips.

## 5. Not sure about

- Beat 1 lens: 14 mm or 16–18 mm (the horizon is low, but the distortion is mild).
- Beat 5 opening: tracking shot or a slow orbit; the motion confidence there is low.
- Whether the black-and-white in beat 2 keeps the red fez on purpose (it does in the frames; keep it in the prompt).

## How close is it?

This video was made from a 6-beat prompt. The reverse run found all six genres in the right order and the right time windows. It also caught the black-and-white segment, the slow push-in in beat 2, the corkscrew in beat 3 and the locked-off ending. The guesses that differed were small: exact lens numbers and the hat → window transition wording.
