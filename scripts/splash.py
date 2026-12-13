"""Builds the home-page splash (inline CSS, SVG and JS) and writes it into index.html between the splash markers.

Run from site/: python scripts/splash.py
Timeline (2.5 s): bowl drops 0-0.45, crab sidesteps in 0.45-1.10, steals rice 1.10-1.65,
logo stamps 1.65-2.25, overlay fades 2.25-2.50. Plays on every home page load.
"""
import math
import random
import re
from pathlib import Path

random.seed(7)
INK, IVORY, RICE, WELL, BURGUNDY, SOY, GREEN = '#111111', '#F6EEDC', '#FFFBF2', '#E9DCC0', '#6B1E2B', '#3B1610', '#A9C25A'
CX, CY = 800, 500  # stage centre (logo)
BX, BY = 780, 490  # bowl centre


def grain(x, y, r, cls='', style=''):
    c = f' class="{cls}"' if cls else ''
    st = f' style="{style}"' if style else ''
    return f'<ellipse{c}{st} cx="{x:.0f}" cy="{y:.0f}" rx="9" ry="4.6" transform="rotate({r:.0f} {x:.0f} {y:.0f})"/>'


def place(x, y, inner, ox=None, oy=None):
    """Positions a detail and wraps it in the outward exit group."""
    if ox is None:
        dx, dy = x - CX, y - CY
        d = math.hypot(dx, dy) or 1
        ox, oy = dx / d * 240, dy / d * 240
    return f'<g transform="translate({x} {y})"><g class="s-o" style="--ox:{ox:.0f}px;--oy:{oy:.0f}px">{inner}</g></g>'


