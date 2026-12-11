// Pixel bears in a clearing. The light window is morning: honey and bees. The dark window is the same clearing at
// night: a campfire, fireflies, and the bears asleep. Drawn on a 200×125 grid, scaled up eight times at the end.

const repeat = (count: number, draw: (i: number) => string): string =>
  Array.from({ length: count }, (_, i) => draw(i)).join('')

/** Letter in a sprite → CSS colour variable. A dot is transparent. */
const COLORS: Record<string, string> = {
  o: 'outline', b: 'fur', d: 'fur-dark', l: 'muzzle', p: 'pink', s: 'scarf', S: 'scarf-dark', h: 'honey', H: 'honey-light', w: 'white', g: 'wood', G: 'wood-dark',
  f: 'fire', F: 'fire-light', r: 'red', t: 'needles', T: 'needles-dark', z: 'grass-dark', y: 'petal',
}

/** Mirrors the left half: bears seen from the front are symmetrical. */
const mirror = (rows: readonly string[]): string[] => rows.map(w => w + [...w].reverse().join(''))

/** A horizontal run one pixel tall, as a piece of a path's `d`. */
const run = (x: number, y: number, width: number): string => `M${x} ${y}h${width}v1h-${width}z`

const fill = (color: string, d: string): string => `<path fill="var(--${color})" d="${d}"/>`

/** A sprite at (x, y) on the grid: one path per colour, made of horizontal runs. */
function sprite(rows: readonly string[], x: number, y: number): string {
  const paths = new Map<string, string>()

  rows.forEach((row, w) => {
    for (const match of row.matchAll(/([^.])\1*/g)) {
      const [letters] = match
      const color = letters.charAt(0)

      paths.set(color, (paths.get(color) ?? '') + run(x + match.index, y + w, letters.length))
    }
  })
  return [...paths].map(([color, d]) => fill(COLORS[color] ?? 'outline', d)).join('')
}

const box = (x: number, y: number, width: number, height: number, color: string): string =>
  `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="var(--${color})"/>`

// ── Big bear, sitting (28×32). The eyes are separate: it blinks, and sleeps at night. ──
const BEAR = mirror([
  '...oooo.......',
  '..obbbbo......',
  '.obbppbboooooo',
  '.obppppbbbbbbb',
  '.obpppbbbbbbbb',
  '.obbpbbbbbbbbb',
  '..obbbbbbbbbbb',
  '..obbbbbbbbbbb',
  '.obbbbbbbbbbbb',
  '.obbbbbbbbbbbb',
  '.obbbbbbbbblll',
  '.obbbbbbbblloo',
  '.obppbbbbblllo',
  '.obppbbbbblolo',
  '..obbbbbbbllol',
  '..oobbbbbbblll',
  '...osssssssSSS',
  '..obSsssssssss',
  '.obbbSSSssssss',
  '.obbbbbbllllll',
  'obbbbbblllllll',
  'obbbbobbllllll',
  'obbbbobbllllll',
  'obbbbbobllllll',
  '.obbbbbollllll',
  '.oobbbbobbllll',
  'ooooobbobbbbbb',
  'obbbboobbbbbbb',
  'obppbbbobbbbbo',
  'obpppbbobbbboo',
  'obbpbbbooooo..',
  '.ooooooo......',
])

const EYES = ['wo........wo', 'oo........oo', 'oo........oo']
const EYES_ASLEEP = ['o..o......o..o', '.oo........oo.']
const HONEY_JAR = ['.oooooo.', 'oGGGGGGo', '.oooooo.', 'oHhhhhho', 'oHwwwwho', 'oHwrrwho', 'oHwwwwho', 'ohhhhhho', '.oooooo.']
const PAWS = ['.oo........oo.', 'obbo......obbo', 'obbbo....obbbo', '.ooo......ooo.']

// ── Cub, sitting (18×19). ──
const CUB = mirror([
  '..ooo....',
  '.obbbo...',
  '.obpbbooo',
  '.obbbbbbb',
  '..obbbbbb',
  '.obbbbbbb',
  '.obbbbbbb',
  '.obbbbbll',
  '.obpbbllo',
  '.obbbblol',
  '..obbbllo',
  '...oooooo',
  '..obbbbll',
  '.obbobbll',
  '.obbobbll',
  '.oobbobll',
  '.obbbobbb',
  '.obppbooo',
  '..oooo...',
])
const CUB_EYES = ['o......o', 'o......o']
const CUB_EYES_ASLEEP = ['oo....oo']

