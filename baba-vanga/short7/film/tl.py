# Calcula los tiempos de cada línea de voz -> tl.js y tl.json
import json
L=json.load(open('../voz/lines.json')); D=json.load(open('../voz/dur.json'))
t=0.9; prev=None; out={}
for l in L:
    part=l['id'].split('_')[0]
    if prev and part!=prev: t+=1.5
    out[l['id']]=[round(t,2),round(D[l['id']],2)]
    t+=D[l['id']]+0.65; prev=part
dur=round(t+2.6,2)
json.dump({'lines':out,'dur':dur},open('tl.json','w'),indent=0)
open('tl.js','w').write('export const TL='+json.dumps(out)+';\nexport const DUR='+str(dur)+';\n')
print('DUR',dur)
