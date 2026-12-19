# Short 9 vertical 1080x1920: fondo desenfocado, texto gancho 6 s, subtítulos pegados, "Historia completa" al final
import json, re, subprocess, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
F = '/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf'
LINES = json.load(open('film/tl.json'))['lines']; TXT = {l['id']: l['text'] for l in json.load(open('voz/lines.json'))}
NUM = [('diecisiete años', '17 años'), ('Veinticinco años', '25 años')]
def fm(t):
    ms = round(max(t, 0) * 1000); return f"{ms//3600000:02d}:{ms//60000%60:02d}:{ms//1000%60:02d},{ms%1000:03d}"
def chunks(s, n=36):
    out = []; cur = ''
    for w in s.split():
        if cur and len(cur) + 1 + len(w) > n: out.append(cur); cur = w
        else: cur = (cur + ' ' + w).strip()
        if cur.endswith(('.', '?', '!')) and len(cur) > 18: out.append(cur); cur = ''
    if cur: out.append(cur)
    return out
subs = []
for k, (t0, d) in LINES.items():
    s = TXT[k]
    for a, b in NUM: s = s.replace(a, b)
    cs = chunks(s); tot = sum(len(c) for c in cs); t = t0
    for c in cs: dd = d * len(c) / tot; subs.append((t, t + dd - .05, c)); t += dd
with open('short9.srt', 'w') as f:
    for i, (a, b, c) in enumerate(subs, 1): f.write(f"{i}\n{fm(a)} --> {fm(b)}\n{c}\n\n")
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', 'short9.srt', 'short9.ass'], check=True)
S = open('short9.ass').read(); S = re.sub(r'PlayResX:.*', 'PlayResX: 1080', S); S = re.sub(r'PlayResY:.*', 'PlayResY: 1920', S)
S = re.sub(r'Style: Default,.*', 'Style: Default,DejaVu Serif,60,&H00FFFFFF,&H000000FF,&H00101010,&H80000000,-1,0,0,0,100,100,0,0,1,5,2,2,70,70,430,1', S); open('short9.ass', 'w').write(S)
tot = 46.82 - 1.9
fc = ("[0:v]trim=0:%.2f,setpts=PTS-STARTPTS,split[x][y];[x]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=40[bg];"
      "[y]crop=1720:1080:100:0,scale=1080:-2[fg];[bg][fg]overlay=0:(H-h)/2[o];"
      "[o]drawtext=fontfile=%s:text='JUANA DE ARCO':fontcolor=0xE8C770:fontsize=64:borderw=7:bordercolor=black:x=(w-text_w)/2:y=270:enable='lt(t,6)',"
      "drawtext=fontfile=%s:text='LA EXCUSA PARA QUEMARLA':fontcolor=0xE8C770:fontsize=58:borderw=7:bordercolor=black:x=(w-text_w)/2:y=365:enable='lt(t,6)',"
      "drawtext=fontfile=%s:text='Historia completa en el canal':fontcolor=white:fontsize=48:borderw=4:bordercolor=black:x=(w-text_w)/2:y=330:enable='gte(t,%.2f)',"
      "ass=short9.ass[ov];[0:a]atrim=0:%.2f,asetpts=PTS-STARTPTS[a]") % (tot, F, F, F, tot - 6, tot)
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', 'film/short9-base.mp4', '-filter_complex', fc, '-map', '[ov]', '-map', '[a]', '-c:v', 'libx264', '-crf', '21',
                '-preset', 'fast', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', '../shorts/short9-la-excusa.mp4'], check=True)
print('ok')