// ── Cub walking right (21×14), two frames for the legs. ──
const WALKING_CUB = [
  '.............oo..oo..',
  '............obboobbo.',
  '............obbbbbbo.',
  '...ooooooooobbbbobbo.',
  '..obbbbbbbbbbbbbobblo',
  '.obbbbbbbbbbbbbbbbloo',
  'oobbbbbbbbbbbbpbbbllo',
  'obbbbbbbbbbbbsssssoo.',
  '.obbbbbbbbbbbSsssso..',
  '.obbdbbbbbbbbbbbbo...',
]
const LEGS_A = ['.obbbbboooobbbbbo....', '.obbobbo..obbobbo....', '.obo.obo..obo.obo....', '.ooo.ooo..ooo.ooo....']
const LEGS_B = ['.obbbbboooobbbbbo....', '..obbbbo...obbbbo....', '..obbo......obbo.....', '..oooo......oooo.....']

const HIVE = ['......GG......', '......GG......', '....oooooo....', '...ohhhhhHo...', '..oohhhhhhoo..', '.ohhhhhhhhhHo.', '.oGGGGGGGGGGo.', 'ohhhhhhhhhhhHo', 'ohhhhooooohhHo', 'oGGGGoooooGGGo', 'ohhhhooooohhho', '.ohhhhhhhhhho.', '..oGGGGGGGGo..', '...oooooooo...']
const BEE = ['.ww..', 'hohoh', 'hohoh']
const MUSHROOM = ['..rrrr..', '.rwrrrr.', 'rrrrwwrr', 'rwwrrrrr', '..wwww..', '..wwww..']
const FLOWER = ['.y.', 'yhy', '.y.', '.z.', 'zz.']
const TUFT = ['z..z.', '.z.zz', 'zzzz.']
const CAMPFIRE = ['GGgg....ggGG', '.gGGGggGGGg.', 'ggG..GG..Ggg']
const FLAME_A = ['.....f......', '....ff......', '....fff.f...', '..f.fFf.ff..', '..ffFFFfff..', '..fFFwFFff..', '...fFwwFf...']
const FLAME_B = ['......f.....', '......ff....', '...f.fff....', '...ffFff.f..', '..ffFFFfff..', '..ffFwFFFf..', '...fwwFFf...']
const Z = ['wwww', '..w.', '.w..', 'wwww']

/** A pine: tiers of branches, each wider than the one above. `x` is the trunk's centre, `ground` the ground. */
function pine(x: number, ground: number, tiers: number): string {
  const top = ground - 3 - tiers * 5
  const branches = (half: (reach: number, y: number) => string): string =>
    repeat(tiers * 5, i => half(1 + (i % 5) + Math.floor(i / 5) * 2, top + i))

  return (
    box(x - 1, ground - 3, 2, 3, 'wood-dark') + fill('needles', branches((reach, y) => run(x - reach, y, reach))) + fill('needles-dark', branches((reach, y) => run(x, y, reach)))
  )
}

/** Hills with a stepped ridge. */
const hills = (y: number, height: number, period: number, phase: number, color: string): string =>
  `<path fill="var(--${color})" d="M0 125${repeat(100, i => {
    const ridge = Math.round(y - height * (0.5 + 0.5 * Math.sin(i / period + phase)) - 2 * Math.sin(i / 3.1 + phase))

    return `V${ridge}H${(i + 1) * 2}`
  })}V125z"/>`

const CLOUD = ['......wwwww........', '....wwwwwwwww.ww...', '..wwwwwwwwwwwwwwww.', 'wwwwwwwwwwwwwwwwwww', '.wwwwwwwwwwwwwwwww.']

const stars = repeat(54, i => {
  const x = Math.floor((i * 0.7549 + 0.13) % 1 * 199)
  const y = Math.floor((i * 0.5698 + 0.4) % 1 * 72)
  // Stars behind the conversation are faint, so they don't get mixed up with the text.
  const opacity = x > 60 && x < 156 ? 0.16 : i % 3 === 0 ? 0.9 : 0.4

  return `<g opacity="${opacity}"><rect${i % 4 === 0 ? ` class="twinkle" style="animation-delay:-${i % 7}s"` : ''} x="${x}" y="${y}" width="1" height="1" fill="var(--white)"/></g>`
})

