# Shorts de Lourdes recortados a ~25-44 s: solo se conservan las frases clave (KEEP).
# y cierre con pregunta para comentarios. Sale de lourdes-completo.mp4 + film/out/music.wav + voz/shorts/
import json, re, subprocess, os, sys
import numpy as np, soundfile as sf, soxr
sys.path.insert(0, '/root/lemo-opuscar')
from core.audio.sfx import compress, hp, limit
os.chdir(os.path.dirname(os.path.abspath(__file__)))
exec(open('mkshorts.py').read().split("cues = []")[0])  # fm, chunks, NUM
TL = json.load(open('film/tl.json')); LINES = TL['lines']; DUR = TL['dur']
TXT = {l['id']: l['text'] for l in json.load(open('voz/lines.json'))}
HT = {l['id']: l['text'] for l in json.load(open('voz/shorts/lines.json'))}; HD = json.load(open('voz/shorts/dur.json'))
F = '/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf'; SR = 48000; GAIN = 10 ** (2.5 / 20)
MUS, msr = sf.read('film/out/music.wav')
TMP = '/tmp/claude-0/s/038499317351/scratchpad/lourdes'; os.makedirs(TMP, exist_ok=True)
def voice(k):
    w, sr = sf.read(f'voz/shorts/{k}.wav'); w = w if w.ndim == 1 else w.mean(1)
    if sr != msr: w = soxr.resample(w, sr, msr)
    w = compress(hp(w.astype(np.float64), 80, 2), thr=.2, ratio=3.0); return w / (np.sqrt(np.mean(w ** 2)) + 1e-9) * .105
def bed(t0, d, vk, lead=.25, fin=0, fout=.15):
    n = int(d * msr); m = MUS[int(t0 * msr): int(t0 * msr) + n].copy()
    if len(m) < n: m = np.concatenate([m, np.zeros((n - len(m), 2))])
    m *= .4; w = voice(vk); i = int(lead * msr); m[i:i + len(w)] += w[: n - i, None]
    if fin: m[: int(fin * msr)] *= np.linspace(0, 1, int(fin * msr))[:, None]
    m[-int(fout * msr):] *= np.linspace(1, 0, int(fout * msr))[:, None]
    return np.stack([limit(m[:, c] * GAIN, .87) for c in range(2)], 1)
def T(k): return LINES[k][0] - .35
A = {'p2': ('h2', T('p2_2') + 25.2 + .8), 'p3': ('h3', T('p3_1') + .5), 'p4': ('h4', T('p4_2') + 16.8 + .8), 'p5': ('h5', T('p5_3') + .8), 'p6': ('h6', T('p6_2') + 6.0 + .8)}
HOOK = {'p1': ['LOURDES', 'LA SEÑORA DE BLANCO'], 'p2': ['LOURDES', 'LA POLICÍA Y LA NIÑA'], 'p3': ['LOURDES', 'EL AGUA DEL BARRO'], 'p4': ['LOURDES', 'LA FRASE IMPOSIBLE'], 'p5': ['LOURDES', '70 CURACIONES'], 'p6': ['BERNADETTE', 'LA VIDENTE OCULTA']}
NAME = {'p1': 'short1-la-gruta', 'p2': 'short2-la-policia', 'p3': 'short3-el-manantial', 'p4': 'short4-inmaculada', 'p5': 'short5-las-curaciones', 'p6': 'short6-la-vidente'}
def cues_for(k, t0, d):
    s = TXT[k]
    for a, b in NUM: s = s.replace(a, b)
    cs = chunks(s); tot = sum(len(c) for c in cs); out = []; t = t0
    for c in cs: dd = d * len(c) / tot; out.append((t, t + dd - .05, c)); t += dd
    return out
def cues_text(s, t0, d):
    cs = chunks(s); tot = sum(len(c) for c in cs); out = []; t = t0
    for c in cs: dd = d * len(c) / tot; out.append((t, t + dd - .05, c)); t += dd
    return out
