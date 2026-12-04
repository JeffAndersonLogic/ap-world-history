# Transcribe a lecture recording with sentence and word timestamps.
#
#   <venv>/bin/python -I transcribe.py <lecture16k.wav> <outdir> ["names to spell right"]
#
# Writes <outdir>/transcript.txt (one timed line per sentence, for reading),
# <outdir>/transcript.json (the same, for scripts) and <outdir>/words.json
# ([start, end, word, probability], for check-student-voices.py).
#
# Takes a 16 kHz mono WAV made by ffmpeg, never the phone's .m4a: the PyAV that
# pip installs beside faster-whisper refused to open audio itself on 2026-12-03
# ("open() got an unexpected keyword argument 'metadata_errors'"), so the samples
# are read here and handed over as an array.
import sys, json, wave, numpy as np
from faster_whisper import WhisperModel

wav, outdir = sys.argv[1], sys.argv[2]
prompt = sys.argv[3] if len(sys.argv) > 3 else None
w = wave.open(wav)
assert w.getframerate() == 16000 and w.getnchannels() == 1, 'convert first: ffmpeg -i in.m4a -ac 1 -ar 16000 out.wav'
audio = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768

model = WhisperModel('small.en', device='cpu', compute_type='int8')
segs, _ = model.transcribe(audio, beam_size=1, vad_filter=False, word_timestamps=True,
                           no_speech_threshold=0.9, initial_prompt=prompt)
sentences, words = [], []
with open(f'{outdir}/transcript.txt', 'w') as txt:
    for s in segs:
        sentences.append({'start': round(s.start, 2), 'end': round(s.end, 2), 'text': s.text.strip()})
        txt.write(f'[{s.start:7.1f}-{s.end:7.1f}] {s.text.strip()}\n'); txt.flush()
        words += [[round(x.start, 2), round(x.end, 2), x.word, round(x.probability, 2)] for x in (s.words or [])]
json.dump(sentences, open(f'{outdir}/transcript.json', 'w'), indent=1)
json.dump(words, open(f'{outdir}/words.json', 'w'))
print(len(sentences), 'sentences,', len(words), 'words')
