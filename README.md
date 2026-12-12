# THE LAST ECLIPSE — 404
## The Gods Beyond the Sun · 0.9.0 beta 1

Aventura gótica en primera persona para un jugador. A los 317 años del último amanecer, un cuervo deja un anillo en la ventana de Aldren Voss. Nueve cuerpos llevan la misma inscripción. Tu tarea es averiguar qué mantienen cerrado.

[Jugar en el navegador](https://ivan7800.github.io/THE-LAST-ECLIPSE-404/) · [HTML sin conexión](https://github.com/ivan7800/THE-LAST-ECLIPSE-404/raw/main/THE-LAST-ECLIPSE-404-beta.html) · [Paquete web](https://github.com/ivan7800/THE-LAST-ECLIPSE-404/raw/main/THE-LAST-ECLIPSE-404-web.zip) · [Sumas de verificación](SHA256SUMS)

## Las horas huecas · 0.9.0 beta 1

La campaña incorpora diez distritos al norte de los tronos. Cuando se abra la reja, rodea al guardián y cruza a pie bajo el aro de X. Busca el libro J. Compara una huella con el Ojo cerrado y otra con el Ojo abierto. En la cerradura Y deduce qué sucedió y elige para quién será la hora recuperada. La salida te devuelve al trono para tomar la decisión original.

![Los diez distritos del norte](art/hours.jpg)

Cinco cazadores con animación esquelética acechan en los nuevos distritos. El diario recoge sus reacciones. La lluvia y la ceniza se activan desde Medio. Alto y Ultra añaden bruma de densidad variable. Si ya votaste en una región antigua, puedes continuar por X sin repetir el tramo. Exporta tus partidas antes de cambiar de versión.

[Ver cazadores](art/hunters.jpg) · [Informe de pruebas](docs/QA_REPORT.md) · [Estado de los objetivos](docs/ACCEPTANCE_MATRIX.md)

## Las terrazas del eclipse · 0.8.0 beta 1

Después de resolver una casa, busca la escalera sur. En M puedes marcar la terraza. J muestra la inscripción y H ofrece una pista. Si vuelves a pulsar H en el mismo paso, recibirás una indicación precisa. Los diez ritos opcionales abren bajadas al santuario. Los veredictos de la última casa cambian el orden de su rito.

Los enemigos avisan antes de golpear. Durante el aviso puedes alejarte, cubrirte o interrumpir el ataque con un golpe fuerte. El juego conserva el formato de guardado v3. Exporta una copia antes de alternar versiones, las antiguas desconocen los campos nuevos.

![Diez vistas del juego desde la escalera sur, de I a X por filas](art/terraces.jpg)

[Qué se ha comprobado](docs/ACCEPTANCE_MATRIX.md) · [Mediciones](docs/PERFORMANCE_REPORT.md) · [Límites](docs/KNOWN_ISSUES.md)

## Los jueces de cera · 0.7.0 beta 1

Cada región tiene una casa al sur de la entrada. Gira al empezar o abre M y selecciona su nombre. Consulta el registro U y la declaración V en cualquier orden. J conserva las pistas. Ante W, deduce qué pasó y elige qué hacer con la voz del testigo. Puedes volver a intentarlo sin penalización si te equivocas. La decisión final queda guardada.

Liberar la voz retira a la criatura de la región y reduce hasta doce puntos de corrupción. Sellarla abre un paso de W a la memoria L y concede un bálsamo si queda sitio. El balance de voces deja una huella en el epílogo. Las casas son opcionales y se puede regresar desde los santuarios.

[Guía para la primera sesión](docs/PLAYTEST.md) · [Pruebas](docs/QA_REPORT.md) · [Capturas de las diez casas](art/tribunals-07.jpg)

## Los años prestados · beta 0.6.0

Juega en [GitHub Pages](https://ivan7800.github.io/THE-LAST-ECLIPSE-404/). En un santuario marcado H, pulsa E y elige **Senda del bronce**. También puedes abrirla en M. Fuera del santuario puedes consultar destinos y marcar H para llegar. El viaje te deja en la entrada de la región y conserva decisiones, memorias, rejas y campanas.

Recoge una memoria L y vuelve al cuervo R de la región anterior. Una estrella señala los ecos pendientes. Cada uno de los nueve fragmentos de Iria disipa ocho puntos de corrupción una sola vez. El primero desbloquea Retorno en I y el conjunto añade una escena escrita al final. La primera vigilia completa desbloquea la Vara del coro.

## Las diez vigilias

Al abrir la reja pulsa M y selecciona la vigilia. Explora las capillas laterales y toca las campanas en el orden que muestra J. Cada una tiene entre una y tres marcas. H repite la pista. Completar las diez añade una coda al epílogo. La partida anterior se adapta al cargar.

![Campana del bosque](art/vigilia.jpg)

## Jugar ahora

Si usas el ZIP de código de GitHub, ejecuta primero npm ci y npm run build o usa la web precompilada de la raíz. Si usas el paquete de distribución, descomprímelo. Abre **THE-LAST-ECLIPSE-404-beta.html** en un navegador de escritorio con WebGL 2 y aceleración gráfica. El HTML contiene recursos y música. No necesita instalación ni internet. En el menú elige Nueva partida y Seguir al cuervo. Para jugar sin daño de las criaturas selecciona Accesibilidad → Dificultad → Exploración.

En el bosque camina con WASD, gira con el ratón o con las flechas y pulsa E junto al cuervo del pedestal. El rombo señala el destino y la flecha superior sugiere el siguiente tramo. Usa Q ante la lápida, H para la pista y M para elegir destino. Rodea los pedestales. Los caminos se bifurcan. J abre el diario.

El guardado local depende del navegador y del origen. En modo archivo puede cambiar al renombrar o mover el HTML. En pausa usa Guardar partida → Exportar JSON antes de cambiar de equipo, navegador, dirección o modo de arranque. Cargar partida → Importar JSON recupera una copia válida.

## Windows 11 y Linux Mint

El HTML es la opción directa. Para usar la PWA con un origen local estable se incluye un servidor opcional de Python 3.

- En Windows ejecuta JUGAR-Windows.cmd o abre una terminal aquí y ejecuta `py -3 scripts/serve.py`.
- En Linux Mint ejecuta `sh JUGAR-Linux.sh` o `python3 scripts/serve.py`.
- Abre http://127.0.0.1:8417/ si no aparece el navegador. Mantén la consola abierta mientras se descarga la primera caché. El servidor responde en el propio equipo y sirve dist. Detenlo con Ctrl+C.
- En Chrome o Edge, usa la opción de instalación de la barra de direcciones o del menú si está disponible. Tras la primera carga completa, vuelve a abrir la URL para comprobar el modo sin conexión. Para aplicar cambios mantén el servidor disponible y cierra todas las pestañas de esta versión antes de abrirla otra vez.
- Si el puerto está ocupado, utiliza el HTML o un servidor en otro puerto. Cambiar de puerto crea un espacio de guardado distinto.

Los lanzadores abren el navegador. No se incluyen instaladores nativos. La instalación como aplicación, los mandos y los sistemas operativos de destino requieren validación física.

## Desarrollo reproducible

Se probó Node 24.24.0. Desde la raíz ejecuta los comandos en orden.

```sh
npm ci
npm test
npm run build
python3 scripts/webzip.py
python3 scripts/serve.py
```

El directorio dist contiene la web lista para servir. El HTML portátil se genera en la raíz. La compilación normal usa el audio ya incluido. Para regenerarlo opcionalmente se necesita Python con NumPy, SciPy y FFmpeg y se ejecuta `python3 scripts/score.py` antes de compilar.

Para repetir la prueba de navegador en Linux con Playwright usa los siguientes comandos. En Windows sustituye python3 por py -3 y usa la ruta de esbuild de tu plataforma para el arnés de tests. Los scripts de pruebas de navegador están orientados a Linux.

```sh
python3 -m pip install playwright
python3 -m playwright install chromium
python3 tests/smoke.py
python3 tests/run.py
python3 tests/terraces.py
python3 tests/north.py
python3 tests/recovery.py
python3 tests/profiles.py
python3 tests/cache.py
python3 tests/portable.py
python3 tests/perf.py
```

La variable CHROME admite la ruta a un Chromium de pruebas. Los scripts de prueba arrancan un servidor efímero solo en loopback. Las pruebas sustituyen capturas de art. Véanse docs/QA_REPORT.md y docs/PERFORMANCE_REPORT.md.

## Desarrollo desde GitHub

La rama main de ivan7800/THE-LAST-ECLIPSE-404 es la base de desarrollo. Crea una rama para cada cambio y verifica la compilación antes de fusionar. Abre index.html desde un servidor HTTP en la raíz o ejecuta npm run build para generar dist y el HTML portátil. El proceso sincroniza eclipse.js y sw.js de la raíz.

En Settings → Pages → Build and deployment selecciona GitHub Actions. En Actions → Eclipse · QA and Pages ejecuta el flujo en main si es necesario. Deben completarse verify y deploy. La URL resultante debe presentar el menú, cargar MP3, conectar el service worker bajo la ruta del repositorio y permitir una partida nueva. Dist y el HTML portátil se regeneran en el flujo. Para cambios posteriores usa una rama, pull request y comprobaciones antes de fusionar. Nunca subas el ZIP como única página.

## Alcance

Campaña compacta de diez regiones, diez encuentros, cinco desenlaces, historias de Iria, español e inglés. Duración sin cronometrar con jugadores. El objetivo de 5–8 horas, el acabado de los personajes y los 30–60 FPS en hardware de referencia continúan pendientes. Para consultar las soluciones, abre docs/PLAYER_GUIDE.md. Para reanudar desarrollo, abre docs/PROJECT_STATE.md.
