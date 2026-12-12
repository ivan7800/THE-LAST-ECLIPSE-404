// North to south, from the threshold behind the player's starting point.
export const wings = [
  '....+.... ..+++++.. ..U...V.. ..+++++.. ....W....',
  '...+++... ...+.+... .U++.+.+. .+.+++.V. .++++W++.',
  '....+.... .+++++++. .+..W..+. .V..+..U. .+++++++.',
  '....++... ..++.+... ..U..+++V ..+..+..+ ..+++W+++',
  '..+++.... ..+.+.... ..V.+++U. ..+....+. ..++W+++.',
  '....+.... .U+++++.. .+....+.. .+++..V.. ...W+++..',
  '....+.... .V+++++U. .+..+..+. .+..+..+. .+++W+++.',
  '....+.... ...+++... .+++.+U+. .V.+...+. .++W++++.',
  '....+.... ..+++++.. ..+.+.+.. .U+.+.+V. .+++W+++.',
  '...+++... .+++.+++. .U..W..V. .+..+..+. .+++++++.',
].map((p) => p.split(' ').reverse())

// Title, trace, testimony, question, candidates and index of the corroborated answer.
export const cases = [
  [
    'La casa del sepulturero|The gravedigger’s cottage',
    'El libro registra dos entierros de Aldren. Solo se pagó un ataúd.|Two burials for Aldren. Only one coffin was paid for.',
    '«La segunda vez enterré lo que llevaba al cuello». El cuervo saca una cadena sin anillo.|“The second time I buried what he wore around his neck.” The raven draws out a chain without a ring.',
    '¿Qué ocupaba la segunda fosa?|What occupied the second grave?',
    ['Un cuerpo|A body', 'El anillo|The ring', 'La cadena|The chain'],
    1,
  ],
  [
    'Los pulmones del órgano|The lungs of the organ',
    'El registro de fuelles dice que el órgano dejó de respirar al mediodía.|The bellows log says the organ stopped breathing at noon.',
    'Enna se abre la camisa. Tiene las costillas vendadas. «A vísperas me pidieron un do sostenido».|Enna opens her shirt. Her ribs are bound. “At vespers they asked me for a C sharp.”',
    '¿De dónde vino el aire de la tarde?|Where did the evening air come from?',
    ['De Enna|Enna', 'Del fuelle|The bellows', 'Del viento|The wind'],
    0,
  ],
  [
    'El taller de mediodía|The noon workshop',
    'En cada turno se entrega una llave. En el gancho de la noche aún cuelga la suya.|Each shift takes a key. The night key still hangs on its hook.',
    '«El reloj se paró después del desayuno. Aún no habíamos servido la sopa de mediodía».|“The clock stopped after breakfast. We had not served the midday soup yet.”',
    '¿Qué turno tenía la llave al detenerse el reloj?|Which shift held the key when the clock stopped?',
    ['Noche|Night', 'Tarde|Evening', 'Mañana|Morning'],
    2,
  ],
  [
    'La posta de los desertores|The deserters’ inn',
    'Los salvoconductos rojos exigen dos caballos. Los grises, uno. Los negros son para los muertos.|Red passes require two horses. Grey passes require one. Black passes are for the dead.',
    '«Iria se bajó en marcha. El único caballo siguió hasta aquí con el carro vacío».|“Iria jumped off. The only horse kept going and brought the empty cart here.”',
    '¿Qué pase encontró el mozo en el carro?|Which pass did the groom find in the cart?',
    ['Rojo|Red', 'Gris|Grey', 'Negro|Black'],
    1,
  ],
  [
    'La sala de suturas|The suture ward',
    'En el inventario, hilo azul para piel, blanco para hueso, negro para sombra.|The inventory lists blue thread for skin, white for bone, black for shadow.',
    '«El chico salió andando. Lo que quedó en la mesa se estiró cuando acerqué el candil».|“The boy walked out. What stayed on the table grew longer when I brought the lamp closer.”',
    '¿Con qué hilo lo vuelvo a unir?|Which thread will join them?',
    ['Negro|Black', 'Azul|Blue', 'Blanco|White'],
    0,
  ],
  [
    'La aduana de sal|Salt customs',
    'En la orilla de los vivos cobran una moneda de cobre. En la otra, un diente.|The living shore collects a copper coin. The other shore takes a tooth.',
    '«El barquero me devolvió el cobre. Cuando quise darle las gracias silbé por el hueco».|“The ferryman gave me my copper back. I whistled through the gap when I tried to thank him.”',
    '¿En qué orilla desembarcó?|On which shore did she land?',
    ['La de los vivos|The living shore', 'En ninguna|Neither', 'La de los muertos|The dead shore'],
    2,
  ],
  [
    'El cuarto del barniz|The varnish room',
    'Los originales llevan el nombre por detrás. Las copias lo llevan en el marco.|Originals bear a name on the back. Copies bear it on the frame.',
    '«Saqué el lienzo del marco. El nombre de mi hermano se quedó en la pared».|“I took the canvas out of its frame. My brother’s name stayed on the wall.”',
    '¿Qué se llevó Iria?|What did Iria take?',
    ['La copia|The copy', 'El original|The original', 'El marco|The frame'],
    0,
  ],
  [
    'La cocina de las viudas|The widows’ kitchen',
    'Hay doce platos. La cocinera aparta siempre dos para los perros.|Twelve plates. The cook always sets two aside for the dogs.',
    '«Se fue un invitado antes de la sopa. Todos los demás comieron. No sobró nada».|“One guest left before the soup. Everyone else ate. Nothing was left.”',
    '¿Cuántos invitados cenaron si cada uno tenía un plato?|How many guests ate if each had a plate?',
    ['Diez|Ten', 'Nueve|Nine', 'Once|Eleven'],
    1,
  ],
  [
    'El archivo del cielo|The sky archive',
    'Los astrónomos firman de derecha a izquierda. En el cristal alguien grabó AIRI.|Astronomers sign from right to left. Someone carved AIRI into the glass.',
    '«La última que subió tenía la misma cicatriz en la ceja que tú, Aldren».|“The last one up here had the same scar across her brow as you, Aldren.”',
    '¿Quién dejó la firma?|Who left the signature?',
    ['Enna', 'Aldren', 'Iria'],
    2,
  ],
  [
    'El dormitorio del sol|The sun’s bedroom',
    'En la cuna de Aldren hay nueve cintas de luto. Falta la décima.|Nine mourning ribbons hang from Aldren’s cradle. The tenth is missing.',
    '«Mi hermano aún respira», dice Iria. Lleva la cinta que falta en la muñeca.|“My brother still breathes,” says Iria. She wears the missing ribbon around her wrist.',
    '¿Qué muerte se negó a registrar?|Which death did she refuse to record?',
    ['La suya|Her own', 'La décima de Aldren|Aldren’s tenth', 'La del cuervo|The raven’s'],
    1,
  ],
]
export function houseGoal(s) {
  const n = s.houses[s.i]
  return !(n & 1) ? 'U' : !(n & 2) ? 'V' : 'W'
}
export function investigate(s, id, answer) {
  const i = s.i,
    n = s.houses[i]
  if (n >= 4) return 'closed'
  if (id === 'U' || id === 'V') {
    s.houses[i] |= id === 'U' ? 1 : 2
    return 'found'
  }
  if (n !== 3 || id !== 'W') return 'missing'
  return answer === cases[i][5] ? 'solved' : 'retry'
}
export function settle(s, choice) {
  if (s.houses[s.i] !== 3 || ![4, 5].includes(choice)) return false
  s.houses[s.i] = choice
  if (choice === 4) s.ink = Math.max(0, s.ink - 12)
  else s.flask = Math.min(5, s.flask + 1)
  return true
}
