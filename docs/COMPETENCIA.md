# Competencia: qué hacen los demás y dónde mejora Velar

Revisión del 24 de diciembre de 2026. Los permisos salen de los manifiestos públicos de cada proyecto en GitHub, leídos ese día. Conviene repetir la revisión antes de cada versión importante.

## Permisos que pide cada extensión

| Extensión | Acceso a todas las webs al instalar | Scripts inyectados en páginas | Recursos visibles desde las webs | Otros permisos sensibles |
| --- | --- | --- | --- | --- |
| **Velar** | No | No | No | Ninguno |
| Privacy Badger (EFF) | Sí (`<all_urls>`) | Sí, en todas las páginas | Sí | `tabs`, `cookies`, `webRequest`, `webNavigation` |
| DuckDuckGo Privacy Essentials | Sí (`*://*/*`) | Sí, en todas las páginas | Sí | `tabs`, `cookies`, `webRequest`, `webNavigation` |
| Ghostery | Sí (http, https, ws, wss) | Sí, nueve grupos de scripts | Sí | `tabs`, `cookies`, `webRequest`, `userScripts` |
| uBlock Origin Lite | Sí (`<all_urls>`) | No declarados (usa `scripting`) | Sí | `userScripts`, `scripting` |
| ClearURLs | Sí (`<all_urls>`, Manifest V2) | Sí, en Google y Yandex | No | `tabs`, `webRequest`, `downloads` |

Estas extensiones piden esos permisos por buenas razones: bloqueo cosmético, sustitución de widgets, aprendizaje automático de rastreadores. Son proyectos serios y más potentes que Velar en bloqueo puro. La diferencia es de enfoque: Velar renuncia a esas funciones para no necesitar nunca ver tus páginas.

## Dónde es mejor Velar

1. **Superficie mínima.** Sin acceso a páginas, sin scripts inyectados y sin recursos accesibles, una web no puede detectar Velar ni usarla como parte de tu huella digital. Tampoco hay código de Velar que una web maliciosa pueda atacar.
2. **Cero red, comprobado.** La política de contenido prohíbe cualquier conexión y una prueba automática lo verifica en un navegador real. No hay actualización remota de listas, así que tampoco hay servidor que pueda registrar tu IP ni lista que alguien pueda manipular en tránsito.
3. **Revisión de ajustes del navegador.** Ningún bloqueador de la tabla revisa y explica los ajustes de privacidad del propio navegador (Privacy Sandbox, WebRTC, precarga, sugerencias). Privacy Badger cambia algunos en silencio. Velar los enseña, los explica y deja deshacerlos.
4. **Nada cambia sin permiso.** Al instalar no se activa nada. Todo cambio es reversible y, al desinstalar, el navegador recupera sus valores.
5. **Lenguaje claro en español.** Cada punto responde a cuatro preguntas: qué pasa, quién lo ve, qué cambia y qué puede fallar.
6. **Honestidad sobre los límites.** La extensión dice de qué no protege y enlaza a una prueba independiente.
7. **Rastreadores disfrazados.** Más de 300.000 dominios que se hacen pasar por la propia web, sin necesidad de resolver DNS ni de ver las peticiones.
8. **Más allá del bloqueo.** Enseña qué ve una web de tu equipo y guía por 23 pasos fuera del alcance de cualquier extensión.

## Dónde es peor Velar, hoy

| Carencia | Motivo | Qué se puede hacer |
| --- | --- | --- |
| No oculta anuncios ya cargados ni huecos en blanco | Haría falta inyectar estilos en las páginas | Se mantiene fuera a propósito |
| Listas fijas por versión | No hay actualización remota | Publicar versiones frecuentes con listas nuevas, de forma automática |
| Lista de webs peligrosas fija por versión | El malware cambia en horas | Complementa, no sustituye, la protección del navegador |
| No detecta rastreadores nuevos por comportamiento | Haría falta observar el tráfico | Fuera de alcance |
| No sustituye widgets sociales por un botón | Haría falta inyectar código | Fuera de alcance |
| No protege de la huella digital | Hacerlo desde una extensión es detectable | Recomendar Brave, Mullvad Browser o Tor Browser |
| En Safari no puede revisar ajustes | Safari no ofrece esa API | La app de iPhone guía por los ajustes a mano |
| Sin auditoría externa | Proyecto nuevo | Buscar una revisión independiente cuando haya usuarios |

## Otras herramientas del mismo terreno

- **Cover Your Tracks (EFF):** diagnostica la huella del navegador, pero no arregla nada. Velar la enlaza como prueba independiente.
- **privacy.sexy:** cientos de ajustes para Windows, macOS y Linux mediante scripts. Potente, pero pensada para gente técnica.
- **Brave, Mullvad Browser, Tor Browser:** protegen más que cualquier extensión porque controlan el navegador entero. Velar es para quien no va a cambiar de navegador.

## Posicionamiento

Velar no compite por ser el bloqueador más potente. Compite por ser la herramienta de privacidad en la que menos hay que confiar: la que menos puede ver, la que menos puede hacer y la que mejor explica lo que hace.
