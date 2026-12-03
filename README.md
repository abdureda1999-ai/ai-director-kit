# AI Director Kit 🎬

**Same model, why do their AI videos look like cinema and yours don't? The prompt. This kit writes it like a director, and can reverse any video back into its prompt.**

[العربي](README.ar.md) · Free · MIT · Claude skills · Works for Seedance, Kling, Veo, MAGI-2, Wan, Runway, Hailuo

---

## Three skills

| Skill | You give it | You get |
|---|---|---|
| 🧠 **story-spine** | An idea in one line ("Santa lands in Cairo, 20 s") | A real story: a character who wants something, a problem, escalation, a turning point, a planted twist, plus a timed beat sheet |
| 🎥 **camera-prompts** | The beat sheet (or any idea) | A one-take prompt where **every beat names the rig, angle, lens in mm, aperture, movement and speed ramp** |
| 🔍 **video-to-prompt** | Any video file | The prompt that would recreate it: shots, measured camera moves, speed ramps, look, then a beat-by-beat prompt |

They chain: **idea → story → camera prompt**, or **someone's video → their prompt → your version**.

---

## Before / after

**Typical prompt:**
> Cinematic video of a man in a western, then in space, then in a car chase, epic, 4K, highly detailed.

**camera-prompts:**
> BEAT 1 (0–4s) WESTERN: Low angle from cracked desert ground at high noon, 16mm at f/8, deep focus, heat haze. The hero in a dusty duster stands with his hand above his holster as a tumbleweed rolls past. SPEED RAMP: real time slows to 15% as the wind lifts his hat and it flies straight into the lens, wiping the frame.
>
> BEAT 2 (4–9s) CLASSIC FILM: The world turns black-and-white except his red fez, 50mm at f/1.8, slow dolly push-in…

Full examples: [`camera-prompts/examples/santa_cairo.md`](skills/camera-prompts/examples/santa_cairo.md) · [`video-to-prompt/examples/five_films_reverse.md`](skills/video-to-prompt/examples/five_films_reverse.md)

---

## How video-to-prompt works

Claude can't watch a video, so the kit **measures it first**:

```bash
node skills/video-to-prompt/scripts/analyze.mjs my_video.mp4
```

- **Cuts and transitions** (ffmpeg scene detection)
- **Camera motion every 0.5 s**: pan, tilt, push-in, pull-back, roll, whip, locked-off, handheld. It's measured from how the whole image moves, not guessed.
- **Speed-ramp candidates**: where the motion suddenly speeds up or slows down
- **Look per shot**: low/mid/high key, natural / muted / saturated / black-and-white
- **Contact sheets** and key frames per shot

Then Claude looks at the sheets, judges lens, aperture, angle, rig and light, and writes the prompt. It also tells you what it's unsure about.

Tested on a 30-second six-genre MAGI-2 video made from a known prompt: the reverse found all six beats in the right time windows. It also caught the black-and-white segment, the slow push-in, the corkscrew roll and the locked-off ending.

Needs Node 18+ and ffmpeg (`brew install ffmpeg` / `winget install ffmpeg` / `sudo apt install ffmpeg`).

---

## Install

**Claude Code / any agent that reads skills:**

```bash
npx skills add abdureda1999-ai/ai-director-kit
```

**Claude.ai:** download a folder from [`skills/`](skills), zip it, and upload it in **Settings → Capabilities → Skills**. (video-to-prompt needs Claude Code or another agent that can run commands, because it runs ffmpeg.)

Then just talk to it:

- *"Give me a story for a 20-second ad: a phone that never overheats"*
- *"Turn this beat sheet into a Seedance prompt"*
- *"Here's a video, what's the prompt?"* + the file path

---

## Contributing

Add camera moves, lens notes, model tips or reverse-engineered examples. Keep examples free of real people's names and brand logos.

---

Made by **Abdu Reda** · [@abdesigner226](https://instagram.com/abdesigner226)
Also: [awesome-free-ai-video](https://github.com/abdureda1999-ai/awesome-free-ai-video) · [arabic-vo-fixer](https://github.com/abdureda1999-ai/arabic-vo-fixer) · [google-flow-mcp](https://github.com/abdureda1999-ai/google-flow-mcp)

⭐ If your next video looks directed, star the repo.
