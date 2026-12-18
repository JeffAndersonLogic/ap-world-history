"""Render published eBook transcripts into reusable MP3s with Kokoro v1.0."""
import argparse
import json
import re
import subprocess
import tempfile
from pathlib import Path

import numpy as np
import onnxruntime as ort
import soundfile as sf
from kokoro_onnx import Kokoro


def spoken(text):
    # Give the phonemizer words for course notation and century dates.
    text = re.sub(r"\bc\.\s*(?=\d)", "circa ", text)
    text = re.sub(r"\b(BCE|CE|DBQ|LEQ|SAQ)\b", lambda m: " ".join(m[0]), text)
    hundreds = {12: "twelve", 13: "thirteen", 14: "fourteen", 15: "fifteen",
                16: "sixteen", 17: "seventeen", 18: "eighteen", 19: "nineteen"}
    text = re.sub(r"\b(1[2-9])00s\b", lambda m: hundreds[int(m[1])] + " hundreds", text)
    return re.sub(r"\bsection 0(\d)\b", r"section \1", text, flags=re.I)


def render(engine, section, output):
    with tempfile.TemporaryDirectory(dir=output.parent) as folder:
        wav = Path(folder) / "section.wav"
        mp3 = Path(folder) / "section.mp3"
        with sf.SoundFile(wav, mode="w", samplerate=24000, channels=1) as audio:
            for text in section["chunks"]:
                samples, rate = engine.create(spoken(text), voice="am_michael", speed=0.99)
                if rate != 24000 or not np.isfinite(samples).all() or not np.any(samples):
                    raise ValueError(f"Missing speech in {section['name']}")
                audio.write(samples)
                pause = 0.55 if len(text.split()) <= 9 else 0.26
                audio.write(np.zeros(round(rate * pause)))
        subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-i", str(wav),
                        "-af", "loudnorm=I=-18:TP=-1.5:LRA=9", "-ar", "24000",
                        "-c:a", "libmp3lame", "-b:a", "64k", str(mp3)], check=True)
        mp3.replace(output)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("transcript", type=Path)
    parser.add_argument("models", type=Path)
    parser.add_argument("out", type=Path)
    parser.add_argument("--published", type=Path)
    parser.add_argument("--release", help="Upload each completed track to this existing GitHub release")
    parser.add_argument("--first", type=int, default=0)
    parser.add_argument("--count", type=int)
    args = parser.parse_args()
    sections = json.loads(args.transcript.read_text())
    published = set(args.published.read_text().splitlines()) if args.published else set()
    stop = args.first + args.count if args.count is not None else None
    pending = [s for s in sections[args.first:stop] if s["name"] not in published]
    if not pending:
        return
    args.out.mkdir(parents=True, exist_ok=True)
    options = ort.SessionOptions()
    options.intra_op_num_threads = 2
    session = ort.InferenceSession(str(args.models / "kokoro.onnx"), sess_options=options,
                                   providers=["CPUExecutionProvider"])
    engine = Kokoro.from_session(session, str(args.models / "voices.bin"))
    for section in pending:
        name = section["name"]
        if not re.fullmatch(r"[\w-]+\.mp3", name):
            raise ValueError(f"Invalid track name: {name}")
        destination = args.out / name
        print(f"Rendering {name}", flush=True)
        render(engine, section, destination)
        if args.release:
            subprocess.run(["gh", "release", "upload", args.release, str(destination)], check=True)


if __name__ == "__main__":
    main()
