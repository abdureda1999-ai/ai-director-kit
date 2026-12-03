#!/usr/bin/env node
// analyze.mjs — break a video into what a director would write down:
// shots (cuts), camera motion per half-second (pan / tilt / push-in / pull-back / roll / static / handheld),
// speed-ramp candidates, brightness/colour per shot, and contact sheets to look at.
//
//   node analyze.mjs video.mp4 [--out dir] [--sheet-fps 2] [--cut 0.32]
//
// Needs ffmpeg + ffprobe on PATH. No other dependencies.
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(k); if (i < 0) return d; const v = args[i + 1]; args.splice(i, 2); return v; };
const OUT_ARG = opt('--out', null);
const SHEET_FPS = parseFloat(opt('--sheet-fps', '2'));
const CUT_T = parseFloat(opt('--cut', '0.32'));
const video = args[0];
if (!video || !fs.existsSync(video)) {
  console.error('Usage: node analyze.mjs <video> [--out dir] [--sheet-fps 2] [--cut 0.32]');
  process.exit(1);
}
const OUT = OUT_ARG || path.join(path.dirname(video), path.basename(video, path.extname(video)) + '_analysis');
fs.mkdirSync(OUT, { recursive: true });

const run = (cmd, a, opts = {}) => spawnSync(cmd, a, { maxBuffer: 1 << 30, ...opts });
const r2 = x => Math.round(x * 100) / 100;

// ── 1. probe ───────────────────────────────────────────
const probe = JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-show_entries',
  'stream=codec_type,width,height,r_frame_rate:format=duration', '-of', 'json', video]).toString());
const vs = probe.streams.find(s => s.codec_type === 'video');
const hasAudio = probe.streams.some(s => s.codec_type === 'audio');
const [fn, fd] = vs.r_frame_rate.split('/').map(Number);
const META = { width: vs.width, height: vs.height, fps: r2(fn / (fd || 1)), duration: r2(parseFloat(probe.format.duration)), hasAudio };
const aspect = META.width / META.height;
META.aspect = Math.abs(aspect - 9 / 16) < 0.02 ? '9:16' : Math.abs(aspect - 16 / 9) < 0.02 ? '16:9' : Math.abs(aspect - 1) < 0.02 ? '1:1' : `${META.width}:${META.height}`;

// ── 2. cuts ────────────────────────────────────────────
const sc = run('ffmpeg', ['-hide_banner', '-i', video, '-an', '-vf', `scale=160:-2,select='gt(scene,${CUT_T})',showinfo`, '-f', 'null', '-']);
const cuts = [...sc.stderr.toString().matchAll(/pts_time:([\d.]+)/g)].map(m => parseFloat(m[1]))
  .filter((t, i, a) => t > 0.3 && t < META.duration - 0.3 && (i === 0 || t - a[i - 1] > 0.4));
const bounds = [0, ...cuts, META.duration];
const shots = bounds.slice(0, -1).map((a, i) => ({ id: i + 1, start: r2(a), end: r2(bounds[i + 1]) }));

// ── 3. camera motion (global motion model on a 128-px grey proxy) ──
const MF = 8, PW = 128, PH = Math.max(2, Math.round(PW * META.height / META.width / 2) * 2);
const raw = run('ffmpeg', ['-v', 'error', '-i', video, '-an', '-vf', `fps=${MF},scale=${PW}:${PH},format=gray`, '-f', 'rawvideo', '-']).stdout;
const FS = PW * PH, nF = Math.floor(raw.length / FS);
const frame = i => raw.subarray(i * FS, (i + 1) * FS);

const B = 14, R = 7; // block half-size, search radius (px at 128 wide)
const grid = [];
for (const gx of [0.25, 0.5, 0.75]) for (const gy of [0.25, 0.5, 0.75]) grid.push([Math.round(gx * PW), Math.round(gy * PH)]);

