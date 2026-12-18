# Mezcla de la Escena 3: re dórico melancólico, órgano real en la iglesia, puerta que se cierra, monedas
import sys, os; sys.path.insert(0, os.environ.get('LIB', '/root/lemo-opuscar'))
import numpy as np, soundfile as sf, soxr
from core.audio import sampler as S
from core.audio.sfx import SR, add, bp, lp, hp, noise, brown, compress, limit, thump, creak, ding
S.seed(41)
HERE = os.path.dirname(os.path.abspath(__file__)); DUR = 42.0
VOICE = dict(l1=0.3, l2=10.85, l3=25.3, l4=37.6)
rng = np.random.default_rng(21)
ev = []
def E(t, inst, p, d, v, pan=0, g=1): ev.append((t, inst, p, d, v, pan, g))
DURN=42.0
E(0, 'contrabass', 'C1', DURN*0.5, .45, 0, .9); E(0.4, 'cellos', 'C2', DURN*0.5, .38, -.2); E(1.5, 'violas', 'G2', DURN*0.45, .26, .2)
for k,p in enumerate(['G4', 'E5', 'C5', 'D5']*4):
    t=2.5+k*DURN/16
    if t<DURN-3: E(t, 'flute', p, 3.0, .28, .15, .8)
for i, p in enumerate(['C2'.replace('2','3'), 'G2'.replace('2','3'), 'G4'.replace('5','4')]*10): E(1.0 + i * 1.1, 'harp', p, 2.0, .26, -.3 + .1 * (i % 6), .7)
E(DURN*0.5, 'contrabass', 'C1', DURN*0.5-1, .42, 0, .9); E(DURN*0.5, 'cellos', 'C2', DURN*0.5-1, .38, -.2); E(DURN*0.5+1, 'violins', 'C5', DURN*0.45, .22, .3)
music = S.render(ev, dur=DUR + 4, master=False)
music = S.room(music, size=.5, mix=.22)[: int(DUR * SR)]
buf = np.zeros((int(DUR * SR), 2), np.float32)
add(buf, lp(brown(DUR), 400) * .025, 0, 1, 0)
for t0 in (10.6, 24.9, 37.3):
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
