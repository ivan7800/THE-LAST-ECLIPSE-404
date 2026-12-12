# Rendimiento medido · 0.4.0 beta 1
Pruebas del 11 de diciembre de 2026 en entorno aislado Debian 13 x86-64, CPU expuesta AMD EPYC 9V74, nueve procesadores lógicos disponibles. Chromium headless 158.0.8127.0 con ANGLE Vulkan y SwiftShader Device (Subzero). Renderizado por software. El entorno no proporciona una GPU física representativa del equipo objetivo.

|Escena|Ventana|Búfer real|Perfil|FPS medios|
|---|---|---|---|---:|
|Bosque, inicio quieto|1280 × 720|1280 × 720|Medio|2,77|
|Bosque, inicio quieto|1280 × 720|540 × 303|Retro|2,92|

Método reproducible en tests/perf.py. Después de un segundo se miden 18 intervalos de requestAnimationFrame por perfil, dividiendo 18 por la duración total en segundos. Es una muestra corta, con pausas largas. Datos brutos en evidence/frames.jsonl. El primer encuadre del bosque pasó de unos 296.436 triángulos a 101.236 al aplicar descarte de instancias y simplificación de mallas. En una primera pasada anterior se observaron 3,44 FPS. No se demostró una mejora de fluidez con los cambios.

En este entorno la partida resulta demasiado lenta. La reducción de resolución por sí sola no resuelve el problema. No se acreditan 30 ni 60 FPS. Las imágenes de las regiones proceden de una prueba de navegación por pasos y no acreditan velocidad de juego. Conviene medir tiempos de CPU y GPU por separado, reducir los cambios de material de los actores y comprobar los costes del cielo y de la generación de instancias en hardware físico. Faltan pruebas sostenidas de memoria, batería y temperatura.

## 0.5.0 beta 1
Con el mismo método de 18 intervalos de requestAnimationFrame, en Chromium 158 y SwiftShader, dos muestras del bosque en Medio dieron 6,07 y 60,00 llamadas por segundo. En Retro se registraron 1,24 y 1,89. La primera toma coincidió con otras pruebas. Las muestras son demasiado cortas e inestables para acreditar FPS sostenidos. No miden la finalización de la GPU. Se conservan ambas en evidence/vigils-*.jsonl. Sigue pendiente medir tiempos de cuadro con hardware físico y desplazamiento real.

## 0.6.0 · Linux, AMD EPYC 9V74, Chromium 158 sin pantalla, ANGLE SwiftShader

Ejecutar python tests/profiles.py tras la compilación. Ventana de 1280 × 720, DPR 1. Dos cuadros fijos y dos con avance de 0,75 m y giro de 0,13 radianes en cada combinación. Retro con efectos y bruma a cero. La columna de envío mide tiempo de pared de draw en el hilo del navegador. La siguiente incluye la lectura síncrona de un píxel. Medianas en ms, no FPS de una partida. El inicio incluye el primer dibujo, con cachés y escenas reutilizadas al cambiar perfil. El visor no dispone de /dev/dri. El contexto volvió sin error y con 251 llamadas. Datos completos en evidence/profiles-06.txt.

|Región|Perfil|Resolución|Inicio ms|Envío ms|Con lectura ms|Llamadas máx.|Triángulos máx.|
|---|---|---|---|---|---|---|---|
|1|Retro|540×303|1125|7.2|65.0|132|29368|
|1|Bajo|850×478|274|2.0|108.5|136|60678|
|1|Medio|1280×720|283|2.3|250.7|227|108064|
|1|Alto|1280×720|778|2.6|317.2|229|287332|
|1|Ultra|1280×720|418|2.0|311.0|230|287336|
|6|Retro|540×303|241|1.1|26.1|124|11350|
|6|Bajo|850×478|72|1.0|38.2|129|12716|
|6|Medio|1280×720|96|1.6|82.8|268|18800|
|6|Alto|1280×720|389|1.9|116.7|270|30928|
|6|Ultra|1280×720|136|1.9|113.1|271|30932|
|9|Retro|540×303|227|0.9|20.7|113|14140|
|9|Bajo|850×478|70|1.2|39.5|146|16012|
|9|Medio|1280×720|98|1.6|83.8|250|20846|
|9|Alto|1280×720|384|1.9|136.1|252|36510|
|9|Ultra|1280×720|155|2.0|136.7|253|36514|
