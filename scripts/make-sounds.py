"""Renders every sound effect into one file: assets/sfx/sfx.mp3 + sfx.json (name -> [start, length] in seconds).

One download, one decode. Run after changing a sound:  python scripts/make-sounds.py   (needs numpy, scipy, soundfile)
All sounds are original, designed here: layered noise, bubbles, plucks and formant "voices" with a tiled-bathroom echo.
"""
import json
import numpy as np
import soundfile as sf
from scipy.signal import fftconvolve, istft, stft

SR = 44100
BEAT = 60 / 112  # config/bosses.ts: bpm
rng = np.random.default_rng(7)


def T(d):
    return np.arange(int(d * SR)) / SR


def curve(a, b, n):
    """Exponential glide from a to b."""
    return a * (b / a) ** np.linspace(0, 1, n)


def env(t, attack, decay):
    return np.minimum(1, t / max(attack, 1e-4)) * np.exp(-np.maximum(0, t - attack) / decay)


def fade(x, ms=6):
    n = min(len(x), int(ms / 1000 * SR))
    x = x.copy()
    x[-n:] *= np.linspace(1, 0, n)
    return x


def mix(*parts):
    """parts: signal or (delay in seconds, signal)."""
    parts = [p if isinstance(p, tuple) else (0, p) for p in parts]
    out = np.zeros(max(int(d * SR) + len(s) for d, s in parts))
    for d, s in parts:
        i = int(d * SR)
        out[i:i + len(s)] += s
    return out


def noise(d, f0, f1, width=1.0, attack=0.002, decay=None):
    """Noise around a frequency gliding f0 -> f1; width in octaves."""
    n = int(d * SR)
    f, t, z = stft(rng.standard_normal(n + 1024), SR, nperseg=512)
    fc = f0 * (f1 / f0) ** np.clip(t / d, 0, 1)
    z *= np.exp(-0.5 * (np.log2(np.maximum(f, 30)[:, None] / fc[None]) / (width / 2)) ** 2)
    x = istft(z, SR, nperseg=512)[1][:n]
    return x / (np.abs(x).max() + 1e-9) * env(T(d), attack, decay or d / 4)[:n]


def tone(d, f0, f1, harm=(1,), attack=0.003, decay=None, vib=0.0, bend=1.0):
    n = int(d * SR)
    t = T(d)
    f = f0 * (f1 / f0) ** (np.linspace(0, 1, n) ** bend) * (1 + vib * np.sin(2 * np.pi * 5.5 * t) * np.minimum(1, t / 0.25))
    ph = 2 * np.pi * np.cumsum(f) / SR
    x = sum(a * np.sin((i + 1) * ph) * (f * (i + 1) < SR / 2.2) for i, a in enumerate(harm))
    return x / sum(harm) * env(t, attack, decay or d / 3)[:n]


FORMANTS = {'a': (800, 1150, 2900), 'o': (450, 800, 2830), 'i': (300, 2200, 3000), 'e': (500, 1800, 2600)}


def voice(d, f0, f1, vowel='a', vib=0.02, attack=0.03, decay=None, nasal=0.0):
    """A sung vowel: harmonics weighted by the formants of the vowel."""
    n = int(d * SR)
    t = T(d)
    f = curve(f0, f1, n) * (1 + vib * np.sin(2 * np.pi * 5.8 * t) * np.minimum(1, t / 0.2))
    ph = 2 * np.pi * np.cumsum(f) / SR
    x = np.zeros(n)
    for k in range(1, 40):
        fk = f0 * k
        if fk > 9000:
            break
        w = sum(a * np.exp(-((fk - F) / (90 + F * 0.09)) ** 2) for F, a in zip(FORMANTS[vowel], (1, 0.6, 0.3)))
        x += (w + 0.05 + nasal / (1 + k / 6)) / k ** 0.4 * np.sin(k * ph)
    rel = np.minimum(1, (d - t) / 0.06)
    return x / np.abs(x).max() * np.minimum(1, t / attack) * rel * np.exp(-t / (decay or 9))


