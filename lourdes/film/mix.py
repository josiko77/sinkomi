# Mezcla Juana de Arco: música por partes (arpa, pizzicato, clarinete; cuerdas graves en las partes serias),
# papel que se desliza en cada cambio de viñeta, voz de Alex encima con ducking.
import sys, os, json; sys.path.insert(0, os.environ.get('LIB', '/root/lemo-opuscar'))
import numpy as np, soundfile as sf, soxr
from core.audio import sampler as S
from core.audio.sfx import SR, add, bp, lp, hp, noise, brown, compress, limit, whoosh, thump
S.seed(7)
HERE = os.path.dirname(os.path.abspath(__file__))
TL = json.load(open(os.path.join(HERE, 'tl.json'))); DUR = TL['dur']; LINES = TL['lines']
SH = json.load(open(os.path.join(HERE, 'shots.json')))
ev = []
def E(t, inst, p, d, v, pan=0, g=1): ev.append((t, inst, p, d, v, pan, g))
# inicio de cada parte
parts = {}
for k, (t0, d) in LINES.items():
    p = k.split('_')[0]; a, b = parts.get(p, (1e9, 0)); parts[p] = (min(a, t0), max(b, t0 + d))
keys = sorted(parts); bounds = [(parts[k][0] - .8, (parts[keys[i + 1]][0] - .8) if i + 1 < len(keys) else DUR) for i, k in enumerate(keys)]
# progresiones (raíz, acorde) — re menor misterioso; partes serias 4 y 8 más graves
PROG = {
  'light': [('D', ['D3', 'F3', 'A3']), ('Bb', ['Bb2', 'D3', 'F3']), ('F', ['F3', 'A3', 'C4']), ('A', ['A2', 'C#3', 'E3'])],
  'dark':  [('D', ['D3', 'F3', 'A3']), ('G', ['G2', 'Bb2', 'D3']), ('D', ['D3', 'F3', 'A3']), ('A', ['A2', 'C#3', 'E3'])],
}
MEL = ['A4', 'F4', 'E4', 'D4', 'F4', 'A4', 'G4', 'E4']
for i, (a, b) in enumerate(bounds):
    dark = keys[i] in ('p2', 'p4', 'p6'); prog = PROG['dark' if dark else 'light']; bar = 3.2
    n = int((b - a) / bar) + 1
    for j in range(n):
        t = a + j * bar
        if t > b - .5: break
        root, ch = prog[j % 4]
        E(t, 'contrabass' if dark else 'cellos_pizz', ch[0].replace('3', '2') if dark else ch[0], bar if dark else .8, .42 if dark else .5, 0, .9)
        if dark: E(t, 'cellos', ch[0], bar, .26, -.2)
        for q in range(4):
            E(t + q * bar / 4, 'harp', ch[q % 3].replace('3', '4') if q % 2 else ch[q % 3], 1.6, .22, -.3 + .2 * q, .7)
        if not dark and j % 2 == 0: E(t + bar / 2, 'violins_pizz', ch[1].replace('3', '4'), .4, .25, .3, .7)
        if j % 2 == 1 and j > 1: E(t, 'clarinet' if not dark else 'oboe', MEL[(j + i) % 8], bar * .9, .2, .2, .55)
    E(a, 'glockenspiel', 'D6', 2, .18, .3, .5)
music = S.render(ev, dur=DUR + 4, master=False)
music = S.room(music, size=.5, mix=.2)[: int(DUR * SR)]
buf = np.zeros((int(DUR * SR), 2), np.float32)
add(buf, lp(brown(DUR), 300) * .02, 0, 1, 0)
for s in SH[1:]:   # papel que se desliza
    a1 = bp(noise(.6), 900, 6000); env = np.sin(np.linspace(0, np.pi, len(a1))) ** 2
    add(buf, a1 * env * (.06 if s['part'] else .035), s['t'], 1, 0)
    if s['part']: add(buf, thump(.5) * .5, s['t'] + .7, 1, 0)
voice = np.zeros((int(DUR * SR), 2), np.float32); duck = np.ones(int(DUR * SR))
for k, (t0, d) in LINES.items():
    w, sr = sf.read(os.path.join(HERE, '..', 'voz', k + '.wav')); w = w if w.ndim == 1 else w.mean(1)
    if sr != SR: w = soxr.resample(w, sr, SR)
    w = compress(hp(w.astype(np.float64), 80, 2), thr=.2, ratio=3.0); w = w / (np.sqrt(np.mean(w ** 2)) + 1e-9) * .105; add(voice, w, t0, 1, 0)
    duck[int((t0 - .25) * SR): int((t0 + len(w) / SR + .35) * SR)] = .4
k = int(.3 * SR); duck = np.convolve(duck, np.ones(k) / k, 'same')[: len(buf)]
fade = np.clip((DUR - np.arange(len(buf)) / SR) / 1.8, 0, 1)[:, None]
mix = (music * .75 * duck[:, None] + buf) * fade + voice
mix = np.stack([limit(mix[:, c].astype(np.float64), .92) for c in range(2)], 1).astype(np.float32)
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True); sf.write(os.path.join(HERE, 'out', 'mix.wav'), mix, SR)
mus = np.stack([limit(((music * .75 + buf) * fade)[:, c].astype(np.float64), .92) for c in range(2)], 1).astype(np.float32)
sf.write(os.path.join(HERE, 'out', 'music.wav'), mus, SR)
print('mix', len(mix) / SR, 's peak', float(np.abs(mix).max()))
