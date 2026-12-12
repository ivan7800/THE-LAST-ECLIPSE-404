import { hours, waiting, hunters, record, resolveHour } from './hours.js'
import { offer, sequence, stepFor, rites, gestures } from './terraces.js'
import { cases, houseGoal, investigate, settle } from './houses.js'
import { director, available, echoes, unlockedSpells } from './echoes.js'
import { travel, frontier } from './world.js'
import { bells, vigils, ring } from './vigils.js'
import {
  mapFor,
  clamp,
  dist,
  fresh,
  next,
  clear,
  move,
  sight,
  path,
  goal,
  needsEye,
  questions,
  puzzle,
  endings,
  validate,
  vault,
} from './world.js'
import { region, ends, relics, ghosts, letters } from './story.js'
import { renderer } from './render.js'
import { soundtrack } from './audio.js'
const $ = (id) => document.getElementById(id)
const canvas = $('screen'),
  panel = $('panel'),
  sheet = $('sheet'),
  hud = $('hud'),
  key = new Set()
const defaults = {
  lang: 0,
  music: 56,
  air: 54,
  fx: 65,
  voices: 60,
  mist: 60,
  quality: 2,
  bright: 105,
  contrast: 112,
  fov: 69,
  sens: 50,
  pad: 50,
  invert: false,
  still: false,
  flash: false,
  effects: 80,
  font: 100,
  markers: true,
  compass: true,
  tips: true,
  mini: false,
  difficulty: 1,
  blade: false,
  drag: false,
  subs: true,
}
const bindings = {
  forward: 'KeyW',
  back: 'KeyS',
  left: 'KeyA',
  right: 'KeyD',
  use: 'KeyE',
  eye: 'KeyQ',
  journal: 'KeyJ',
  map: 'KeyM',
  bag: 'KeyI',
  heal: 'KeyF',
  hint: 'KeyH',
  spell: 'KeyR',
  lure: 'KeyT',
  dodge: 'Space',
  run: 'ShiftLeft',
  sneak: 'KeyC',
  hit: 'KeyZ',
  heavy: 'KeyX',
  block: 'KeyV',
  pause: 'Escape',
}
let ignoreMouse = 0,
  ward = 0,
  veil = 0,
  lastHUD = ''
let disk
try {
  disk = localStorage
} catch {}
const store = vault(disk)
const o = { ...defaults },
  bind = { ...bindings }
try {
  const a = JSON.parse(disk.getItem('tle-options'))
  for (let k in o)
    if (
      typeof a[k] === typeof o[k] &&
      (typeof o[k] !== 'number' || (Number.isFinite(a[k]) && a[k] >= 0 && a[k] <= 200))
    )
      o[k] = a[k]
  for (let k in bind) if (/^[A-Za-z0-9]{2,18}$/.test(a.bind[k])) bind[k] = a.bind[k]
} catch {}
o.quality = clamp(Math.round(o.quality), 0, 4)
o.lang = Number(!!o.lang)
o.difficulty = clamp(Math.round(o.difficulty), 0, 2)
const audio = soundtrack(o)
let s = null,
  view,
  mob = null,
  mode = 'home',
  active = false,
  choice = null,
  remap = null,
  back,
  usingPad = false,
  tracking = '',
  notifyTime,
  combat = 0,
  trigger = 0,
  step = 0,
  elapsed = 0,
  checkpoint = 0,
  priorT = 0,
  oldPad = [],
  axes = [0, 0, 0, 0],
  direct = director(),
  fxTimer,
  lookDrag = false,
  ready = false