const circle = (cx: number, cy: number, r: number, color: string): string => ellipse(cx, cy, r, r, color)

const ellipse = (cx: number, cy: number, rx: number, r: number, color: string): string =>
  fill(color, repeat(r * 2, w => {
    const reach = Math.round((rx / r) * Math.sqrt(r * r - (w - r + 0.5) ** 2))

    return run(cx - reach, cy - r + w, reach * 2)
  }))

const sun = `<g class="day">${circle(168, 17, 9, 'honey-light')}${circle(168, 17, 7, 'honey')}</g>`
const moon = `<g class="night">${circle(168, 17, 8, 'white')}${circle(171, 14, 7, 'sky')}</g>`

const clouds =
  `<g class="day"><g class="drift">${sprite(CLOUD, 20, 18)}${sprite(CLOUD, 96, 34)}${sprite(CLOUD, 160, 12)}${sprite(CLOUD, -180, 18)}${sprite(CLOUD, -104, 34)}${sprite(CLOUD, -40, 12)}</g></g>`

// The tree with the beehive: trunk by the right edge, a branch above the bear.
const tree =
  box(189, 52, 8, 58, 'wood') + box(194, 52, 3, 58, 'wood-dark') + box(170, 58, 20, 3, 'wood') + box(170, 60, 20, 1, 'wood-dark') +
  box(187, 108, 12, 2, 'wood-dark') + circle(190, 44, 15, 'needles-dark') + circle(176, 50, 9, 'needles-dark') + circle(188, 41, 12, 'needles') + circle(175, 48, 6, 'needles') +
  `<g class="hive">${sprite(HIVE, 168, 60)}</g>`

const bear = (x: number, y: number): string =>
  `${sprite(BEAR, x, y)}<g class="day"><g class="blink">${sprite(EYES, x + 8, y + 8)}</g>${sprite(HONEY_JAR, x + 10, y + 18)}${sprite(PAWS, x + 7, y + 22)}</g>` +
  `<g class="night">${sprite(EYES_ASLEEP, x + 7, y + 8)}</g>`

const cub = (x: number, y: number): string =>
  sprite(CUB, x, y) + `<g class="day"><g class="blink late">${sprite(CUB_EYES, x + 5, y + 6)}</g></g><g class="night">${sprite(CUB_EYES_ASLEEP, x + 5, y + 6)}</g>`

const snores = (x: number, y: number, delay: number): string =>
  `<g class="night">${repeat(3, i => `<g class="snore" style="animation-delay:${-(i * 2 + delay)}s" opacity="${i === 0 ? 0.8 : 0}">${sprite(Z, x, y)}</g>`)}</g>`

const stroll =
  `<g class="day"><g class="walk">${sprite(WALKING_CUB, -24, 109)}<g class="step1">${sprite(LEGS_A, -24, 119)}</g><g class="step2">${sprite(LEGS_B, -24, 119)}</g></g></g>`

const bees =
  `<g class="day"><g class="bee a">${sprite(BEE, 160, 66)}</g><g class="bee b">${sprite(BEE, 184, 78)}</g><g class="bee c">${sprite(BEE, 163, 54)}</g></g>`

const fireflies = `<g class="night">${[[40, 88], [47, 76], [158, 90], [164, 70], [160, 60], [34, 97]]
  .map(([x = 0, y = 0], i) => `<rect class="twinkle" style="animation-delay:-${i * 1.3}s" x="${x}" y="${y}" width="1" height="1" fill="var(--honey-light)"/>`)
  .join('')}</g>`

const campfire =
  `<g class="night">${ellipse(159, 113, 17, 5, 'glow')}${ellipse(159, 113, 11, 3, 'glow-light')}<g class="step1">${sprite(FLAME_A, 153, 104)}</g><g class="step2">${sprite(FLAME_B, 153, 104)}</g>${sprite(CAMPFIRE, 153, 111)}</g>`

const undergrowth =
  repeat(26, i => sprite(TUFT, (i * 31 + 7) % 196, 105 + ((i * 7) % 17))) +
  sprite(FLOWER, 34, 108) + sprite(FLOWER, 52, 114) + sprite(FLOWER, 156, 116) + sprite(FLOWER, 12, 112) + sprite(MUSHROOM, 30, 113) + sprite(MUSHROOM, 190, 114)

