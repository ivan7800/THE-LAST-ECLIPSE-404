export const districts = [
  '....J.... .+++++++. .+..+..+. .F..+++S. .+.....+. .+++++++. ....Y....',
  '....J.... ...+++... .+++.+... .S...++F. .+..+..+. .+++++++. ....Y....',
  '....J.... ..++++F.. ..+.+.+.. .++.+.++. .S..+..+. .+++++++. ....+.... ....Y....',
  '....J.... .+++++... .+...+.S. .+++.+.+. ...+.+++. .F++++... .+...+... .+++Y+...',
  '....J.... ...+++... ...+.+... .F++.+.+. .+.+++.+. .+.+.++S. .+++.+... ...+Y+...',
  '....J.... ....+++.. .++++.+.. .+.++.++. .S.+...F. ...+++.+. .+++.+.+. .+..Y+++.',
  '....J.... .F+++++S. .+..+..+. .++.+++.. ..+...+.. ..+++.++. ....+..+. ....Y+++.',
  '....J.... ...+++... .+++.+++. .+.....+. .++S.F++. .+.....+. .+++.+++. ...+Y+...',
  '....J.... ....+.F.. ..+++++.. .++...+.. .S.++++.. .+.+..+.. .+++..+.. ...+Y++..',
  '....J.... ..+++++.. ..+...+.. .S+++++F. .+..+..+. .+..+..+. .+++++++. ....Y....',
].map((p) => p.split(' '))

