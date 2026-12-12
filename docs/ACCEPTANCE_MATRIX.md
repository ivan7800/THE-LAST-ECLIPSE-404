# Estado de 0.9.0 beta 1

|Criterio|Resultado|
|---|---|
|1. Regiones|Diez ampliaciones conectadas. Evaluación artística pendiente.|
|2. Duración|Sin cronometraje humano.|
|3. Personajes|Esqueleto completo en las cinco incorporaciones. Pendiente el resto.|
|4. Terror|Niebla y amenazas contextuales. Falta evaluar intensidad.|
|5. Equilibrio|Conductas y rutas probadas con automatización. Falta prueba libre.|
|6. Persistencia|Migración 0.6 a 0.8, reanudación, viajes y derrota de cazadores en pruebas.|
|7. Interfaz|Texto ES/EN. Falta revisión externa y accesibilidad manual.|
|8. GPU física|Pendiente.|
|9. Errores críticos|Recorridos automatizados. Falta validación prolongada.|
|10. Distribución|Paquetes y PWA en pruebas. Consultar Actions para el despliegue.|
|11. Sesiones humanas|Pendiente.|
|12. Valoración|Beta con más exploración y combate. Sin evidencia para 9,5.|

---

# Evaluación de 0.8.0 beta 1

|Criterio|Estado|Evidencia y límite|
|---|---|---|
|1. Diez regiones|Parcial|Diez plantas nuevas y diez horizontes visibles en [capturas](../art/terraces.jpg). Las estaciones principales comparten estructura.|
|2. Ritmo y duración|Pendiente|Sin recorridos humanos completos.|
|3. Personajes|Parcial|Cuervo, juez, arma en primera persona y animaciones de ataque y caída procedurales. Falta animación esquelética completa.|
|4. Terror contextual|Parcial|Pausas, peligro, movimiento, heridas, corrupción y veredicto afectan al director. Falta evaluar la experiencia sonora y la repetición.|
|5. Equilibrio|Parcial|Pruebas de aviso, defensa, evasión y rituales. Falta jugar con cada combinación de equipo y dificultad.|
|6. Guardado y viajes|Parcial|Migración 0.6 y 0.7, corrupción de archivo, recargas, atajos y viajes entre las diez zonas. Cobertura no exhaustiva.|
|7. Interfaz bilingüe|Parcial|Ritos alternados ES/EN, ajustes y menú en cuatro tamaños. Falta evaluación de lectores y mando físico.|
|8. GPU física|Pendiente|[15 mediciones por versión](PERFORMANCE_REPORT.md) en SwiftShader.|
|9. Errores críticos|Parcial|Cinco desenlaces automatizados. Falta prueba libre prolongada.|
|10. Distribución|Local comprobada|Paquetes y caché probados. Para el estado remoto consultar [Actions](https://github.com/ivan7800/THE-LAST-ECLIPSE-404/actions) y el pie de Pages.|
|11. Sesiones humanas|Pendiente|[Protocolo](PLAYTEST.md) y CSV sin participantes.|
|12. Valoración|Provisional|La exploración ofrece más decisiones y tiene mejor orientación. El ritmo, el acabado artístico y la estabilidad en destino siguen abiertos. No se recomienda 9,5 ni GOLD.|

---

## Archivo de versiones anteriores

# Matriz de aceptación · 0.6.0 beta 1
|Área|Estado|Evidencia o trabajo pendiente|
|---|---|---|
|Campaña de inicio a epílogo|Verificado en automatización|Diez recorridos regionales conectados y cinco finales alcanzados en Chromium.|
|Mundo 3D y perspectiva|Verificado|Three.js, WebGL 2, inclinación vertical, superficies escalonadas, mallas y colisiones.|
|Regiones y encuentros|Parcial|Diez mapas y guardianes distinguibles. Se repiten estructura, salidas y parte de las mallas.|
|Investigación y terror|Parcial|Cuervo, Ojo, campanas, diez memorias, cinco testigos, diez cartas y apariciones. Director de eventos básico.|
|Ramas y narrativa|Verificado en lógica|Tres facciones, nueve decisiones, cinco historias opcionales y condiciones de desenlace. Falta contraste editorial externo.|
|Combate e IA|Parcial|Cuatro armas, cuatro hechizos y cuatro patrones. Daño, curación y derrota probados. Falta validar la persecución prolongada.|
|Movimiento y orientación|Parcial|Búsqueda de caminos, brújula, mapa, ayudas, escalera, control y colisiones. Sin batería manual extensa.|
|Persistencia|Verificado en Chromium|Tres ranuras y automática. Recarga, copia, JSON válido e inválido y continuidad del perfil.|
|Interfaz e idiomas|Parcial|Menú, controles, diario, mapa y textos ES/EN. Falta revisión lingüística y de accesibilidad completa.|
|Arte y animación|Parcial|Geometría propia, cielo procedural, alas, cuervo y efectos. Acabado desigual y recursos compartidos.|
|Música y sonido|Parcial|13 composiciones sintetizadas y mezclador. Reproducción comprobada. Sin escucha crítica ni voces grabadas.|
|PWA y distribución|Parcial|Caché, actualización y offline comprobados. Pendiente instalación mediante interfaz del sistema.|
|Compilación y fuentes|Verificado localmente|Reconstrucción idéntica y pruebas en directorio limpio.|
|Duración 5–8 horas y completista|Pendiente|La campaña es compacta. No hay cronometraje humano.|
|Rendimiento|No alcanzado en la máquina de prueba|Quince combinaciones de escena y perfil en SwiftShader. Sin mediciones en GPU de destino.|
|Windows 11, Linux Mint y Steam Deck|Pendiente|Pruebas en Debian headless, sin equipos físicos.|
|Mandos|Parcial|Prueba simulada de pausa y reanudación. Soporte estándar implementado, pendiente validación física.|
|Seguridad y licencias|Parcial|Avisos, registro de procedencia, validación y auditoría npm. Falta revisión independiente.|
|GitHub, CI y Pages|Por versión|Verificar Actions y hash público de eclipse.js después de cada fusión. Portal intacto.|

La beta es jugable en el sentido de continuidad funcional. No se declara GOLD ni se certifica aptitud comercial.

|Criterio de cierre|Evidencia 0.6|
|---|---|
|1|Campaña superada en recorrido instrumentado|
|2|Parcial. Diez regiones conectadas con estructuras repetidas|
|3|Cinco epílogos alcanzados|
|4|Parcial. Pistas y soluciones implementadas, sin jugadores externos|
|5|Guardado probado con reinicio, copia e importación|
|6|Parcial. Tránsitos y colisiones automatizados|
|7|Parcial. Combate y terror requieren pruebas prolongadas|
|8|Parcial. Perfiles medidos, accesibilidad por validar|
|9|Web y PWA locales verificadas. Comprobar instalación del sistema|
|10|Procedencia y licencias documentadas|
|11|Parcial. Solo software|
|12|Pruebas locales. Consultar CI del commit|
|13|Pendiente de cronometrar con jugadores|
|14|Verificar versión servida después de la fusión|

## Revisión 0.7.0

|Criterio|Estado y evidencia|
|---|---|
|1. Regiones|Parcial. Diez trazados nuevos y treinta puntos interactivos. Comparar art/tribunals-07.jpg. Parte de la estructura se repite.|
|2. Ritmo y duración|Pendiente de partidas sin asistencia.|
|3. Personajes|Parcial. Mirada, máscaras, ornamentos y caída procedural.|
|4. Terror|Parcial. Pausas durante investigaciones, susurro al reunir pruebas y reacciones al veredicto. Falta probar la tensión con personas.|
|5. Equilibrio|Parcial. Pruebas de decisiones, dos dificultades, distracción, retirada y acertijos.|
|6. Guardado y viajes|Verificado en automatización con partida 0.6, archivos alterados, ida y vuelta y decisiones persistentes.|
|7. Interfaz|Parcial. Idiomas, ratón, teclado y pausa con mando simulado. Falta mando físico y revisión de accesibilidad.|
|8. GPU|Pendiente. Las medidas se hicieron en SwiftShader.|
|9. Bloqueos|No se observaron en el recorrido instrumentado de diez regiones y cinco desenlaces.|
|10. Distribución|Compilación repetida y paquetes comparados. Consultar Actions y verificar la versión servida en cada despliegue.|
|11. Participantes|Pendiente. Materiales disponibles en PLAYTEST.md y PLAYTEST.csv.|
|12. Calidad|Beta. La evidencia disponible no permite recomendar una puntuación de 9,5.|
