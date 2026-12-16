"""Synthesizes all game sounds (original, royalty-free). Run: python3 tools/make_audio.py"""
import subprocess, wave
import numpy as np

SR = 44100
OUT = "assets/audio"

def note(freq, dur, vol=0.5, decay=6.0, bright=1.0):
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    env = np.exp(-decay * t) * np.minimum(1, t / 0.004)
    s = (np.sin(2*np.pi*freq*t) + 0.35*bright*np.sin(2*np.pi*freq*2*t)
         + 0.12*bright*np.sin(2*np.pi*freq*3.01*t))
    return vol * env * s

def place(buf, sig, at):
    i = int(at * SR)
    end = min(len(buf), i + len(sig))
    buf[i:end] += sig[:end - i]

def mix(length, events):
    buf = np.zeros(int(SR * length))
    for at, f, d, v, dec in events:
        place(buf, note(f, d, v, dec), at)
    return buf

def save(name, buf, peak=0.85):
    buf = buf / max(1e-9, np.max(np.abs(buf))) * peak
    with wave.open(f"{OUT}/{name}.wav", "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((buf * 32767).astype(np.int16).tobytes())

C5, D5, E5, G5, A5, B5 = 523.25, 587.33, 659.25, 783.99, 880.0, 987.77
C6, D6, E6, G6 = 1046.5, 1174.66, 1318.51, 1567.98

# tap: a soft pop
t = np.linspace(0, 0.08, int(SR*0.08), endpoint=False)
tap = np.sin(2*np.pi*(520 + 700*t/0.08)*t) * np.exp(-40*t)
save("tap", tap, 0.6)

# correct: rising bell arpeggio
save("correct", mix(0.7, [(0.0, C5, .35, .6, 7), (0.08, E5, .35, .6, 7),
                          (0.16, G5, .35, .6, 7), (0.24, C6, .45, .8, 5)]))
# combo: higher sparkle
save("combo", mix(0.8, [(0.0, G5, .3, .6, 8), (0.07, B5, .3, .6, 8), (0.14, D6, .3, .6, 8),
                        (0.21, G6, .5, .8, 5), (0.3, D6, .4, .4, 7), (0.38, G6, .4, .4, 7)]))
# wrong: gentle low "bonk"
t = np.linspace(0, 0.32, int(SR*0.32), endpoint=False)
f = 260 - 90*t/0.32
wrong = np.sin(2*np.pi*np.cumsum(f)/SR) * np.exp(-9*t) * 0.8 + 0.2*np.sin(2*np.pi*np.cumsum(f*2)/SR)*np.exp(-14*t)
save("wrong", wrong, 0.7)
# go: bright major chord
save("go", mix(0.7, [(0, C5, .6, .5, 4), (0, E5, .6, .5, 4), (0, G5, .6, .5, 4), (0, C6, .6, .6, 4)]))
# win: little fanfare
save("win", mix(1.6, [(0.0, C5, .3, .6, 5), (0.15, E5, .3, .6, 5), (0.3, G5, .3, .6, 5),
                      (0.45, C6, .4, .7, 4), (0.65, G5, .2, .5, 6), (0.8, C6, 0.9, .9, 2.5),
                      (0.8, E6, 0.9, .5, 2.5), (0.8, G6, 0.9, .4, 2.5)]))

# BGM: 16 bars @ 104 BPM, C pentatonic, marimba-like, bouncy bass
bpm = 104; beat = 60 / bpm; bars = 16; length = bars * 4 * beat
bgm = np.zeros(int(SR * (length + 1.5)))
pent = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25, 783.99]
rng = np.random.default_rng(7)
motif = [[4,5,4,2],[3,4,3,1],[2,3,4,3],[5,4,2,0],[4,5,6,5],[4,3,2,3],[1,2,3,4],[2,1,0,1]]
chords = [(130.81, 196.0), (110.0, 164.81), (87.31, 130.81), (98.0, 146.83)]
for bar in range(bars):
    t0 = bar * 4 * beat
    root, fifth = chords[(bar // 1) % 4]
    for b in range(4):
        place(bgm, note(root if b % 2 == 0 else fifth, beat*0.9, .5, 5, ), t0 + b*beat)
    m = motif[bar % 8]
    for k, idx in enumerate(m):
        f = pent[idx] * (2 if bar % 8 >= 4 and idx < 3 else 1)
        place(bgm, note(f, beat*1.2, .35, 4.5), t0 + k*beat + (0.0 if k % 2 == 0 else 0.0))
        if rng.random() < .5:
            place(bgm, note(f*2, beat*.5, .12, 9), t0 + k*beat + beat/2)
bgm = bgm[: int(SR * length)]
fade = int(SR*0.05)
bgm[:fade] *= np.linspace(0, 1, fade); bgm[-fade:] *= np.linspace(1, 0, fade)
save("bgm_raw", bgm, 0.8)
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", f"{OUT}/bgm_raw.wav", "-ac", "1",
                "-b:a", "56k", f"{OUT}/bgm.mp3"], check=True)
import os; os.remove(f"{OUT}/bgm_raw.wav")