def bubbles(d, count, lo, hi, front=1.0):
    """Water: many tiny rising blips. front > 1 crowds them to the start."""
    out = np.zeros(int((d + 0.15) * SR))
    for _ in range(count):
        f = lo * (hi / lo) ** rng.random()
        L = 0.02 + 14 / f
        b = tone(L, f, f * (1.2 + rng.random() * 0.7), decay=L / 4) * (0.3 + 0.7 * rng.random())
        i = int(d * rng.random() ** front * SR)
        out[i:i + len(b)] += b[:len(out) - i]
    return out / (np.abs(out).max() + 1e-9)


def room(x, wet=0.18, d=0.35):
    """Tiled bathroom."""
    n = int(d * SR)
    ir = rng.standard_normal(n) * np.exp(-np.arange(n) / SR / (d / 5))
    ir[:int(0.006 * SR)] = 0
    w = fftconvolve(np.concatenate([x, np.zeros(n)]), ir)[:len(x) + n]
    return np.concatenate([x, np.zeros(n)]) + w / (np.abs(w).max() + 1e-9) * np.abs(x).max() * wet


def pluck(d, f, bright=0.5):
    """Toy marimba / glockenspiel."""
    return mix(tone(d, f, f, decay=d / 3.5), bright * 0.5 * tone(d * 0.5, f * 4, f * 4, decay=d / 12), bright * 0.3 * tone(0.06, f * 9.2, f * 9.2, decay=0.012), 0.15 * noise(0.02, 3000, 2000, 2))


def brass(d, f):
    return tone(d, f * 0.97, f, (1, 0.8, 0.65, 0.45, 0.3, 0.2, 0.12), attack=0.02, decay=d, vib=0.004, bend=0.15) * np.minimum(1, (d - T(d)) / 0.05)


def tune(notes, step, make):
    return mix(*[(i * step, make(f)) for i, f in enumerate(notes) if f])


S = {}  # name -> (signal, loudness 0..1)


def add(name, x, level=0.7):
    S[name] = (x, level)


# ---- hits
for i in range(3):
    k = 1 + (i - 1) * 0.12
    add(f'slap{i + 1}', room(mix(noise(0.05, 3200 * k, 1500, 2.2, 0.0005, 0.010), 0.8 * noise(0.11, 1300 * k, 600, 1.4, 0.001, 0.028), 0.7 * tone(0.12, 230 * k, 85, decay=0.035), (0.012, 0.5 * noise(0.04, 2600, 1800, 1.6, 0.0005, 0.008))), 0.22, 0.22), 0.72)
add('shove', room(mix(tone(0.3, 170, 42, (1, 0.3), decay=0.09), 0.8 * noise(0.16, 900, 250, 1.8, 0.001, 0.05), 0.5 * noise(0.04, 3500, 2000, 2, 0.0005, 0.008), (0.03, 0.3 * tone(0.2, 300, 140, (1, 0.5), decay=0.05))), 0.2), 0.9)
add('crit', room(mix(noise(0.05, 5000, 3000, 2, 0.0005, 0.01), tone(0.18, 200, 60, decay=0.05), (0.01, 0.6 * pluck(0.4, 1568, 1)), (0.06, 0.6 * pluck(0.45, 2093, 1))), 0.25), 0.8)
add('swing', noise(0.16, 700, 2600, 1.1, 0.05, 0.04), 0.3)
add('dash', mix(noise(0.3, 500, 3400, 1.0, 0.07, 0.09), 0.3 * noise(0.2, 5000, 8000, 1.2, 0.05, 0.05)), 0.45)
add('thud', room(mix(tone(0.25, 120, 45, decay=0.07), 0.5 * noise(0.1, 400, 150, 1.6, 0.001, 0.03)), 0.2), 0.75)
add('clank', room(sum(a * tone(0.45, f, f * 0.998, decay=dc)[:int(0.45 * SR)] for f, a, dc in ((1130, 1, 0.1), (1790, 0.7, 0.08), (2710, 0.6, 0.05), (3985, 0.4, 0.03))), 0.3), 0.55)
add('crash', room(mix(noise(0.3, 2500, 900, 2.6, 0.001, 0.08), 0.8 * tone(0.3, 160, 50, decay=0.09), *[(0.03 + 0.05 * i + 0.03 * rng.random(), (0.6 - i * 0.07) * tone(0.12, f, f * 0.97, (1, 0, 0.5), decay=0.03)) for i, f in enumerate((900, 1400, 700, 1900, 1100, 1600))]), 0.3), 0.85)

