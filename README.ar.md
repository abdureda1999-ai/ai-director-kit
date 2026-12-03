<div dir="rtl">

# AI Director Kit: عدّة المخرج 🎬

**نفس الموديل… ليه فيديوهاتهم سينما وفيديوهاتك لأ؟ الفرق في البرومبت. العدّة دي بتكتبه زي المخرج، وكمان بتطلّعلك البرومبت من أي فيديو.**

[English](README.md) · ببلاش · MIT · Claude skills · بتشتغل مع Seedance و Kling و Veo و MAGI-2 و Wan و Runway و Hailuo

---

## ٣ skills

| الـ skill | بتديها | بتطلعلك |
|---|---|---|
| 🧠 **story-spine** | فكرة في سطر («بابا نويل نزل القاهرة، 20 ثانية») | قصة بجد: شخصية عايزة حاجة، ومشكلة، وتصعيد، ونقطة تحوّل، ولفّة متزرعة من الأول، ومعاها تقسيم بالثواني |
| 🎥 **camera-prompts** | التقسيم ده (أو أي فكرة) | برومبت لقطة واحدة، **كل جزء فيه مكتوب فيه نوع الكاميرا والزاوية والعدسة بالـ mm والـ f-stop والحركة والـ speed ramp** |
| 🔍 **video-to-prompt** | أي فيديو | البرومبت اللي يعمل زيه: اللقطات، وحركة الكاميرا متقاسة، والـ speed ramps، والألوان، وبعدها برومبت مقسوم على الثواني |

بيشتغلوا ورا بعض: **فكرة ← قصة ← برومبت كاميرا**، أو **فيديو عاجبك ← البرومبت بتاعه ← نسختك انت**.

---

## قبل وبعد

**برومبت عادي:**

<div dir="ltr">

> Cinematic video of a man in a western, then in space, then in a car chase, epic, 4K, highly detailed.

</div>

**camera-prompts:**

<div dir="ltr">

> BEAT 1 (0–4s) WESTERN: Low angle from cracked desert ground at high noon, 16mm at f/8, deep focus, heat haze… SPEED RAMP: real time slows to 15% as the wind lifts his hat and it flies straight into the lens, wiping the frame.

</div>

أمثلة كاملة: [`santa_cairo.md`](skills/camera-prompts/examples/santa_cairo.md) و [`five_films_reverse.md`](skills/video-to-prompt/examples/five_films_reverse.md)

---

## video-to-prompt بتشتغل إزاي

Claude مايقدرش يتفرج على فيديو، فالأداة **بتقيس الفيديو الأول**:
- **القطعات والانتقالات**
- **حركة الكاميرا كل نص ثانية:** pan و tilt و push-in و pull-back و roll و whip و ثابتة و handheld. ده متقاس من حركة الصورة كلها، مش تخمين.
- **أماكن الـ speed ramp:** فين الحركة سرّعت أو بطّأت فجأة
- **الإضاءة والألوان** في كل لقطة، ومنها أبيض وأسود
- **contact sheets** وفريمات أساسية من كل لقطة

وبعدين Claude يبص على الصور، ويحدد العدسة والـ f-stop والزاوية ونوع الكاميرا والإضاءة، ويكتب البرومبت. وبيقولك كمان إيه اللي مش متأكد منه.

جربناها على فيديو MAGI-2 طوله 30 ثانية فيه 6 أنواع أفلام، والبرومبت الأصلي بتاعه معروف. لقت الـ 6 أجزاء بترتيبهم وفي توقيتهم الصح، ولقت كمان الجزء الأبيض وأسود، والـ push-in البطيء، والـ corkscrew roll، والنهاية الثابتة.

محتاج Node 18 أو أحدث، و ffmpeg.

---

## التثبيت

**Claude Code أو أي agent بيقرا skills:**

<div dir="ltr">

```bash
npx skills add abdureda1999-ai/ai-director-kit
```

</div>

**على Claude.ai:** نزّل فولدر من [`skills/`](skills)، واعمله zip، وارفعه من **Settings ← Capabilities ← Skills**. (video-to-prompt محتاجة Claude Code، لأنها بتشغّل ffmpeg.)

وبعدها كلّمه عادي:
- «اديني قصة لإعلان 20 ثانية عن موبايل مش بيسخن»
- «حوّل التقسيم ده لبرومبت Seedance»
- «ده فيديو، إيه البرومبت بتاعه؟» ومعاه مسار الملف

---

عملها **عبده رضا** · [@abdesigner226](https://instagram.com/abdesigner226)

⭐ لو فيديوك الجاي طلع شكله متخرج، اعمل ستار.

</div>
