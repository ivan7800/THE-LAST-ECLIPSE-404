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
