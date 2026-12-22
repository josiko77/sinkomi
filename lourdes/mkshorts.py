# Cabecera común de los scripts de Lourdes (subtítulos): fm, chunks, NUM
import json, re, subprocess, os, sys
os.chdir(os.path.dirname(os.path.abspath(__file__)))
F = '/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf'
TL = json.load(open('film/tl.json')); LINES = TL['lines']; DUR = TL['dur']
TXT = {l['id']: l['text'] for l in json.load(open('voz/lines.json'))}
NUM = [('mil ochocientos cincuenta y ocho','1858'),('mil ochocientos sesenta y seis','1866'),('mil ochocientos setenta y nueve','1879'),('mil ochocientos ochenta y tres','1883'),('mil novecientos treinta y tres','1933'),('dieciséis de abril','16 de abril'),('catorce años','14 años'),('treinta y cinco años','35 años'),('ciento sesenta','160')]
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
