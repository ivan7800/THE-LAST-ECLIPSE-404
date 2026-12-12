# Distritos del norte · 0.9

src/hours.js contiene los mapas, peticiones, pistas, soluciones y reglas. En v3 se añaden hours y hunted. Cada estado vale 0 al inicio, 1 tras J, 2 con F, 3 con S, 4 con ambas, 5 si se comparte la hora o 6 si se conserva. Los votos anteriores permiten continuar. Dos enemigos independientes alternan al pasar 67,5 m. Al recargar se reconstruyen los vivos. El cazador desaparece al resolver la hora incluso sin combate.

src/hunter.js crea una SkinnedMesh con 17 huesos y pesos dobles en las articulaciones. La distancia recorrida gobierna el paso. La postura combina respiración, preparación, ataque, impacto, miedo y caída. La escena libera el esqueleto al cambiar de región.

src/weather.js muestrea seis puntos entre cámara y superficies opacas en los materiales Lambert de los escenarios. Usa altura, densidad y bandas de luz procedurales. Las partículas giran con el viento y se desactivan con movimiento reducido. Los reflejos del cielo y del disco solar sobre el agua en I y VI son analíticos. No incluyen personajes ni geometría reflejada.

---

# Arquitectura y migración
Se auditó FOUNDATION 0.1.0 antes de modificar el proyecto. El archivo world.mjs definía 15 × 11 celdas, colisiones por ejes y tres interacciones. El dibujo por columnas de game.js no podía representar las alturas, perspectivas ni mallas requeridas. El test original pasó. Esta versión conserva la intención y la secuencia de descubrimiento. El guardado original sigue bajo eclipse-save y queda intacto. No hay conversión automática entre mapas incompatibles.

- src/world.js contiene reglas, trazados, búsqueda en anchura, movimiento en pasos de hasta 0,18 unidades, lógica de puzles y persistencia. El eje y crece hacia el norte y se transforma en −Z al dibujar. La altura del observador sigue una rampa continua sobre diez peldaños visibles. Se valida el terreno por las esquinas de la huella y se excluyen los pedestales.
- src/story.js contiene pares español e inglés, notas, cartas, testigos y epílogos.
- src/render.js y sky.js generan mallas con semilla, materiales, cielo por fragmento, luces y efectos. Las instancias estáticas se agrupan por forma y material y se descartan por frustum y tamaño. Se libera la escena al cambiar de mapa. Los modelos articulados y los brillos permanecen independientes.
- src/main.js conecta simulación, Gamepad API, teclado, IA, menús y HUD. Es el módulo de mayor acoplamiento. Conviene extraer combate, vistas y director de eventos antes de ampliar mapas.
- src/audio.js controla el mezclador, pistas MP3 locales, envolventes, efectos y panorama estéreo. scripts/score.py conserva las partituras y el proceso de síntesis.
- build.mjs compila con esbuild y genera un service worker a partir del contenido. scripts/portable.mjs incrusta los recursos para ejecutar sin servidor. JavaScript modular y pruebas nativas de Node permiten compilar sin Vite, TypeScript ni un cargador de modelos. Las partidas son pequeñas y se guardan con localStorage, una copia anterior por ranura y validación estricta. La persistencia se limita al origen.

Los importadores validan antes de escribir. Las opciones y las partidas tienen claves separadas. La automatización de navegación se añade solamente a la compilación instrumentada de tests/run.py. No se expone el arnés en la distribución.

## Extensión de partidas v3

El atlas v1 guarda por índice las regiones inactivas. La mayor región visitada determina los límites de los coleccionables. El estado activo nunca se duplica. Los viajes copian los discos y conservan la secuencia parcial de la vigilia. La travesía inicial aplica la ayuda de entrada una sola vez. En partidas antiguas se reconstruyen las regiones previas resueltas a partir de las decisiones. La versión anterior no guardaba allí descanso, discos opcionales ni notas incompletas.

src/echoes.js agrupa los textos de Iria, la disponibilidad de hechizos y el director. En juego activo usa tiempo, velocidad de exploración, salud, corrupción y Ojo. Reinicia la espera con peligro, secuencias de campanas, cuadro o santuario. Limita la sesión regional a tres eventos dinámicos y alterna presencias y graznidos. Las escenas del guion son independientes. IA y menús siguen en main.js. El enemigo renueva su ruta al cambiar de celda o barrera y como máximo cada 450 ms en estado estable.

## Extensión de 0.7

src/houses.js contiene los diez planos, casos en dos idiomas y transiciones. El índice de fila se ajusta con offset sin modificar coordenadas antiguas. La misma función de ocupación alimenta las colisiones, el mapa y las rutas. El arreglo houses guarda un entero por región. El valor cero inicia el caso, 1 y 2 identifican la primera prueba, 3 habilita el juicio, 4 y 5 cierran el caso. La carga de una partida v3 antigua asigna diez ceros. El juego anterior desconoce este campo. Exporta una copia antes de actualizar.

Las paredes, suelos, libros, relieves y objetos de cada sala se agrupan con las instancias estáticas del paisaje. El juez usa una jerarquía móvil con cabeza, corona y sello. Solo se muestra en proximidad. La lógica de combate y las pantallas siguen concentradas en main.js.

## 0.8 · Terrazas

src/terraces.js mantiene los planos, los textos bilingües y las condiciones de interacción. Los planos se incorporan antes de las casas y el desplazamiento del mapa conserva las coordenadas históricas. La transición de −27,5 a −32,5 m eleva tres metros la cámara. El interior del cuadro queda aislado. La cámara interpola el recorrido sobre los escalones. Los puntos de ruta del Ojo usan la misma altura.

El vector global trials guarda el número de pasos válidos de cada rito. Una partida v3 sin el vector recibe diez ceros. Se rechazan longitudes y pasos imposibles y avances sin sentencia. El veredicto permanece inmutable. El último paso habilita un descenso reutilizable por el mismo mecanismo de comprobación de destino que el atajo W a L. Los enemigos mantienen la preparación del ataque en memoria local. La carga reinicia la preparación.