# ---- paper
add('paperThrow', mix(*[(i * 0.011, (0.5 + 0.5 * rng.random()) * noise(0.02, 3500 + 250 * i, 5000, 1.6, 0.001, 0.006)) for i in range(9)], (0.08, 0.7 * noise(0.3, 1500, 4200, 0.7, 0.1, 0.08))), 0.5)
add('crumple', mix(*[(0.2 * rng.random() ** 1.4, (0.3 + 0.7 * rng.random()) * noise(0.025, 2500 + 3500 * rng.random(), 3000, 1.8, 0.0008, 0.005)) for _ in range(26)]), 0.45)

# ---- cartoon
t = T(0.45)
add('boing', mix(np.sin(2 * np.pi * np.cumsum(190 * (1 + 0.9 * t / 0.45) * (1 + 0.35 * np.sin(2 * np.pi * 17 * t) * np.exp(-t * 5))) / SR) * env(t, 0.004, 0.13), 0.3 * tone(0.3, 420, 900, (1, 0.4), decay=0.08)), 0.55)
add('pop', mix(tone(0.09, 340, 1150, decay=0.025), 0.3 * noise(0.02, 2500, 3500, 2, 0.0005, 0.005)), 0.5)
add('plop', room(mix(tone(0.12, 620, 240, decay=0.03), (0.07, 0.8 * tone(0.09, 300, 760, decay=0.025))), 0.2), 0.5)
add('squeak', mix(tone(0.13, 950, 1700, (1, 0.5, 0.25), attack=0.012, decay=0.06), (0.1, 0.7 * tone(0.1, 1600, 1150, (1, 0.5, 0.25), attack=0.01, decay=0.04))), 0.4)
quack = lambda f, d: voice(d, f * 1.12, f * 0.82, 'e', 0, 0.008, 0.12, nasal=1.2)
add('quack', room(mix(quack(330, 0.15), (0.17, 0.75 * quack(300, 0.13))), 0.15), 0.5)
add('whistle', tone(0.85, 1900, 330, (1, 0.12), attack=0.03, decay=0.7, vib=0.012, bend=1.3) * np.minimum(1, (0.85 - T(0.85)) / 0.1), 0.35)
add('fire', mix(noise(0.7, 500, 1500, 2.2, 0.08, 0.25), *[(0.6 * rng.random(), 0.7 * noise(0.012, 3000 + 3000 * rng.random(), 2500, 2, 0.0004, 0.003)) for _ in range(22)]), 0.45)
add('click', mix(tone(0.06, 520, 780, decay=0.018), 0.3 * noise(0.012, 2500, 2000, 2, 0.0004, 0.003)), 0.4)

# ---- water
add('splash', room(mix(noise(0.55, 1800, 500, 2.6, 0.008, 0.13), 0.7 * tone(0.2, 170, 60, decay=0.05), (0.05, 0.6 * bubbles(0.6, 46, 500, 2600, 1.8))), 0.25), 0.7)
add('spit', mix(noise(0.12, 900, 2600, 1.3, 0.02, 0.04), 0.7 * tone(0.13, 260, 900, decay=0.05), (0.06, 0.4 * bubbles(0.12, 8, 900, 2400))), 0.5)


def gurgle(d, deep=1.0):
    t = T(d)
    swirl = noise(d, 900 * deep, 220 * deep, 1.7, 0.05, d / 2.2) * (0.65 + 0.35 * np.sin(2 * np.pi * np.cumsum(np.linspace(5, 13, len(t))) / SR))
    return mix(swirl, 0.75 * bubbles(d, int(70 * d), 160 * deep, 900 * deep), (d * 0.72, 0.6 * voice(0.28, 95, 60, 'o', 0, 0.02, 0.15)))


