# Look for voices that are not Jeff's in a lecture recording.
#
#   <venv>/bin/python -I check-student-voices.py <lecture16k.wav> <words.json>
#
# A transcript read by eye misses a quiet student, and sentence-level timestamps
# swallow every pause, so this works from word timestamps: every gap of more than
# 0.7 s between Jeff's words is measured, and the loudest are transcribed again on
# their own, amplified. Prints each one with what it holds. Jeff's own clipped
# words ("And", "So vote it") are expected; a sentence nobody said in the lecture
# is a student, and its [start, end] goes into the cuts file for assemble.py.
# Also lists every gap longer than 3 s, loud or not, and the gap after every
# question Jeff asked the room, since that is where an answer would be.
import sys, json, wave, numpy as np
from faster_whisper import WhisperModel

wav, wordsfile = sys.argv[1:3]
w = json.load(open(wordsfile))
wf = wave.open(wav)
a = np.frombuffer(wf.readframes(wf.getnframes()), dtype=np.int16).astype(np.float32) / 32768
sr = 16000
total = len(a) / sr

def peak_db(s, e):
    x = a[int(s * sr):int(e * sr)]; win = sr // 10
    if len(x) == 0: return -99.0
    if len(x) <= win: return float(20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9))
    return float(20 * np.log10(max(np.sqrt(np.mean(x[i:i + win] ** 2)) for i in range(0, len(x) - win + 1, win // 2)) + 1e-9))

gaps = [(0.0, w[0][0], '', w[0][2])]
gaps += [(w[i][1], w[i + 1][0], w[i][2], w[i + 1][2]) for i in range(len(w) - 1) if w[i + 1][0] - w[i][1] > 0.7]
gaps += [(w[-1][1], total, w[-1][2], '')]
speech = float(np.median([peak_db(s, e) for s, e, _, _ in w[::40]]))
scored = [(peak_db(s, e), s, e, p, n) for s, e, p, n in gaps]
print(f'{len(w)} words, {len(gaps)} gaps; median peak of Jeff\'s words {speech:.1f} dB')

pick = sorted(scored, reverse=True)[:12]
pick += [g for g in scored if g[2] - g[1] > 3 and g not in pick]
pick += [g for g in scored if g[3].strip().endswith('?') and g not in pick]
model = WhisperModel('small.en', device='cpu', compute_type='int8')
for db, s, e, p, n in sorted(pick, key=lambda g: g[1]):
    x = a[int(s * sr):int(e * sr)]
    pad = np.zeros(sr // 2, np.float32)
    segs, _ = model.transcribe(np.concatenate([pad, x * 3, pad]).clip(-1, 1), beam_size=5, vad_filter=False,
                               no_speech_threshold=0.95, condition_on_previous_text=False)
    heard = ' '.join(sg.text.strip() for sg in segs)
    print(f'{s:7.1f}-{e:7.1f} ({e - s:4.1f}s) peak {db:6.1f} dB  after "{p.strip()}"  heard: "{heard}"')
