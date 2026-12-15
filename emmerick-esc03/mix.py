# Mezcla de la Escena 3: re dórico melancólico, órgano real en la iglesia, puerta que se cierra, monedas
import sys, os; sys.path.insert(0, os.environ.get('LIB', '/root/lemo-opuscar'))
import numpy as np, soundfile as sf, soxr
from core.audio import sampler as S
from core.audio.sfx import SR, add, bp, lp, hp, noise, brown, compress, limit, thump, creak, ding
S.seed(13)
HERE = os.path.dirname(os.path.abspath(__file__)); DUR = 44.0
VOICE = dict(l1=1.5, l2=12.5, l3=28.8)
rng = np.random.default_rng(21)
ev = []
def E(t, inst, p, d, v, pan=0, g=1): ev.append((t, inst, p, d, v, pan, g))
E(0, 'contrabass', 'D1', 12.3, .45, 0, .9); E(0.4, 'cellos', 'D2', 11.5, .38, -.2); E(1.5, 'violas', 'A2', 10, .26, .2)
for t, p, d in [(2.5, 'A4', 3.0), (6.0, 'F4', 3.2), (9.4, 'E4', 3.0)]: E(t, 'flute', p, d, .32, .15, .8)
for i, p in enumerate(['D3', 'F3', 'A3', 'D4', 'A3', 'F3'] * 2): E(1.0 + i * 1.0, 'harp', p, 2.0, .28, -.3 + .1 * (i % 6), .7)
E(12.3, 'contrabass', 'Bb0', 12, .42, 0, .9); E(12.3, 'cellos', 'Bb1', 11.5, .36, -.2); E(13, 'violas', 'F3', 10, .24, .2)
for t, p in [(13.0, 'D4'), (14.4, 'F4'), (15.8, 'A4'), (17.0, 'G4')]: E(t, 'harp', p, 2.4, .30, .2, .75)
for t, p, d in [(18.0, 'D3', 6.5), (18.0, 'A3', 6.5), (18.0, 'F4', 6.5)]: E(t, 'organ_soft', p, d, .42, 0, .9)
for t, ch in [(20.4, ['C3', 'G3', 'E4']), (22.4, ['Bb2', 'F3', 'D4'])]:
    for p in ch: E(t, 'organ_soft', p, 3.0, .42, 0, .9)
E(24.5, 'cellos', 'G2', 5, .36, -.2); E(24.5, 'violas', 'D3', 5, .24, .2)
for t, p in [(25.0, 'B4'), (26.2, 'D5'), (27.4, 'G5')]: E(t, 'harp', p, 2.0, .34, .3, .75)
E(28.6, 'contrabass', 'F1', 15, .45, 0, .9); E(28.6, 'cellos', 'F2', 14.5, .40, -.2); E(29.4, 'violins', 'A3', 13, .26, .3); E(29.4, 'violas', 'C4', 13, .26, .2)
for t, p, d in [(30.0, 'C5', 3.0), (33.0, 'A4', 3.0), (36.0, 'F5', 3.4), (39.5, 'C5', 4.0)]: E(t, 'flute', p, d, .34, .2, .8)
for i, p in enumerate(['F3', 'A3', 'C4', 'F4', 'C4', 'A3'] * 2): E(29.0 + i * 1.2, 'harp', p, 2.0, .28, -.3 + .1 * (i % 6), .7)
music = S.render(ev, dur=DUR + 4, master=False)
music = S.room(music, size=.5, mix=.22)[: int(DUR * SR)]
buf = np.zeros((int(DUR * SR), 2), np.float32)
add(buf, lp(brown(DUR), 400) * .025, 0, 1, 0)
# la puerta se cierra (5.0 s): crujido + golpe seco + eco
add(buf, creak(.5) * .18, 4.5, 1, .3); add(buf, thump(1.0, 55) * .6, 5.15, 1, .3); add(buf, thump(.5, 90) * .25, 5.35, 1, .3)
# aguja y tela (plano de costura)
for t in np.arange(13.0, 18.0, .8):
    s = bp(noise(.12), 3000, 8000); s = s * np.hanning(len(s)) * .02; add(buf, s, float(t), 1, .3)
# monedas (24.5-27.5)
for t in [25.2, 25.5, 25.7, 26.0, 26.3, 26.5, 26.9]: add(buf, ding(.5) * rng.uniform(.05, .1), t, 1, float(rng.uniform(-.2, .2)))
for t0 in (5.0, 12.3, 18.0, 24.5, 28.6):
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
