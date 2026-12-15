# Mezcla de la Escena 2: partitura pastoral (sol mayor -> mi menor), pájaros, viento, voz con ducking
import sys, os; sys.path.insert(0, os.environ.get('LIB', '/root/lemo-opuscar'))
import numpy as np, soundfile as sf, soxr
from core.audio import sampler as S
from core.audio.sfx import SR, add, bp, lp, hp, noise, brown, compress, limit
S.seed(9)
HERE = os.path.dirname(os.path.abspath(__file__)); DUR = 45.0
VOICE = dict(l1=1.5, l2=19.5, l3=37.3)
rng = np.random.default_rng(5)
ev = []
def E(t, inst, p, d, v, pan=0, g=1): ev.append((t, inst, p, d, v, pan, g))
E(0, 'contrabass', 'G1', 19, .45, 0, .9); E(0.5, 'cellos', 'G2', 18, .38, -.2); E(2, 'violas', 'D3', 16, .26, .2)
arp = ['G3', 'B3', 'D4', 'G4', 'D4', 'B3']
for i in range(22): E(1.0 + i * 1.6, 'harp', arp[i % 6], 2.4, .30 + .04 * (i % 3 == 0), -.35 + .14 * (i % 6), .75)
for t, p, d in [(4.0, 'B4', 2.6), (6.8, 'D5', 2.4), (9.4, 'G5', 3.0), (13.0, 'F#5', 2.2), (15.5, 'E5', 2.6), (17.6, 'D5', 2.6)]: E(t, 'flute', p, d, .34, .15, .8)
E(18.8, 'contrabass', 'C1', 18, .45, 0, .9); E(18.8, 'cellos', 'C2', 17.5, .38, -.2); E(19.5, 'violins', 'E4', 16, .24, .3); E(19.5, 'violas', 'G3', 16, .26, .2)
for t, p, d in [(21.0, 'G5', 3.0), (24.4, 'E5', 2.8), (27.2, 'C6', 3.4), (31.0, 'B5', 2.8), (34.0, 'G5', 3.0)]: E(t, 'flute', p, d, .34, .15, .8)
arp2 = ['C4', 'E4', 'G4', 'C5', 'G4', 'E4']
for i in range(11): E(19.5 + i * 1.6, 'harp', arp2[i % 6], 2.4, .30, -.3 + .12 * (i % 6), .75)
E(36.3, 'contrabass', 'E1', 9, .45, 0, .9); E(36.3, 'cellos', 'E2', 8.7, .40, -.2); E(36.8, 'violins', 'B3', 8, .26, .3); E(37.0, 'violas', 'G3', 8, .26, .2)
E(38.0, 'flute', 'B5', 5.0, .32, .2, .8); E(42.0, 'harp', 'E5', 3.0, .30, .2, .8)
music = S.render(ev, dur=DUR + 4, master=False)
music = S.room(music, size=.45, mix=.2)[: int(DUR * SR)]
buf = np.zeros((int(DUR * SR), 2), np.float32)
add(buf, lp(brown(DUR), 500) * .03 * (1 + .5 * np.sin(np.linspace(0, 12, int(DUR * SR)))), 0, 1, 0)   # viento
for t in np.sort(rng.uniform(1, 35, 60)):   # pájaros del amanecer
    d = float(rng.uniform(.08, .2)); n = int(d * SR); f0 = rng.uniform(2800, 4200); f = f0 * (1 + rng.uniform(.2, .6) * np.linspace(0, 1, n) ** 1.5)
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.hanning(n) * rng.uniform(.004, .012); add(buf, s, float(t), 1, float(rng.uniform(-.7, .7)))
for t0 in (18.8, 36.3):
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