function blockMotion(a, b, cx, cy) {
  let mean = 0, n = 0;
  for (let y = cy - B; y < cy + B; y++) for (let x = cx - B; x < cx + B; x++) { mean += a[y * PW + x]; n++; }
  mean /= n;
  let vari = 0;
  for (let y = cy - B; y < cy + B; y++) for (let x = cx - B; x < cx + B; x++) { const d = a[y * PW + x] - mean; vari += d * d; }
  if (vari / n < 40) return null; // flat block (sky, wall): unreliable
  let best = Infinity, bx = 0, by = 0;
  for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) {
    let sad = 0;
    for (let y = cy - B; y < cy + B; y += 2) {
      const yy = y + dy; if (yy < 0 || yy >= PH) { sad = Infinity; break; }
      for (let x = cx - B; x < cx + B; x += 2) {
        const xx = x + dx; if (xx < 0 || xx >= PW) { sad = Infinity; break; }
        sad += Math.abs(a[y * PW + x] - b[yy * PW + xx]);
      }
      if (sad >= best) break;
    }
    if (sad < best) { best = sad; bx = dx; by = dy; }
  }
  return [bx, by];
}

const cx0 = PW / 2, cy0 = PH / 2;
const pairs = [];
for (let i = 0; i + 1 < nF; i++) {
  const t = (i + 0.5) / MF;
  if (cuts.some(c => Math.abs(c - t) < 1 / MF)) { pairs.push(null); continue; }
  const a = frame(i), b = frame(i + 1);
  const v = grid.map(([x, y]) => { const m = blockMotion(a, b, x, y); return m && { x, y, vx: m[0], vy: m[1] }; }).filter(Boolean);
  if (v.length < 4) { pairs.push(null); continue; }
  let tx = 0, ty = 0; v.forEach(p => { tx += p.vx; ty += p.vy; }); tx /= v.length; ty /= v.length;
  let sn = 0, sd = 0, rn = 0;
  v.forEach(p => { const dx = p.x - cx0, dy = p.y - cy0; sn += dx * (p.vx - tx) + dy * (p.vy - ty); rn += -dy * (p.vx - tx) + dx * (p.vy - ty); sd += dx * dx + dy * dy; });
  const resid = v.reduce((s, p) => s + Math.hypot(p.vx - tx, p.vy - ty), 0) / v.length;
  pairs.push({ t, tx, ty, s: sn / sd, r: rn / sd, resid });
}

// half-second windows
const WIN = 0.5, windows = [];
for (let w0 = 0; w0 < META.duration - 0.05; w0 += WIN) {
  const ps = pairs.filter(p => p && p.t >= w0 && p.t < w0 + WIN);
  const shot = shots.find(s => w0 + WIN / 2 >= s.start && w0 + WIN / 2 < s.end) || shots[shots.length - 1];
  if (!ps.length) { windows.push({ t: r2(w0), shot: shot.id, move: 'unclear (cut / fast blur / flat image)', speed: null }); continue; }
  const avg = k => ps.reduce((s, p) => s + p[k], 0) / ps.length;
  const tx = avg('tx'), ty = avg('ty'), s = avg('s'), rr = avg('r'), resid = avg('resid');
  const jitter = ps.length > 1 ? Math.sqrt(ps.reduce((q, p) => q + (p.tx - tx) ** 2 + (p.ty - ty) ** 2, 0) / ps.length) : 0;
  const comp = { pan: Math.abs(tx), tilt: Math.abs(ty), zoom: Math.abs(s) * 60, roll: Math.abs(rr) * 60 };
  const speed = comp.pan + comp.tilt + comp.zoom + comp.roll;
  const top = Math.max(...Object.values(comp));
  const label = {
    zoom: s > 0 ? 'push-in' : 'pull-back',
    pan: tx < 0 ? 'pan/truck right' : 'pan/truck left',
    tilt: ty < 0 ? 'tilt/crane down' : 'tilt/crane up',
    roll: rr > 0 ? 'roll clockwise' : 'roll counter-clockwise',
  };
  const TH = { pan: 0.45, tilt: 0.45, zoom: 0.4, roll: 0.4 };
  let moves = Object.entries(comp).filter(([k, v]) => v >= TH[k] && v >= top * 0.55)
    .sort((x, y) => y[1] - x[1]).slice(0, 2).map(([k]) => label[k]);
  if (speed > 6) moves = ['whip / very fast move' + (moves.length ? ` (${moves[0]})` : '')];
  if (!moves.length) moves.push(speed < 0.3 ? 'static / locked-off' : 'slow drift');
  if (jitter > 1.2 && speed < 4) moves.push('handheld feel');
  const confidence = resid > 2.2 ? 'low' : resid > 1.2 ? 'medium' : 'high';
  windows.push({ t: r2(w0), shot: shot.id, move: moves.join(' + '), confidence, speed: r2(speed), tx: r2(tx), ty: r2(ty), zoom: r2(s * 100), roll: r2(rr * 100) });
}