const LIGHT = {
  sky: '#f9dde1', far: '#efc4cf', near: '#cfdcb4', grass: '#b3d495', 'grass-dark': '#8dba72', outline: '#4a2a20', fur: '#b5733f', 'fur-dark': '#955a2f', muzzle: '#f0cf9e', pink: '#f29b94',
  scarf: '#4f9fa8', 'scarf-dark': '#38808a', honey: '#f5b13a', 'honey-light': '#ffd873', white: '#fffaf2', wood: '#a86f48', 'wood-dark': '#84523a', needles: '#7fb286', 'needles-dark': '#5f9472',
  fire: '#f5763a', 'fire-light': '#ffc445', red: '#e2584e', petal: '#f48bb0', glow: '#b3d495', 'glow-light': '#b3d495',
}

const DARK: typeof LIGHT = {
  sky: '#21162a', far: '#2d1f3a', near: '#2a2c42', grass: '#24383a', 'grass-dark': '#365250', outline: '#1a0e12', fur: '#8f5a38', 'fur-dark': '#704328', muzzle: '#cfa87a', pink: '#c57671',
  scarf: '#3f8791', 'scarf-dark': '#2e6670', honey: '#d99a34', 'honey-light': '#ffd873', white: '#f6e9f0', wood: '#6b4433', 'wood-dark': '#4e3028', needles: '#2f5750', 'needles-dark': '#234440',
  fire: '#f5763a', 'fire-light': '#ffc445', red: '#b8463f', petal: '#a85f80', glow: '#35423a', 'glow-light': '#54503a',
}

const variables = (colors: Record<string, string>): string =>
  Object.entries(colors)
    .map(([name, color]) => `--${name}:${color}`)
    .join(';')

const CSS =
  `svg{${variables(LIGHT)}}@media (prefers-color-scheme:dark){svg{${variables(DARK)}}}` +
    `svg{shape-rendering:crispEdges}.night{display:none}@media (prefers-color-scheme:dark){.day{display:none}.night{display:inline}}` +
    // Motion jumps by whole pixels (steps), like in a game.
    `.drift{animation:drift 400s steps(200) infinite}@keyframes drift{to{transform:translateX(200px)}}` +
    `.walk{animation:walk 130s steps(260) infinite}@keyframes walk{0%{transform:none}90%,100%{transform:translateX(232px)}}` +
    `.step2{opacity:0}.step1{animation:step-1 1.2s steps(1) infinite}.step2{animation:step-2 1.2s steps(1) infinite}@keyframes step-1{50%{opacity:0}}@keyframes step-2{50%{opacity:1}}` +
    `.blink{animation:blink 6s steps(1) infinite}.late{animation-duration:7.3s}@keyframes blink{0%{opacity:1}95%{opacity:0}98%{opacity:1}}` +
    `.bee{animation:bee 9s steps(18) infinite alternate}.b{animation-duration:7s}.c{animation-duration:11s}@keyframes bee{30%{transform:translate(5px,-3px)}65%{transform:translate(9px,4px)}to{transform:translate(-3px,7px)}}` +
    `.hive{transform-origin:175px 60px;animation:hive 6s ease-in-out infinite alternate}@keyframes hive{from{transform:rotate(-2deg)}to{transform:rotate(2deg)}}` +
    `.twinkle{animation:twinkle 5s ease-in-out infinite}@keyframes twinkle{50%{opacity:.15}}` +
    `.snore{animation:snore 6s steps(12) infinite}@keyframes snore{0%{opacity:0;transform:none}25%{opacity:.9}100%{opacity:0;transform:translate(6px,-14px)}}` +
    `@media (prefers-reduced-motion:reduce){*{animation:none!important}}`

export const scene =
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice"><style>${CSS}</style>` +
  `<rect width="1600" height="1000" style="fill:var(--sky)"/>` +
  `<g transform="scale(8)"><g class="night">${stars}</g>` + sun + moon + clouds + hills(92, 16, 9, 1, 'far') + hills(101, 10, 6, 4, 'near') +
    pine(8, 100, 5) + pine(24, 103, 4) + pine(50, 98, 2) + pine(160, 97, 2) +
    box(0, 104, 200, 21, 'grass') + hills(105, 2, 4, 2, 'grass') + undergrowth + tree + campfire + bear(166, 82) + cub(36, 93) + stroll + bees + fireflies + snores(158, 78, 0) + snores(55, 88, 3) + '</g></svg>'
