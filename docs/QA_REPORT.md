# Verificación · 11 de diciembre de 2026
## Resultados reproducibles
Se auditó FOUNDATION y se ejecutó el test original correctamente. Para la beta se utilizaron Node 24.24.0, Python 3, Playwright y Chromium 158 en Linux. Una segunda instalación en directorio limpio con npm ci --offline, aprovechando la caché local, superó las pruebas. Las dos compilaciones produjeron directorios dist y HTML portátiles idénticos byte a byte.

|Prueba|Evidencia y alcance|
|---|---|
|tests/campaign.test.js|5 grupos superados, 0 fallos. Rutas completas con seis distribuciones de voces, controles negativos de final secreto, barreras, peldaños, corrupción de datos y recuperación de copia. Combinaciones de discos y estrellas, cambio de cuadro y acusación incorrecta.|
|tests/run.py|Se renderizaron diez regiones, diez guardianes, el interior del lienzo y el epílogo secreto. Dos recorridos adicionales con las voces retenidas o cedidas permitieron seleccionar los cinco epílogos por sus botones reales. Se comprobó el daño de contacto de 100 a 86, recuperación a 100 y eliminación del adversario. Un mando simulado abrió y cerró la pausa. Sin errores de consola registrados.|
|tests/smoke.py|Compilación de distribución sobre HTTP bajo subruta. Inicio, movimiento real con tecla, diario, mapa, inventario, pausa, ranura 1 y Continuar tras cerrar el navegador y recuperar el perfil. Orientación final 0° al reabrir. Recarga sin red y cambio a inglés.|
|tests/recovery.py|En navegador, exportación JSON, rechazo de posición inválida sin modificar la ranura, importación confirmada y recuperación desde copia tras corromper el autoguardado. Anchura de botones del menú comprobada a 1280 × 800, 1920 × 1080, 960 × 540 y 390 × 844.|
|tests/portable.py|HTML abierto mediante file con red desactivada. HUD visible, archivos de audio cargados con avance de reproducción.|
|tests/cache.py|Cambio controlado de versión en una copia temporal. Espera del service worker, activación tras abandonar la página, retirada de la caché previa, conservación de una caché ajena y nueva partida sin conexión.|
|tests/perf.py|Dos perfiles medidos. Ambos por debajo de la meta en SwiftShader.|
|Servidor|Respuestas HTTP 200 para entrada y JavaScript comparadas con dist en 127.0.0.1.|
|Seguridad|npm audit informó cero vulnerabilidades conocidas. Revisar SECURITY.md.|

## Método y límites
Los registros están en evidence. El recorrido de campaña agrega tests/harness.js al código fuente al compilar para pruebas, pausa el reloj automático y recorre los caminos en pasos mediante tests/route.js. Mueve al personaje con la función de movimiento real, comprueba proximidad, pulsa controles de diálogo y solicita fotogramas explícitos. Usa el modo exploración. El combate se prueba aparte, colocando al enemigo a alcance. Las capturas son de WebGL en Chromium. El recorrido no mide la duración, la dificultad percibida ni la respuesta a acciones humanas en tiempo real.

## Incidencias corregidas
Se corrigieron una entrada aislada en el bosque, una fila de mapa rota en la quinta región, la construcción de opciones de diálogo, la identificación accesible de botones con adorno y un giro no solicitado al capturar el ratón. Se repitieron los recorridos. También se corrigieron supuestos del arnés de prueba al abrir una segunda conversación y al verificar una caché en una subcarpeta.

## Evaluación interna
El cierre narrativo, las consecuencias y la portabilidad tienen evidencia funcional. La silueta y paleta de los escenarios ya permiten distinguirlos. La abundancia de pedestales, los gestos limitados de las figuras, el mismo patrón de salida, la IA sencilla y la falta de sesiones humanas impiden justificar una calidad 9,5. El sonido está integrado y reproducible. Quedan por validar la mezcla, la tensión y la repetición en partidas largas. No se asigna nota.