// speed-ramp candidates: speed jumps x2.5 between neighbouring windows inside a shot
const ramps = [];
for (let i = 1; i < windows.length; i++) {
  const a = windows[i - 1], b = windows[i];
  if (a.speed == null || b.speed == null || a.shot !== b.shot) continue;
  const lo = Math.min(a.speed, b.speed), hi = Math.max(a.speed, b.speed);
  if (hi > 2 && hi / Math.max(lo, 0.2) > 3 && !(ramps.length && b.t - ramps[ramps.length - 1].t < 1.01)) ramps.push({ t: b.t, kind: b.speed > a.speed ? 'speeds up (fast motion / whip)' : 'slows down (slow motion / settle)' });
}

// ── 4. look per shot (brightness, saturation) ──
const st = run('ffmpeg', ['-v', 'error', '-i', video, '-an', '-vf', 'fps=2,scale=96:-2,signalstats,metadata=print:file=-', '-f', 'null', '-']).stdout.toString();
const stats = []; let cur = {};
for (const line of st.split('\n')) {
  const pt = line.match(/pts_time:([\d.]+)/); if (pt) { cur = { t: parseFloat(pt[1]) }; stats.push(cur); }
  const y = line.match(/signalstats\.YAVG=([\d.]+)/); if (y) cur.y = parseFloat(y[1]);
  const sa = line.match(/signalstats\.SATAVG=([\d.]+)/); if (sa) cur.sat = parseFloat(sa[1]);
}
for (const s of shots) {
  const ss = stats.filter(x => x.t >= s.start && x.t < s.end && x.y != null);
  const y = ss.reduce((a, b) => a + b.y, 0) / (ss.length || 1), sat = ss.reduce((a, b) => a + (b.sat || 0), 0) / (ss.length || 1);
  s.brightness = r2(y / 255);
  const bw = ss.filter(x => (x.sat ?? 99) < 4);
  const colour = bw.length === ss.length && ss.length ? 'black-and-white' : sat < 10 ? 'muted colour' : sat > 30 ? 'saturated' : 'natural colour';
  s.look = `${y < 70 ? 'low-key / dark' : y > 150 ? 'high-key / bright' : 'mid-key'}, ${colour}` +
    (bw.length && bw.length < ss.length ? `, black-and-white around ${r2(bw[0].t)}–${r2(bw[bw.length - 1].t + 0.5)}s` : '');
  const ws = windows.filter(w => w.shot === s.id && w.speed != null);
  const counts = {}; ws.forEach(w => w.move.split(' + ').forEach(m => counts[m] = (counts[m] || 0) + 1));
  s.mainMoves = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([m]) => m);
  s.ramps = ramps.filter(r => r.t >= s.start && r.t < s.end);
}

// merged motion timeline
const segments = [];
for (const w of windows) {
  const last = segments[segments.length - 1];
  if (last && last.move === w.move && last.shot === w.shot) last.end = r2(w.t + WIN);
  else segments.push({ start: w.t, end: r2(w.t + WIN), shot: w.shot, move: w.move, confidence: w.confidence || 'low' });
}