# Rice: grains packed inside the bowl, with a bite-sized cluster where the claw lands.
bite_at = (70, 4)  # bowl-local, matches the claw tip
grains, bite = [], []
for gx in range(-96, 100, 19):
    for gy in range(-96, 100, 13):
        x, y = gx + random.uniform(-5, 5) + (6 if (gy // 13) % 2 else 0), gy + random.uniform(-3, 3)
        if math.hypot(x, y) > 96:
            continue
        target = bite if math.hypot(x - bite_at[0], y - bite_at[1]) < 24 else grains
        target.append(grain(x, y, random.uniform(-80, 80)))

bowl = f'''<g transform="translate({BX} {BY})"><g class="s-bowlout"><g class="s-bowl">
<circle cx="10" cy="14" r="134" fill="{INK}" opacity=".16"/>
<circle r="132" fill="{IVORY}" stroke="{INK}" stroke-width="6"/>
<circle r="119" fill="none" stroke="#D8542E" stroke-width="6" stroke-linecap="round" stroke-dasharray="0 17"/>
<circle r="106" fill="{WELL}" stroke="{INK}" stroke-width="3"/>
<g fill="{RICE}" stroke="#B9A988" stroke-width="1.6">{''.join(grains)}<g class="s-take">{''.join(bite)}</g></g>
</g></g></g>'''

chopsticks = place(330, 230, f'''<g class="s-chop"><g transform="rotate(32)">
<path d="M-250 -18 L150 -7 L150 1 L-250 6 Z" fill="{IVORY}" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/>
<path d="M-250 22 L140 21 L140 29 L-250 46 Z" fill="{IVORY}" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/>
<path d="M-200 -16 L-200 5 M-180 -15 L-180 4 M-200 24 L-200 43 M-180 24 L-180 42" stroke="#D8542E" stroke-width="7"/>
</g></g>''', -170, -120)


def ring(x, y, fx, fy, fr, d, extra='', rx=24, ry=24, rot=0):
    shape = f'''<g transform="rotate({rot})"><ellipse rx="{rx}" ry="{ry}" fill="none" stroke="{INK}" stroke-width="17"/>
<ellipse rx="{rx}" ry="{ry}" fill="none" stroke="{GREEN}" stroke-width="10" stroke-dasharray="118 32" stroke-linecap="round"/>
<ellipse rx="{rx - 8}" ry="{ry - 8}" fill="none" stroke="{IVORY}" stroke-width="2.5" opacity=".8"/></g>'''
    if extra:
        shape = f'<g class="{extra}">{shape}</g>'
    return place(x, y, f'<g class="s-roll" style="--fx:{fx}px;--fy:{fy}px;--fr:{fr}deg;--d:{d}s">{shape}</g>')


rings = ''.join([
    ring(220, 760, -320, 40, -420, .10),
    ring(1340, 190, 320, -30, 400, .14, rx=26, ry=21, rot=20),
    ring(1460, 560, 300, 30, 380, .20),
    ring(560, 785, -40, 320, -360, .17, 's-nudge', rx=22, ry=22),
    ring(1110, 130, 40, -300, 340, .24, rx=21, ry=25, rot=-15),
    ring(160, 380, -300, -20, -380, .27, rx=25, ry=21, rot=35),
])

seed_spots = [(430, 650, 20), (470, 370, -30), (1190, 270, 45), (1290, 450, -10), (1180, 880, 70), (330, 900, -50),
              (640, 170, 15), (1000, 850, -35), (1480, 360, 60), (110, 590, 5), (760, 900, 40), (980, 190, -60), (1420, 880, 25)]
seeds = ''.join(place(x, y, f'<g class="s-pop" style="--d:{.12 + i * .02:.2f}s"><path d="M-8 0 C-6 -6 4 -6 9 0 C4 6 -6 6 -8 0 Z" '
                             f'transform="rotate({r})" fill="{IVORY}" stroke="{INK}" stroke-width="2.5"/></g>')
                for i, (x, y, r) in enumerate(seed_spots))


# Loose rice grains, jalapeño slices and perilla leaves scattered over the orange.
def clear(x, y):
    return 470 < x < 1130 and 250 < y < 720  # keeps the bowl, crab and logo area open
loose = []
while len(loose) < 34:
    x, y = random.uniform(40, 1560), random.uniform(40, 960)
    if not clear(x, y) and all(math.hypot(x - a, y - b) > 70 for a, b, _ in loose):
        loose.append((x, y, random.uniform(-90, 90)))
loose_grains = ''.join(place(round(x), round(y), f'<g class="s-pop" style="--d:{.06 + (i % 12) * .03:.2f}s">'
                       f'<ellipse rx="10" ry="5" transform="rotate({r:.0f})" fill="{RICE}" stroke="{INK}" stroke-width="2.4"/></g>')
                       for i, (x, y, r) in enumerate(loose))

JAL, JAL_DARK = '#4F8A2B', '#2E5A17'
def jalapeno(x, y, d, r):
    seeds_in = ''.join(f'<ellipse cx="{6 * math.cos(a):.1f}" cy="{6 * math.sin(a):.1f}" rx="3.2" ry="2" transform="rotate({a * 57.3:.0f} {6 * math.cos(a):.1f} {6 * math.sin(a):.1f})" fill="{IVORY}"/>'
                       for a in [k * 1.2566 for k in range(5)])
    return place(x, y, f'<g class="s-roll" style="--fx:0px;--fy:0px;--fr:{r}deg;--d:{d}s"><g class="s-pop" style="--d:{d}s">'
                 f'<circle r="27" fill="{JAL}" stroke="{INK}" stroke-width="5"/><circle r="17" fill="#CFE3A4" stroke="{JAL_DARK}" stroke-width="2"/>'
                 f'<circle r="7" fill="none" stroke="{JAL_DARK}" stroke-width="2" opacity=".5"/>{seeds_in}</g></g>')
jalapenos = ''.join(jalapeno(x, y, d, r) for x, y, d, r in
                    [(1480, 260, .16, 140), (120, 160, .22, -120), (1360, 900, .28, 160), (420, 860, .2, -150), (1020, 70, .3, 120)])

def leaf(x, y, d, rot, size=1.0):
    return place(x, y, f'<g class="s-pop" style="--d:{d}s"><g transform="rotate({rot}) scale({size})">'
                 f'<path d="M-46 0 C-30 -30 20 -32 48 0 C20 32 -30 30 -46 0 Z" fill="#6FA03A" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/>'
                 f'<path d="M-40 0 L40 0 M-12 0 L4 -14 M-12 0 L4 14 M12 0 L26 -11 M12 0 L26 11" stroke="#2E5A17" stroke-width="3" stroke-linecap="round" fill="none"/></g></g>')
leaves = ''.join(leaf(x, y, d, r, sz) for x, y, d, r, sz in
                 [(260, 560, .18, -35, 1), (1500, 760, .24, 25, .9), (700, 120, .3, 160, .8), (1260, 600, .34, -60, .75)])

dish = place(1270, 790, f'''<g class="s-dish">
<circle cx="6" cy="8" r="66" fill="{INK}" opacity=".16"/>
<circle r="64" fill="{IVORY}" stroke="{INK}" stroke-width="5"/>
<circle r="47" fill="{SOY}" stroke="{INK}" stroke-width="3"/>
<circle class="s-rip" style="--d:.56s" r="40" fill="none" stroke="{IVORY}" stroke-width="3"/>
<circle class="s-rip" style="--d:.66s" r="40" fill="none" stroke="{IVORY}" stroke-width="2"/>
<path d="M-28 -22 C-20 -32 -6 -36 6 -35" fill="none" stroke="{IVORY}" stroke-width="4" stroke-linecap="round" opacity=".7"/>
</g>''')

legs_right = '<path d="M44 -16 l40 -24 l24 10 M54 0 l46 -6 l20 18 M52 16 l42 16 l8 24 M40 30 l28 30 l-4 24"/>'
crab = f'''<g transform="translate(1000 560)"><g class="s-crab">
<g class="s-legs" fill="none" stroke="{INK}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round">{legs_right}<g transform="scale(-1 1)">{legs_right}</g></g>
<g class="s-legs" fill="none" stroke="{BURGUNDY}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">{legs_right}<g transform="scale(-1 1)">{legs_right}</g></g>
<path d="M50 -24 L94 -48" stroke="{INK}" stroke-width="16" stroke-linecap="round"/><path d="M50 -24 L94 -48" stroke="{BURGUNDY}" stroke-width="8" stroke-linecap="round"/>
<path d="M98 -40 C122 -44 132 -62 126 -76 C112 -70 104 -68 92 -66 C80 -62 82 -42 98 -40 Z" fill="{BURGUNDY}" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/>
<path d="M-50 -24 L-100 -50" stroke="{INK}" stroke-width="18" stroke-linecap="round"/><path d="M-50 -24 L-100 -50" stroke="{BURGUNDY}" stroke-width="9" stroke-linecap="round"/>
<path d="M-100 -40 C-120 -38 -140 -50 -152 -60 C-136 -62 -124 -62 -112 -58 C-100 -66 -92 -54 -100 -40 Z" fill="{BURGUNDY}" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/>
<g class="s-jaw"><path d="M-112 -62 C-124 -76 -140 -80 -154 -72 C-142 -68 -128 -64 -116 -56 Z" fill="{BURGUNDY}" stroke="{INK}" stroke-width="5" stroke-linejoin="round"/></g>
<g class="s-bite" fill="{RICE}" stroke="{INK}" stroke-width="1.8">{grain(-152, -67, 20)}{grain(-160, -58, -30)}{grain(-145, -76, 60)}{grain(-166, -70, 5)}</g>
<ellipse rx="70" ry="50" fill="{BURGUNDY}" stroke="{INK}" stroke-width="6"/>
<path d="M-46 -6 C-30 10 30 10 46 -6" fill="none" stroke="{INK}" stroke-width="3" stroke-linecap="round" opacity=".55"/>
<g fill="{IVORY}" opacity=".85"><circle cx="-26" cy="-20" r="5"/><circle cx="0" cy="-28" r="6"/><circle cx="26" cy="-20" r="5"/><circle cx="-12" cy="16" r="3.5"/><circle cx="14" cy="16" r="3.5"/></g>
<path d="M-16 -46 L-18 -62 M16 -46 L18 -62" stroke="{INK}" stroke-width="5" stroke-linecap="round"/>
<circle cx="-18" cy="-66" r="8" fill="{INK}"/><circle cx="18" cy="-66" r="8" fill="{INK}"/><circle cx="-20" cy="-68" r="2.5" fill="#fff"/><circle cx="16" cy="-68" r="2.5" fill="#fff"/>
</g></g>'''

scatter = [(905, 690, 1.33), (830, 726, 1.39), (742, 705, 1.44), (668, 742, 1.48), (596, 716, 1.52), (520, 748, 1.56)]
grains_out = ''.join(f'<g transform="translate({x} {y})"><g class="s-o" style="--ox:0px;--oy:60px"><g class="s-grain" style="--d:{d}s">'
                     f'<ellipse rx="9" ry="4.6" transform="rotate({random.randint(-70, 70)})" fill="{RICE}" stroke="{INK}" stroke-width="2"/></g></g></g>'
                     for x, y, d in scatter)

ticks = ''.join(f'<path d="M0 -{r0} L0 -{r0 + 34}" transform="rotate({a})"/>' for a, r0 in
                [(-60, 230), (-35, 250), (-10, 240), (15, 250), (40, 235), (120, 236), (150, 248), (180, 238), (210, 250), (240, 236)])
logo = f'''<g transform="translate({CX} 455)"><g class="s-logo">
<image href="/splash-logo.svg" x="-185" y="-188" width="370" height="301"/>
<text y="190" text-anchor="middle" font-family="'Bricolage Grotesque Variable', system-ui, sans-serif" font-size="74" font-weight="800" letter-spacing="6" fill="{INK}">RICE THIEF</text>
</g><g class="s-ticks" fill="none" stroke="{INK}" stroke-width="7" stroke-linecap="round">{ticks}</g></g>'''

paper = ("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E"
         "%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/%3E"
         "%3CfeColorMatrix values='0 0 0 0 .22 0 0 0 0 .08 0 0 0 0 .03 0 0 0 1.4 -.62'/%3E%3C/filter%3E"
         "%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")

css = f'''#splash{{display:none}}
html.splash{{overflow:hidden;scrollbar-gutter:stable}}
html.splash #splash{{display:block;position:fixed;inset:0;z-index:1000;overflow:hidden;background:#D8542E url("{paper}");transition:opacity 700ms cubic-bezier(.4,0,.2,1)}}
#splash svg{{transition:transform 700ms cubic-bezier(.4,0,.2,1)}}
#splash.is-leaving svg{{transform:translateY(-50%) scale(1.06)}}
#splash.is-leaving{{opacity:0;pointer-events:none}}
#splash svg{{position:absolute;left:0;top:50%;width:100%;height:min(100%,158vw);transform:translateY(-50%)}}
#splash *{{animation-fill-mode:both}}
html.splash-hold .hero-in,html.splash-hold .hero-media :is(img,video){{animation-play-state:paused}}
.splash-skip{{position:absolute;right:max(1rem,env(safe-area-inset-right));bottom:max(1.25rem,env(safe-area-inset-bottom));min-height:2.75rem;padding:0 1.15rem;border:0;border-radius:.55rem;background:#111;color:#fff;font:600 1rem/1 'Bricolage Grotesque Variable',system-ui,sans-serif;cursor:pointer}}
.splash-skip:focus-visible{{outline:3px solid #fff;outline-offset:3px}}
.s-bowl{{animation:s-drop .45s cubic-bezier(.3,.7,.4,1)}}
@keyframes s-drop{{0%{{transform:scale(1.7);opacity:0}}40%{{opacity:1}}62%{{transform:scale(.94)}}82%{{transform:scale(1.03)}}100%{{transform:scale(1)}}}}
.s-bowlout{{animation:s-bowlout .38s cubic-bezier(.45,0,.7,.3) 1.65s}}
@keyframes s-bowlout{{to{{transform:scale(1.45);opacity:0}}}}
.s-o{{animation:s-out .5s cubic-bezier(.45,0,.55,1) 1.65s}}
@keyframes s-out{{to{{transform:translate(var(--ox),var(--oy)) scale(.85);opacity:0}}}}
.s-chop{{animation:s-chop .38s cubic-bezier(.2,.8,.25,1) .04s}}
@keyframes s-chop{{from{{transform:translate(-560px,-380px) rotate(-14deg);opacity:0}}}}
.s-roll{{animation:s-roll .42s cubic-bezier(.2,.75,.3,1) var(--d)}}
@keyframes s-roll{{from{{transform:translate(var(--fx),var(--fy)) rotate(var(--fr));opacity:0}}}}
.s-pop{{animation:s-pop .24s cubic-bezier(.3,1.6,.5,1) var(--d)}}
@keyframes s-pop{{from{{transform:scale(0) rotate(-50deg);opacity:0}}}}
.s-dish{{animation:s-dish .36s cubic-bezier(.2,.8,.25,1) .08s}}
@keyframes s-dish{{from{{transform:translate(260px,220px) rotate(25deg);opacity:0}}}}
.s-rip{{animation:s-rip .5s ease-out var(--d)}}
@keyframes s-rip{{0%{{transform:scale(.15);opacity:0}}12%{{opacity:.9}}100%{{transform:scale(1.12);opacity:0}}}}
.s-crab{{animation:s-crab 1.2s linear .45s}}
@keyframes s-crab{{
0%{{transform:translate(640px,420px) rotate(-10deg);animation-timing-function:cubic-bezier(.2,.9,.3,1)}}
14%,25%{{transform:translate(300px,200px) rotate(-4deg);animation-timing-function:cubic-bezier(.2,.9,.3,1)}}
39%,56%{{transform:translate(0,0) rotate(0);animation-timing-function:ease-out}}
61%{{transform:translate(14px,6px) rotate(3deg);animation-timing-function:cubic-bezier(.5,0,.3,1)}}
72%{{transform:translate(-70px,160px) rotate(-6deg);animation-timing-function:cubic-bezier(.4,0,.9,.6)}}
100%{{transform:translate(-1320px,200px) rotate(-4deg)}}}}
.s-legs{{animation:s-legs .09s linear .45s 13 alternate}}
@keyframes s-legs{{from{{transform:rotate(-4deg)}}to{{transform:rotate(4deg)}}}}
.s-jaw{{transform-origin:-114px -60px;animation:s-jaw .28s ease .9s}}
@keyframes s-jaw{{0%{{transform:rotate(0)}}35%,75%{{transform:rotate(34deg)}}92%{{transform:rotate(-4deg)}}100%{{transform:rotate(0)}}}}
.s-bite{{animation:s-show .01s linear 1.14s}}
@keyframes s-show{{from{{opacity:0}}to{{opacity:1}}}}
.s-take{{animation:s-hide .01s linear 1.14s}}
@keyframes s-hide{{from{{opacity:1}}to{{opacity:0}}}}
.s-grain{{animation:s-grain .35s cubic-bezier(.2,.8,.3,1) var(--d)}}
@keyframes s-grain{{from{{transform:translate(48px,-10px) scale(.2) rotate(-120deg);opacity:0}}}}
.s-nudge{{animation:s-nudge .5s cubic-bezier(.2,.8,.3,1) 1.49s}}
@keyframes s-nudge{{to{{transform:translate(-36px,22px) rotate(-220deg)}}}}
.s-logo{{animation:s-stamp .28s cubic-bezier(.3,0,.4,1) 1.72s}}
@keyframes s-stamp{{0%{{transform:scale(2) rotate(-6deg);opacity:0}}55%{{transform:scale(.93) rotate(1deg);opacity:1}}80%{{transform:scale(1.02)}}100%{{transform:scale(1) rotate(0)}}}}
.s-ticks{{animation:s-ticks .32s ease-out 1.88s}}
@keyframes s-ticks{{0%{{transform:scale(.75);opacity:0}}35%{{opacity:1}}100%{{transform:scale(1.12);opacity:0}}}}'''


svg = (f'<svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">'
       f'{loose_grains}{leaves}{jalapenos}{chopsticks}{rings}{seeds}{dish}{bowl}{grains_out}{crab}{logo}</svg>')
svg = re.sub(r'\s*\n\s*', ' ', svg)

# Plays on every load of the home page, unless the visitor prefers reduced motion.
head_script = ("<script>if(location.pathname==='/'&&!matchMedia('(prefers-reduced-motion: reduce)').matches)"
               "document.documentElement.classList.add('splash','splash-hold')</script>")
body_script = """<script>(function(){var s=document.getElementById('splash'),h=document.documentElement,r=document.getElementById('root');if(!s)return;
if(!h.classList.contains('splash')){s.remove();return}
r.inert=true;var done=false,leaving=false,t1,t2;
function finish(){if(done)return;done=true;clearTimeout(t1);clearTimeout(t2);s.remove();r.inert=false;h.classList.remove('splash','splash-hold');removeEventListener('keydown',key)}
function leave(ms){if(leaving)return;leaving=true;h.classList.remove('splash-hold');s.style.transitionDuration=ms+'ms';s.classList.add('is-leaving');clearTimeout(t2);t2=setTimeout(finish,ms)}
function key(e){if(e.key==='Escape')leave(400)}
t1=setTimeout(function(){leave(700)},2150);t2=setTimeout(finish,2850);
s.querySelector('button').addEventListener('click',function(){leave(400)});addEventListener('keydown',key)})()</script>"""

block = (f'<!--splash--><style>{css}</style>{head_script}<!--/splash-->',
         f'<!--splash-body--><div id="splash">{svg}<button type="button" class="splash-skip">Skip intro</button></div><!--/splash-body-->',
         body_script)

index = Path('index.html')
html = index.read_text(encoding='utf-8')
html = re.sub(r'<!--splash-->.*?<!--/splash-->', '', html, flags=re.S)
html = re.sub(r'<!--splash-body-->.*?<!--/splash-body-->', '', html, flags=re.S)
html = re.sub(r'<script>\(function\(\)\{var s=document.getElementById\(\'splash\'\).*?</script>\n?', '', html, flags=re.S)
html = html.replace('</head>', block[0] + '\n</head>', 1)
html = html.replace('<div id="root"><!--app--></div>', block[1] + '\n<div id="root"><!--app--></div>\n' + block[2].replace('\n', ''), 1)
index.write_text(html, encoding='utf-8')
print('splash bytes', len(block[0]) + len(block[1]) + len(block[2]))
