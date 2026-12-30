#!/usr/bin/env python3
"""Draws assets/images/topics/8-2/balloons-over-the-border.svg (Topic 8.2, slide 'balloons').

No photograph of a leaflet balloon with a usable licence was found on Commons
(2026-12-30), so the course carries its own drawing and says so in the credit.
What it shows is sourced in docs/TOPIC-8-2-CLAIM-LEDGER.md: balloons released by
night in West Germany, leaflets and small books in the load, jets sent up on the
other side. Run: python3 scripts/draw-balloons-8-2.py
"""
import math, os, random
random.seed(82)
W, H = 1600, 1200
o = []
a = o.append
a(f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" role="img" aria-label="Drawing: pale balloons carrying boxes of leaflets drift over dark hills at night">')
a('<defs>'
  '<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1420"/><stop offset=".55" stop-color="#1d3346"/><stop offset=".82" stop-color="#4a5a5f"/><stop offset="1" stop-color="#8a7a5c"/></linearGradient>'
  '<radialGradient id="moon" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#f6ecd2" stop-opacity=".5"/><stop offset="1" stop-color="#f6ecd2" stop-opacity="0"/></radialGradient>'
  '<radialGradient id="bag" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#fbf4e3"/><stop offset=".55" stop-color="#d9ccae"/><stop offset="1" stop-color="#85785c"/></radialGradient>'
  '<linearGradient id="beam" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#f3e3b5" stop-opacity=".42"/><stop offset="1" stop-color="#f3e3b5" stop-opacity="0"/></linearGradient>'
  '</defs>')
a(f'<rect width="{W}" height="{H}" fill="url(#sky)"/>')
for _ in range(150):
    x, y = random.uniform(0, W), random.uniform(0, 640)
    a(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{random.choice([1,1.3,1.8,2.4])}" fill="#f5eeda" opacity="{random.uniform(.25,.8):.2f}"/>')
a('<circle cx="250" cy="210" r="190" fill="url(#moon)"/><path d="M268 151 A62 62 0 1 0 311 224 A56 56 0 0 1 268 151 Z" fill="#f1e6c8"/>')
# searchlights on the far side
for bx, tx, w in ((1320, 1130, 95), (1470, 1500, 85)):
    a(f'<polygon points="{bx-7},930 {bx+7},930 {tx+w},170 {tx-w},170" fill="url(#beam)"/>')

def ridge(y, amp, f, ph, col):
    pts = [(x, y + amp*math.sin(x/f+ph) + amp*.45*math.sin(x/(f*.37)+ph*2.1)) for x in range(0, W+1, 20)]
    a(f'<path d="M0 {H} L' + ' L'.join(f'{x} {v:.0f}' for x, v in pts) + f' L{W} {H} Z" fill="{col}"/>')
    return pts
ridge(880, 34, 260, .6, '#34474f')
ridge(955, 38, 210, 2.1, '#22323a')
near = ridge(1045, 26, 300, 4.0, '#121c21')
# firs on the near ridge
for _ in range(95):
    x = random.uniform(0, W); y = min(near, key=lambda p: abs(p[0]-x))[1]+12; h = random.uniform(38, 92)
    a(f'<polygon points="{x-h*.23:.0f},{y:.0f} {x:.0f},{y-h:.0f} {x+h*.23:.0f},{y:.0f}" fill="#0b1316"/>')
# the border: posts and wire in the middle distance
for x in range(840, 1600, 62):
    y = 968 + 14*math.sin(x/180)
    a(f'<line x1="{x}" y1="{y:.0f}" x2="{x}" y2="{y-50:.0f}" stroke="#0c1417" stroke-width="5"/>')
for k in (12, 28, 44):
    a('<path d="M840 %s ' % round(968+14*math.sin(840/180)-k) + ' '.join(f'L{x} {968+14*math.sin(x/180)-k:.0f}' for x in range(902, 1600, 62)) + '" fill="none" stroke="#0c1417" stroke-width="2.4"/>')
a('<g fill="#0c1417"><rect x="1338" y="838" width="48" height="36"/><polygon points="1330,840 1394,840 1362,816"/><path d="M1344 874 L1328 968 M1380 874 L1396 968 M1340 900 L1390 940 M1384 900 L1334 940" stroke="#0c1417" stroke-width="5"/></g><rect x="1348" y="848" width="28" height="13" fill="#e9c877"/>')

def balloon(x, y, s, tilt, op=1):
    a(f'<g transform="translate({x} {y}) rotate({tilt}) scale({s})" opacity="{op}">')
    a('<path d="M0 -150 C92 -150 122 -72 104 2 C90 62 40 112 12 150 L-12 150 C-40 112 -90 62 -104 2 C-122 -72 -92 -150 0 -150 Z" fill="url(#bag)"/>')
    a('<path d="M-36 -143 C-70 -60 -50 60 -8 148 M36 -143 C70 -60 50 60 8 148 M0 -150 L0 150" fill="none" stroke="#6f634a" stroke-opacity=".42" stroke-width="3"/>')
    a('<path d="M-9 150 L-30 226 M9 150 L30 226" stroke="#e6dcc4" stroke-width="3"/>')
    a('<rect x="-42" y="226" width="84" height="56" rx="3" fill="#a97c46"/><path d="M-42 242 H42 M0 226 V282" stroke="#6d4b24" stroke-width="4"/>')
    a('</g>')
balloon(1180, 300, .42, 9, .8)
balloon(1010, 480, .34, 7, .72)
balloon(1395, 455, .3, 10, .68)
balloon(840, 235, .6, 8, .92)
balloon(520, 505, 1.32, 6)
# leaflets from the near balloon, one of them a small book
for _ in range(46):
    t = random.random(); x = 545 + t*760 + random.uniform(-60, 60); y = 880 - 250*math.sin(t*2.2) + random.uniform(-90, 90)
    s = random.uniform(.5, 1.15)
    a(f'<g transform="translate({x:.0f} {y:.0f}) rotate({random.uniform(-70,70):.0f}) scale({s:.2f})"><rect x="-17" y="-11" width="34" height="22" fill="#f4ead2" opacity="{random.uniform(.7,.98):.2f}"/><path d="M-11 -4 H11 M-11 1 H11 M-11 6 H4" stroke="#7a6d55" stroke-width="1.8"/></g>')
a('<g transform="translate(735 930) rotate(-16)"><path d="M0 0 C-26 -16 -54 -16 -78 -4 L-78 50 C-54 38 -26 38 0 54 Z" fill="#fbf3df"/><path d="M0 0 C26 -16 54 -16 78 -4 L78 50 C54 38 26 38 0 54 Z" fill="#eadcbd"/><path d="M0 0 V54" stroke="#6f634a" stroke-width="3"/><path d="M-66 8 C-46 2 -26 4 -10 12 M-66 22 C-46 16 -26 18 -10 26 M10 12 C26 4 46 2 66 8 M10 26 C26 18 46 16 66 22" fill="none" stroke="#8b7d62" stroke-width="2.6"/></g>')
# two jets, far off
for x, y, s in ((1250, 150, 1), (1130, 118, .72)):
    a(f'<g transform="translate({x} {y}) scale({s}) rotate(-6)" fill="#0a1218"><path d="M-70 0 L52 -7 L78 0 L52 7 Z"/><path d="M10 -2 L-34 -44 L-48 -44 L-18 0 L-48 40 L-34 40 L10 2 Z"/><path d="M-56 0 L-78 -22 L-86 -22 L-72 0 Z"/></g><path d="M{x-80*s:.0f} {y+8*s:.0f} L{x-320*s:.0f} {y+34*s:.0f}" stroke="#d7dfe0" stroke-opacity=".28" stroke-width="{5*s:.1f}"/>')
a('</svg>')
out = os.path.join(os.path.dirname(__file__), '..', 'assets/images/topics/8-2/balloons-over-the-border.svg')
open(out, 'w', encoding='utf8').write('\n'.join(o) + '\n')
