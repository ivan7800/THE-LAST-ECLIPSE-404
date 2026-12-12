# Procedencia
|Material|Origen y condiciones|
|---|---|
|media/night.webp, art/cover.webp|Dos ilustraciones generadas para este proyecto mediante IA. No se incorporaron las diez referencias. Sin garantía de exclusividad ni dictamen comercial.|
|art/portada.jpg, art/banner.jpg|Composiciones tipográficas en Chromium con la ilustración panorámica y Cinzel. Separadas de las capturas.|
|media/icon.svg y PNG de 192 y 512|Geometría SVG original rasterizada en Chromium. También se usa como favicon.|
|Resto de imágenes en art|Capturas reales de Chromium de la beta. region, boss, inside y final se tomaron con navegación instrumentada. La lámina de regiones reúne vistas de la ejecución.|
|media/0.mp3 a media/12.mp3|Composición y síntesis propias mediante scripts/score.py. Sin bancos de muestras ni pistas de terceros. Los efectos se sintetizan en Web Audio.|
|Mallas, cielo, piedra, partículas|Generación procedural en src/render.js y src/sky.js.|
|media/title.woff2 y media/text.woff2|Cinzel 400 y Alegreya 400, subconjunto latino de Fontsource, SIL Open Font License 1.1. Originales de fuentes sin editar.|
|Motor|Three.js 0.187.0, licencia MIT. Los avisos completos están en THIRD_PARTY_NOTICES.md y en dist.|

Las referencias visuales y los nombres de otras obras sirvieron para delimitar el tono. La entrega excluye los archivos webp de consulta y el prototipo previo. El proceso de compilación usa esbuild 0.28.2, licencia MIT, como herramienta de desarrollo. Las licencias de dependencias se conservan en su distribución de npm.

Beta 0.6. Los textos bilingües de Iria, rosetones, niebla por capas y articulaciones se crean en el proyecto con el código y las primitivas existentes. Sin nuevos recursos externos.

En 0.7, los interiores, jueces, atavíos y máscaras se construyen en Three.js con geometría del proyecto. Los diez casos bilingües son originales. art/house-01.jpg a house-10.jpg son capturas de la partida instrumentada en Chromium. art/tribunals-07.jpg reúne las diez capturas por orden de región. No se añadieron recursos de terceros.

En 0.8, las terrazas y sus horizontes se generan con geometría propia en src/render.js. Las cuatro llamadas de aviso proceden de síntesis Web Audio. art/terraces.jpg combina capturas del arnés de Chromium. No se añadieron recursos de terceros.

En 0.9 la geometría, los esqueletos, los materiales y las animaciones de los cazadores se generan con código propio sobre Three.js. Los escenarios, la bruma y la precipitación también son procedurales. Las láminas hours.jpg y hunters.jpg reúnen capturas de la compilación instrumentada. Sin nuevas dependencias externas.