// Petition, two traces, deduction, alternatives, correct index and resolution.
export const hours = [
  [
    'El huerto de las viudas|The widows’ orchard',
    'Una niña riega nueve montículos. «Mamá dijo que si salía una mano le diera esto». Me ofrece un guante de lana.|A girl waters nine mounds. “Mum said if a hand came out I should give it this.” She offers me a woollen glove.',
    'Plantaron fresnos sobre los hombres y tejos sobre las fosas vacías.|They planted ash trees over men and yews over empty graves.',
    'Las raíces sobre Aldren abrazan una caja vacía. Un cuervo picotea mi inicial.|Roots over Aldren clutch an empty box. A raven pecks at my initial.',
    '¿De qué árbol corto la rama que abre mi fosa?|Which branch will open my grave?',
    ['Fresno|Ash', 'Tejo|Yew', 'Manzano|Apple'],
    1,
    'La niña guarda mi guante en su bolsillo. Del agujero sale el olor a sopa de nuestra cocina.|The girl pockets my glove. Our kitchen soup wafts up from the hole.',
  ],
  [
    'Los niños del subsuelo|The children below',
    'Enna sostiene una cuerda entre los dientes. Al otro extremo los niños esperan la señal para subir.|Enna holds a rope between her teeth. The children at the other end await the signal to climb.',
    'Cada palma pide un peldaño y cada chasquido borra el último.|Each clap calls for a step and each snap cancels the last.',
    'Tres palmas, un chasquido, dos palmas. Enna ya no tiene aire.|Three claps, one snap, two claps. Enna is out of breath.',
    '¿Cuántos peldaños faltan?|How many steps remain?',
    ['Cinco|Five', 'Tres|Three', 'Cuatro|Four'],
    2,
    'El último niño me devuelve la cuerda. Lleva mis marcas de dientes.|The last child hands me the rope. It bears my tooth marks.',
  ],
  [
    'El patio de los relojeros|The clockmakers’ court',
    'Vela ha perdido una hora. En ese hueco alguien desayuna cada mañana con mi hermana.|Vela has lost an hour. Someone has breakfast with my sister every morning in that gap.',
    'El reloj de la cocina adelanta dos horas. El del patio da la hora verdadera.|The kitchen clock runs two hours fast. The courtyard clock keeps true time.',
    'La silla se aparta de la mesa cuando la aguja de la cocina marca las nueve.|The chair moves away from the table when the kitchen hand points to nine.',
    '¿A qué hora debo esperar en el patio?|When should I wait in the court?',
    ['A las siete|Seven', 'A las nueve|Nine', 'A las once|Eleven'],
    0,
    'El hombre que sale de casa lleva mi abrigo. Tiene las mangas recogidas como un niño.|The man leaving the house wears my coat. His sleeves are rolled up like a child’s.',
  ],
  [
    'El puente de los ausentes|The bridge of the missing',
    'Mael lleva dos días sujetando la barrera. Debajo del puente se oyen cascos sobre madera.|Mael has held the barrier for two days. Hooves clatter on wood beneath the bridge.',
    'Los enfermos viajan al este, la guardia al oeste y el grano al norte.|The sick travel east, the guard west and grain north.',
    'Por el suelo del carro de Iria gotea una infusión de corteza. Una mujer le toma la temperatura.|Bark tea drips through the floor of Iria’s cart. A woman takes her temperature.',
    '¿Qué camino tomó mi hermana?|Which way did my sister go?',
    ['Norte|North', 'Este|East', 'Oeste|West'],
    1,
    'En la venda que deja atrás pone «nueve años». Una segunda mano ha añadido «prestados».|Her discarded bandage reads “nine years”. A second hand has added “on loan”.',
  ],
  [
    'La enfermería de ecos|The echo ward',
    'Alguien ha cosido dos puertas con hilo de tripa. Entre ambas reconozco la respiración de Iria.|Someone stitched two ward doors together with gut. I recognise Iria’s breathing between them.',
    'Hay que responder con un arañazo menos que el total de golpes.|Scratch once fewer than the number of knocks.',
    'La madera se hunde tres veces hacia mí. Luego espera.|The wood dents towards me three times. Then it waits.',
    '¿Cómo contesto desde fuera?|How do I answer from outside?',
    ['Dos arañazos|Two scratches', 'Tres golpes|Three knocks', 'Cuatro arañazos|Four scratches'],
    0,
    'Se abre un ojo entre las puertas. «Tardaste menos la vez anterior».|An eye opens between the doors. “You were quicker last time.”',
  ],
  [
    'La lonja de las mareas|The tide market',
    'Vela vende botellas llenas de domingos. En una distingo a mi padre afeitándose junto a la ventana.|Vela sells bottles full of Sundays. In one I see Father shaving by the window.',
    'Los tapones de plomo conservan despedidas. Los de corcho, regresos. Los de vidrio, nacimientos.|Lead stoppers preserve farewells, cork keeps homecomings and glass keeps births.',
    'Mi padre se seca la cara, coge la maleta y deja la llave por debajo de la puerta para siempre.|Father dries his face, picks up his case and slips the key under the door for the last time.',
    '¿Qué tapón encierra ese domingo?|Which stopper seals that Sunday?',
    ['Corcho|Cork', 'Vidrio|Glass', 'Plomo|Lead'],
    2,
    'Oigo lo que le dijo a mi madre. «Guárdale el abrigo al pequeño».|I hear what he told Mother. “Keep the coat for the little one.”',
  ],
  [
    'El almacén de retratos|Portrait storage',
    'El pintor me pide que identifique un rostro antes de quemar los estudios. Los nueve retratos están de espaldas.|The painter wants a face identified before he burns his studies. All nine sitters face away.',
    'El catálogo numera los lienzos de uno a nueve de izquierda a derecha.|The catalogue numbers the canvases one to nine from left to right.',
    'En el espejo, Iria apoya la frente contra el segundo lienzo desde la izquierda.|In the mirror Iria rests her forehead against the second canvas from the left.',
    '¿Cuál salvo en la sala real?|Which original do I save?',
    ['II', 'VIII', 'VII'],
    1,
    'Bajo el barniz, mi hermana practica mi firma. El trazo tiembla menos en cada capa.|Under the varnish my sister practises my signature. Her hand steadies with each layer.',
  ],
  [
    'La mesa de la deuda|The table of debts',
    'La reina ha enviado la cuenta. Todavía está tibia en los lugares donde apoyó los dedos.|The queen sent the bill. It is still warm where her fingers rested.',
    'Por cada vida devuelta se cobra un año entero a quien firma.|Each returned life costs the signer one whole year.',
    'Iria firmó nueve veces. En la columna de pagos constan ya seis inviernos.|Iria signed nine times. Six winters have already been paid.',
    '¿Cuántos años reclama aún la corte?|How many years does the court still claim?',
    ['Seis|Six', 'Nueve|Nine', 'Tres|Three'],
    2,
    'Firmo al pie. Durante un instante, mis manos son las de un viejo.|I sign at the bottom. For a moment I have an old man’s hands.',
  ],
  [
    'La escuela del silencio|The school of silence',
    'Las estrellas han empezado a pronunciar el nombre del mundo. Vela me pide que encuentre el hueco donde respirar.|The stars have begun saying the world’s name. Vela asks me to find space for a breath.',
    'El compás tiene cuatro tiempos. Se canta en los extremos y en el segundo tiempo.|The bar has four beats. Sing on the first, the last and the second.',
    'Iria levanta un dedo ante los labios justo en el tiempo libre. El cielo se repliega.|Iria raises a finger to her lips on the empty beat. Heaven folds in on itself.',
    '¿Dónde guardo silencio?|Where do I fall silent?',
    ['III', 'II', 'IV'],
    0,
    'El silencio dura lo bastante para que una mujer, muy lejos, pueda terminar una canción.|The silence lasts long enough for a woman far away to finish a song.',
  ],
  [
    'El desayuno de mañana|Tomorrow’s breakfast',
    'Iria espera con dos tazas. «Dime qué harás al salir de esta habitación, para que sepa que eres tú».|Iria waits with two cups. “Tell me what you’ll do when you leave this room so I know it’s you.”',
    'En la mesa de la infancia, dos muescas señalaban el sitio de Iria y una el mío.|Two notches marked Iria’s place at our childhood table. One marked mine.',
    'La taza de una muesca ya está llena. Mi hermana alarga los dedos, despacio, hacia la otra.|The cup with one notch is full. Slowly my sister reaches for the other.',
    '¿Qué taza debo llenar?|Which cup should I fill?',
    ['La de una marca|One notch', 'La de dos marcas|Two notches', 'Ninguna|Neither'],
    1,
    'Le sirvo el café. Iria acerca la taza a la mejilla y cierra los ojos. «Bien. Ahora podemos despedirnos».|I pour her coffee. Iria presses the cup to her cheek and closes her eyes. “Good. Now we can say goodbye.”',
  ],
]
export const hunters = [
  [
    'El venado de hollín|The soot hart',
    'Carga si corres. Pasa agachado.|Charges when you run. Crouch to pass.',
  ],
  [
    'La cantora sin boca|The mouthless singer',
    'Busca el brillo del Ojo. Ciérralo.|Seeks the Eye’s glow. Close it.',
  ],
  ['El sacristán de cobre|The copper sexton', 'Se detiene bajo tu mirada.|Stops when watched.'],
  [
    'La viuda del puente|The bridge widow',
    'Sigue los pasos. Usa un señuelo.|Follows footsteps. Use a decoy.',
  ],
  [
    'El cobrador de años|The year collector',
    'Rastrea la corrupción. La guardia lo hace retroceder.|Tracks corruption. Guard to drive it back.',
  ],
]
export const hourGoal = (s) => 'JFSFYBB'[s.hours[s.i]]
export const waiting = (s) => s.open && s.votes.length <= s.i && s.hours[s.i] < 5
export function record(s, id) {
  const i = s.i,
    n = s.hours[i]
  if (!waiting(s)) return false
  if (id === 'J' && !n) s.hours[i] = 1
  else if (id === 'F' && !s.eye && (n === 1 || n === 3)) s.hours[i] = n + 1
  else if (id === 'S' && s.eye && (n === 1 || n === 2)) s.hours[i] = n + 2
  else return false
  return true
}
export function resolveHour(s, answer, choice) {
  const i = s.i
  if (!waiting(s) || s.hours[i] !== 4 || answer !== hours[i][6] || ![5, 6].includes(choice)) return false
  s.hours[i] = choice
  if (choice === 5) s.ink = Math.max(0, s.ink - 6)
  else {
    s.hp = Math.min(100, s.hp + 30)
    s.flask = Math.min(5, s.flask + 1)
  }
  return true
}