KEEP = {'p1': [1, 3], 'p2': [1, 2], 'p3': [1, 3], 'p4': [1, 2], 'p5': [1, 3], 'p6': [1, 2]}
only = sys.argv[1:]
for p in sorted(NAME):
    if only and p not in only: continue
    ids = [f'{p}_{i}' for i in KEEP[p]]
    allids = [k for k in LINES if k.startswith(p + '_')]
    # tramos de frases seguidas
    runs = []
    for k in ids:
        if runs and allids.index(k) == allids.index(runs[-1][-1]) + 1: runs[-1].append(k)
        else: runs.append([k])
    segs = []
    for r, run in enumerate(runs):
        s = LINES[run[0]][0] - .1; e = LINES[run[-1]][0] + LINES[run[-1]][1]
        e = min(DUR - 1.9, e + 1.0) if r == len(runs) - 1 else e + .35
        segs.append((s, e, run))
    a0 = segs[0][0]
    ok = 'o2' if p in ('p5', 'p6') else 'o1'; dC = HD[ok] + .9
    subs = []; off = 0; parts_v = []; parts_a = []; hasA = p in A
    if hasA:
        hk, tA = A[p]; dA = round(HD[hk] + .55, 2)
        sf.write(f'{TMP}/{p}_a.wav', bed(tA, dA, hk, .2), msr)
        subs += cues_text(HT[hk], .2, HD[hk]); off = dA
        parts_v.append(f"[0:v]trim={tA:.2f}:{tA + dA:.2f},setpts=PTS-STARTPTS[va]"); parts_a.append("[1:a]asetpts=PTS-STARTPTS[aa]")
    pos = off; lab_v = []; lab_a = []
    for i, (s, e, run) in enumerate(segs):
        last = i == len(segs) - 1; first = i == 0
        v0 = s + .45 if first else s
        pad = f":start_duration={v0 - s:.2f}:start_mode=clone" if first else ""
        pad += f":stop_duration={dC:.2f}:stop_mode=clone" if last else ""
        vf = f"[0:v]trim={v0:.2f}:{e:.2f},setpts=PTS-STARTPTS" + (f",tpad={pad[1:]}" if pad else "") + f"[sv{i}]"
        d = e - s
        af = f"[0:a]atrim={s:.2f}:{e:.2f},asetpts=PTS-STARTPTS,afade=t=in:d=0.05,afade=t=out:st={d - .15:.2f}:d=0.15[sa{i}]"
        parts_v.append(vf); parts_a.append(af); lab_v.append(f"[sv{i}]"); lab_a.append(f"[sa{i}]")
        for k in run: subs += [(a - s + pos, bb - s + pos, c) for a, bb, c in cues_for(k, LINES[k][0], LINES[k][1])]
        pos += d
    dB = pos - off
    c0 = segs[-1][1]
    sf.write(f'{TMP}/{p}_c.wav', bed(c0, dC, ok, .3, fin=.1, fout=.5), msr)
    subs += cues_text(HT[ok], pos + .3, HD[ok]); tot = pos + dC
    parts_a.append("[2:a]asetpts=PTS-STARTPTS[ac]")
    srt = f'subtitulos/{NAME[p]}.srt'; ass = srt[:-4] + '.ass'
    with open(srt, 'w') as f:
        for i, (a, bb, c) in enumerate(subs, 1): f.write(f"{i}\n{fm(a)} --> {fm(bb)}\n{c}\n\n")
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', srt, ass], check=True)
    S = open(ass).read(); S = re.sub(r'PlayResX:.*', 'PlayResX: 1080', S); S = re.sub(r'PlayResY:.*', 'PlayResY: 1920', S)
    S = re.sub(r'Style: Default,.*', 'Style: Default,DejaVu Serif,60,&H00FFFFFF,&H000000FF,&H00101010,&H80000000,-1,0,0,0,100,100,0,0,1,5,2,2,70,70,430,1', S); open(ass, 'w').write(S)
    h1, h2 = HOOK[p]
    nb = len(segs)
    vcat = ("[va]" if hasA else "") + ''.join(lab_v) + f"concat=n={nb + hasA}:v=1:a=0[cv]"
    acat = ("[aa]" if hasA else "") + ''.join(lab_a) + "[ac]" + f"concat=n={nb + hasA + 1}:v=0:a=1[ca]"
    ins = ['-i', f'{TMP}/{p}_a.wav'] if hasA else ['-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo:d=0.1']
    fc = ';'.join(parts_v + parts_a) + ';' + vcat + ';' + acat + ';' + (
        f"[cv]split[x][y];[x]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=40[bg];"
        f"[y]crop=1720:1080:100:0,scale=1080:-2[fg];[bg][fg]overlay=0:(H-h)/2[o];"
        f"[o]drawtext=fontfile={F}:text='{h1}':fontcolor=0xE8C770:fontsize=64:borderw=7:bordercolor=black:x=(w-text_w)/2:y=270:enable='lt(t,6)',"
        f"drawtext=fontfile={F}:text='{h2}':fontcolor=0xE8C770:fontsize=64:borderw=7:bordercolor=black:x=(w-text_w)/2:y=365:enable='lt(t,6)',"
        f"drawtext=fontfile={F}:text='Historia completa en el canal':fontcolor=white:fontsize=48:borderw=4:bordercolor=black:x=(w-text_w)/2:y=330:enable='gte(t,{tot - 6:.2f})',"
        f"ass={ass}[ov]")
    out = f'shorts/{NAME[p]}.mp4'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', 'lourdes-completo.mp4', *ins, '-i', f'{TMP}/{p}_c.wav', '-filter_complex', fc,
                    '-map', '[ov]', '-map', '[ca]', '-c:v', 'libx264', '-crf', '21', '-preset', 'fast', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k',
                    '-ar', '48000', '-movflags', '+faststart', out], check=True)
    print(p, out, round(tot, 1), 's')