## Revisión 0.5.0 beta 1
Siete grupos de Node correctos. Las pruebas adicionales recorren físicamente las campanas mediante la rutina de colisión, comprueban el error de nota, la recompensa única y la migración de partidas. El recorrido de Playwright en tests/run.py verifica el contador tras cada vigilia y los cinco desenlaces en el arnés de navegación. La captura de tests/chapel.py se tomó con el perfil Alto. El arranque del portátil excedió una vez los cinco segundos al probar en paralelo. Se aumentó el límite de espera de los clics y al repetir se verificaron el HUD y el avance del audio sin red. El perfil persistente volvió a cargar la partida y la prueba de actualización conservó la caché ajena. La validación en navegador emplea Chromium sin GPU física.

## 0.6.0 beta 1 · 12 de diciembre de 2026

Se partió de 7ae7d85 con siete grupos correctos tras npm ci. Nueve grupos pasan en Node. La reconstrucción reproduce los hashes del HTML y ambos scripts. tests/echoes.test.js prueba restauración de los diez mapas, secuencias interrumpidas, estados corruptos y temporización de eventos. tests/run.py recorre la campaña instrumentada y comprueba los cinco finales, pausa por mando simulado, retorno Catedral → Bosque → Catedral, eco, Retorno, vara, sigilo y reaparición. El arnés usa controles de diálogo y pasos calculados, con exploración asistida y combate separado. tests/profiles.py comprueba pérdida y restauración del contexto WebGL. El ciclo de distribución incluye smoke, recovery, portable y cache. No se han probado mandos físicos ni escucha en altavoces.

## 0.7.0 beta 1 · 12 de diciembre de 2026

Partida base en 671708b. Se abrió la web 0.6.0, se inició en el bosque, se verificó la caché sin red y se repitió el recorrido instrumentado. Nueve pruebas iniciales, once tras la ampliación. tests/save06.json procede del escenario de viaje de la versión anterior en Chromium. Incluye la primera vigilia, eco, equipo y catedral a medio resolver. Se comprobó su migración de ida y vuelta.

|Comando desde la raíz|Resultado|
|---|---|
|npm ci y npm test|Instalación limpia y 11 grupos correctos, incluidos diez interiores y migración.|
|npm run build y python scripts/webzip.py|Dos compilaciones en directorios separados con HTML, ZIP y scripts idénticos. Comprobación byte a byte de entradas, CRC y sha256sum -c SHA256SUMS.|
|npm audit|Sin vulnerabilidades notificadas en esta ejecución.|
|python tests/run.py|Cinco epílogos, diez vigilias, retorno, diez juicios, error y reintento, ambos veredictos distribuidos por región y recarga. Verificación instrumentada del daño en dos dificultades, señuelo, pérdida de objetivo, emboscada, arrastre y pausa con mando simulado.|
|python tests/smoke.py|Movimiento, menús, inglés y reapertura de perfil sin red.|
|python tests/recovery.py|Cuatro tamaños de menú, exportación, importación inválida y recuperación de copia.|
|python tests/cache.py y python tests/portable.py|Actualización y conservación de caché ajena, portátil y reproducción de audio sin red.|
|python tests/profiles.py|Quince combinaciones y recuperación de contexto sin error WebGL.|

Se usó Playwright con CHROME=/tmp/chromium, Linux sin pantalla y renderizado por software. El recorrido envía pasos calculados y pulsa las opciones de la interfaz. La velocidad del arnés no mide duración. En art/house-01.jpg a house-10.jpg se ve la visita a W en orden de región. Ventana de 1280 × 720. I, IV, VII y X en Retro con efectos a cero y reducción de movimiento y destellos. Las demás en Medio. art/tribunals-07.jpg es el montaje de esas diez capturas. No hay sesiones humanas registradas.
