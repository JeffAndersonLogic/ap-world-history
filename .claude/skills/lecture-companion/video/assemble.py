# Put the lecture video together: each rendered frame, held for its stretch of the
# recording (or for its silent `dur`), over one soundtrack.
#
#   python3 -I assemble.py <scenes.json> <framesDir> <source audio> <out.mp4> [cuts.json]
#
# Use absolute paths: the frame list is read by ffmpeg from its own directory.
# cuts.json (optional) is [[start, end], ...] in recording seconds: stretches to
# remove, such as a student's voice found by check-student-voices.py. A scene's
# hold shrinks by whatever was cut from it, so the picture stays in step.
# The soundtrack is loudness-normalised to -16 LUFS and mono; the video is 10 fps
# H.264 (the frames are stills, so more is only a bigger file). Writes
# chapters.txt beside the video: the start time of every scene, for Canvas.
import json, subprocess, sys, os
SC, FRAMES, SRC, OUT = [os.path.abspath(x) for x in sys.argv[1:5]]
cuts = json.load(open(sys.argv[5])) if len(sys.argv) > 5 else []
scenes = json.load(open(SC))['scenes']
work = os.path.dirname(OUT)

def kept(a0, a1):
    parts = [[a0, a1]]
    for c0, c1 in cuts:
        nxt = []
        for p0, p1 in parts:
            if c1 <= p0 or c0 >= p1: nxt.append([p0, p1]); continue
            if c0 > p0: nxt.append([p0, c0])
            if c1 < p1: nxt.append([c1, p1])
        parts = nxt
    return [p for p in parts if p[1] - p[0] > 0.05]

filt, labels, holds = [], [], []
n = 0
for sc in scenes:
    if sc.get('audio'):
        parts = kept(*sc['audio'])
        dur = round(sum(p1 - p0 for p0, p1 in parts), 3)
        for p0, p1 in parts:  # 40 ms fades so a cut never clicks
            filt.append(f"[0:a]atrim={p0}:{p1},asetpts=PTS-STARTPTS,afade=t=in:d=0.04,"
                        f"afade=t=out:st={max(0, p1 - p0 - 0.04):.3f}:d=0.04[a{n}]")
            labels.append(f'[a{n}]'); n += 1
    else:
        dur = sc['dur']
        filt.append(f"anullsrc=r=48000:cl=mono,atrim=0:{dur}[a{n}]")
        labels.append(f'[a{n}]'); n += 1
    holds.append((os.path.join(FRAMES, sc['id'] + '.png'), dur, sc['id']))

filt.append(''.join(labels) + f"concat=n={n}:v=0:a=1,aformat=channel_layouts=mono,"
            "loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000[aout]")
fscript = os.path.join(work, 'audio.filter'); open(fscript, 'w').write(';\n'.join(filt))
wav = os.path.join(work, 'soundtrack.wav')
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', SRC, '-filter_complex_script', fscript,
                '-map', '[aout]', '-ac', '1', wav], check=True)

lst = os.path.join(work, 'frames.txt')
with open(lst, 'w') as f:
    for p, d, _ in holds: f.write(f"file '{p}'\nduration {d}\n")
    f.write(f"file '{holds[-1][0]}'\n")  # the concat demuxer drops the last duration without this
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lst, '-i', wav,
                '-vf', 'fps=10,format=yuv420p', '-c:v', 'libx264', '-preset', 'medium', '-tune', 'stillimage',
                '-crf', '20', '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', '-shortest', OUT], check=True)

t = 0; chap = []
for _, d, i in holds:
    chap.append(f"{int(t // 60)}:{int(t % 60):02d}  {i}"); t += d
open(os.path.join(work, 'chapters.txt'), 'w').write('\n'.join(chap) + '\n')
print(f'{OUT}: {int(t // 60)}:{int(t % 60):02d}')