const act = { h: 1.62, attack: 0, block: false }
const tr = (a) => {
  let b = String(a).split('|')
  return b[o.lang] ?? b[0]
}
const num = (i) => ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'][i]
const line = (n) => tr(region[s.i][n])
const btn = (a, f, disabled = false) => [tr(a), f, disabled]
const code = (k) => bind[k].replace(/^Key/, '').replace('ShiftLeft', 'Shift')
const captions = [
  'Avanzar|Forward',
  'Retroceder|Back',
  'Izquierda|Left',
  'Derecha|Right',
  'Interactuar|Interact',
  'Ojo|Eye',
  'Diario|Journal',
  'Mapa|Map',
  'Inventario|Inventory',
  'Curar|Heal',
  'Cuervo|Raven',
  'Pulso|Pulse',
  'Distracción|Distract',
  'Esquivar|Dodge',
  'Correr|Sprint',
  'Sigilo|Sneak',
  'Ligero|Light',
  'Fuerte|Heavy',
  'Bloquear|Block',
  'Pausa|Pause',
]
const foes = [
  'El velador|Watcher',
  'Monaguillo hueco|Hollow acolyte',
  'Centinela solar|Solar sentinel',
  'Desertor|Deserter',
  'El nervio|The Nerve',
  'Ahogado|Drowned',
  'Mancha|Stain',
  'Usurpador|Usurper',
  'El vigía|Lookout',
  'Ángel ciego|Blind angel',
]
const spells = [
  'Pulso · +6 corrupción|Pulse · +6 corruption',
  'Velo · 12 s de sigilo|Veil · 12 s stealth',
  'Égida · 10 s de protección|Aegis · 10 s protection',
  'Retorno · +30 PS, +8 corrupción|Recall · +30 HP, +8 corruption',
]
const gear = [
  'Estoque de bronce|Bronze rapier',
  'Daga de sal|Salt knife',
  'Sable estelar|Star sabre',
  'Vara del coro · ahuyenta|Choir staff · repels',
]
const names = {
  J: 'Petición|Petition',
  F: 'Huella material|Physical trace',
  S: 'Huella del Ojo|Eye trace',
  Y: 'Cerradura de las horas|Hour lock',
  K: 'Copa|Cup',
  N: 'Aguja|Needle',
  Z: 'Aro|Hoop',
  U: 'Registro|Record',
  V: 'Testimonio sellado|Sealed testimony',
  W: 'Juez de cera|Wax judge',
  P: 'Carta|Letter',
  R: 'El cuervo|The raven',
  H: 'Santuario|Sanctuary',
  L: 'Memoria|Memory',
  T: 'Testigo|Witness',
  X: 'Umbral|Threshold',
  G: 'Reja|Grille',
}
function name(id) {
  if (['1', '2', '3'].includes(id)) return tr(bells[+id - 1])
  return id === 'B'
    ? line(1)
    : 'ACD'.includes(id)
      ? line(8 + 'ACD'.indexOf(id))
      : id === 'R' && s.i
        ? tr('Testimonio|Testimony')
        : tr(names[id] || '')
}
function notice(a, n = 3300) {
  clearTimeout(notifyTime)
  $('msg').textContent = tr(a)
  notifyTime = setTimeout(() => ($('msg').textContent = ''), n)
}
function flash(col) {
  if (o.flash || !o.effects) return
  clearTimeout(fxTimer)
  $('veil').style.backgroundColor = col
  fxTimer = setTimeout(() => ($('veil').style.backgroundColor = ''), 140)
}
function options() {
  lastHUD = ''
  try {
    disk.setItem('tle-options', JSON.stringify({ ...o, bind }))
  } catch {}
  document.documentElement.lang = o.lang ? 'en' : 'es'
  document.documentElement.style.setProperty('--size', o.font / 100)
  document.body.classList.toggle('still', o.still)
  audio.levels()
  canvas.style.filter =
    'brightness(' +
    o.bright +
    '%) contrast(' +
    o.contrast +
    '%)' +
    (s?.eye && o.effects > 0 ? ' hue-rotate(35deg) saturate(1.38)' : '')
}
function save(n = 0) {
  if (s && !store.write(n, s)) {
    notice('No se pudo guardar. Exporta una copia.|Save failed. Export a copy.')
    return false
  }
  return true
}
function buttons() {
  return [...sheet.querySelectorAll('button:not(:disabled)')]
}
function focus(d) {
  let a = buttons()
  a[(a.indexOf(document.activeElement) + d + a.length) % a.length]?.focus()
  audio.sound('click')
}
function page(which, title, body, items, prev, head = 'V H A L D R I S', selected = 0) {
  mode = which
  back = prev
  active = false
  key.clear()
  axes.fill(0)
  lookDrag = false
  document.exitPointerLock?.()
  hud.hidden = true
  panel.hidden = false
  panel.className = which === 'home' ? 'home' : ''
  notice('')
  sheet.innerHTML = (title ? '<small>' + tr(head) + '</small><h2>' + tr(title) + '</h2>' : '') + body
  for (let [a, f, d] of items) {
    let b = document.createElement('button')
    b.textContent = a
    b.setAttribute('aria-label', a)
    b.disabled = d
    b.onclick = () => {
      audio.unlock()
      audio.sound('click')
      f()
    }
    sheet.append(b)
  }
  panel.scrollTop = 0
  buttons()[selected]?.focus({ preventScroll: true })
}
const ret = (f) => btn('Volver|Back', f)
function home() {
  s = null
  mob = null
  audio.play(0)
  canvas.hidden = true
  page(
    'home',
    '',
    '<div class="minor">✧　 4 0 4 　✧</div><h1><span>THE LAST</span>ECLIPSE</h1><div class="subtitle">THE GODS BEYOND THE SUN</div><div class="sigil">☼</div><footer><span>ESTUDIO 404</span><span>β　0.9.0</span></footer>',
    [
      btn('Nueva partida|New game', () =>
        store.read(0)
          ? page(
              'new',
              'Nueva partida|New game',
              '<p>' +
                tr(
                  'Se sustituirá el autoguardado. Las ranuras manuales se conservan.|This replaces the autosave. Manual slots are kept.',
                ) +
                '</p>',
              [ret(home), btn('Comenzar|Begin', start)],
              home,
            )
          : start(),
      ),
      btn('Continuar|Continue', () => begin(store.read(0)), !store.read(0)),
      btn('Cargar partida|Load game', () => slots(false)),
      btn('Opciones|Options', () => settings(0)),
      btn('Controles|Controls', controls),
      btn('Accesibilidad|Accessibility', () => settings(1)),
      btn('Créditos|Credits', credits),
      btn(o.lang ? 'ES · Español' : 'EN · English', () => {
        o.lang ^= 1
        options()
        home()
      }),
    ],
    null,
  )
}
function credits() {
  page(
    'credits',
    'The Last Eclipse',
    '<p>I. Roig · Estudio 404<br>The Gods Beyond the Sun</p><p>' +
      tr(
        'Diseño y producción con asistencia de IA. Música original por síntesis, ilustración generativa y modelos procedurales.|AI-assisted design and production. Original synthesized music, generative artwork and procedural models.',
      ) +
      '</p><p>Three.js · MIT<br>Cinzel & Alegreya · SIL OFL</p>',
    [ret(home)],
    home,
  )
}
function start() {
  page(
    'intro',
    'La Noche Inmóvil|The Still Night',
    '<p>' +
      tr(
        'Año 317 sin amanecer. Los niños de Vhaldris nacen sin sombra. Esta noche un cuervo ha golpeado el cristal de tu ventana con un anillo de boda.|Year 317 without dawn. The children of Vhaldris are born without shadows. Tonight a raven tapped your window with a wedding ring.',
      ) +
      '</p><p><b>' +
      tr(
        '«Aldren Voss. Has muerto nueve veces. Esta es la última».|“Aldren Voss. You have died nine times. This is the last.”',
      ) +
      '</b></p>',
    [btn('Seguir al cuervo|Follow the raven', () => begin(fresh())), ret(home)],
    home,
    'I　·　Vhaldris',
  )
}
function begin(data) {
  if (!validate(data)) {
    notice('Partida ilegible|Unreadable save')
    return
  }
  if (!view)
    try {
      view = renderer(canvas)
    } catch {
      notice(
        'Necesitas WebGL 2. Activa la aceleración gráfica.|WebGL 2 required. Enable hardware acceleration.',
        7000,
      )
      return
    }
  s = data
  ward = veil = 0
  lastHUD = ''
  tracking = ''
  elapsed = 0
  step = 0
  checkpoint = 0
  direct = director()
  act.h = 1.62
  act.cast = 0
  act.attack = 0
  act.whisper = false
  act.help = ''
  act.block = false
  act.fall = null
  act.haunt = 0
  combat = 0
  trigger = 0
  spawn()
  options()
  save()
  resume()
  notice(num(s.i) + '   ·   ' + line(0), 2200)
}
function resume() {
  lastHUD = ''
  ignoreMouse = performance.now() + 240
  mode = 'play'
  panel.hidden = true
  canvas.hidden = false
  active = true
  hud.hidden = false
  key.clear()
  priorT = performance.now()
  audio.play(s.i + 1)
  notice('')
  if (!usingPad && !o.drag)
    try {
      canvas.requestPointerLock()?.catch(() => {})
    } catch {}
}
function pause() {
  if (!s) return
  save()
  page(
    'pause',
    line(0),
    '',
    [
      btn('Reanudar|Resume', resume),
      btn('Diario|Journal', journal),
      btn('Mapa|Map', mapPage),
      btn('Inventario|Inventory', bag),
      btn('Guardar partida|Save game', () => slots(true)),
      btn('Cargar partida|Load game', () => slots(false)),
      btn('Opciones|Options', () => settings(0)),
      btn('Controles|Controls', controls),
      btn('Accesibilidad|Accessibility', () => settings(1)),
      btn('Menú principal|Main menu', home),
    ],
    resume,
    'Aldren Voss · ' + num(s.i),
  )
}
const prior = () => (s ? pause() : home())
function slots(write) {
  let items = []
  for (let n = write ? 1 : 0; n <= 3; n++) {
    let old = store.read(n)
    let label =
      (n ? tr('Ranura |Slot ') + n : 'Auto') +
      '　' +
      (old
        ? num(old.i) + ' · ' + tr(region[old.i][0]) + ' · ' + Math.floor(old.time / 60) + ' min'
        : tr('Vacía|Empty'))
    const commit = () => {
      if (save(n)) {
        pause()
        notice('Guardado|Saved')
      }
    }
    items.push(
      btn(
        label,
        () =>
          write
            ? old
              ? page(
                  'replace',
                  '¿Sobrescribir?|Overwrite?',
                  '',
                  [ret(() => slots(true)), btn('Confirmar|Confirm', commit)],
                  () => slots(true),
                )
              : commit()
            : begin(old),
        !write && !old,
      ),
    )
  }
  if (s)
    items.push(
      btn('Exportar JSON|Export JSON', () => {
        let a = document.createElement('a')
        a.href = URL.createObjectURL(new Blob([JSON.stringify(s)], { type: 'application/json' }))
        a.download = 'Vhaldris-' + num(s.i) + '.json'
        a.click()
        setTimeout(() => URL.revokeObjectURL(a.href), 1000)
      }),
    )
  items.push(
    btn('Importar JSON|Import JSON', () => $('file').click()),
    ret(prior),
  )
  page('slots', write ? 'Guardar|Save' : 'Cargar|Load', '', items, prior)
}
$('file').onchange = async (e) => {
  let f = e.target.files[0]
  e.target.value = ''
  if (!f) return
  try {
    if (f.size > 32768) throw Error()
    let a = JSON.parse(await f.text())
    if (!validate(a)) throw Error()
    page(
      'import',
      '¿Usar como autoguardado?|Use as autosave?',
      '<p>' + tr(region[a.i][0]) + '</p>',
      [ret(prior), btn('Importar|Import', () => begin(a))],
      prior,
    )
  } catch {
    notice('Archivo inválido. Sin cambios.|Invalid file. Nothing changed.')
  }
}
const preferences = [
  [
    ['quality', 'Gráficos|Graphics', ['Retro', 'Bajo|Low', 'Medio|Medium', 'Alto|High', 'Ultra']],
    ['fov', 'FOV', [55, 62, 69, 75, 82, 90]],
    ['sens', 'Ratón|Mouse', [20, 35, 50, 70, 95]],
    ['pad', 'Mando|Gamepad', [20, 35, 50, 70, 95]],
    ['invert', 'Invertir Y|Invert Y'],
    ['drag', 'Girar arrastrando|Drag to look'],
    ['blade', 'Arma visible|Show weapon'],
    ['music', 'Música|Music'],
    ['air', 'Ambiente|Ambience'],
    ['voices', 'Voces y susurros|Voices and whispers'],
    ['mist', 'Niebla baja|Ground mist'],
    ['fx', 'Efectos|Effects'],
    ['lang', 'Idioma|Language', ['ES', 'EN']],
  ],
  [
    ['difficulty', 'Dificultad|Difficulty', ['Exploración|Explore', 'Normal', 'Pesadilla|Nightmare']],
    ['font', 'Texto|Text', [85, 100, 115, 130]],
    ['bright', 'Brillo|Brightness', [85, 95, 105, 115, 130, 145]],
    ['contrast', 'Contraste|Contrast', [90, 100, 112, 120, 130]],
    ['still', 'Reducir movimiento|Reduce motion'],
    ['flash', 'Reducir destellos|Reduce flashes'],
    ['effects', 'Intensidad visual|Visual effects'],
    ['markers', 'Marcadores|Markers'],
    ['compass', 'Brújula|Compass'],
    ['tips', 'Ayudas|Hints'],
    ['mini', 'HUD mínimo|Minimal HUD'],
    ['subs', 'Subtítulos ambientales|Ambient captions'],
  ],
]
function settings(n, sel = 0) {
  let items = preferences[n].map(([k, a, v], j) => {
    const b = typeof o[k] === 'boolean',
      idx = typeof v?.[0] === 'string'
    v = v || [0, 20, 40, 60, 80, 100]
    return btn(tr(a) + '　·　' + (b ? tr(o[k] ? 'Sí|On' : 'No|Off') : idx ? tr(v[o[k]]) : o[k]), () => {
      o[k] = b ? !o[k] : idx ? (o[k] + 1) % v.length : v[(v.indexOf(o[k]) + 1) % v.length]
      options()
      settings(n, j)
      buttons()[j].scrollIntoView({ block: 'nearest' })
    })
  })
  page(
    'settings',
    n ? 'Accesibilidad|Accessibility' : 'Opciones|Options',
    '',
    [...items, ret(prior)],
    prior,
    '↵　·　' + tr('Cambiar|Cycle'),
  )
}
function controls() {
  page(
    'controls',
    'Controles|Controls',
    '<div class="log"><p>' +
      tr(
        'Ratón o flechas para mirar. Clic izquierdo ataca, derecho bloquea. También puedes arrastrar para girar.|Look with mouse or arrows. Left click attacks, right blocks. You may also drag to turn.',
      ) +
      '</p><p>' +
      Object.keys(bind)
        .map((k, j) => '<b>' + code(k) + '</b> ' + tr(captions[j]))
        .join('　') +
      '</p><p>' +
      tr(
        'Mando estándar · Sticks mover/mirar. A interactuar, B esquiva/volver, X ataque, Y Ojo. LB bloqueo, RB correr, LT sigilo, RT fuerte. Cruceta ↑ pista, ↓ curar, ← mapa, → diario. Start pausa, Select inventario, L3 distraer, R3 pulso.|Standard pad · Sticks move/look. A use, B dodge/back, X attack, Y Eye. LB block, RB sprint, LT sneak, RT heavy. D-pad ↑ hint, ↓ heal, ← map, → journal. Start pause, Select inventory, L3 distract, R3 pulse.',
      ) +
      '</p></div>',
    [
      btn('Reasignar teclas|Rebind keys', () => rebind()),
      btn('Restablecer teclas|Reset keys', () => {
        Object.assign(bind, bindings)
        options()
        controls()
      }),
      ret(prior),
    ],
    prior,
  )
}
function rebind(j = 0) {
  page(
    'rebind',
    'Teclado|Keyboard',
    '',
    [
      ...Object.keys(bind).map((k, i) =>
        btn(tr(captions[i]) + ' · ' + code(k), () => {
          remap = [k, i]
          notice('Pulsa una tecla · Esc cancela|Press a key · Esc cancels', 10000)
        }),
      ),
      ret(controls),
    ],
    controls,
    '404',
    j,
  )
  buttons()[j]?.scrollIntoView({ block: 'nearest' })
}
function logBook() {
  return s.mem
    .map((i) => '<h3>' + num(i) + ' · ' + tr(region[i][0]) + '</h3><p>' + tr(region[i][4]) + '</p>')
    .join('')
}
function stateText() {
  if (s.open)
    return (
      tr(vigils[s.i][0]) +
      ' · ' +
      (s.songs.includes(s.i) ? '✓' : vigils[s.i][1].split('').join('  ')) +
      '　✦ ' +
      s.songs.length +
      '/10'
    )
  return s.i === 2 || s.i === 8
    ? ['A', 'C', 'D'].map((k, j) => name(k) + ' ' + s.dials[j]).join(' · ')
    : s.i === 7 || s.i === 4
      ? s.dials.map((v, j) => name('ACD'[j]) + (v ? ' ✓' : ' ○')).join(' · ')
      : Math.min(3, s.stage) + ' / 3'
}
function objective() {
  if (tracking) return tracking
  if (!s.inside && s.y < -2.5) {
    if (s.houses[s.i] < 4) return houseGoal(s)
    if (s.y < -27.5 && stepFor(s)) return stepFor(s)[0]
  }
  return goal(s)
}
function terraceLog() {
  const r = rites[s.i]
  return (
    '<p><b>' +
    tr('Terraza sur|South terrace') +
    ' · ' +
    tr(r[0]) +
    ' · ' +
    s.trials[s.i] +
    '/' +
    sequence(s).length +
    '</b><br>' +
    tr(
      s.houses[s.i] < 4
        ? 'Primero dicta sentencia en W.|First give a verdict at W.'
        : stepFor(s)
          ? r[2]
          : r[3],
    ) +
    '</p>'
  )
}
function terrace(t) {
  const i = s.i,
    r = rites[i]
  if (s.houses[i] < 4) {
    tracking = houseGoal(s)
    return dialog(r[0], terraceLog() + '◇ ' + name(tracking))
  }
  const before = stepFor(s)
  if (before) {
    const ok = offer(s, t, act)
    audio.sound(ok ? ['low', 'bell', 'high']['KNZ'.indexOf(t.id)] : 'click')
    if (!ok)
      return dialog(
        r[0],
        tr('La piedra sigue fría. Pide una pista con |The stone stays cold. Ask for a hint with ') +
          code('hint') +
          terraceLog(),
      )
    act.help = ''
    tracking = stepFor(s)?.[0] || ''
    if (!tracking) {
      s.eye = false
      options()
      addInk(-8)
    }
    save()
    if (tracking) return dialog(r[0], name(t.id) + ' ✓' + terraceLog())
  }
  return dialog(r[0], terraceLog(), [
    btn('Bajar al santuario H|Descend to sanctuary H', () => cross('H')),
    ret(resume),
  ])
}
function houseLog() {
  const n = s.houses[s.i],
    c = cases[s.i]
  return (
    '<p><b>' +
    tr(c[0]) +
    ' · ' +
    s.houses.filter((x) => x >= 4).length +
    '/10</b><br>' +
    tr(
      'Al sur de la entrada, contrasta U y V ante el juez W. M permite marcar la ruta.|South of the entrance, compare U and V before judge W. Track the route with M.',
    ) +
    (n >= 4 || n & 1 ? '<br>U · ' + tr(c[1]) : '') +
    (n >= 4 || n & 2 ? '<br>V · ' + tr(c[2]) : '') +
    (n >= 4 ? '<br>✦ ' + tr(n === 4 ? 'Voz liberada|Voice freed' : 'Pasadizo abierto|Passage open') : '') +
    '</p>'
  )
}
function hourLog() {
  const i = s.i,
    n = s.hours[i],
    r = hours[i]
  if (!s.open || (!n && s.votes.length > i)) return ''
  return (
    '<p><b>' +
    tr(r[0]) +
    '</b><br>' +
    tr(
      n
        ? r[1]
        : 'Cruza a pie bajo el aro de X y busca J al norte.|Walk beneath the hoop at X to find J to the north.',
    ) +
    (n === 2 || n >= 4 ? '<br>F · ' + tr(r[2]) : '') +
    (n >= 3 ? '<br>S · ' + tr(r[3]) : '') +
    (n >= 5
      ? '<br>' + tr(r[7]) + '<br>✦ ' + tr(n === 5 ? 'Hora compartida|Hour shared' : 'Hora guardada|Hour kept')
      : '') +
    '</p>'
  )
}
function hourHint(k = goal(s)) {
  return (
    name(k) +
    ' · ' +
    tr(
      {
        J: 'Al norte de X. Rodea el trono.|North of X. Walk around the throne.',
        F: 'Cierra el Ojo|Close the Eye',
        S: 'Abre el Ojo|Open the Eye',
        Y: 'Compara F y S en el diario.|Compare F and S in the journal.',
      }[k] || '',
    )
  )
}
function petition(id) {
  const i = s.i,
    r = hours[i],
    n = s.hours[i]
  if (!waiting(s))
    return dialog(r[0], hourLog() || tr('La hora ha pasado.|The hour has passed.'), [
      btn('Volver al trono|Return to the throne', () => cross('B')),
      ret(resume),
    ])
  if (id !== 'Y') {
    if (n && ((id === 'F' && s.eye && [1, 3].includes(n)) || (id === 'S' && !s.eye && [1, 2].includes(n)))) {
      tracking = id
      return notice(hourHint(id) + ' · ' + code('eye') + ' / Y')
    }
    if (record(s, id)) {
      save()
      audio.sound(id === 'S' ? 'ghost' : id === 'F' ? 'bell' : 'raven')
    }
    tracking = goal(s)
    const beast = hunters[i % 5]
    return dialog(
      r[0],
      hourLog() + (id === 'J' ? '<br>' + tr(beast[0]) + ' · ' + tr(beast[1]) : '') + '<br>◇ ' + hourHint(),
    )
  }
  if (n !== 4) return notice(hourHint())
  function choose(answer) {
    if (answer !== r[6]) {
      audio.sound('click')
      return dialog(
        r[0],
        tr(
          'La cerradura devuelve la llave. Relee ambas huellas.|The lock spits out the key. Read both traces again.',
        ) + hourLog(),
        [btn('Reintentar|Retry', () => petition('Y')), ret(resume)],
      )
    }
    const complete = (value) => {
      if (!resolveHour(s, answer, value)) return resume()
      mob = null
      s.eye = false
      options()
      tracking = 'B'
      save()
      audio.sound('gate')
      return dialog(r[0], tr(r[7]), [
        btn('Regresar al trono B|Return to throne B', () => cross('B')),
        ret(resume),
      ])
    }
    dialog(
      r[0],
      tr(
        'Queda una hora antes de que suene el bronce. ¿Quién se la lleva?|One hour remains before the bell. Who gets it?',
      ),
      [
        btn(
          i === 9
            ? 'Dársela a Iria · −6 corrupción|Give it to Iria · −6 corruption'
            : 'Abrigar a los viajeros · −6 corrupción y ralentiza al próximo cazador|Shelter travellers · −6 corruption and slow the next hunter',
          () => complete(5),
        ),
        btn('Guardarla · hasta +30 PS y +1 bálsamo|Keep it · up to +30 HP and +1 balm', () => complete(6)),
        ret(resume),
      ],
    )
  }
  dialog(
    r[0],
    hourLog() + '<b>' + tr(r[4]) + '</b>',
    r[5].map((label, j) => btn(label, () => choose(j))).concat([ret(resume)]),
  )
}
function journal() {
  let b =
    '<div class="log"><b>' +
    tr('Objetivo|Objective') +
    ' · ' +
    name(goal(s)) +
    '</b><p>' +
    (s.read ? line(2) + '<br>' + line(3) : tr('Acércate a la señal de oro.|Approach the golden sign.')) +
    '</p>' +
    stateText() +
    (s.inside ? '' : hourLog() + houseLog() + terraceLog()) +
    '<p>' +
    tr(
      'Testigos ocultos en I, III, V, VII y IX. Recoge una memoria en cada región antes de cruzar el umbral.|Witnesses hide in I, III, V, VII and IX. Find one memory per region before crossing the threshold.',
    ) +
    '</p></div>'
  page(
    'journal',
    line(0),
    b,
    [
      btn('Archivo y decisiones|Archive and decisions', archive),
      btn('Cartas de Iria|Iria’s letters', lettersPage),
      btn('Bestiario|Bestiary', bestiary),
      btn('Mapa|Map', mapPage),
      ret(resume),
    ],
    resume,
    'Aldren · ' + num(s.i),
  )
}
function archive() {
  page(
    'archive',
    'Archivo|Archive',
    '<div class="log">' +
      s.votes
        .map(
          (v, i) => '<p>' + num(i) + ' · ' + tr(region[i][1]) + '<br><b>' + tr(region[i][6 + v]) + '</b></p>',
        )
        .join('') +
      logBook() +
      '</div>',
    [ret(journal)],
    journal,
    s.mem.length + ' / 10',
  )
}
function lettersPage() {
  let a =
    '<div class="log"><p>' +
    tr(
      'Cada carta comienza en una región impar y tiene respuesta en la siguiente. Busca P en el mapa. Resolver el intercambio reduce la corrupción o restaura la salud.|Every odd region has a letter with an answer in the next. Find P on the map. Finish an exchange to reduce corruption or restore health.',
    ) +
    '</p>'
  for (let i of s.letters) {
    const d = s.debts[Math.floor(i / 2)]
    a +=
      '<h3>' +
      num(i) +
      ' · ' +
      tr(letters[i][0]) +
      '</h3><p>' +
      tr(letters[i][1]) +
      (i % 2 && d ? '<br><b>' + tr(letters[i][d + 3]) + '</b>' : '') +
      '</p>'
  }
  page(
    'letters',
    'Cartas de Iria|Iria’s letters',
    a + '</div>',
    [ret(journal)],
    journal,
    s.letters.length + ' / 10',
  )
}
function bestiary() {
  page(
    'beasts',
    'Bestiario|Bestiary',
    '<div class="log">' +
      s.seen
        .map(
          (i) =>
            '<p>' +
            num(i) +
            ' · ' +
            tr(foes[i]) +
            ' · ' +
            tr(styles[i % 4]) +
            (s.slain.includes(i) ? ' †' : '') +
            '</p>',
        )
        .join('') +
      s.hours
        .map((n, i) =>
          n || s.hunted.includes(i)
            ? '<p>' +
              num(i) +
              ' · ' +
              tr(hunters[i % 5][0]) +
              ' · ' +
              tr(hunters[i % 5][1]) +
              (s.hunted.includes(i) ? ' †' : '') +
              '</p>'
            : '',
        )
        .join('') +
      s.votes.map((v, i) => '<p>' + tr(region[i][1]) + '</p>').join('') +
      '</div>',
    [ret(journal)],
    journal,
  )
}
function routes() {
  const high = frontier(s)
  page(
    'routes',
    'Senda del bronce|Bronze road',
    '<p>' +
      tr(
        'Viaja junto a un santuario H. ✦ Hay un eco de Iria en el cuervo R. Busca memorias L en la región siguiente.|Travel beside a sanctuary H. ✦ Iria’s echo awaits at raven R. Seek memories L in the next region.',
      ) +
      '</p>',
    [
      ...region.map((r, i) =>
        btn(
          num(i) +
            ' · ' +
            (i > high ? '—' : tr(r[0])) +
            (i === s.i ? ' ◉' : available(s, i) ? ' ✦' : '') +
            (s.houses[i] >= 4 ? ' W ' + s.trials[i] + '/' + rites[i][1].split(' ').length : ''),
          () => {
            if (nearby()?.id === 'H' && !s.inside) begin(travel(s, i))
          },
          i === s.i || i > high || nearby()?.id !== 'H' || s.inside,
        ),
      ),
      ret(mapPage),
    ],
    mapPage,
  )
}
function mapPage() {
  let m = mapFor(s),
    id = objective(),
    a = '<div class="map">'
  for (let y = m.rows.length - 1; y >= 0; y--)
    for (let x = 0; x < 9; x++) {
      let h = x === Math.round(s.x / 5) + 4 && y === Math.round(s.y / 5) + m.offset,
        t = m.rows[y][x]
      a +=
        '<i class="' +
        (h ? 'here' : t === id ? 'there' : t === '.' ? '' : 'tile') +
        '">' +
        (h ? '●' : '.+@'.includes(t) ? '' : t) +
        '</i>'
    }
  a +=
    '</div><p>● ' +
    tr('Tú|You') +
    '　' +
    Object.keys(m.sites)
      .filter((k) => !'@G'.includes(k))
      .map((k) => k + ' ' + name(k))
      .join(' · ') +
    '</p>'
  const track = (k) => {
    tracking = k
    resume()
    if (k === 'P') notice(tr('Carta · |Letter · ') + tr(letters[s.i][0]))
  }
  let items = [btn(tr('Principal|Main') + ' · ' + name(goal(s)), () => track(goal(s)))]
  if (waiting(s) && s.hours[s.i] > 0 && s.hours[s.i] < 4)
    for (const id of 'FS') items.push(btn(id + ' · ' + name(id), () => track(id)))
  if (s.open && !s.songs.includes(s.i))
    items.push(
      btn(tr(vigils[s.i][0]) + ' · ' + (s.beat + 1) + '/' + vigils[s.i][1].length, () =>
        track(vigils[s.i][1][s.beat]),
      ),
    )
  if (!s.inside)
    items.push(
      btn('✦ ' + tr(cases[s.i][0]) + ' · ' + name(s.houses[s.i] >= 4 ? 'W' : houseGoal(s)), () =>
        track(s.houses[s.i] >= 4 ? 'W' : houseGoal(s)),
      ),
    )
  if (!s.inside && s.houses[s.i] >= 4)
    items.push(
      btn(tr('Terraza|Terrace') + ' · ' + tr(rites[s.i][0]) + (stepFor(s) ? '' : ' ✓'), () =>
        track(stepFor(s)?.[0] || 'Z'),
      ),
    )
  if (!s.inside) items.push(btn('Senda del bronce · H|Bronze road · H', routes))
  for (let k of 'HLTP') if (m.sites[k]) items.push(btn('◇ ' + name(k), () => track(k)))
  page('map', line(0), a, [...items, ret(resume)], resume, '↑ N　·　' + tr('Fijar destino|Track destination'))
}
function bag() {
  let b =
    '<p>' +
    tr('Recuerdos|Memories') +
    ' ' +
    s.mem.length +
    '/10　·　' +
    tr('Reliquias|Relics') +
    ' ' +
    s.seals.length +
    '/5<br>' +
    s.seals.map((i) => tr(relics[i / 2])).join(' · ') +
    '</p><p>' +
    tr(
      'Pulso del Ojo · Repele a cambio de corrupción. La daga consume menos resistencia. El sable inflige más daño.|Eye pulse · Repel at the cost of corruption. The knife uses less stamina. The sabre deals more damage.',
    ) +
    '</p>'
  page(
    'bag',
    'Inventario|Inventory',
    b,
    [
      btn(
        tr('Hechizo|Spell') + ' · ' + tr(spells[s.spell]),
        () => {
          const choices = unlockedSpells(s)
          s.spell = choices[(choices.indexOf(s.spell) + 1) % choices.length]
          save()
          bag()
        },
        unlockedSpells(s).length < 2,
      ),
      btn(
        tr('Beber bálsamo|Drink balm') + ' × ' + s.flask,
        () => {
          resume()
          heal()
        },
        !s.flask || s.hp >= 100,
      ),
      ...gear.map((g, i) =>
        btn(
          (s.weapon === i ? '◆ ' : '') + tr(g),
          () => {
            s.weapon = i
            save()
            bag()
          },
          (i === 1 && !s.mem.length) || (i === 2 && s.seals.length < 2) || (i === 3 && !s.songs.length),
        ),
      ),
      ret(resume),
    ],
    resume,
    'Aldren Voss',
  )
}
function nearby() {
  return Object.values(mapFor(s).sites)
    .filter((t) => !'@G'.includes(t.id) && dist(t, s) < (t.id === 'B' ? 3.3 : 2.55) && sight(s, s, t))
    .sort((a, b) => dist(s, a) - dist(s, b))[0]
}
function dialog(title, text, items = [btn('Seguir|Proceed', resume)], prev = resume) {
  page('dialog', title, '<p>' + tr(text) + '</p>', items, prev, num(s.i) + '　·　' + line(0))
}
function addInk(n) {
  s.ink = clamp(s.ink + n, 0, 100)
}
function hint() {
  if (waiting(s) && s.y >= -2.5 && !s.beat) {
    tracking = goal(s)
    return notice(hourHint(), 5500)
  }
  if (!s.inside && s.houses[s.i] >= 4 && (s.y < -2.5 || (tracking && 'KNZ'.includes(tracking)))) {
    const step = stepFor(s)
    if (!step) return notice('K · N · Z → H')
    const next = s.i + '-' + s.trials[s.i],
      reveal = act.help === next
    act.help = next
    if (reveal) tracking = step[0]
    return notice(
      reveal
        ? name(step[0]) + ' · ' + tr(gestures[step.slice(1)])
        : tr(rites[s.i][2]) + ' · ' + code('hint') + ' +',
      8500,
    )
  }
  if (!s.inside && s.houses[s.i] < 4 && (s.y < -2.5 || ('UVW'.includes(tracking) && tracking))) {
    tracking = houseGoal(s)
    return notice(
      tr(cases[s.i][0]) +
        ' · ' +
        name(tracking) +
        ' · ' +
        tr('J para revisar las pruebas|J to review evidence'),
      5500,
    )
  }
  if (s.open && !s.songs.includes(s.i)) {
    notice(
      stateText() +
        ' · ' +
        tr('Una marca por número. Sigue el orden.|One notch per number. Follow the sequence.'),
      6000,
    )
    return
  }
  audio.sound('raven', -0.52)
  notice(
    !s.read
      ? tr('Sigue el rombo dorado. Interactúa de cerca.|Follow the golden diamond. Interact up close.')
      : s.open
        ? tr('Sube las gradas del norte.|Climb the northern steps.')
        : line(3) + '　' + stateText(),
    7500,
  )
}
function cross(id) {
  const q = mapFor(s).sites[id]
  for (const [x, y] of [
    [0, -1.7],
    [1.7, 0],
    [-1.7, 0],
    [0, 1.7],
  ]) {
    if (clear(s, q.x + x, q.y + y)) {
      s.x = q.x + x
      s.y = q.y + y
      changeBank()
      s.a = Math.atan2(-x, -y)
      s.pitch = 0
      tracking = id
      save()
      audio.sound('gate')
      resume()
      return
    }
  }
  resume()
}
function hearing(id) {
  const i = s.i,
    c = cases[i],
    n = s.houses[i]
  if (id !== 'W') {
    investigate(s, id)
    tracking = n >= 4 ? 'W' : houseGoal(s)
    audio.sound(id === 'U' ? 'gate' : 'ghost', id === 'U' ? -0.55 : 0.55)
    save()
    return dialog(c[0], tr(c[id === 'U' ? 1 : 2]) + '<br>◇ ' + name(tracking))
  }
  if (n === 4)
    return dialog(
      c[0],
      'Escalera sur → terraza. El juez se ha quedado sin voz. La criatura ha dejado el camino.|South stairs → terrace. The judge has lost his voice. The creature has left the road.',
    )
  if (n === 5)
    return dialog(
      c[0],
      'El pasadizo de cera lleva a la memoria L. Para subir a la terraza, vuelve al patio y sigue al sur.|The wax passage leads to memory L. To climb to the terrace, return to the court and head south.',
      [btn('Cruzar hacia L|Cross to L', () => cross('L')), ret(resume)],
    )
  if (n !== 3) {
    tracking = houseGoal(s)
    return dialog(
      c[0],
      tr(
        '«Solo declaro ante dos testigos. Trae el registro y la declaración sellada».|“I need two witnesses. Bring the record and the sealed testimony.”',
      ) +
        '<br>◇ ' +
        name(tracking),
    )
  }
  function choose(value) {
    if (!settle(s, value)) return resume()
    if (value === 4) mob = null
    save()
    audio.sound('bell')
    if (value === 5) return hearing('W')
    dialog(
      c[0],
      'El juez exhala. Una figura se deshace al otro lado de la puerta. −12 corrupción. Sube al sur para leer la inscripción de la terraza.|The judge exhales. Across the threshold a figure dissolves. −12 corruption. Climb south to read the terrace inscription.',
    )
  }
  function answer(j) {
    if (investigate(s, 'W', j) !== 'solved')
      return dialog(
        c[0],
        tr('«No encaja. Lee ambas declaraciones».|“That does not fit. Read both statements.”') + houseLog(),
        [btn('Volver a declarar|Try again', () => hearing('W')), ret(resume)],
      )
    dialog(
      c[0],
      '«Tendré que usar la voz de alguien para abrirte el paso». La cera tibia conserva las huellas de Iria. Elige una vez.|“I must use someone’s voice to open your way.” Warm wax bears Iria’s fingerprints. Choose once.',
      [
        btn(
          'Liberar la voz · disipa al enemigo y −12 corrupción|Free the voice · banish foe and −12 corruption',
          () => choose(4),
        ),
        btn('Sellar la voz · atajo a L y +1 bálsamo|Bind the voice · shortcut to L and +1 balm', () =>
          choose(5),
        ),
        ret(resume),
      ],
    )
  }
  page(
    'dialog',
    c[0],
    houseLog() + '<b>' + tr(c[3]) + '</b>',
    [...c[4].map((a, j) => btn(a, () => answer(j))), ret(resume)],
    resume,
  )
}
function interact() {
  const t = nearby()
  if (!t) {
    notice(
      'Acércate a la señal. Abre el mapa para trazar una ruta.|Move closer. Open the map to plot a route.',
    )
    return
  }
  const { id } = t,
    i = s.i,
    j = 'ACD'.indexOf(id)
  if (id === tracking) tracking = ''
  if ('JFSY'.includes(id)) return petition(id)
  if ('KNZ'.includes(id)) return terrace(t)
  if ('UVW'.includes(id)) return hearing(id)
  if ('123'.includes(id)) {
    let [title, seq, lore] = vigils[i],
      result = ring(s, id)
    audio.sound(['low', 'bell', 'high'][+id - 1], (t.x - s.x) / 3)
    save()
    if (result === 'done' || result === 'won')
      return dialog(
        title,
        tr(lore) +
          '<br>✦ ' +
          s.songs.length +
          '/10' +
          (result === 'won' ? tr(' · +1 bálsamo · −10 corrupción| · +1 balm · −10 corruption') : ''),
      )
    tracking = seq[s.beat]
    notice(
      tr(result === 'miss' ? 'Se rompe el compás|Rhythm broken' : 'Resuena|Resonance') +
        ' · ' +
        seq.split('').join('  ') +
        ' · ' +
        s.beat +
        '/' +
        seq.length,
      4500,
    )
    return
  }
  if (id === 'R') {
    if (i < frontier(s) && s.mem.includes(i + 1)) {
      const first = available(s, i)
      if (first) {
        s.atlas.echoes.push(i)
        addInk(-8)
        save()
        audio.sound('ghost')
      }
      return dialog(
        'Los años prestados|Borrowed years',
        tr(echoes[i]) +
          '<br>✦ ' +
          s.atlas.echoes.length +
          '/9' +
          (first
            ? tr(' · −8 corrupción · Retorno en inventario| · −8 corruption · Recall in inventory')
            : ''),
      )
    }
    s.read = true
    audio.sound('raven')
    save()
    const memory =
      i && s.mem.includes(i - 1)
        ? '<p>' +
          tr('El cuervo recuerda|The raven remembers') +
          ' · ' +
          tr(region[i - 1][6 + s.votes[i - 1]]) +
          '</p>'
        : ''
    dialog(
      name(id),
      line(2) +
        '<br><br><b>' +
        line(3) +
        '</b>' +
        memory +
        (s.houses[i] >= 4
          ? ''
          : '<br><br>✦ ' +
            tr(cases[i][0]) +
            ' · ' +
            tr('Al sur de la entrada · M para marcar|South of the entrance · M to track')),
    )
    return
  }
  if (id === 'P') {
    const a = letters[i],
      k = Math.floor(i / 2)
    if (!s.letters.includes(i)) s.letters.push(i)
    save()
    if (i % 2 && s.letters.includes(i - 1) && !s.debts[k]) {
      const choose = (d) => {
        s.debts[k] = d
        if (d === 1) addInk(-12)
        else {
          s.hp = 100
          s.flask = Math.min(s.flask + 1, 5)
        }
        save()
        audio.sound('heal')
        dialog(a[0], a[d + 3])
      }
      dialog(a[0], a[1], [
        btn(tr(a[2]) + ' · −12 ' + tr('corrupción|corruption'), () => choose(1)),
        btn(tr(a[3]) + ' · +✚', () => choose(2)),
        ret(resume),
      ])
    } else
      dialog(
        a[0],
        tr(a[1]) +
          '<br><br><b>' +
          tr(
            i % 2
              ? s.debts[k]
                ? a[s.debts[k] + 3]
                : 'Falta la carta anterior.|The previous letter is missing.'
              : 'Busca la respuesta en la siguiente región.|Find the reply in the next region.',
          ) +
          '</b>',
      )
    return
  }
  if (id === 'H') {
    const rest = () => {
      s.rest = true
      s.hp = s.st = 100
      s.flask = Math.max(s.flask, 3)
      s.eye = false
      addInk(-18)
      options()
      audio.sound('heal')
      save()
      resume()
      notice('El bronce recuerda tu nombre.|The bronze remembers your name.')
    }
    dialog(
      name(id),
      'Descansar restablece la salud y tres bálsamos. Disipa 18 de corrupción.|Rest restores health and three balms. Clears 18 corruption.',
      [
        btn('Descansar|Rest', rest),
        btn('Guardar|Save', () => slots(true)),
        btn('Senda del bronce|Bronze road', routes),
        ret(resume),
      ],
    )
    return
  }
  if (id === 'L') {
    if (!s.mem.includes(i)) {
      s.mem.push(i)
      s.flask = Math.min(5, s.flask + 1)
      audio.sound('eye')
      save()
    }
    dialog(
      name(id) + ' · ' + s.mem.length + '/10',
      line(4) +
        '<br><br><b>' +
        tr('Bálsamo|Balm') +
        ' +' +
        (48 + s.mem.length * 2) +
        (s.mem.length >= 5 ? tr(' · Ojo sereno| · Calm Eye') : '') +
        (s.mem.length >= 8 ? tr(' · Aura de temor| · Aura of fear') : '') +
        '</b>',
    )
    return
  }
  if (id === 'T') {
    if (s.seals.includes(i)) return dialog(name(id), relics[i / 2])
    if (!s.eye)
      return notice('Oyes una voz detrás de la piedra. Abre el Ojo.|A voice behind stone. Open the Eye.')
    const take = (n) => {
      s.seals.push(i)
      if (n) addInk(16)
      else s.hp = Math.max(1, s.hp - 15)
      save()
      audio.sound('bell')
      dialog(name(id), relics[i / 2])
    }
    dialog(name(id), ghosts[i / 2], [
      btn('Compartir el dolor · −15 PS|Share the pain · −15 HP', () => take(0)),
      btn('Tomar su recuerdo · +16 corrupción|Take their memory · +16 corruption', () => take(1)),
      ret(resume),
    ])
    return
  }
  if (waiting(s) && (id === 'B' || id === 'X')) {
    tracking = goal(s)
    return dialog(hours[i][0], hourLog() + '◇ ' + hourHint())
  }
  if (id === 'X') {
    if (s.votes.length <= i)
      return notice('Todavía te esperan en el trono.|You are still expected at the throne.')
    let missed =
      (s.songs.includes(i) ? '' : tr(vigils[i][0]) + ' · ') +
      (!s.mem.includes(i) ? name('L') : '') +
      (i % 2 === 0 && !s.seals.includes(i) ? '　' + name('T') : '')
    dialog(
      name(id),
      tr('Los santuarios te permiten regresar.|Sanctuaries allow you to return.') +
        (missed ? '<br>' + tr('Pendiente|Missing') + ' · ' + missed : ''),
      [btn('Cruzar|Cross', () => begin(next(s))), ret(resume)],
    )
    return
  }
  if (id === 'B') {
    if (!s.open) return hint()
    if (i === 9) return throne()
    if (s.votes.length > i) return notice(name('X'))
    audio.play(11)
    dialog(
      line(1),
      line(5) +
        (s.ink >= 55
          ? '<br><b>' + tr('El sol habla contigo a la vez.|The sun speaks in unison with you.') + '</b>'
          : ''),
      [0, 1]
        .map((v) =>
          btn(line(6 + v) + (v ? '　◆ +10' : '　◇ −5'), () => {
            s.votes.push(v)
            addInk(v ? 10 : -5)
            s.hp = Math.min(100, s.hp + (v ? 20 : 8))
            save()
            audio.sound('low')
            resume()
            notice(
              tr(
                v
                  ? 'Una voz se queda contigo.|A voice stays within you.'
                  : 'El cuervo repite la voz liberada.|The raven repeats the freed voice.',
              ) +
                '　·　' +
                name('X'),
            )
          }),
        )
        .concat([ret(resume)]),
    )
    return
  }
  if (j < 0 || !s.read) return hint()
  if (s.open) return notice('La reja está abierta.|The gate is open.')
  const attempt = (a = -1) => {
    const before = s.inside
    const result = puzzle(s, id, a)
    if (result === 'accuse')
      return dialog(
        '¿Quién suplanta a un vivo?|Who impersonates the living?',
        line(3),
        questions[2][0].map((x, k) => btn(x, () => attempt(k))).concat([ret(resume)]),
      )
    if (result === 'eye') return notice(tr('Abre el Ojo|Open the Eye') + ' · ' + code('eye') + ' / Y')
    if (result === 'wrong') {
      addInk(3)
      save()
      resume()
      audio.sound('hurt')
      notice(line(3), 6200)
      return
    }
    if (s.inside !== before) {
      tracking = ''
      spawn()
      flash('#6bd0ff44')
    }
    if (i === 1 && s.stage === 1 && Math.abs(s.x) < 2.6 && Math.abs(s.y - 22.5) < 0.48) s.y = 21.9
    audio.sound(i === 1 ? ['high', 'bell', 'low'][j] : result === 'open' ? 'gate' : 'bell')
    save()
    resume()
    if (i === 0 && id === 'A') {
      act.haunt = 4
      audio.sound('ghost', -0.7)
      dialog(
        'La décima tumba|The tenth grave',
        'Bajo la lápida, una mano con tu anillo tira desde dentro de la tierra. En la palma se enciende una raíz.|Beneath the stone a hand wearing your ring pulls from inside the earth. A root lights up in its palm.',
      )
    } else
      notice(
        result === 'open'
          ? 'Gradas abiertas. Pasa el trono y busca J al norte de X.|Stairs open. Pass the throne and find J north of X.'
          : i === 3 && j < 2
            ? tr(
                j
                  ? 'El ciervo rojo certifica el paso.|The red stag certifies the pass.'
                  : 'El paso lleva el sello del ciervo.|The pass bears the stag seal.',
              )
            : stateText(),
        3600,
      )
  }
  if (i === 4 || (i === 3 && j === 2))
    return dialog(
      name(id),
      i === 4 ? line(3) : '¿Qué ruta señalas?|Which route do you signal?',
      questions[i === 4 ? 0 : 1][j].map((a, k) => btn(a, () => attempt(k))).concat([ret(resume)]),
    )
  if (i === 7)
    return dialog(
      name(id),
      [
        'Nací el primer invierno. Mi madre dibujaba mi sombra con tiza.|I was born the first winter. Mother drew my shadow in chalk.',
        'Ayer cumplí treinta. Al alba mi sombra cayó sobre el vino.|I turned thirty yesterday. At dawn my shadow fell across the wine.',
        'Tengo trescientos veinte años. Aún recuerdo cómo mi sombra pisaba la de mi padre.|I am three hundred and twenty. I remember my shadow stepping on my father’s.',
      ][j],
      [btn('Anotar|Record', () => attempt())],
    )
  attempt()
}
function throne() {
  audio.play(12)
  const a = endings(s)
  dialog(
    line(1),
    line(5) +
      '<br><br>' +
      tr('Voces compartidas|Voices shared') +
      ' ' +
      s.votes.filter((v) => !v).length +
      '/9　·　' +
      tr('Recuerdos|Memories') +
      ' ' +
      s.mem.length +
      '/10　·　' +
      tr('Testigos|Witnesses') +
      ' ' +
      s.seals.length +
      '/5',
    a.map((i) => btn(ends[i][0], () => finish(i))).concat([ret(resume)]),
  )
}
function finish(i) {
  save()
  audio.sound('bell')
  page(
    'end',
    ends[i][0],
    '<p>' +
      tr(ends[i][1]) +
      (s.hours[9] >= 5
        ? '<br>' +
          tr(
            s.hours[9] === 5
              ? 'Iria guarda la última hora para desayunar conmigo. Al otro lado de la ventana amanece en una sola calle.|Iria saves the last hour for breakfast with me. Outside the window, dawn breaks on a single street.'
              : 'Conservo la hora. Cuando por fin vuelvo a la mesa el café se ha secado en el fondo de la taza.|I keep the hour. By the time I return the coffee has dried at the bottom of the cup.',
          ) +
          '<br>' +
          tr('Horas compartidas|Hours shared') +
          ' · ' +
          s.hours.filter((n) => n === 5).length +
          '/10'
        : '') +
      (s.trials.some((n, j) => n === rites[j][1].split(' ').length)
        ? '<br>' +
          tr(
            'Iria conserva las inscripciones de las terrazas completas.|Iria keeps the inscriptions from the completed terraces.',
          ) +
          s.trials
            .map((n, j) => (n === rites[j][1].split(' ').length ? '<br>✦ ' + tr(rites[j][3]) : ''))
            .join('')
        : '') +
      (s.houses.some((n) => n >= 4)
        ? '<br>' +
          tr(
            s.houses.filter((n) => n === 4).length > s.houses.filter((n) => n === 5).length
              ? 'Los liberados acuden al entierro. Cada uno pronuncia una sílaba de mi nombre.|The freed come to the burial. Each speaks a syllable of my name.'
              : 'Los jueces siguen hablando bajo tierra. Iria cierra la última trampilla con el pie.|The judges still speak underground. Iria kicks the last trapdoor shut.',
          )
        : '') +
      (s.atlas.echoes.length === 9
        ? tr(
            '<br>En la cocina, Iria apaga de un soplo las nueve velas. Me ofrece el trozo de tarta con la flor de azúcar. Esta vez lo parto en dos.|<br>In the kitchen Iria blows out all nine candles. She offers me the slice with the sugar flower. This time I cut it in half.',
          )
        : '') +
      (s.songs.length === 10
        ? tr(
            '<br>Las diez vigilias responden. Los niños de Vhaldris cantan por primera vez sin que nadie les dicte la letra.|<br>Ten vigils answer. For the first time the children of Vhaldris sing words of their own.',
          )
        : '') +
      '</p><p><b>' +
      tr(
        s.votes[1]
          ? 'En la catedral, las voces siguen bajo las losas.|In the cathedral the voices remain under the stones.'
          : 'Los niños de Enna abandonan la catedral de dos en dos.|Enna’s children leave the cathedral in pairs.',
      ) +
      '</b></p>' +
      s.debts.map((d, k) => (d ? '<p>' + tr(letters[k * 2 + 1][d + 3]) + '</p>' : '')).join(''),
    [
      btn('Créditos|Credits', () => {
        s = null
        credits()
      }),
      btn('Menú principal|Main menu', home),
    ],
    home,
    '✦　' + num(i) + '　·　' + tr('Epílogo|Epilogue'),
  )
}
const styles = [
  'Vigila. Mantén la distancia.|Watches. Keep your distance.',
  'Rastrea el ruido. Agáchate.|Follows noise. Crouch.',
  'Teme al Ojo. Úsalo para ahuyentarle.|Fears the Eye. Drive it away.',
  'Acecha. El Ojo lo descubre.|Stalks. The Eye reveals it.',
]
function northern() {
  return !s.inside && s.y > 67.5
}
function foeName() {
  return mob?.hunter ? hunters[s.i % 5][0] : foes[s.i]
}
function spawn() {
  act.north = northern()
  act.southern = null
  act.northern = null
  const i = s.i,
    sites = mapFor(s).sites,
    q = sites.C
  const make = ({ x, y }, hunter) => ({
    hunter,
    x,
    y,
    hp: hunter ? 72 + i * 3 : 56 + i * 3,
    timer: 0,
    alert: 0,
    style: hunter ? i % 5 : i % 4,
    hidden: !hunter && i % 4 === 3,
    home: { x, y },
    lure: 0,
    fear: 0,
  })
  if (!s.inside) {
    if (!s.slain.includes(i) && s.houses[i] !== 4) act.southern = make({ x: q.x, y: q.y + 1.48 }, false)
    if (!s.hunted.includes(i) && s.hours[i] < 5 && s.votes.length <= i)
      act.northern = make(path({ ...s, open: true }, sites[i % 2 ? 'F' : 'S'], sites.J)[0], true)
  }
  mob = act.north ? act.northern : act.southern
}
function changeBank() {
  if (act.north === northern()) return
  if (mob) {
    mob.wind = 0
    mob.alert = 0
    mob.lure = 0
  }
  if (act.north) act.northern = mob
  else act.southern = mob
  act.north = northern()
  act.fall = null
  mob = act.north ? act.northern : act.southern
}
function stalk(b, sees, hears, d, crouch, sprint, watched) {
  const k = b.style
  if (sees && !b.known) {
    b.known = true
    notice(tr(hunters[k][0]) + ' · ' + tr(hunters[k][1]), 4100)
  }
  if (k === 2 && watched && b.lure <= 0) {
    b.wind = 0
    b.timer = Math.max(0.35, b.timer)
    return true
  }
  if (k === 4 && act.block && s.st >= 10 && sees && d < 4) b.fear = 1.35
  if (b.lure > 0 || b.fear > 0) return false
  if (k === 0 && sprint && hears && sees && b.alert <= 0) {
    b.last = { x: s.x, y: s.y }
    b.alert = 2.2
    b.rush = true
    audio.sound('call0')
    return false
  }
  if (k === 0 && b.rush && b.alert > 0 && d > 1.5) return false
  b.rush = false
  const senses = [
    sees && d < (crouch ? 1.5 : 5),
    sees && (s.eye || d < 2),
    sees,
    hears && !crouch && elapsed < step,
    sees && d < 3 + s.ink * 0.09,
  ]
  if (senses[k] || (sees && d < 1.6)) {
    b.last = { x: s.x, y: s.y }
    b.alert = k === 1 ? 1.25 : 3
  }
  return false
}
function enemy(dt, sprint, crouch) {
  let b = mob
  if (!b || o.difficulty === 0 || !s.read) return
  if (veil > 0) {
    b.wind = 0
    b.alert = 0
    b.lure = 0
    b.fear = 0.3
    return
  }
  let d = dist(s, b),
    sees = d < 12 && sight(s, b, s),
    hears = d < (crouch ? 1.8 : sprint ? 12 : 6)
  b.timer -= dt
  b.lure -= dt
  b.fear -= dt
  b.alert -= dt
  const looking = sees && Math.cos(Math.atan2(b.x - s.x, b.y - s.y) - s.a) > 0.81
  if (b.hunter) {
    if (stalk(b, sees, hears, d, crouch, sprint, looking)) return
  } else {
    if (sees && !s.seen.includes(s.i)) {
      s.seen.push(s.i)
      notice(tr(foeName()) + ' · ' + tr(styles[b.style]), 3500)
    }
    if (s.i === 3 && sprint && hears && d > 4 && b.lure <= 0 && b.alert <= 0) {
      b.bait = { x: s.x, y: s.y }
      b.lure = 1.5
    }
    if (s.i === 7 && crouch && !s.eye && d > 2 && b.lure <= 0 && dist(b, b.home) < 2) {
      b.alert = 0
      b.hidden = true
      b.wind = 0
      b.timer = Math.max(0.35, b.timer)
      return
    }
    if (s.i === 4 && hears && !sees && b.alert <= 0 && b.lure <= 0) {
      b.bait = { x: s.x, y: s.y }
      b.lure = 3
    }
    if (s.i === 9 && s.eye && sees && b.lure <= 0) {
      b.alert = 4
      b.last = { x: s.x, y: s.y }
    }
    const watched = sees && Math.cos(Math.atan2(b.x - s.x, b.y - s.y) - s.a) > 0.81
    if (s.i === 6 && watched) {
      b.hidden = false
      b.wind = 0
      b.timer = Math.max(0.35, b.timer)
      return
    }
    if (s.i === 5 && s.eye && sees) ((b.lure = 1), (b.bait = b.home))
    if (s.i === 8 && s.ink > 50 && sees && b.lure <= 0) {
      b.alert = 5
      b.last = { x: s.x, y: s.y }
    }
    if (s.eye && (b.style === 2 || s.mem.length >= 8)) b.fear = 2
    if (
      ((sees && d < (b.style === 0 ? 3.7 : b.style === 1 ? 2 : 6) + s.ink * 0.035) ||
        (hears && b.style === 1)) &&
      b.lure <= 0
    ) {
      b.alert = 3
      b.last = { x: s.x, y: s.y }
    }
    b.hidden = b.style === 3 && b.alert <= 0 && d > 3
  }
  const ready = b.alert > 0 && sees && b.fear <= 0 && b.lure <= 0 && d < 1.58 && b.timer <= 0
  if (!ready && b.wind) {
    b.wind = 0
    b.timer = 0.55
  }
  if (ready) {
    if (!b.wind) {
      b.wind = [0.62, 0.52, 0.76, 0.44, 0.68][b.style]
      audio.sound('call' + b.style, Math.sin(Math.atan2(b.x - s.x, b.y - s.y) - s.a))
      notice(tr(foeName()) + ' · ' + tr('¡Cúbrete!|Guard!'), 850)
      return
    }
    b.wind = Math.max(0, b.wind - dt)
    if (b.wind) return
    b.timer = 1.48
    const guarded = act.block && s.st >= 10
    s.hp -= ward > 0 ? 0 : guarded ? 3 : o.difficulty === 2 ? 26 : 14
    if (guarded && !ward) s.st -= 10
    audio.sound(ward || guarded ? 'bell' : 'hurt')
    if (!ward) flash(guarded ? '#c9aa3922' : '#b0201966')
    if (s.hp <= 0) {
      let a = mapFor(s).sites.H
      s.x = s.rest ? a.x : 0
      s.y = s.rest ? a.y - 1.42 : 0
      if (!clear(s, s.x, s.y)) s.x = s.y = 0
      s.hp = 85
      s.flask = 2
      addInk(6)
      spawn()
      save()
      dialog(
        'Otra vigilia|Another vigil',
        'Despiertas con tierra entre los dientes. Conservas tus recuerdos.|You wake with dirt between your teeth. You keep your memories.',
      )
      return
    }
  }
  let dest = b.lure > 0 ? b.bait : b.alert > 0 ? b.last : b.home
  if (!b.hunter && b.alert <= 0 && b.style === 1 && b.lure <= 0)
    dest = { x: b.home.x + Math.sin(s.time) * 1.78, y: b.home.y }
  if (!sight(s, b, dest)) {
    const key = [s.open, s.stage, ...[b.x, b.y, dest.x, dest.y].map((v) => Math.round(v / 5))].join(':')
    if (b.route !== key || s.time >= b.until) {
      b.route = key
      b.until = s.time + 0.45
      b.node = path(s, b, dest)[0]
    }
    dest = b.node || b.home
  }
  let a = Math.atan2(dest.x - b.x, dest.y - b.y),
    v =
      dt *
      (b.hunter
        ? (s.hours[s.i - 1] === 5 ? 0.73 : 1) *
          (b.alert > 0 ? (b.rush ? 4.7 : [2, 2.4, 2.7, 2.05, 1.65][b.style]) : 1.18)
        : b.alert > 0
          ? s.i === 3 && d > 3
            ? 3.5
            : s.i === 6
              ? 2.9
              : 1.82
          : 1.04) *
      (b.fear > 0 ? -1 : 1)
  if (dist(b, dest) > (b.alert > 0 ? 1.1 : 0.35) || b.fear > 0) {
    const old = { x: b.x, y: b.y }
    move(s, b, Math.sin(a) * v, Math.cos(a) * v)
    if (dist(old, b) < 0.004) move(s, b, Math.cos(a) * v, -Math.sin(a) * v)
  }
}
function heal() {
  if (s.flask && s.hp < 100) {
    s.flask--
    s.hp = Math.min(100, s.hp + 48 + s.mem.length * 2)
    audio.sound('heal')
    save()
  } else notice('No puedes beber ahora.|Cannot drink now.')
}
function strike(type) {
  if (combat > 0) return
  if (type === 'spell' && s.spell !== 0) {
    if (s.st < 28) return notice('Falta resistencia|Low stamina')
    if (s.spell === 1) veil = 12
    else if (s.spell === 3) {
      if (s.hp >= 100) return notice('Salud completa|Full health')
      s.hp = Math.min(100, s.hp + 30)
    } else ward = 10
    act.cast = 1
    s.st -= 28
    combat = 1
    addInk(8)
    audio.sound('eye')
    flash('#2d889846')
    notice(spells[s.spell])
    return
  }
  let spell = type === 'spell',
    heavy = type === 'heavy',
    cost = spell ? 14 : (heavy ? 31 : 16) - [0, 5, -2, -4][s.weapon]
  if (s.st < cost) return
  s.st -= cost
  combat = heavy ? 0.84 : spell ? 1.08 : 0.46
  act.attack = 1
  if (spell) addInk(6)
  audio.sound(spell ? 'eye' : 'blade')
  if (!mob) return
  let d = dist(s, mob),
    a = Math.atan2(mob.x - s.x, mob.y - s.y) - s.a
  if (sight(s, s, mob) && d < (spell ? 8 : heavy ? 3.3 : 2.65) && (spell || Math.cos(a) > 0.39)) {
    mob.hp -= spell ? 22 : (heavy ? 44 : 23) + [0, -4, 9, -12][s.weapon] + s.seals.length
    mob.alert = 3
    mob.last = { x: s.x, y: s.y }
    if (spell || s.weapon === 3) mob.fear = spell ? 2.7 : 1.75
    if (heavy && mob.wind) {
      mob.wind = 0
      mob.timer = 0.75
    }
    mob.hit = 0.32
    audio.sound('hurt')
    notice(tr(foeName()) + '　' + Math.max(0, mob.hp), 800)
    if (mob.hp <= 0) {
      if (mob.hunter) s.hunted.push(s.i)
      else s.slain.push(s.i)
      act.fall = { hunter: mob.hunter, x: mob.x, y: mob.y, left: 0.75 }
      mob = null
      save()
      audio.sound('low')
    }
  }
}
function action(k) {
  if (!active) return
  if (k === 'use') interact()
  if (k === 'journal') journal()
  if (k === 'map') mapPage()
  if (k === 'bag') bag()
  if (k === 'pause') pause()
  if (k === 'hint') hint()
  if (k === 'heal') heal()
  if (k === 'eye') {
    s.eye = !s.eye
    if (s.eye) addInk(1)
    options()
    audio.sound('eye')
    notice(
      s.eye ? 'Ojo abierto · La corrupción aumenta|Eye open · Corruption rises' : 'Ojo cerrado|Eye closed',
      1350,
    )
  }
  if (k === 'dodge' && s.st >= 20) {
    s.st -= 20
    trigger = 0.21
    audio.sound('blade')
  }
  if (k === 'lure' && mob) {
    mob.lure = 6
    mob.bait = { x: s.x + Math.sin(s.a) * 6, y: s.y + Math.cos(s.a) * 6 }
    if (!clear(s, mob.bait.x, mob.bait.y, false)) mob.bait = mob.home
    audio.sound('bell', 0.8)
    if (o.subs) notice('Señuelo · 6 s|Decoy · 6 s', 1300)
  }
  if (['hit', 'heavy', 'spell'].includes(k)) strike(k)
}
function update(dt) {
  ward = Math.max(0, ward - dt)
  veil = Math.max(0, veil - dt)
  s.time += dt
  elapsed += dt
  checkpoint += dt

  combat -= dt
  trigger -= dt
  if (act.fall && (act.fall.left -= dt) <= 0) act.fall = null
  if (mob) mob.hit = Math.max(0, (mob.hit || 0) - dt)
  act.cast = Math.max(0, act.cast - dt * 1.7)
  act.attack = Math.max(0, act.attack - dt * 3)
  act.haunt = Math.max(0, act.haunt - dt)
  const down = (k) => key.has(bind[k]),
    pressed = (i) => !!oldPad[i]
  let turn = Number(key.has('ArrowRight')) - Number(key.has('ArrowLeft')),
    tilt = Number(key.has('ArrowUp')) - Number(key.has('ArrowDown'))
  s.a += (turn * 1.95 + axes[2] * o.pad * 0.045) * dt
  s.pitch = clamp(s.pitch + (tilt * 1.34 - axes[3] * o.pad * 0.033 * (o.invert ? -1 : 1)) * dt, -1.34, 1.34)
  const crouch = down('sneak') || pressed(6),
    sprint = (down('run') || pressed(5)) && !crouch && s.st > 3
  act.block = down('block') || pressed(4) || key.has('Mouse2')
  act.h += ((crouch ? 1.04 : 1.62) - act.h) * (1 - Math.exp(-dt * 13))
  let f = Number(down('forward')) - Number(down('back')) - axes[1],
    r = Number(down('right')) - Number(down('left')) + axes[0]
  if (trigger > 0 && !f && !r) f = -1
  let moving = Math.hypot(f, r),
    v = (dt * (trigger > 0 ? 9 : crouch ? 1.62 : sprint ? 5.85 : 3.34)) / Math.max(1, moving)
  move(s, s, (Math.sin(s.a) * f + Math.cos(s.a) * r) * v, (Math.cos(s.a) * f - Math.sin(s.a) * r) * v)
  if (!clear(s, s.x, s.y)) {
    s.x = s.y = 0
    s.pitch = s.a = 0
  }
  if (moving && elapsed > step) {
    step = elapsed + (sprint ? 0.33 : crouch ? 0.79 : 0.51)
    audio.sound([0, 3].includes(s.i) ? 'soil' : 'step')
  }
  s.st = clamp(s.st + dt * (moving && sprint ? -14 : combat <= 0 ? 17 : 0), 0, 100)
  if (s.eye) addInk(dt * (s.mem.length >= 5 ? 0.28 : 0.48))
  if (s.ink >= 90 && o.difficulty > 0) s.hp = Math.max(Math.min(s.hp, 15), s.hp - dt * 0.42)
  changeBank()
  enemy(dt, sprint, crouch)
  if (!active) return
  if (checkpoint > 8) {
    save()
    checkpoint = 0
  }
  if (s.y < -2.5 && s.houses[s.i] === 3 && !act.whisper && dist(s, mapFor(s).sites.W) < 7) {
    act.whisper = true
    audio.sound('ghost', 0.42)
    if (o.subs)
      notice(
        'El juez susurra las últimas palabras de ambos testigos.|The judge whispers the last words of both witnesses.',
        3800,
      )
  }
  const event = direct(
    s,
    dt,
    moving,
    s.y < -2.5 ||
      northern() ||
      mob?.alert > 0 ||
      mob?.lure > 0 ||
      combat > 0 ||
      act.haunt > 0 ||
      !!nearby() ||
      (!s.open && s.stage > 0),
    sprint,
  )
  if (event) {
    const { kind, pan } = event
    act.haunt = kind === 2 ? 0 : kind === 1 ? 5 : 3.6
    audio.sound(kind === 2 ? 'raven' : kind === 1 ? 'ghost' : s.i === 1 ? 'low' : 'ghost', pan)
    if (o.subs)
      notice(
        kind === 0
          ? omens[s.i]
          : kind === 1
            ? 'Una sombra imita tu respiración.|A shadow copies your breathing.'
            : available(s, s.i)
              ? 'Iria llama desde el cuervo.|Iria calls from the raven.'
              : 'El cuervo grazna junto a una puerta.|A raven calls by a door.',
        4000,
      )
  }
}
const omens = [
  'Tu propia voz te llama desde la tumba.|Your voice calls from the grave.',
  'Una cuarta campana, bajo tus pies.|A fourth bell beneath your feet.',
  'Cruje una cadena en el cielo.|A chain creaks in the sky.',
  'Ruedas sobre grava. Luego, un caballo solo.|Wheels on gravel. Then a lone horse.',
  'Cuatro golpes detrás del muro.|Four knocks behind the wall.',
  'Tu madre pronuncia un nombre equivocado.|Mother calls you by the wrong name.',
  'Se rasga un lienzo en una sala vacía.|A canvas tears in an empty room.',
  'Los invitados brindan por tu viuda.|The guests raise a toast to your widow.',
  'Las estrellas deletrean IRIA.|The stars spell IRIA.',
  'Respiras. El cielo espera su turno.|You breathe. The sky waits its turn.',
]
function poll() {
  let pad = Array.from(navigator.getGamepads?.() || []).find(Boolean)
  if (!pad) {
    oldPad = []
    axes.fill(0)
    return
  }
  axes = axes.map((_, j) => (Math.abs(pad.axes[j] || 0) > 0.19 ? pad.axes[j] : 0))
  let now = pad.buttons.map((b) => b.pressed)
  now.forEach((v, j) => {
    if (!v || oldPad[j]) return
    usingPad = true
    audio.unlock()
    if (!active) {
      if (j === 0) document.activeElement?.click()
      if (j === 1 || j === 9) {
        remap = null
        back?.()
      }
      if (j === 12 || j === 14) focus(-1)
      if (j === 13 || j === 15) focus(1)
    } else
      action(
        [
          'use',
          'dodge',
          'hit',
          'eye',
          'block',
          'run',
          'sneak',
          'heavy',
          'bag',
          'pause',
          'lure',
          'spell',
          'hint',
          'heal',
          'map',
          'journal',
        ][j],
      )
  })
  oldPad = now
}
document.addEventListener('keydown', (e) => {
  usingPad = false
  audio.unlock()
  if (!s) audio.play(0)
  if (remap) {
    let [k, i] = remap
    remap = null
    if (e.code !== 'Escape' && !e.code.startsWith('Arrow') && /^[A-Za-z0-9]{2,18}$/.test(e.code)) {
      let other = Object.keys(bind).find((x) => bind[x] === e.code)
      if (other) bind[other] = bind[k]
      bind[k] = e.code
      options()
    }
    rebind(i)
    e.preventDefault()
    return
  }
  if (!active) {
    if (e.code === 'Escape') {
      e.preventDefault()
      back?.()
    }
    if (['ArrowDown', 'ArrowUp'].includes(e.code)) {
      focus(e.code === 'ArrowDown' ? 1 : -1)
      e.preventDefault()
    }
    if (!e.repeat && s && ['journal', 'bag', 'map'].includes(mode) && e.code === bind[mode]) resume()
    return
  }
  if (e.ctrlKey || e.metaKey || e.altKey) return
  e.preventDefault()
  key.add(e.code)
  if (!e.repeat) action(Object.keys(bind).find((k) => bind[k] === e.code))
})
document.addEventListener('keyup', (e) => key.delete(e.code))
document.addEventListener('pointerdown', () => {
  audio.unlock()
  if (!s) audio.play(0)
})
canvas.addEventListener('mousedown', (e) => {
  if (!active) return
  if (e.button === 2) key.add('Mouse2')
  else if (document.pointerLockElement === canvas) action('hit')
  else {
    lookDrag = true
    if (o.drag) return
    try {
      canvas.requestPointerLock()?.catch(() => {})
    } catch {}
  }
})
document.addEventListener('mouseup', () => {
  lookDrag = false
  key.delete('Mouse2')
})
canvas.addEventListener('webglcontextlost', (e) => {
  e.preventDefault()
  if (active) {
    save()
    pause()
  }
  notice('Contexto gráfico perdido|Graphics context lost')
})
canvas.addEventListener('webglcontextrestored', () => {
  view?.invalidate()
  lastHUD = ''
  notice('Gráficos recuperados|Graphics restored')
})
canvas.oncontextmenu = (e) => e.preventDefault()
document.addEventListener('mousemove', (e) => {
  if (
    performance.now() > ignoreMouse &&
    Math.abs(e.movementX) < 220 &&
    Math.abs(e.movementY) < 220 &&
    active &&
    (lookDrag || document.pointerLockElement === canvas)
  ) {
    s.a += e.movementX * o.sens * 0.000045
    s.pitch = clamp(s.pitch - e.movementY * o.sens * 0.000042 * (o.invert ? -1 : 1), -1.34, 1.34)
  }
})
document.addEventListener('pointerlockchange', () => {
  if (!document.pointerLockElement && active && !usingPad) pause()
})
addEventListener('blur', () => {
  if (active) pause()
})
addEventListener('pagehide', () => {
  if (active) save()
})
function draw() {
  const m = mapFor(s),
    id = objective(),
    target = m.sites[id] || m.sites.R,
    near = nearby()
  const routeId = [s.i, s.inside, s.open, s.stage, id, Math.round(s.x / 5), Math.round(s.y / 5)].join(':')
  if (draw.routeId !== routeId) {
    draw.routeId = routeId
    draw.points = path(s, s, target)
  }
  let track = draw.points,
    to = dist(s, target) < 3 ? target : track.find((a) => dist(a, s) > 1.65) || target,
    angle = Math.atan2(to.x - s.x, to.y - s.y) - s.a
  let dir = Math.atan2(Math.sin(angle), Math.cos(angle))
  const d = Math.round(dist(s, target)),
    arrow = ['↑', '↗', '→', '↘', '↓', '↙', '←', '↖'][(Math.round((dir * 4) / Math.PI) + 8) % 8]
  const hudKey = [
    id,
    near?.id,
    arrow,
    d,
    Math.round((s.a * 180) / Math.PI),
    s.stage,
    s.trials[s.i],
    s.hours[s.i],
    northern(),
    s.y < -27.5,
    s.y < -2.5,
    Math.ceil(s.hp),
    Math.round(s.st),
    Math.floor(s.ink),
    s.open,
    s.flask,
    s.weapon,
    s.read,
    s.eye,
    s.dials.join(),
    Math.ceil(ward),
    Math.ceil(veil),
    o.mini,
    o.tips,
    o.compass,
    o.lang,
    code('use'),
    mode,
  ].join(',')
  if (lastHUD !== hudKey) {
    lastHUD = hudKey
    $('north').textContent = o.compass
      ? Math.round(((((s.a * 180) / Math.PI) % 360) + 360) % 360) + '°　' + arrow + '　' + d + ' m'
      : ''
    $('task').innerHTML = o.mini
      ? ''
      : '<small>' +
        num(s.i) +
        ' · ' +
        (northern()
          ? tr(hours[s.i][0])
          : s.y < -27.5
            ? tr(rites[s.i][0])
            : s.y < -2.5
              ? tr(cases[s.i][0])
              : line(0)) +
        '</small><br>' +
        name(id) +
        (needsEye(s, id) && !s.eye ? ' · ' + tr('Abre el Ojo|Open the Eye') : '') +
        ('JFSY'.includes(id)
          ? '<br>' +
            tr(
              {
                J: 'Al norte de X|North of X',
                F: 'Cierra el Ojo|Close the Eye',
                S: 'Abre el Ojo|Open the Eye',
                Y: 'Compara F y S|Compare F and S',
              }[id],
            )
          : 'KNZ'.includes(id)
            ? '<br>' +
              code('journal') +
              tr(' · Inscripción| · Inscription') +
              ' / ' +
              code('hint') +
              tr(' · Pista| · Hint')
            : 'UVW'.includes(id)
              ? '<br>' +
                (s.houses[s.i] >= 4
                  ? tr('Terraza al sur|Terrace to the south')
                  : tr('Contrasta U y V|Compare U and V') + ' · ' + code('journal'))
              : s.read && (!s.open || (tracking && '123'.includes(tracking)))
                ? '<br>' + stateText()
                : '')
    let bar = (n, c) => '<i><u style="width:' + n + '%;background:' + c + '"></u></i>'
    $('meters').innerHTML = o.mini
      ? ''
      : bar(s.hp, '#e25b49') +
        bar(s.st, '#80c9ab') +
        bar(s.ink, '#c390eb') +
        tr('Vida |HP ') +
        Math.ceil(s.hp) +
        '　' +
        tr('Corrupción |Corruption ') +
        Math.floor(s.ink) +
        '<br>' +
        tr(gear[s.weapon]) +
        ' · ✚ ' +
        s.flask +
        (ward || veil
          ? '<br>' + tr(ward ? 'Égida|Aegis' : 'Velo|Veil') + ' ' + Math.ceil(ward || veil) + ' s'
          : '')
    $('prompt').innerHTML = near ? '<kbd>' + code('use') + ' / A</kbd>　' + name(near.id) : ''
    $('tips').textContent =
      o.mini || !o.tips
        ? ''
        : !s.read && s.i === 0
          ? tr(
              'WASD · Mover　 Ratón / flechas · Mirar　 E / A · Interactuar|WASD · Move　 Mouse / arrows · Look　 E / A · Interact',
            )
          : ['eye', 'hint', 'journal', 'map', 'bag', 'pause']
              .map((k) => code(k) + ' ' + tr(captions[Object.keys(bind).indexOf(k)]))
              .join('　')
  }
  view.frame(s, o.still ? 0 : s.time, o, mob, target, [s, ...track], act)
}
function frame(t) {
  poll()
  if (active) {
    let dt = clamp((t - priorT) / 1000, 0, 0.1)
    priorT = t
    update(dt)
    if (active) draw()
  }
  requestAnimationFrame(frame)
}
options()
home()
requestAnimationFrame(frame)
if (typeof PORTABLE === 'undefined' && 'serviceWorker' in navigator && location.protocol !== 'file:')
  navigator.serviceWorker
    .register('./sw.js')
    .then((reg) => {
      reg.addEventListener('updatefound', () => {
        let worker = reg.installing
        worker.onstatechange = () => {
          if (worker.state === 'installed' && navigator.serviceWorker.controller)
            notice(
              'Actualización lista. Cierra las pestañas del juego para aplicarla.|Update ready. Close all game tabs to apply.',
              6000,
            )
        }
      })
    })
    .catch(() => notice('Sin caché offline|Offline cache unavailable'))
