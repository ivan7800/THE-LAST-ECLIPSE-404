# Seguridad de la beta
La aplicación web funciona sin cuentas ni credenciales. No hay telemetría ni recursos de terceros en ejecución. La compilación empaqueta Three.js y sirve desde el mismo origen las dos fuentes y el audio. Las partidas son locales, visibles y modificables. No guardes información personal en archivos de partida.

La importación limita el tamaño a 32 KiB. Comprueba el esquema v3, claves, rangos, colecciones permitidas, estación de la pintura, estados de avance y posición. El jugador confirma la sustitución del autoguardado. Cada escritura valida antes de rotar una copia. Las opciones se leen desde una clave separada. No hay autenticación criptográfica de partidas ni garantía contra manipulación deliberada de progreso.

El service worker gestiona GET dentro del ámbito del juego. Precarga una lista local, limita la limpieza a su propio prefijo y permite peticiones parciales de audio. El cambio de versión espera a que se cierren las pestañas. Si un recurso de caché desaparece intentará obtenerlo en línea. Si falla el arranque, conserva una exportación antes de borrar datos del sitio. El servidor opcional se vincula a 127.0.0.1, usa una carpeta de distribución separada y no es para exposición pública.

Se ejecutó npm audit sobre el archivo de bloqueo. El resultado en docs/audit.json informó cero vulnerabilidades conocidas en esa consulta. Esto no sustituye una revisión independiente del código, los paquetes o el servicio de hospedaje. El ZIP excluye node_modules, perfiles de navegador, claves y credenciales. Antes de publicar comprueba de nuevo npm audit y revisa los permisos de Actions. Informa en privado al mantenedor de los problemas reproducibles sin compartir datos sensibles.

El atlas v1 se valida al importar, incluidos índices, tipos, progreso, ruedas y campanas. El fichero de pruebas profiles.js solo se añade al arnés temporal. Los scripts públicos no exponen el piloto.

La extensión houses comprueba longitud, índices de progreso y decisiones al importar. La partida de prueba de 0.6 es sintética y se generó en el arnés de Chromium. Las pruebas de navegador se empaquetan por separado y no se incluyen en dist.
