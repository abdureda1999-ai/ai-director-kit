---
name: story-spine
description: Build the story BEFORE writing any AI video, ad or reel prompt. Turns an idea or product into a one-sentence story with a character who wants something, a problem the audience has really lived, escalation, a turning point the hero chooses, and a planted twist, then a timed beat sheet ready for camera-prompts. Use when someone asks for a video, ad, reel or short-film idea, says "the video has no point", "it looks good but says nothing", "we need a story", or before writing any Seedance, Kling, Veo, MAGI-2, Wan or Sora-style prompt.
---

# Story Spine (story first, effects last)

Effects are the *how*. Story is the *why*. An AI video full of VFX and no story feels pointless, no matter how good the model is. Run this **before** `camera-prompts`.

## 0. Collect the brief

Ask only what's missing, one question at a time:

- **The idea**, or the product + **one** feature to sell (never more than one hero feature per video).
- **Audience**: who, age, where they live, what their day looks like.
- **Where it goes**: Reels/TikTok, brand page, portfolio, pitch, paid ad.
- **Length**: 8 / 15 / 30 / 60 s.
- **End feeling**: laugh, "wow", or "that's me". Pick one.

## 0b. Brand lens (optional)

If it's for a brand, write its codes before step 1: **look**, **audience**, **humour type**, **words it would never say**. The lens styles the story; it never replaces it.

Example lens for a Gen-Z phone brand:

| Layer | Do | Don't |
|---|---|---|
| Casting | Faces with attitude, campaign styling for everyone | Stock smiles |
| Set | Single-colour worlds that echo the product colour | Beige realism |
| Camera | Editorial: worm's-eye, top-down, 14–16 mm, frozen motion | Static eye level |
| Humour | Deadpan, played completely straight | Mugging at the camera |
| Pacing | Beat-cut to a track, sound on every cut | Slow builds |
| Product | One hero still that works as a print ad | Product as background prop |

Extra checks for brands: **Screenshot test** (one frame works as a campaign image) and **Share test** (a 19-year-old would send it to the group chat without feeling it's an ad).

## 1. Mine truths, not visuals

Write 8–10 **audience truths**: small, specific moments people have really lived, connected to the idea or feature. Not claims.

| Feature | Truth |
|---|---|
| Cooling | The phone burns your hand and lags exactly in the clutch moment |
| Big battery | 1% at the worst time: the call, the map, the wedding video |
| Camera stabilisation | The one photo that mattered came out blurry |
| Colour-changing back | Everyone has the same phone; nobody notices yours |

If a truth needs a spec sheet to understand, drop it.

## 2. Write 3–5 one-sentence stories

> **When** [someone the audience recognises] **tries to** [a goal], [a real problem] **gets in the way, until** [the turning point] **lets them** [an action they choose], **and the twist is** [something planted earlier].

If it doesn't fit in one sentence, it isn't a story yet.

## 3. Score and pick one

Score each one-liner 1–3:

1. **Recognisable**: would the audience say "that's me / that's my mum"?
2. **Clear want**: is the goal obvious in 2 seconds?
3. **Real stakes**: is there a moment where they could lose?
4. **Choice, not magic**: the hero *uses* the thing; it's not a button that ends the story.
5. **Planted twist**: the ending surprises but makes sense looking back.
6. **Works without VFX**: told to a friend in 15 s, do they laugh or nod?

A 1 on #2, #3 or #6 means rewrite, don't polish.

## 4. Build the spine

| # | Step | Question |
|---|---|---|
| 1 | **Who + want** | Who is this and what do they want? |
| 2 | **Normal world** | Their everyday, in 1–2 fast details |
| 3 | **Problem** | What blocks the want? (a truth from step 1) |
| 4 | **Escalation** | How does it get worse, 2–3 times, each bigger? |
| 5 | **Turning point** | What do they choose to DO? |
| 6 | **Payoff + twist** | Do they win, and what planted surprise lands? |

Shortcut: *Every day… Until one day… Because of that… Because of that… Until finally… And since then…*

## 5. Time it (beat sheet)

| 30 s | 15 s | 8 s | Step |
|---|---|---|---|
| 0–3 | 0–2 | 0–1.5 | **Hook** = the problem shown first, in the first second |
| 3–8 | 2–4 | 1.5–3 | Who + want + normal world, fast |
| 8–18 | 4–9 | 3–5 | Escalation |
| 18–25 | 9–12 | 5–6.5 | Turning point |
| 25–30 | 12–15 | 6.5–8 | Payoff + twist |

For each beat write: **what happens**, **what the viewer feels**, and the **plant → payoff link** if any.

## 6. Plant → payoff check

List every payoff in the last beat and point to where it was planted. No plant: cut it, or plant it earlier.

## 7. One tone

Pick one: **comedy**, **epic**, or **emotional**. Mixing superhero-epic with café comedy and a product demo confuses people. Comedy can have big VFX, as long as the VFX serves the joke.

## 8. Effects last

Only now choose VFX, and only for **turning points**: the problem lands, escalation peaks, the choice, the twist. Every effect must answer *which story step does this show?* If none, cut it.

## 9. Output

```
ONE-LINER: ...
TONE: ... | FEELING AT THE END: ...
BRAND LENS (if any): ...
SPINE:
1 Who + want: ...
2 Normal world: ...
3 Problem (truth): ...
4 Escalation: a) ... b) ... c) ...
5 Turning point: ...
6 Payoff + twist: ... (planted at beat ...)
BEAT SHEET: [time] beat — action — feeling — VFX (if any)
```

Then hand the beat sheet to `camera-prompts` to add rigs, lenses and speed ramps.

## 10. Common failures

- **Great VFX, no story**: the hero wants nothing, the villain has no motive, the problem isn't one the audience lives, nothing escalates, the twist wasn't planted. It's all step 5.
- **Great story, flat execution**: fix it in `camera-prompts`, not here.
- A villain only works if it **means** a real truth (e.g. "the summer heat that kills phones every year").