// ── 5. contact sheets + key frames ─────────────────────
const sheets = [];
for (const s of shots) {
  const len = s.end - s.start;
  const n = Math.max(1, Math.min(12, Math.round(len * SHEET_FPS)));
  const cols = Math.min(4, n), rows = Math.ceil(n / cols);
  const file = `shot${String(s.id).padStart(2, '0')}_${s.start.toFixed(1)}-${s.end.toFixed(1)}s.jpg`;
  run('ffmpeg', ['-v', 'error', '-y', '-ss', String(s.start), '-t', String(len), '-i', video, '-an', '-vf',
    `fps=${n / len},scale=300:-2,tile=${cols}x${rows}:padding=6:color=white`, '-frames:v', '1', '-q:v', '3', path.join(OUT, file)]);
  const times = Array.from({ length: n }, (_, k) => r2(s.start + (k + 0.5) * len / n));
  sheets.push({ shot: s.id, file, cols, frameTimes: times });
  for (const [label, t] of [['first', s.start + 0.05], ['mid', (s.start + s.end) / 2], ['last', Math.max(s.start, s.end - 0.08)]]) {
    run('ffmpeg', ['-v', 'error', '-y', '-ss', String(t), '-i', video, '-frames:v', '1', '-vf', 'scale=720:-2', '-q:v', '3',
      path.join(OUT, `shot${String(s.id).padStart(2, '0')}_${label}.jpg`)]);
  }
}

// ── 6. write report ─────────────────────────────────────
const report = { video: path.basename(video), meta: META, shots, ramps, segments, windows, sheets };
fs.writeFileSync(path.join(OUT, 'report.json'), JSON.stringify(report, null, 2));

const md = [];
md.push(`# Analysis: ${path.basename(video)}`, '');
md.push(`- **Format**: ${META.aspect}, ${META.width}×${META.height}, ${META.fps} fps, ${META.duration} s, audio: ${hasAudio ? 'yes' : 'no'}`);
md.push(`- **Shots detected**: ${shots.length} ${shots.length === 1 ? '(one continuous take)' : `(cut or whip transition at ${cuts.map(c => c.toFixed(2) + 's').join(', ')})`}`);
md.push(`- **Speed-ramp candidates**: ${ramps.length ? ramps.map(r => `${r.t}s ${r.kind}`).join('; ') : 'none detected'}`, '');
md.push('> Motion labels come from measuring how the whole image moves. Fast whips, heavy blur or a moving subject can fool them; confirm with the contact sheets before writing the prompt.', '');
md.push('## Shots', '', '| Shot | Time | Main camera moves | Look | Ramps | Contact sheet |', '|---|---|---|---|---|---|');
for (const s of shots) {
  const sh = sheets.find(x => x.shot === s.id);
  md.push(`| ${s.id} | ${s.start}–${s.end}s | ${s.mainMoves.join(', ') || '—'} | ${s.look} | ${s.ramps.map(r => r.t + 's').join(', ') || '—'} | ${sh.file} |`);
}
md.push('', '## Camera motion timeline', '', '| Time | Shot | Camera | Confidence |', '|---|---|---|---|');
for (const g of segments) md.push(`| ${g.start}–${g.end}s | ${g.shot} | ${g.move} | ${g.confidence} |`);
md.push('', 'Per-0.5 s numbers (pan, tilt, zoom, roll, speed) are in `report.json` → `windows`.');
md.push('', '## Files', '', '- Contact sheets (left→right, top→bottom, evenly spaced in the shot): ' + sheets.map(s => s.file).join(', '));
md.push('- Key frames per shot: `shotNN_first.jpg`, `shotNN_mid.jpg`, `shotNN_last.jpg`', '- Raw numbers: `report.json`');
fs.writeFileSync(path.join(OUT, 'report.md'), md.join('\n') + '\n');

console.log(`✓ ${shots.length} shot(s), ${windows.length} motion windows, ${ramps.length} ramp candidate(s)`);
console.log(`→ ${path.join(OUT, 'report.md')}`);
