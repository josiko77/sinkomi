# Mezcla de la Escena 1: partitura (samples), foley, voz con compresión y ducking -> out/mix.wav
import sys, os, json; sys.path.insert(0, os.environ.get('LIB', '/root/lemo-opuscar'))
import numpy as np, soundfile as sf
from scipy.signal import sosfilt, butter
from core.audio import sampler as S
from core.audio.sfx import SR, add, bp, lp, hp, noise, brown, compress, limit, t_
S.seed(7)
HERE = os.path.dirname(os.path.abspath(__file__)); DUR = 57.0
VOICE = dict(l1=1.6, l2=17.6, l3=30.6, l4=45.4)
rng = np.random.default_rng(11)

# ---------- partitura (re menor -> re mayor al final) ----------
ev = []
def E(t, inst, p, d, v, pan=0, g=1): ev.append((t, inst, p, d, v, pan, g))
E(0, 'contrabass', 'D1', 17, .50, 0, .9); E(0, 'cellos', 'D2', 17, .42, -.2); E(1.5, 'violas', 'A2', 15, .30, .2)
for i, (t, p) in enumerate([(3.0, 'D4'), (6.4, 'F4'), (9.8, 'A4'), (13.2, 'D5'), (15.4, 'C5')]): E(t, 'harp', p, 3.0, .38 - .03 * i, -.3 + .15 * i, .8)
E(17, 'contrabass', 'Bb0', 14, .50, 0, .9); E(17, 'cellos', 'Bb1', 14, .42, -.2); E(18, 'violas', 'F3', 12, .34, .2); E(19, 'violins', 'D4', 11, .26, .3)
for i, (t, p) in enumerate([(19.5, 'A5'), (22.0, 'F5'), (24.6, 'D5'), (27.0, 'C5'), (28.6, 'A4')]): E(t, 'harp', p, 3.0, .34, .35 - .12 * i, .7)
E(30.4, 'contrabass', 'G1', 14.4, .50, 0, .9)
for t, p in [(30.4, 'G2'), (34.0, 'A2'), (38.0, 'Bb2'), (42.0, 'A2')]: E(t, 'cellos', p, 4.6, .42, -.15)
E(31, 'violas', 'D3', 13, .30, .25); E(34, 'violins', 'Bb3', 9, .22, .3)
for i, (t, p) in enumerate([(32.5, 'D4'), (35.5, 'F4'), (37.0, 'G4'), (40.0, 'F4'), (42.5, 'D4')]): E(t, 'piano', p, 2.5, .30, .2, .6)
E(45.0, 'contrabass', 'D1', 12, .55, 0, .9); E(45.0, 'cellos', 'D2', 12, .46, -.2); E(45.2, 'cellos', 'A2', 11.8, .40, .2); E(45.4, 'violas', 'F#3', 11.6, .36, 0)
E(46.0, 'violins', 'A4', 11, .30, .3); E(46.2, 'violins', 'F#4', 10.8, .28, -.3)
for i, (t, p) in enumerate([(46.2, 'D5'), (47.4, 'F#5'), (48.6, 'A5'), (50.0, 'D6')]): E(t, 'harp', p, 4.0, .40 - .04 * i, -.2 + .2 * i, .8)
music = S.render(ev, dur=DUR + 6, master=False)
music = S.room(music, size=.55, mix=.22)[: int(DUR * SR)]

# ---------- foley ----------
buf = np.zeros((int(DUR * SR), 2), np.float32)
# habitación: murmullo grave y crepitar de vela
bed = lp(brown(DUR), 220) * .018; add(buf, bed, 0, 1, 0)
for t in np.sort(rng.uniform(.5, DUR - .5, 70)):
    c = bp(noise(.02), 2000, 7000); c = c * np.hanning(len(c)) * rng.uniform(.01, .05); add(buf, c, float(t), 1, float(rng.uniform(-.3, .3)))
# pluma sobre el papel (plano C)
tq = 31.0
while tq < 44.2:
    n = int(rng.integers(3, 7))
    for k in range(n):
        d = float(rng.uniform(.07, .16)); s = bp(noise(d), 2500, 9000); s = s * np.hanning(len(s)) * rng.uniform(.03, .07); add(buf, s, tq + k * .12, 1, .3)
    tq += float(rng.uniform(1.0, 1.8))
# barridos de espátula en las transiciones
for t0 in (17.4, 30.2, 45.0, 46.0):
    d = 1.0; a1 = bp(noise(d), 500, 5500); a2 = bp(noise(d), 120, 400); env = np.sin(np.linspace(0, np.pi, len(a1))) ** 2
    add(buf, a1 * env * .06 + a2 * env * .04, t0, 1, 0)

# ---------- voz ----------
voice = np.zeros((int(DUR * SR), 2), np.float32); duck = np.ones(int(DUR * SR))
for k, t0 in VOICE.items():
    w, sr = sf.read(os.path.join(HERE, 'voz', k + '.wav')); w = w if w.ndim == 1 else w.mean(1)
    if sr != SR:
        import soxr; w = soxr.resample(w, sr, SR)
    w = hp(w.astype(np.float64), 80, 2); w = compress(w, thr=.2, ratio=3.0); w = w / (np.sqrt(np.mean(w ** 2)) + 1e-9) * .105
    add(voice, w, t0, 1, 0)
    a, b = int((t0 - .25) * SR), int((t0 + len(w) / SR + .35) * SR); duck[a:b] = .42
k = int(.3 * SR); duck = np.convolve(duck, np.ones(k) / k, 'same')[: len(buf)]
mx = (music * .8 * duck[:, None] + buf * 1.0).astype(np.float32)
mix = mx + voice
mix = limit(mix.astype(np.float64), .92) if mix.ndim == 1 else np.stack([limit(mix[:, c].astype(np.float64), .92) for c in range(2)], 1)
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
sf.write(os.path.join(HERE, 'out', 'mix.wav'), mix.astype(np.float32), SR)
print('mix', mix.shape[0] / SR, 's', 'peak', float(np.abs(mix).max()))
print(S.credits(sorted({e[1] for e in ev})))
