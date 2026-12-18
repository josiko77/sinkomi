# Subtítulos del vídeo completo + 8 Shorts verticales (uno por parte) a partir de padre-pio-completo.mp4
import json, re, subprocess, os, sys
os.chdir(os.path.dirname(os.path.abspath(__file__)))
F = '/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf'
TL = json.load(open('film/tl.json')); LINES = TL['lines']; DUR = TL['dur']
TXT = {l['id']: l['text'] for l in json.load(open('voz/lines.json'))}
NUM = [('mil cuatrocientos doce', '1412'), ('mil cuatrocientos veintinueve', '1429'), ('mil cuatrocientos treinta y uno', '1431'),
       ('mil cuatrocientos treinta', '1430'), ('mil novecientos veinte', '1920'), ('diecisiete de julio', '17 de julio'), ('ocho de mayo', '8 de mayo'),
       ('treinta de mayo', '30 de mayo'), ('diez mil libras', '10.000 libras'), ('Veinticinco años', '25 años'), ('trece años', '13 años'),
       ('diecinueve años', '19 años'), ('dieciséis años', '16 años'), ('nueve días', '9 días')]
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

