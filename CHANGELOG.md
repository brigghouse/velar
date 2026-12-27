# Cambios

## 0.5.1 (27 de diciembre de 2026)

- Plan de privacidad: para borrar el identificador de publicidad de Android se cita también la segunda ruta (Ajustes, Google, Anuncios), porque la ayuda de Google describe dos y cambia según el móvil.
- Nombres de esa ruta contrastados con la ayuda oficial de Google en español, inglés, francés, italiano, portugués, alemán, neerlandés, polaco, ruso, japonés y coreano. En los otros doce idiomas siguen sin contrastar.

## 0.5.0 (27 de diciembre de 2026)

- App de iPhone: bloqueador de contenido nativo con unos 90.000 dominios de rastreadores, anuncios y webs peligrosas. Cubre los segundos en que Safari, recién abierto, todavía no aplica las reglas de la extensión. Los resultados medidos están en `docs/IOS.md`.
- Se activa aparte: en Ajustes hay que encender «Velar» y «Velar: revisor de privacidad». La app prepara las reglas y dice cuándo están listas.
- No pide permisos nuevos ni comparte datos con la extensión. Por eso, para pausar una web hay que apagar también los bloqueadores de contenido en el menú de Safari. Velar lo explica en su ventana.

## 0.4.4 (26 de diciembre de 2026)

- Corregido el aviso de Safari de la 0.4.2, que explicaba mal el retraso. Medido con más cuidado: con Safari abierto, el bloqueo empieza al momento. Lo que falla es abrir Safari desde cero: en el simulador pasan entre 6 y 12 segundos sin protección. Es un fallo de Safari. Apple anuncia un arreglo en Safari Technology Preview 258, sin fecha para iOS.
- La prueba mide por separado el bloqueo tras arreglar y con Safari recién abierto.
- App de iPhone: una explicación larga salía recortada en alemán. Corregido y comprobado en toda la lista de ajustes.

## 0.4.3 (26 de diciembre de 2026)

- App de iPhone: el plan decía que las marcas se guardan «en este navegador». Se guardan en el iPhone, y ahora lo dice en los 21 idiomas.
- La prueba de Safari ya no falla si un botón se cierra solo justo antes del toque.

## 0.4.2 (26 de diciembre de 2026)

- En Safari, Velar avisa de que el navegador puede tardar uno o dos minutos en aplicar los cambios y de que después hay que recargar las páginas abiertas. En el simulador de iOS 18 se vio que Safari da las listas por activas antes de empezar a bloquear.
- La prueba de Safari recarga hasta tres minutos, anota cuánto ha tardado el bloqueo y se ejecuta dos veces por versión de iOS.
- Corregidas en catalán, rumano, turco, ucraniano, ruso e hindi las rutas de los ajustes del iPhone que no coincidían con los nombres reales de iOS.

## 0.4.1 (26 de diciembre de 2026)

- App de iPhone en 21 idiomas, con los nombres de los ajustes recogidos del propio iOS en cada uno. El árabe se ve de derecha a izquierda. En euskera y gallego no hay, porque iOS no tiene esos idiomas.
- Prueba que abre la app en cada idioma y guarda sus pantallas.

## 0.4.0 (26 de diciembre de 2026)

- 23 idiomas. Se añaden catalán, euskera, gallego, alemán, neerlandés, sueco, polaco, checo, rumano, turco, ucraniano, ruso, árabe, hindi, indonesio, chino simplificado, japonés y coreano. El árabe se ve de derecha a izquierda. Son traducciones automáticas revisadas por programa, no por hablantes nativos: si ves un error, avisa.
- Cada idioma se carga solo cuando se usa, así que la ventana no pesa más que antes.
- En Safari, Velar ya no pide el permiso de pestaña activa, que iOS presentaba como acceso al historial de navegación. Los sitios en pausa se escriben a mano en la propia ventana. A cambio, en Safari no aparece el informe de web rota, que necesitaba saber en qué sitio estás.
- Corregido en la app de iPhone: la tipografía de Velar no se empaquetaba y Safari usaba una de sustitución.
- Listas de bloqueo del 26 de diciembre, las primeras que propone el flujo semanal.
- Página web del proyecto publicada en https://brigghouse.github.io/velar/
- Flujo manual de TestFlight, a falta de los secretos de Apple.

## 0.3.3 (25 de diciembre de 2026)

- «Arreglar todo» y el modo estricto activan todas las listas en una sola petición. Antes iban una a una y, si se cerraba la ventana a mitad, podían quedar sin activar las últimas.
- Velar comprueba que cada lista ha quedado activa de verdad. Si el navegador acepta la orden pero no la aplica, ahora sale un aviso en vez de quedarse callado.
- La prueba de Safari espera a que la ventana diga «3 de 3» en lugar de esperar un tiempo fijo, y anota cuántos toques hicieron falta.

## 0.3.2 (25 de diciembre de 2026)