# A tiny opera singer celebrates every flush; a bigger combo sings higher, then in harmony.
for i, semi in enumerate((0, 2, 4, 7, 12)):
    f = 440 * 2 ** (semi / 12)
    choir = [(0.12, (0.42 if i < 4 else 0.5) * voice(0.95, f * 0.94, f, 'a', 0.022, 0.05, 0.9))]
    if i >= 2:
        choir.append((0.16, 0.28 * voice(0.9, f * 0.75, f * 0.75, 'o', 0.018, 0.06, 0.9)))
    if i >= 3:
        choir.append((0.2, 0.22 * voice(0.85, f * 1.25, f * 1.25, 'a', 0.022, 0.06, 0.8)))
    add(f'flush{i + 1}', room(mix(gurgle(1.35), *choir), 0.25, 0.45), 0.8)
add('ult', room(mix(sum(tone(0.2, f, f, decay=0.04) for f in (900, 1480, 2300)) / 3, (0.12, noise(2.2, 180, 1500, 2.4, 0.9, 0.9)), (0.12, 0.8 * tone(2.1, 38, 95, (1, 0.6, 0.3), attack=0.7, decay=1.1)), (0.3, 0.7 * bubbles(1.9, 190, 140, 1100, 0.7))), 0.25, 0.5), 0.95)

# ---- tunes
C = 523.25
n = lambda s: C * 2 ** (s / 12)
add('ultReady', room(tune([n(0), n(7), n(12), n(19)], 0.07, lambda f: pluck(0.5, f, 1)), 0.25), 0.55)
add('upgrade', room(tune([n(4), n(9), n(16)], 0.065, lambda f: pluck(0.45, f, 0.9)), 0.2), 0.5)
add('star', room(mix(pluck(0.7, n(12), 1), 0.4 * pluck(0.6, n(19), 1)), 0.3), 0.55)
add('event', room(mix(tune([n(-12), n(-5), n(0)], 0.09, lambda f: brass(0.13, f)), (0.27, 0.6 * brass(0.4, n(4))), (0.27, 0.6 * brass(0.4, n(0)))), 0.25), 0.6)
add('win', room(mix(tune([n(-5), n(0), n(4), n(7), 0, n(4)], 0.105, lambda f: brass(0.12, f)), *[(0.64, 0.5 * brass(0.75, n(s))) for s in (0, 4, 7, 12)], *[(0.64 + 0.06 * i, 0.4 * pluck(0.5, n(12 + s), 1)) for i, s in enumerate((0, 4, 7, 12))]), 0.25), 0.75)
add('fanfare', room(mix(tune([n(-5), n(-5), n(-5), n(0)], 0.12, lambda f: brass(0.11, f)), *[(0.5, 0.5 * brass(1.2, n(s))) for s in (-5, 0, 4, 7)], *[(0.5 + 0.07 * i, 0.4 * pluck(0.6, n(s), 1)) for i, s in enumerate((12, 16, 19, 24, 19, 24))], (0.5, 0.4 * noise(0.9, 7000, 6000, 1.6, 0.002, 0.3))), 0.3, 0.5), 0.8)
wah = lambda f, d: brass(d, f) * (0.55 + 0.45 * np.sin(2 * np.pi * 6 * T(d)))
add('lose', room(mix(wah(n(-10), 0.27), (0.29, wah(n(-11), 0.27)), (0.58, wah(n(-12), 0.27)), (0.87, tone(0.9, n(-13), n(-15), (1, 0.8, 0.6, 0.4, 0.25), 0.02, 0.6, vib=0.03)), (1.5, 0.5 * bubbles(0.35, 9, 250, 700))), 0.2), 0.65)

