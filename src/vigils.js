// The three bells are identified by shape as well as by sound.
export const bells = [
  'Luna · grave|Moon · low',
  'Espina · media|Thorn · middle',
  'Corona · aguda|Crown · high',
]
export const vigils = [
  [
    'El nido de los expósitos|Nest of the foundlings',
    '132',
    'Los huevos llevan fechas de entierro. Uno acaba de abrirse.|Burial dates mark the eggs. One has just hatched.',
  ],
  [
    'La capilla del eco|Chapel of echoes',
    '321',
    'Enna cuenta dieciocho respiraciones. Por primera vez la última llega a tiempo.|Enna counts eighteen breaths. For once the last is on time.',
  ],
  [
    'El meridiano roto|Broken meridian',
    '2132',
    'La aguja señala una ciudad en la cara interior del sol.|The needle points to a city inside the sun.',
  ],
  [
    'El paso de los desertores|Deserters’ pass',
    '3121',
    'Al fondo de la garganta los caballos vuelven solos. Ninguno lleva silla.|The horses return alone through the gorge. All are bareback.',
  ],
  [
    'La cámara del pulso|Pulse chamber',
    '1213',
    'Entre dos latidos oyes a Iria decir que aún tiene las manos limpias.|Between heartbeats Iria says her hands are still clean.',
  ],
  [
    'El arrecife de voces|Reef of voices',
    '23123',
    'Entierras una concha. Al otro lado del agua alguien deja de llorar.|You bury a shell. Across the water someone stops crying.',
  ],
  [
    'El taller sellado|Sealed atelier',
    '32123',
    'La pintura fresca en tus dedos tiene el color de la cocina de tu infancia.|The wet paint on your fingers is the colour of your childhood kitchen.',
  ],
  [
    'El palco vacío|Empty box',
    '11322',
    'El apuntador levanta la cabeza. Ha estado leyendo tus labios toda la noche.|The prompter looks up. He has been reading your lips all night.',
  ],
  [
    'La órbita perdida|Lost orbit',
    '231132',
    'Una estrella cae hacia arriba. Su estela dibuja una llave.|A star falls upward. Its wake traces a key.',
  ],
  [
    'El décimo asiento|Tenth seat',
    '312213',
    'Una silla pequeña espera junto al trono. En el respaldo hay marcas de dientes de leche.|A small chair waits beside the throne. Baby teeth have marked its back.',
  ],
]
export function ring(s, id) {
  const seq = vigils[s.i][1]
  if (s.songs.includes(s.i)) return 'done'
  if (seq[s.beat] !== id) {
    s.beat = 0
    return 'miss'
  }
  if (++s.beat < seq.length) return 'again'
  s.beat = 0
  s.songs.push(s.i)
  s.ink = Math.max(0, s.ink - 10)
  s.flask = Math.min(5, s.flask + 1)
  return 'won'
}
