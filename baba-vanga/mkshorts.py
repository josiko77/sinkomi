# Subtítulos del vídeo completo + 8 Shorts verticales (uno por parte) a partir de padre-pio-completo.mp4
import json, re, subprocess, os, sys
os.chdir(os.path.dirname(os.path.abspath(__file__)))
F = '/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf'
TL = json.load(open('film/tl.json')); LINES = TL['lines']; DUR = TL['dur']
TXT = {l['id']: l['text'] for l in json.load(open('voz/lines.json'))}
NUM = [('mil novecientos once','1911'),('mil novecientos veintitrés','1923'),('mil novecientos cuarenta y tres','1943'),('mil novecientos noventa y cuatro','1994'),('mil novecientos noventa y seis','1996'),('once de agosto','11 de agosto'),('once de septiembre','11 de septiembre'),('cinco mil setenta y nueve','5079'),('cuarenta y nueve años','49 años'),('ochenta y cinco años','85 años'),('ciento dieciocho','118'),('doce años','12 años'),('año dos mil','año 2000')]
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