# ---- Shkibidon
add('bossHonk', room(mix(tone(0.2, 247, 240, (1, 0.9, 0.8, 0.6, 0.5, 0.35), 0.01, 0.6), 0.8 * tone(0.2, 311, 305, (1, 0.9, 0.7, 0.5), 0.01, 0.6), (0.26, tone(0.42, 247, 225, (1, 0.9, 0.8, 0.6, 0.5, 0.35), 0.01, 0.5)), (0.26, 0.8 * tone(0.42, 311, 285, (1, 0.9, 0.7, 0.5), 0.01, 0.5))), 0.2), 0.7)
t = T(1.4)
add('laserCharge', tone(1.4, 160, 1500, (1, 0.4, 0.5, 0.2), attack=0.6, decay=2, bend=1.4) * (0.6 + 0.4 * np.sin(2 * np.pi * np.cumsum(np.linspace(8, 38, len(t))) / SR)) * np.minimum(1, (1.4 - t) / 0.02), 0.4)
add('laserFire', room(mix(noise(0.9, 2600, 700, 1.6, 0.004, 0.35), 0.8 * tone(0.9, 1500, 180, (1, 0.6, 0.5, 0.3), 0.003, 0.35, vib=0.05, bend=0.5), tone(0.3, 140, 45, decay=0.09)), 0.2), 0.7)
add('soundWave', room(mix(tone(0.5, 130, 38, (1, 0.4), decay=0.15), 0.35 * voice(0.3, 180, 90, 'o', 0, 0.01, 0.12, nasal=0.6), 0.3 * noise(0.1, 1200, 400, 1.6, 0.001, 0.03)), 0.25), 0.9)
# His song, one clip per beat, so it can never drift from the attacks. Original tune, written for this game.
VOICE = [0, 0, 7, 5, 3, 3, 5, None, 0, 0, 7, 10, 8, 7, 5, None, 3, 3, 5, 7, 5, 3, 0, None, -2, 0, 3, 0, -2, -5, 0, None]
BASS = [0, 0, 5, 5, 3, 3, -2, -2]
for i, v in enumerate(VOICE):
    b = 55 * 2 ** (BASS[(i // 2) % 8] / 12)
    parts = [0.9 * tone(0.22, 150, 44, decay=0.07), 0.25 * noise(0.015, 3000, 2000, 2, 0.0005, 0.004),
             0.5 * tone(BEAT * 0.42, b * 2, b * 2, (1, 0.7, 0.4, 0.25), 0.005, 0.16),
             (BEAT / 2, 0.45 * tone(BEAT * 0.4, b * 4, b * 4, (1, 0.7, 0.4), 0.005, 0.1)),
             (BEAT / 2, 0.22 * noise(0.06, 9000, 9000, 1.2, 0.0006, 0.014))]
    if i % 2:
        parts.append(0.5 * noise(0.13, 1900, 1500, 2.2, 0.0008, 0.035))
    if v is not None:
        f = 220 * 2 ** (v / 12)
        parts.append(0.55 * voice(BEAT * 0.8, f * 0.86, f, 'aeoa'[i % 4], 0.012, 0.015, 0.5, nasal=0.7))
        if i % 8 == 6:
            parts.append((BEAT * 0.5, 0.35 * voice(BEAT * 0.45, f * 1.6, f * 1.3, 'i', 0, 0.01, 0.2, nasal=0.7)))
    else:
        parts += [(0, 0.35 * voice(0.12, 330, 420, 'i', 0, 0.01, 0.1, nasal=1)), (BEAT / 2, 0.35 * voice(0.12, 420, 330, 'o', 0, 0.01, 0.1, nasal=1))]
    add(f'beat{i}', fade(mix(*parts), 10), 0.62)

# ---- newcomers (added last: the clips above come out the same as before)
ding = lambda d: (tone(d, 2093, 2093, (1, 0.1, 0.35, 0.05, 0.2), 0.001, d / 3) + 0.6 * tone(d, 2637, 2637, (1, 0, 0.3), 0.001, d / 4))
add('toast', mix(0.5 * noise(0.05, 1800, 900, 1.8, 0.001, 0.012), 0.6 * tone(0.16, 280, 760, (1, 0.5, 0.2), 0.002, 0.06), (0.02, 0.35 * ding(0.35))), 0.5)
add('crunch', mix(*[(0.012 * i + 0.01 * rng.random(), (1 - i / 14) * noise(0.03, 1500 + 2500 * rng.random(), 1200, 2, 0.0005, 0.008)) for i in range(13)]), 0.45)
t = T(1.7)
add('suck', mix(noise(1.7, 500, 1700, 1.8, 0.25, 1.2) * (0.8 + 0.2 * np.sin(2 * np.pi * 31 * t)), 0.4 * tone(1.7, 110, 260, (1, 0.6, 0.4, 0.3), 0.3, 1.5)) * np.minimum(1, (1.7 - t) / 0.25), 0.4)
add('jelly', mix(tone(0.42, 150, 330, (1, 0.35), 0.004, 0.16, vib=0.16), 0.4 * bubbles(0.3, 8, 260, 800)), 0.55)
add('poof', room(mix(noise(0.32, 700, 3000, 1.8, 0.004, 0.08), 0.45 * tone(0.25, 900, 2200, (1, 0.2), 0.004, 0.06)), 0.2), 0.5)
add('prick', mix(0.5 * noise(0.02, 5000, 4000, 2, 0.0004, 0.005), (0.01, voice(0.2, 520, 900, 'i', 0.02, 0.006, 0.09, nasal=0.4))), 0.45)
add('countdown', mix(*[(at, 0.8 * tone(0.07, 1760, 1760, (1, 0.3, 0.3), 0.002, 0.04)) for at in (0, 0.3, 0.57, 0.79, 0.96, 1.08, 1.17, 1.24)]), 0.4)
add('boom', room(mix(ding(0.8), (0.02, tone(0.6, 120, 32, (1, 0.5), 0.002, 0.18)), (0.02, 0.8 * noise(0.7, 1400, 250, 2.4, 0.002, 0.17))), 0.25), 0.85)
add('splat', room(mix(noise(0.25, 1300, 400, 2.2, 0.002, 0.05), 0.8 * tone(0.18, 240, 70, decay=0.05), (0.04, 0.6 * bubbles(0.35, 22, 250, 1300))), 0.15), 0.65)

# ---- later bosses
add('rocket', mix(noise(0.55, 700, 2600, 1.8, 0.02, 0.22), 0.4 * tone(0.5, 240, 900, (1, 0.5, 0.3), 0.01, 0.25)), 0.45)
add('slam', room(mix(tone(0.5, 110, 30, (1, 0.5), 0.002, 0.16), 0.7 * noise(0.3, 700, 200, 2.2, 0.001, 0.07), (0.03, 0.4 * sum(tone(0.3, f, f, decay=0.06) for f in (620, 1130, 1840)) / 3)), 0.25), 0.9)
aria = [(0.0, 0.5, 349.2, 392.0, 'o'), (0.45, 0.6, 440.0, 523.3, 'a'), (1.0, 3.1, 523.3, 698.5, 'a')]
add('aria', room(mix(*[(at, 0.7 * voice(d, f0, f1, v, 0.028, 0.06, d)) for at, d, f0, f1, v in aria], (1.0, 0.3 * voice(3.1, 440, 440, 'o', 0.024, 0.1, 3))), 0.35, 0.6), 0.6)
add('boo', room(mix(voice(0.6, 330, 150, 'o', 0.03, 0.01, 0.3, nasal=0.3), 0.35 * noise(0.5, 1500, 500, 1.6, 0.01, 0.15)), 0.4, 0.6), 0.75)
add('baby', mix(voice(0.16, 620, 780, 'a', 0.02, 0.01, 0.1, nasal=0.6), (0.17, voice(0.28, 700, 480, 'a', 0.04, 0.01, 0.16, nasal=0.6))), 0.5)
add('stage', room(mix(*[(0.16 * i, 0.6 * brass(0.2 if i < 3 else 0.9, n(s))) for i, s in enumerate((-12, -9, -6, -4))], (0.48, 0.5 * brass(0.9, n(-12))), (0.48, tone(0.8, 90, 40, decay=0.3))), 0.3), 0.75)

# ---- elites
add('foil', mix(0.6 * sum(tone(0.12, f, f * 0.98, decay=0.025) for f in (2100, 3370, 4900)) / 3, *[(0.09 * rng.random(), (0.3 + 0.7 * rng.random()) * noise(0.014, 4500 + 3500 * rng.random(), 5000, 1.6, 0.0005, 0.004)) for _ in range(14)]), 0.45)
add('foilTear', mix(*[(0.012 * i + 0.008 * rng.random(), (0.4 + 0.6 * rng.random()) * noise(0.022, 3000 + 130 * i + 1500 * rng.random(), 5200, 1.7, 0.0005, 0.006)) for i in range(30)], (0.02, 0.5 * noise(0.35, 2600, 5200, 1.2, 0.03, 0.14))), 0.55)
add('ghost', room(mix(tone(0.55, 520, 880, (1, 0.25), attack=0.12, decay=0.3, vib=0.03), 0.3 * noise(0.45, 1500, 3200, 0.8, 0.12, 0.2)), 0.4, 0.5), 0.3)
add('fuse', mix(noise(1.35, 5200, 6800, 1.5, 0.02, 1.4) * 0.6, *[(1.3 * rng.random(), 0.8 * noise(0.012, 4000 + 2500 * rng.random(), 3500, 2, 0.0004, 0.003)) for _ in range(34)], 0.35 * tone(1.35, 420, 1250, (1, 0.2), attack=0.5, decay=2)), 0.35)
add('kiss', mix(0.6 * noise(0.03, 2600, 1500, 1.4, 0.004, 0.01), tone(0.13, 700, 1900, (1, 0.4), attack=0.02, decay=0.05), (0.14, 0.45 * pluck(0.35, n(16), 0.8)), (0.22, 0.45 * pluck(0.4, n(19), 0.8))), 0.45)

# ---- chests
add('chestShake', room(mix(*[(at, a * mix(tone(0.1, 210, 130, (1, 0.5), decay=0.03), 0.6 * noise(0.05, 1500, 900, 1.8, 0.0005, 0.012))) for at, a in ((0, 0.8), (0.11, 1), (0.24, 0.7), (0.36, 0.9))], *[(0.05 + 0.4 * rng.random(), 0.3 * tone(0.08, f, f, decay=0.02)) for f in (2100, 2650, 3300, 2400)]), 0.15), 0.6)
add('chestOpen', room(mix(tone(0.32, 190, 520, (1, 0.7, 0.5, 0.4), attack=0.05, decay=0.2, vib=0.06) * 0.5, (0.25, 0.7 * tone(0.2, 130, 50, decay=0.06)), *[(0.3 + 0.055 * i, 0.5 * pluck(0.6, n(s), 1)) for i, s in enumerate((0, 4, 7, 12, 16, 19, 24))], *[(0.7, 0.4 * brass(0.8, n(s))) for s in (0, 4, 7)]), 0.3, 0.5), 0.7)

# ---- one file. It opens with a click at MARK: players find it to cancel the delay mp3 decoders add.
MARK = 0.05
GAP = 0.08
out = [np.zeros(int(MARK * SR)), np.ones(40) * 0.9, np.zeros(int(0.15 * SR))]
index = {}
pos = sum(map(len, out))
for name, (x, level) in S.items():
    x = fade(x / np.abs(x).max() * level)
    loud = np.nonzero(np.abs(x) > 0.004)[0]
    x = fade(x[:loud[-1] + 1], 15)
    index[name] = [round(pos / SR, 4), round(len(x) / SR, 4)]
    x = np.concatenate([x, np.zeros(int(GAP * SR))])
    out.append(x)
    pos += len(x)
sf.write('assets/sfx/sfx.mp3', np.concatenate(out), SR, format='MP3', subtype='MPEG_LAYER_III', bitrate_mode='VARIABLE', compression_level=0.45)
json.dump({'mark': MARK, 'clips': index}, open('assets/sfx/sfx.json', 'w'), indent=1)

# Self-check: decoded clips are where the index says, loud enough and not clipped.
y, sr = sf.read('assets/sfx/sfx.mp3')
shift = np.nonzero(np.abs(y) > 0.3)[0][0] / sr - MARK
for name, (start, length) in index.items():
    a = y[int((start + shift) * sr):int((start + length + shift) * sr)]
    p, pre = np.abs(a).max(), np.abs(y[int((start + shift - 0.05) * sr):int((start + shift - 0.01) * sr)]).max()
    if p > 1.05 or p < 0.2 or pre > 0.05:
        print('CHECK', name, 'peak %.2f' % p, 'before %.3f' % pre)
print(f'{len(index)} clips, {pos / SR:.1f} s, decoder shift {shift * 1000:.1f} ms, rate {sr}')
