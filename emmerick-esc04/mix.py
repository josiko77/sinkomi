# Mezcla de la Escena 3: re dórico melancólico, órgano real en la iglesia, puerta que se cierra, monedas
import sys, os; sys.path.insert(0, os.environ.get('LIB', '/root/lemo-opuscar'))
import numpy as np, soundfile as sf, soxr
from core.audio import sampler as S
from core.audio.sfx import SR, add, bp, lp, hp, noise, brown, compress, limit, thump, creak, ding
S.seed(17)
HERE = os.path.dirname(os.path.abspath(__file__)); DUR = 49.0
VOICE = dict(l1=1.5, l2=17.0, l3=31.5)
rng = np.random.default_rng(21)
ev = []
def E(t, inst, p, d, v, pan=0, g=1): ev.append((t, inst, p, d, v, pan, g))
E(0, 'contrabass', 'A1', 16.8, .45, 0, .9); E(0.4, 'cellos', 'A2', 16, .38, -.2); E(1.5, 'violas', 'E3', 14, .26, .2)
for t, p, d in [(3.0, 'C5', 3.0), (6.5, 'B4', 3.2), (10.0, 'A4', 3.4), (13.5, 'E4', 3.0)]: E(t, 'flute', p, d, .30, .15, .8)
for i, p in enumerate(['A3', 'C4', 'E4', 'A4', 'E4', 'C4'] * 3): E(1.0 + i * 0.95, 'harp', p, 2.0, .26, -.3 + .1 * (i % 6), .7)
for t, ch in [(9.0, ['A2', 'E3', 'C4']), (12.0, ['F2', 'C3', 'A3'])]:
    for p in ch: E(t, 'organ_soft', p, 3.4, .36, 0, .9)
E(16.8, 'contrabass', 'F1', 14.5, .46, 0, .9); E(16.8, 'cellos', 'F2', 14, .40, -.2); E(17.5, 'violins', 'C4', 13, .26, .3); E(17.5, 'violas', 'A3', 13, .26, .2)
for t, p, d in [(19.0, 'A4', 3.0), (23.0, 'G4', 3.2), (27.0, 'F4', 3.4)]: E(t, 'flute', p, d, .32, .2, .8)
E(31.2, 'contrabass', 'D1', 18, .45, 0, .9); E(31.2, 'cellos', 'D2', 17.5, .40, -.2); E(32.0, 'violas', 'A2', 16, .26, .2); E(32.5, 'violins', 'F4', 15, .24, .3)
for i, p in enumerate(['D3', 'F3', 'A3', 'D4', 'A3', 'F3'] * 3): E(32.0 + i * 1.0, 'harp', p, 2.0, .26, -.3 + .1 * (i % 6), .7)
E(38.8, 'violins', 'D5', 10, .22, .3); E(38.8, 'cellos', 'Bb2', 10, .34, -.2)
music = S.render(ev, dur=DUR + 4, master=False)
music = S.room(music, size=.5, mix=.22)[: int(DUR * SR)]
buf = np.zeros((int(DUR * SR), 2), np.float32)
add(buf, lp(brown(DUR), 400) * .025, 0, 1, 0)
for t in [31.0, 31.3]: add(buf, thump(.5, 80) * .3, t, 1, .3)
for t0 in (9.0, 16.8, 31.2, 38.8):
    a1 = bp(noise(1.0), 500, 5500); a2 = bp(noise(1.0), 120, 400); env = np.sin(np.linspace(0, np.pi, len(a1))) ** 2; add(buf, a1 * env * .05 + a2 * env * .035, t0, 1, 0)
voice = np.zeros((int(DUR * SR), 2), np.float32); duck = np.ones(int(DUR * SR))
for k, t0 in VOICE.items():
    w, sr = sf.read(os.path.join(HERE, 'voz', k + '.wav')); w = w if w.ndim == 1 else w.mean(1)
    if sr != SR: w = soxr.resample(w, sr, SR)
    w = compress(hp(w.astype(np.float64), 80, 2), thr=.2, ratio=3.0); w = w / (np.sqrt(np.mean(w ** 2)) + 1e-9) * .105; add(voice, w, t0, 1, 0)
    duck[int((t0 - .25) * SR): int((t0 + len(w) / SR + .35) * SR)] = .42
k = int(.3 * SR); duck = np.convolve(duck, np.ones(k) / k, 'same')[: len(buf)]
fade = np.clip((DUR - np.arange(len(buf)) / SR) / 1.8, 0, 1)[:, None]
mix = (music * .8 * duck[:, None] + buf) * fade + voice
mix = np.stack([limit(mix[:, c].astype(np.float64), .92) for c in range(2)], 1).astype(np.float32)
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True); sf.write(os.path.join(HERE, 'out', 'mix.wav'), mix, SR)
print('mix', len(mix) / SR, 's peak', float(np.abs(mix).max()))
