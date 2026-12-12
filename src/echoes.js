export const echoes = [
  'El cuervo abre el pico. El anillo tiene la marca de dos dientes de leche. «Tu hermana me enseñó a decir tu nombre antes de aprender a decir el suyo».|The raven opens its beak. Two milk teeth have scored the ring. “Your sister taught me your name before she learnt her own.”',
  '«Cuenta los golpes». Tres. Bajo el bronce, una niña da el cuarto con una cuchara.|“Count the strokes.” Three. Beneath the bronze a girl strikes the fourth with a spoon.',
  'Una mano diminuta ha añadido un diente de cera al engranaje. El cielo se detiene justo a la hora de cenar.|A tiny hand has added a wax tooth to the gear. Heaven stops exactly at supper time.',
  'En la rodada queda un zapato de niña. Dentro hay una nota. «He seguido a mi hermano. No mandéis el coche».|A child’s shoe lies in the wheel rut. A note inside reads “I followed my brother. Don’t send the coach.”',
  'Cuatro golpes. Iria y yo usábamos esa contraseña cuando padre cerraba la despensa. Aún recuerdo la respuesta. Dos arañazos.|Four knocks. Iria and I used that password when Father locked the pantry. I still remember the reply. Two scratches.',
  'Mi madre ha bordado dos nombres en una sola mortaja. El mío se descose tirando de un hilo rojo.|Mother embroidered two names on one shroud. Mine comes loose with a tug of red thread.',
  'En el reverso del lienzo hay nueve bocetos de mi cara. En cada uno, Iria parece un año mayor.|Nine sketches of my face cover the back of the canvas. In each, Iria looks a year older.',
  'La silla de Iria sigue caliente. Bajo el plato encuentro la cuenta. Nueve años por un hermano.|Iria’s chair is still warm. Under her plate I find the bill. Nine years for one brother.',
  '«¿Cuántos años tenía Iria cuando te fuiste?». El cuervo espera. Por primera vez no sabe la respuesta.|“How old was Iria when you left?” The raven waits. For the first time it does not know the answer.',
]
export const available = (s, i) => s.mem.includes(i + 1) && !s.atlas.echoes.includes(i)
export const unlockedSpells = (s) => [
  0,
  ...(s.mem.length >= 2 ? [1] : []),
  ...(s.mem.length >= 4 ? [2] : []),
  ...(s.atlas.echoes.length ? [3] : []),
]
// Time advances only during play. Combat cancels tension instead of deferring an event.
export function director() {
  let calm = 0,
    count = 0,
    pace = 0,
    last = -1
  return (s, dt, moving, danger, sprint = false) => {
    if (danger || s.inside || !s.read || s.beat) {
      calm = 0
      return
    }
    pace += ((sprint ? 1.6 : Number(!!moving)) - pace) * Math.min(1, dt / 5)
    calm += dt
    const gap =
      (count ? 47 : 19) +
      (s.i % 3) * 3 +
      pace * 6 +
      (s.hp < 45 ? 20 : 0) +
      (s.houses[s.i] === 4 ? 8 : 0) -
      s.ink * 0.08
    if (count >= 3 || calm < gap) return
    let kind = !s.haunts.includes(s.i) ? 0 : s.eye || s.ink >= 50 || s.houses[s.i] === 5 ? 1 : 2
    if (last === kind) kind = kind === 1 ? 2 : 1
    if (!kind) s.haunts.push(s.i)
    last = kind
    calm = 0
    count++
    return { kind, pan: (count + s.i) % 2 ? 0.78 : -0.78 }
  }
}
