# 0.9.0 · Mediciones en Chromium 158 y SwiftShader

Debian Linux, AMD EPYC 9V74, 9,7 GiB de RAM total expuesta. Ventana de 1280 × 720. Cada fila resume tests/profiles.py con dos fotogramas estáticos y dos en avance, sincronizados mediante lectura de un píxel. Llamadas y triángulos del primero. Los tiempos se indican en ms. La muestra breve mide estas vistas de entrada. Quedan pendientes los peores casos del norte con enemigos en movimiento y mediciones en GPU. [Datos completos](evidence/profiles-09.jsonl).

|Región|Perfil|Búfer|Carga|Quieto|Avance|Llamadas|Triángulos|
|---|---|---|---:|---:|---:|---:|---:|
|I|Retro|540 × 303|1168|59.8|48.9|138|22534|
|I|Bajo|850 × 478|223|137.8|132.3|142|46011|
|I|Medio|1280 × 720|291|273.2|269.6|233|71485|
|I|Alto|1280 × 720|872|407.0|496.2|235|111288|
|I|Ultra|1280 × 720|545|423.6|448.2|236|112214|
|VI|Retro|540 × 303|316|38.8|30.5|132|14756|
|VI|Bajo|850 × 478|97|54.0|55.3|137|16066|
|VI|Medio|1280 × 720|132|127.1|134.9|276|21930|
|VI|Alto|1280 × 720|523|214.1|237.6|278|47758|
|VI|Ultra|1280 × 720|251|231.2|258.4|279|47760|
|IX|Retro|540 × 303|287|35.4|27|116|12258|
|IX|Bajo|850 × 478|99|60.7|65.3|152|15674|
|IX|Medio|1280 × 720|141|123.3|114.7|257|20902|
|IX|Alto|1280 × 720|505|180.7|228.9|259|45470|
|IX|Ultra|1280 × 720|235|182.1|201.5|260|45472|

---

# Beta 0.8.0 · Comparación con 0.7.0

Debian 13 x86-64, CPU expuesta AMD EPYC 9V74, aproximadamente 9,15 GiB de RAM disponible al consultar el entorno de 0.8. Chromium 158.0.8127.0 sin pantalla, ANGLE Vulkan sobre SwiftShader. Sin GPU física expuesta. Las ejecuciones se hicieron en dos instancias del mismo tipo. La carga de máquina, el arranque en frío de I Retro y el orden fijo de los perfiles limitan la comparación.

Ejecutar `python tests/profiles.py` tras compilar cada versión. Ventana de 1280 × 720, resolución interna en la tabla. Dos cuadros quietos, dos avanzando 0,75 m y girando 0,13 radianes en cada paso. Medias en ms desde el comienzo del dibujo hasta leer un píxel. Llamadas y triángulos del primer cuadro. Carga desde el inicio de la región hasta sincronizar la primera imagen. Muestras breves con espera de lectura, insuficientes para estimar FPS sostenidos. [Datos 0.7](evidence/profiles-07-comparison.jsonl) · [Datos 0.8](evidence/profiles-08-comparison.jsonl). Cada fila de frames guarda envío CPU, total sincronizado, llamadas y triángulos.

