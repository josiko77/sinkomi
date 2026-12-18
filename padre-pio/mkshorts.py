# Subtítulos del vídeo completo + 8 Shorts verticales (uno por parte) a partir de padre-pio-completo.mp4
import json, re, subprocess, os, sys
os.chdir(os.path.dirname(os.path.abspath(__file__)))
F = '/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf'
TL = json.load(open('film/tl.json')); LINES = TL['lines']; DUR = TL['dur']
TXT = {l['id']: l['text'] for l in json.load(open('voz/lines.json'))}
NUM = [('mil ochocientos ochenta y siete', '1887'), ('mil novecientos dieciocho', '1918'), ('mil novecientos veintitrés', '1923'),
       ('mil novecientos treinta y uno', '1931'), ('mil novecientos cuarenta y siete', '1947'), ('mil novecientos setenta y ocho', '1978'),
       ('mil novecientos sesenta y ocho', '1968'), ('En dos mil dos', 'En 2002'), ('veintidós de septiembre', '22 de septiembre'),
       ('veinte de septiembre', '20 de septiembre'), ('Durante cincuenta años', 'Durante 50 años'), ('quince horas', '15 horas'),
       ('ochenta y un años', '81 años'), ('Vivió ochenta y uno', 'Vivió 81'), ('Me muero de dolor y de vergüenza', '«Me muero de dolor y de vergüenza»'),
       ('Que se haga la voluntad de Dios', '«Que se haga la voluntad de Dios»')]
def fm(t):
    ms = round(max(t, 0) * 1000); return f"{ms//3600000:02d}:{ms//60000%60:02d}:{ms//1000%60:02d},{ms%1000:03d}"
def chunks(s, n=42):
    words = s.split(); out = []; cur = ''
    for w in words:
        if cur and len(cur) + 1 + len(w) > n: out.append(cur); cur = w
        else: cur = (cur + ' ' + w).strip()
        if cur.endswith(('.', '?', ':', '!')) and len(cur) > 18: out.append(cur); cur = ''
    if cur: out.append(cur)
    return out
cues = []
for k, (t0, d) in LINES.items():
    s = TXT[k]
    for a, b in NUM: s = s.replace(a, b)
    cs = chunks(s); tot = sum(len(c) for c in cs); t = t0
    for c in cs:
        dd = d * len(c) / tot; cues.append((t, t + dd - .05, c, k.split('_')[0])); t += dd
os.makedirs('subtitulos', exist_ok=True)
def write_srt(path, cs, off=0):
    with open(path, 'w') as f:
        for i, (a, b, c, _) in enumerate(cs, 1): f.write(f"{i}\n{fm(a - off)} --> {fm(b - off)}\n{c}\n\n")
write_srt('subtitulos/padre-pio-completo.srt', cues)
HOOK = {'p1': ['PADRE PÍO', 'SANGRÓ 50 AÑOS'], 'p2': ['PADRE PÍO', 'EL DÍA DE LAS LLAGAS'], 'p3': ['LOS MÉDICOS NO', 'LO PUDIERON EXPLICAR'],
        'p4': ['EL VATICANO', 'CASTIGÓ A PADRE PÍO'], 'p5': ['PADRE PÍO SABÍA', 'TUS PECADOS'], 'p6': ['PADRE PÍO Y', 'LOS BOMBARDEROS'],
        'p7': ['PADRE PÍO Y', 'EL FUTURO PAPA'], 'p8': ['PADRE PÍO', '¿FRAUDE O MILAGRO?']}
NAME = {'p1': 'short1-50-anos', 'p2': 'short2-las-llagas', 'p3': 'short3-los-medicos', 'p4': 'short4-el-vaticano', 'p5': 'short5-confesor',
        'p6': 'short6-los-aviones', 'p7': 'short7-el-papa', 'p8': 'short8-fraude-o-milagro'}
SRC = 'padre-pio-completo.mp4'
os.makedirs('shorts', exist_ok=True); os.makedirs('/tmp/claude-0/s/612693330570/scratchpad/pio', exist_ok=True)
parts = sorted({k.split('_')[0] for k in LINES})
only = sys.argv[1:]
for i, p in enumerate(parts):
    if only and p not in only: continue
    ids = [k for k in LINES if k.startswith(p + '_')]
    t0 = LINES[ids[0]][0]; end = LINES[ids[-1]][0] + LINES[ids[-1]][1]
    a0 = t0 - .1; v0 = t0 + .45; b = min(DUR - .05, end + 1.2) if p != 'p8' else DUR - .3; tot = b - a0
    cs = [c for c in cues if c[3] == p]
    srt = f'subtitulos/{NAME[p]}.srt'; ass = srt[:-4] + '.ass'; write_srt(srt, cs, a0)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', srt, ass], check=True)
    A = open(ass).read(); A = re.sub(r'PlayResX:.*', 'PlayResX: 1080', A); A = re.sub(r'PlayResY:.*', 'PlayResY: 1920', A)
    A = re.sub(r'Style: Default,.*', 'Style: Default,DejaVu Serif,58,&H00FFFFFF,&H000000FF,&H00101010,&H80000000,-1,0,0,0,100,100,0,0,1,5,2,2,70,70,430,1', A); open(ass, 'w').write(A)
    h1, h2 = HOOK[p]
    fc = (f"[0:v]trim={v0}:{b},setpts=PTS-STARTPTS,tpad=start_duration={v0 - a0:.2f}:start_mode=clone[cv];"
          f"[0:a]atrim={a0}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.05,afade=t=out:st={tot - .5:.2f}:d=0.5[ca];"
          f"[cv]split[x][y];[x]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=40[bg];"
          f"[y]scale=1080:-2[fg];[bg][fg]overlay=0:(H-h)/2[o];"
          f"[o]drawtext=fontfile={F}:text='{h1}':fontcolor=0xE8C770:fontsize=56:borderw=6:bordercolor=black:x=(w-text_w)/2:y=300:enable='lt(t,5)',"
          f"drawtext=fontfile={F}:text='{h2}':fontcolor=0xE8C770:fontsize=56:borderw=6:bordercolor=black:x=(w-text_w)/2:y=385:enable='lt(t,5)',"
          f"drawtext=fontfile={F}:text='Historia completa en el canal':fontcolor=white:fontsize=48:borderw=4:bordercolor=black:x=(w-text_w)/2:y=340:enable='gte(t,{tot - 6:.2f})',"
          f"ass={ass}[ov]")
    out = f'shorts/{NAME[p]}.mp4'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', SRC, '-filter_complex', fc, '-map', '[ov]', '-map', '[ca]', '-c:v', 'libx264', '-crf', '21', '-preset', 'fast',
                    '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', out], check=True)
    print(p, out, round(tot, 1), 's', len(cs), 'subs')