- Paquetes reproducibles: `node tools/package.mjs` genera los tres zip con los archivos ordenados y fecha fija, y escribe `dist/SHA256SUMS`. Con el mismo código y la misma versión de Node salen exactamente los mismos bytes, así que cualquiera puede comprobar que un paquete publicado sale de este repositorio. Una prueba compila dos veces y compara.
- Corregido el texto «De qué no te protege»: decía que Velar no bloquea el seguimiento disfrazado de dominio propio. Ahora dice lo que hace de verdad: solo corta las direcciones conocidas de su lista.
- App de iPhone en los cinco idiomas: plan de privacidad, guía de ajustes y resto de textos. Los textos viven en `ios/textos.mjs` y una prueba exige las mismas claves en todos.
- Los nombres de los ajustes de iOS ya no están traducidos a mano: el flujo manual «Nombres de los ajustes de iOS» los recoge del propio iOS 26.2 en cada idioma. Eso corrigió también cuatro nombres que estaban mal en español e inglés. Donde no se pudo recoger el nombre exacto de un interruptor, el texto lo describe sin darlo por literal.

## 0.3.1 (24 de diciembre de 2026)

- Corregido en Firefox: se retira la protección extra «Aislar cada web». Firefox no permite activarla junto con el aislamiento de cookies que Velar ya recomienda, así que daba error y dejaba el modo estricto a medias. El aislamiento de cookies recomendado ya separa los datos de cada web.
- Prueba en un Firefox real dentro de la integración continua, sin dependencias nuevas: instala la extensión, pulsa «Arreglar todo», comprueba en una página real que la petición a un rastreador se corta, activa el modo estricto y deshace todo. Son 6 pasos y así se encontró el fallo anterior.
- La prueba de Safari pasa también en el simulador de iOS 26, con un reintento automático si el simulador no arranca.
- Página web del proyecto en `docs/index.html` y `docs/en.html`, lista para GitHub Pages. No usa scripts, cookies, analítica ni recursos de terceros. Publicarla es una decisión aparte: Ajustes del repositorio, Pages, rama `main`, carpeta `/docs`.

## 0.3.0 (24 de diciembre de 2026)

- Modo estricto: activa con un clic todo lo recomendado y las protecciones extra que no piden permisos. Lo que pide permisos sigue siendo una decisión aparte.
- Informe de web rota: desde la ventana de la extensión se abre una incidencia de GitHub con el sitio, la versión y las protecciones activas. El texto se ve antes y no se envía nada hasta que el usuario lo publica.
- Francés, italiano y portugués, con selector de idioma. El idioma inicial sale del navegador y, si no está entre los cinco, se usa el inglés.
- Fichas de las tiendas en los cinco idiomas.
- Flujo semanal que descarga las listas, regenera las reglas, pasa todas las pruebas y deja una propuesta de cambio. No publica nada por su cuenta.
- Prueba automática de la extensión dentro de Safari en un iPhone simulado (flujo manual «Prueba en Safari»). En iOS 18 pasa entera: Safari carga la extensión y corta la petición a un rastreador real. En iOS 26 la prueba todavía no consigue manejar las pantallas nuevas.
- 32 pruebas unitarias y de seguridad y 22 pasos de prueba en un Chromium real. Una prueba nueva exige que los cinco idiomas tengan las mismas claves y marcadores.

## 0.2.0 (24 de diciembre de 2026)

- Rastreadores disfrazados de dominio propio: más de 300.000 dominios de la lista de AdGuard.
- Webs con malware o suplantación: más de 35.000 dominios de URLhaus y phishing-filter. Es la única lista que bloquea la página entera.
- Nuevas protecciones extra sin permisos: forzar HTTPS (salvo red local), avisos de cookies y notificaciones, widgets sociales.
- Nuevos ajustes: protección del navegador contra webs peligrosas, página de procedencia, autocompletado de direcciones y tarjetas, oferta de traducción, identificador de contenido protegido y aislamiento por web en Firefox.
- «Qué ve una web de ti»: prueba local de 14 datos que forman la huella digital.
- Plan de privacidad con 23 pasos en cinco áreas.
- Informe copiable de la revisión.
- La página completa se organiza en cuatro pestañas y las comprobaciones se agrupan por tema.
- Listas regionales de anuncios en español.
- La variante de Safari no incluye la lista de rastreadores disfrazados por su tamaño.
- Herramienta de actualización de listas con origen permitido, límite de cambio y sumas SHA-256.
- 29 pruebas unitarias y de seguridad y 21 pasos de prueba en un Chromium real.
- La app de iPhone compila y se abre en el simulador.

## 0.1.0 (24 de diciembre de 2026)

Primera versión.

- Revisión de ajustes de privacidad del navegador con explicación de cada punto.
- Arreglo con un clic, «arreglar todo lo recomendado» y deshacer.
- Bloqueo declarativo de 4.188 dominios de seguimiento y más de 50.000 de anuncios.
- Protecciones extra opcionales: señal Global Privacy Control y limpieza de etiquetas de seguimiento en enlaces.
- Pausa por sitio.
- Aviso si un ajuste arreglado vuelve a cambiar.
- Español e inglés, tema claro y oscuro.
- Variantes para Chromium, Firefox y Safari desde una sola base.
- App de iPhone y iPad con la extensión de Safari y una guía de ajustes.
- 24 pruebas unitarias y de seguridad y 16 pasos de prueba en un Chromium real.
