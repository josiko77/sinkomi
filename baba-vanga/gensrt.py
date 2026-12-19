# Subtítulos del vídeo completo (SRT)
exec(open('mkshorts.py').read())
out = []; t0 = 0
for k, (t, d) in LINES.items():
    s = TXT[k]
    for a, b in NUM: s = s.replace(a, b)
    cs = chunks(s); tot = sum(len(c) for c in cs); tt = t
    for c in cs: dd = d * len(c) / tot; out.append((tt, tt + dd - .05, c)); tt += dd
with open('subtitulos/baba-vanga-completo.srt', 'w') as f:
    for i, (a, b, c) in enumerate(out, 1): f.write(f"{i}\n{fm(a)} --> {fm(b)}\n{c}\n\n")
print(len(out))
