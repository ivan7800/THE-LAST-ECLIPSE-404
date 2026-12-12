# Límites de 0.9

Los distritos usan una estructura común de investigación. Falta medir repetición, claridad de las pistas, equilibrio de los encuentros y duración con personas. El esqueleto de los cinco cazadores es compartido y procedural, sin captura de movimiento ni ajuste de pies al terreno. El resto del reparto mantiene el sistema anterior. Las bandas de luz carecen de oclusión volumétrica por objeto. La prueba en SwiftShader no acredita FPS estables. Pendientes GPU, mando físico y sesiones largas en Windows y Linux.

---

# Límites y defectos conocidos
- La campaña se puede cerrar, pero está condensada. No existe una medición humana de duración. Los recorridos automatizados no representan tiempo real de juego.
- Los capítulos comparten la estructura de tres estaciones, una escalinata y un encuentro. Las ramas son locales. El caballo se descartó en favor de la senda a pie. El bosque, las aldeas y los interiores no tienen la escala ni la densidad final solicitada.
- La geometría es facetada. No hay esqueletos GLB, sombras dinámicas proyectadas por todas las luces, reflejos físicos ni doblaje. Hay sombras de proximidad, luz direccional, iluminación de cámara y efectos. Las alas, el cuervo, algunos adornos y figuras pueden solaparse con el entorno. Las decoraciones pequeñas no son colisionadores individuales. La cámara no tiene salto.
- Las amenazas usan cuatro patrones base. Una criatura puede demorarse junto a un pedestal. Al recargar se reinician los enemigos vivos y los efectos mágicos transitorios. Los guardianes de cerradura tienen resolución narrativa. Las decisiones cambian estados y epílogos, con escasas transformaciones físicas persistentes.
- El mapa mide la distancia al destino en línea recta. La ruta del Ojo es una guía entre celdas y no evita todos los objetos decorativos. En los cruces rodea los altares.
- El modo exploración suspende la agresión. El brillo, el contraste y la reducción visual no sustituyen una evaluación de accesibilidad. La asignación de mando es fija. El modo archivo puede limitar guardado, captura de ratón o audio. Se recomienda servidor local para uso habitual.
- La medición en SwiftShader es insuficiente para juego fluido. La aceleración gráfica real, navegadores alternativos, instalación PWA del sistema, mandos físicos y plataformas de escritorio siguen sin validar. No hay binarios de escritorio .

## Revisión 0.6

El viaje restablece los enemigos vivos y disipa efectos temporales. Las partidas anteriores no conservaban notas incompletas fuera de la región activa. La bruma usa capas transparentes. Los brazos usan pivotes de hombro y codo. Faltan animaciones completas, reflejos avanzados, mayor variedad de interiores y enemigos y sesiones físicas. Los perfiles bajos ocultan algunas figuras lejanas. Las capturas históricas en art pueden corresponder a otras versiones.

## Beta 0.7

Las casas comparten la estructura de dos testimonios y una pregunta. El contenido nuevo no permite inferir la duración real. La caída de enemigos es una deformación procedural breve. Quedan pendientes esqueletos completos, mayor diversidad de encuentros, reflejos avanzados y comprobación exhaustiva de solapamientos. Hay bruma por capas y voces sintetizadas. La opción de arrastre deja el ataque ligero en teclado. Falta probar en GPU física, mando real, auriculares, altavoces y con participantes. La web sigue orientada a escritorio.

## 0.8

La ruta principal sigue siendo compacta. Los diez desvíos combinan tres símbolos recurrentes. La indicación de rumbo y algunos textos siguen dependiendo de los ajustes y teclas por defecto. Los gestos se prueban con entradas instrumentadas. Quedan por observar dificultad, pausas, encuentros prolongados y legibilidad a tamaños extremos. Aumenta la geometría de inicio de VI y IX. Falta comparar sesiones largas en Windows 11 y Linux Mint, con GPU identificada. Las capas de niebla y las animaciones por articulaciones conservan los límites de la beta.
