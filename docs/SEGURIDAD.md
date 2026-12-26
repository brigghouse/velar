# Seguridad y modelo de amenazas

Ningún programa es infalible y Velar no dice serlo. Este documento explica contra qué protege, contra qué no, y qué garantías se comprueban de forma automática en cada cambio.

## A quién protege

A una persona normal que navega con Chrome, Brave, Edge, Firefox o Safari y quiere que la sigan menos, sin pagar y sin saber de informática.

## Contra quién

| Adversario | ¿Protege Velar? | Cómo |
| --- | --- | --- |
| Redes de publicidad y analítica de terceros | Sí, en gran parte | Bloqueo de dominios conocidos, cookies de terceros, Privacy Sandbox, señal GPC |
| Plataformas que etiquetan enlaces | Sí, con la protección extra | Limpieza de parámetros de seguimiento |
| Webs que averiguan tu IP local por WebRTC | Sí | Política de WebRTC más estricta |
| El fabricante del navegador (sugerencias, corrector, informes) | En parte | Desactiva los envíos que el navegador permite desactivar |
| La propia web que visitas | No | Lo que haces dentro de una web lo ve esa web |
| Tu proveedor de internet o el dueño de la wifi | No | Hace falta una VPN de confianza o Tor |
| Huella digital del navegador | No | Hace falta Brave, Mullvad Browser o Tor Browser |
| Vigilancia dirigida, policial o estatal | No | Hace falta Tor Browser y otros hábitos |
| Malware en tu equipo | No | Fuera de alcance |

## Amenazas contra la propia extensión

Una extensión de privacidad mal hecha empeora las cosas. Estas son las amenazas que se han tenido en cuenta y cómo se reducen.

| Amenaza | Medida |
| --- | --- |
| Que Velar espíe al usuario | No pide acceso a páginas, pestañas, historial ni cookies. No puede ver qué visitas. |
| Que Velar envíe datos | La política de contenido fija `connect-src 'none'` y `default-src 'none'`. El navegador bloquea cualquier conexión aunque el código lo intentara. |
| Que una web detecte o ataque a Velar | No hay scripts de contenido, recursos accesibles ni mensajería externa. Desde una web, Velar no existe. |
| Inyección de código en la interfaz | La interfaz se construye con nodos y `textContent`. No se usa `innerHTML`, `eval` ni código en línea. |
| Entrada maliciosa en «sitios en pausa» | Validación estricta: solo dominios o IPv4, máximo 200, sin credenciales, comodines ni esquemas raros. |
| Reglas que redirijan a otro sitio | Las reglas solo bloquean, quitan parámetros o añaden la cabecera `Sec-GPC`. Una prueba lo verifica regla por regla. |
| Lista de bloqueo manipulada | Las listas viajan dentro de cada versión, se guardan en el repositorio y la integración continua comprueba que las reglas salen exactamente de ellas. La descarga solo acepta dos servidores, se detiene si una lista cambia más de un 25 % y apunta su suma SHA-256. |
| Prueba «qué ve una web» que filtre datos | Se ejecuta dentro de la extensión, no guarda nada y la conexión de prueba de WebRTC se crea sin servidores. Una prueba automática lo verifica. |
| Dependencia comprometida | La extensión no tiene dependencias. Las pruebas usan solo Playwright, con versión fijada. Las acciones de GitHub van fijadas por hash. |
| Actualización maliciosa | Riesgo que no desaparece: quien controle la cuenta de la tienda puede publicar otra cosa. Se reduce con verificación en dos pasos, compilaciones reproducibles y sumas SHA-256 publicadas. |
| Cambios que el usuario no entiende | Nada se activa al instalar. Todo se puede deshacer y, al desinstalar, el navegador recupera sus valores. |
| Dejar el navegador en mal estado | Los ajustes se cambian con la API oficial y se deshacen con `clear()`, que devuelve el control al usuario. |

## Garantías comprobadas automáticamente

`npm test` y `npm run test:e2e` fallan si deja de cumplirse alguna:

1. Los permisos son solo `privacy`, `declarativeNetRequest`, `storage` y `activeTab`. En Safari, solo `declarativeNetRequest` y `storage`.
2. No hay `host_permissions`, `content_scripts`, `web_accessible_resources` ni `externally_connectable`.
3. Ningún conjunto de reglas está activo al instalar.
4. El código no contiene `fetch`, `XMLHttpRequest`, `WebSocket`, `sendBeacon`, `eval`, `innerHTML` ni API invasivas.
5. Las únicas direcciones externas son ocho enlaces declarados, que solo se abren si el usuario los pulsa. Uno de ellos es el formulario de incidencias de GitHub para el informe de web rota: lleva en la dirección el sitio, la versión y las protecciones activas, que el usuario ve antes de pulsar.
6. En un Chromium real, la extensión no hace ninguna petición externa durante todo el ciclo de uso.
7. En un Chromium real, un intento deliberado de conexión desde la interfaz y desde el servicio de fondo es bloqueado por la política de contenido.
8. «Deshacer todo» deja todos los ajustes fuera del control de Velar y el almacenamiento limpio.
9. El bloqueo, la limpieza de enlaces y la señal GPC se verifican contra un servidor local.

## Datos que guarda

Solo en `storage.local`, dentro de tu navegador:

- Idioma elegido.
- Lista de sitios en pausa.
- Qué ajustes has arreglado, para avisarte si cambian.

No hay identificadores, contadores de uso ni historial. Al desinstalar, el navegador lo borra todo.

## Límites conocidos y pendientes

- La variante de Safari para iPhone compila, pero el comportamiento de las reglas en un dispositivo real está pendiente de verificar.
- Firefox tiene una prueba de extremo a extremo de 6 pasos en un Firefox real (`tests/firefox/run.mjs`). Cubre menos que la de Chromium: no comprueba la política de contenido ni la ausencia de peticiones propias, que sí se verifican en Chromium con el mismo código.
- No hay auditoría externa.

## Avisar de un fallo

Mira [SECURITY.md](../SECURITY.md).
