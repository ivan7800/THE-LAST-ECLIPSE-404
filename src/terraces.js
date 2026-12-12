// North to south. K is the cup, N the needle and Z the ring.
export const decks = [
  '....+.... ..K+++N.. ..+...+.. ..++Z++..',
  '.....+... ...+++... .K++.+.Z. .+.+++++. .++N.....',
  '....+.... .++N++++. .+..+..+. .K++Z+++. .......+.',
  '.....+... ..++K+... ..+..++Z. .N+....+. ..++++++.',
  '....+.... ....+++K. .Z+++..+. .+..+..+. .+++N+++.',
  '....+.... ..+++..Z. ..+.++++. ..N....+. ..+++K++.',
  '....+.... .K+++++N. .+.....+. .++.Z.++. ..+++++..',
  '....+.... ...N++... .+++.+... .K.++++Z. .+++...+.',
  '....+.... .+Z+++.N. .+...+.+. .+++++++. .....K...',
  '....+.... .++K+N++. .+..+..+. .+..+..+. .+++Z+++.',
].map((p) => p.split(' ').reverse())

// Each step couples a place with a physical condition. Wrong inputs preserve progress.
export const rites = [
  [
    'El segundo entierro|Second burial',
    'K Zkneel N',
    'Lava el anillo en la copa. Pon la rodilla en tierra ante el aro y sella la fosa con la aguja.|Wash the ring in the cup. Kneel before the hoop and seal the grave with the needle.',
    'Dentro del aro hay una fecha de mañana. Iria la borra con el pulgar.|Tomorrow’s date is inside the ring. Iria rubs it out with her thumb.',
  ],
  [
    'Un pulmón prestado|A borrowed lung',
    'N Kguard N Z',
    'La aguja abre el fuelle. Protege la copa con tu guardia, vuelve a cerrar el fuelle y deja salir el aire por el aro.|The needle opens the bellows. Guard the cup, close the bellows again and vent through the hoop.',
    'Enna se quita la venda. Silba dos notas que antes le hacían daño.|Enna unwraps her ribs. She whistles two notes that used to hurt.',
  ],
  [
    'El cuadrante|The sundial',
    'Neast Ksouth Zwest',
    'Desde la aguja mira al amanecer. En la copa busca el sur. En el aro, el ocaso.|Face sunrise at the needle, south at the cup and sunset at the hoop.',
    'La sombra del reloj corre hacia atrás. Iria vuelve a tener dientes de leche.|The shadow runs backwards. Iria has milk teeth again.',
  ],
  [
    'La posta ciega|The blind relay',
    'Zshut Neye Kshut',
    'Cierra el Ojo para dejar el carro en el aro. Ábrelo en la aguja para ver las huellas. Ciérralo al dar de beber al caballo en la copa.|Shut the Eye to leave the cart at the hoop. Open it at the needle to find tracks. Shut it at the cup to water the horse.',
    'Un caballo gris vuelve a casa. La silla aún está caliente.|A grey horse returns home. The saddle is still warm.',
  ],
  [
    'Punto de sombra|Shadow stitch',
    'Neye Zkneel Nshut K',
    'Enhebra la aguja con el Ojo abierto. Arrodíllate ante el aro. Vuelve a la aguja con el Ojo cerrado y lava el hilo en la copa.|Thread the needle with the Eye open. Kneel at the hoop. Return to the needle with the Eye shut and wash the thread in the cup.',
    'El niño pisa su sombra. Esta vez gritan los dos.|The boy steps on his shadow. This time both of them scream.',
  ],
  [
    'La otra orilla|The far bank',
    'Kkneel Znorth K N',
    'Recoge sal de rodillas en la copa. Desde el aro mira al norte. Devuelve la sal y paga con la aguja.|Kneel at the cup for salt. Face north at the hoop. Return the salt and pay with the needle.',
    'El barquero me entrega un diente. Conozco la muesca que dejó la caída del columpio.|The ferryman hands me a tooth. I know the chip from the fall off the swing.',
  ],
  [
    'El reverso|The reverse',
    'Zback Keye Nback',
    'Da la espalda al marco redondo para leer la firma. Busca tinta con el Ojo en la copa. Firma de espaldas a la aguja.|Turn your back to the round frame to read the signature. Find ink with the Eye at the cup. Sign with your back to the needle.',
    'La copia se ha ido. Quedan dos clavos y una ventana a nuestra calle.|The copy is gone. Two nails remain and a window onto our street.',
  ],
  [
    'Dos platos|Two plates',
    'K K Nkneel Zguard',
    'Sirve dos veces en la copa. Agáchate junto a la aguja para llamar a los perros. Haz guardia en el aro.|Serve twice at the cup. Crouch at the needle to call the dogs. Stand guard at the hoop.',
    'Los perros se sientan ante dos sillas vacías. Alguien les da pan.|The dogs sit by two empty chairs. Someone feeds them bread.',
  ],
  [
    'Firma del cielo|Sky signature',
    'Zup Ndown Kup',
    'Copia el cielo de arriba abajo y de nuevo arriba. Aro, aguja, copa. Mira al cielo o al suelo antes de tocar.|Copy the sky from top to bottom and back up. Hoop, needle, cup. Look skyward or down before touching.',
    'Una estrella se apaga cada vez que Iria levanta la pluma.|A star goes out each time Iria lifts her pen.',
  ],
  [
    'La cinta que falta|The missing ribbon',
    'K N Zeye',
    'Con la voz libre, ata copa, aguja y aro. Con el pasadizo abierto, invierte el orden. Solo el aro exige el Ojo abierto.|With a freed voice bind cup, needle and hoop. With a passage reverse the order. Only the hoop requires the open Eye.',
    'Iria me toma el pulso. Se desata la cinta para que yo le tome el suyo.|Iria feels my pulse. She unties the ribbon so I can feel hers.',
  ],
]
export const gestures = {
  kneel: 'Agáchate|Crouch',
  guard: 'Mantén la guardia|Hold guard',
  eye: 'Abre el Ojo|Open the Eye',
  shut: 'Cierra el Ojo|Shut the Eye',
  north: 'Norte · 0°|North · 0°',
  east: 'Este · 90°|East · 90°',
  south: 'Sur · 180°|South · 180°',
  west: 'Oeste · 270°|West · 270°',
  up: 'Mira arriba|Look up',
  down: 'Mira abajo|Look down',
  back: 'Dale la espalda|Turn your back',
  '': 'Toca|Touch',
}
const steps = rites.map((r) => r[1].split(' '))
const reversed = [...steps[9]].reverse()
export function sequence(s) {
  return s.i === 9 && s.houses[9] === 5 ? reversed : steps[s.i]
}
export function stepFor(s) {
  return sequence(s)[s.trials[s.i]]
}
export function offer(s, t, pose) {
  const step = stepFor(s)
  if (s.houses[s.i] < 4 || !step || step[0] !== t.id) return false
  const a = s.a
  if (
    !{
      '': true,
      kneel: pose.h < 1.26,
      guard: pose.block,
      eye: s.eye,
      shut: !s.eye,
      north: Math.cos(a) > 0.85,
      east: Math.sin(a) > 0.85,
      south: Math.cos(a) < -0.85,
      west: Math.sin(a) < -0.85,
      up: s.pitch > 0.5,
      down: s.pitch < -0.5,
      back: Math.cos(Math.atan2(t.x - s.x, t.y - s.y) - a) < -0.7,
    }[step.slice(1)]
  )
    return false
  s.trials[s.i]++
  return true
}
