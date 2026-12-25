"""Measures a voice: how high it is, how large the speaker sounds, and how fast they talk."""
import numpy as np


def measure(wav, rate):
    """Median pitch in Hz, its 10-90% range in semitones, and the spectral centroid of the voiced parts (small speakers sit higher)."""
    wav = np.asarray(wav, dtype=np.float64).squeeze()
    size, hop = int(rate * 0.05), int(rate * 0.015)
    lo, hi = int(rate / 520), int(rate / 60)
    win = np.hanning(size)
    pitches, centres = [], []
    top = np.sqrt(np.mean(wav ** 2)) + 1e-9
    freqs = np.fft.rfftfreq(size * 2, 1 / rate)
    for a in range(0, len(wav) - size, hop):
        x = wav[a:a + size]
        if np.sqrt(np.mean(x ** 2)) < top * 0.5:
            continue
        x = (x - x.mean()) * win
        spec = np.abs(np.fft.rfft(x, size * 2)) ** 2
        r = np.fft.irfft(spec)[:size]
        w = np.fft.irfft(np.abs(np.fft.rfft(win, size * 2)) ** 2)[:size]
        n = r[lo:hi] / (r[0] + 1e-12) / (w[lo:hi] / w[0])
        best = n.max()
        if best < 0.6:
            continue
        # The first peak nearly as strong as the best one is the true period, not a multiple of it.
        peaks = np.where((n[1:-1] > n[:-2]) & (n[1:-1] >= n[2:]) & (n[1:-1] > best * 0.88))[0]
        k = peaks[0] + 1 if len(peaks) else int(n.argmax())
        pitches.append(rate / (lo + k))
        band = (freqs > 200) & (freqs < 5000)
        centres.append((freqs[band] * np.sqrt(spec[band])).sum() / np.sqrt(spec[band]).sum())
    if len(pitches) < 8:
        return 0.0, 0.0, 0.0
    p = np.array(pitches)
    return float(np.median(p)), float(12 * np.log2(np.percentile(p, 90) / np.percentile(p, 10))), float(np.median(centres))


def clarity(wav, rate):
    """How far the tone stands above the breath in a voice, in dB, and the share of the speech that has any tone. A whisper is near 0; a clear voice is 8 or more."""
    wav = np.asarray(wav, dtype=np.float64).squeeze()
    n, h = int(rate * 0.04), int(rate * 0.02)
    win = np.hanning(n)
    own = np.fft.irfft(np.abs(np.fft.rfft(win, 2 * n)) ** 2)
    a, b = int(rate / 400), int(rate / 75)
    frames = [wav[i:i + n] for i in range(0, len(wav) - n, h)]
    if not frames: return 0.0, 0.0
    loud = np.array([np.sqrt(np.mean(x ** 2)) for x in frames])
    tone = []
    for x, e in zip(frames, loud):
        if e < loud.max() * 0.12: continue
        r = np.fft.irfft(np.abs(np.fft.rfft(x * win, 2 * n)) ** 2)
        tone.append(min(0.999, ((r[a:b] / (r[0] + 1e-12)) / (own[a:b] / own[0])).max()))
    tone = np.array(tone)
    voiced = tone[tone > 0.45]
    return (float(np.median(10 * np.log10(voiced / (1 - voiced)))) if len(voiced) else 0.0), len(voiced) / max(1, len(tone))