|Región|Perfil|Búfer|Carga 0.8|Quieto 0.7 → 0.8|Avance 0.7 → 0.8|Llamadas 0.8|Triángulos 0.7 → 0.8|
|---|---|---|---:|---:|---:|---:|---:|
|I Bosque|Retro|540 × 303|1140|60.9 → 62.2|59.6 → 50.8|134|31322 → 29242|
|I Bosque|Bajo|850 × 478|194|114.2 → 115.3|116.3 → 123.5|138|64160 → 53323|
|I Bosque|Medio|1280 × 720|297|278.1 → 255.3|249.7 → 247.5|229|92986 → 78605|
|I Bosque|Alto|1280 × 720|743|373.1 → 318.2|439.8 → 434.6|231|133071 → 112632|
|I Bosque|Ultra|1280 × 720|400|373.9 → 324.9|407.4 → 349.0|232|133073 → 113558|
|VI Océano|Retro|540 × 303|286|29.4 → 29.1|24.5 → 24.3|127|11830 → 13162|
|VI Océano|Bajo|850 × 478|81|46.3 → 41.1|42.9 → 42.2|132|13228 → 14560|
|VI Océano|Medio|1280 × 720|100|93.3 → 97.9|92.3 → 86.4|271|19092 → 20424|
|VI Océano|Alto|1280 × 720|402|150.4 → 132.8|139.2 → 136.8|273|43396 → 46252|
|VI Océano|Ultra|1280 × 720|158|121.3 → 125.2|142.3 → 131.6|274|43398 → 46254|
|IX Firmamento|Retro|540 × 303|255|28.5 → 27.9|27.2 → 24.9|112|10542 → 11306|
|IX Firmamento|Bajo|850 × 478|80|57.4 → 46.2|52.2 → 41.6|148|14018 → 14782|
|IX Firmamento|Medio|1280 × 720|109|92.3 → 97.2|89.6 → 97.5|253|19246 → 20010|
|IX Firmamento|Alto|1280 × 720|421|132.9 → 124.4|133.6 → 143.0|255|40814 → 44578|
|IX Firmamento|Ultra|1280 × 720|179|128.5 → 130.3|157.0 → 130.3|256|40816 → 44580|

El bosque concentraba el mayor número de triángulos. Simplificar las ramas interiores, limitar hierba distante y descartar instancias pequeñas fuera de cámara a más de 40 m en Alto y Ultra rebajó la geometría del bosque en todos los perfiles. En Medio pasó de 92 986 a 78 605 triángulos. La geometría inicial creció en VI y IX. En IX Medio el tiempo en movimiento empeoró de 89,6 a 97,5 ms. Queda por aislar el coste de los lotes pequeños y los nuevos horizontes. La pérdida de contexto simulada terminó con contexto recuperado, código WebGL 0 y 256 llamadas. Falta perfilar sesiones largas, memoria de vídeo y percentiles en hardware real.

---

## Archivo de versiones anteriores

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

## 0.7.0 · Los jueces de cera

Debian 13, AMD EPYC 9V74, Chromium 158 sin pantalla, ANGLE SwiftShader. Ventana de 1280 × 720, DPR 1. Se probaron tres regiones y cinco perfiles antes y después de cambiar la geometría de hierba y aros y evitar reescrituras de instancias que conservan el orden. Las primeras dos muestras corresponden a una vista fija y las otras dos avanzan y giran. Inicio incluye el primer dibujo, con reutilización de recursos entre perfiles. Envío mide el tiempo de pared de la función de dibujo en el hilo del navegador. La medida sincronizada incluye la lectura de un píxel. Las medianas de cuatro muestras no predicen FPS sostenidos. No hay acceso a GPU física. Consultar evidence/before-07.txt y evidence/profiles-07.txt.

|Región|Perfil|Píxeles|Inicio ms|Envío ms|Sincronizado ms|Llamadas máx.|Triángulos máx. antes|Triángulos máx. después|
|---|---|---|---|---|---|---|---|---|
|1|Retro|540×303|1282|7.8|59.0|133|38492|31663|
|1|Bajo|850×478|229|2.3|149.6|137|71230|64401|
|1|Medio|1280×720|367|2.1|296.8|228|116668|92986|
|1|Alto|1280×720|848|2.8|397.6|230|321712|258647|
|1|Ultra|1280×720|485|2.5|357.6|231|321716|258651|
|6|Retro|540×303|266|1.5|23.8|127|13366|11830|
|6|Bajo|850×478|81|1.2|51.2|132|14764|13228|
|6|Medio|1280×720|117|1.8|102.2|271|20756|19092|
|6|Alto|1280×720|360|1.8|140.6|273|80260|78212|
|6|Ultra|1280×720|170|1.9|131.3|274|80264|78216|
|9|Retro|540×303|266|0.9|24.8|112|12574|10910|
|9|Bajo|850×478|75|1.4|52.2|148|16578|14018|
|9|Medio|1280×720|124|1.7|109.5|253|22190|19246|
|9|Alto|1280×720|440|2.4|157.9|255|84622|70158|
|9|Ultra|1280×720|189|1.9|166.6|256|84626|70162|
