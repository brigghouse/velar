# Ficha para Chrome Web Store

Última actualización: 26 de diciembre de 2026. Versión 0.5.1. Estado: sin enviar.

## Nombre

Velar: revisor de privacidad

## Descripción corta (máximo 132 caracteres)

Revisa qué deja ver tu navegador, te lo explica y lo arregla con un clic. Gratis, de código abierto y sin enviar ningún dato.

## Descripción larga

Velar revisa los ajustes de privacidad de tu navegador y te dice, sin tecnicismos, qué está dejando ver.

Qué hace:
• Revisa cookies de terceros, fugas de IP en videollamadas, temas de anuncios, precarga de páginas y otros ajustes.
• Explica cada punto: qué pasa, quién lo ve, qué cambia si lo arreglas y qué puede fallar.
• Arregla cada punto con un clic, o todos a la vez.
• Bloquea las conexiones con más de 400.000 dominios de seguimiento, anuncios, rastreadores disfrazados y webs con malware o suplantación.
• Enseña qué datos de tu equipo puede leer cualquier web.
• Incluye un plan de privacidad de 23 pasos.
• Deshace cualquier cambio y deja el navegador como estaba.
• Te avisa si una actualización revierte un ajuste.
• Permite poner en pausa un sitio si deja de funcionar.
• Modo estricto con un clic para quien quiere la máxima protección sin dar más permisos.
• Si una web falla, prepara un informe que solo se envía si tú lo publicas.
• En español, inglés, francés, italiano y portugués.

Opcional: envía la señal Global Privacy Control y quita las etiquetas de seguimiento de los enlaces.

Qué no hace:
• No cambia nada hasta que tú lo pidas.
• No envía ningún dato a ningún sitio. No hay cuentas, anuncios ni versión de pago.
• No oculta tu dirección IP ni te hace anónimo. Para eso hace falta una VPN de confianza o Tor.

El código es abierto: https://github.com/brigghouse/velar

## Categoría

Privacidad y seguridad

## Finalidad única

Revisar y mejorar la configuración de privacidad del navegador.

## Justificación de permisos

| Permiso | Justificación |
| --- | --- |
| `privacy` | Leer y cambiar los ajustes de privacidad del navegador (cookies de terceros, WebRTC, temas de anuncios, precarga y similares) cuando el usuario pulsa «Arreglar», y restaurarlos cuando pulsa «Deshacer». |
| `declarativeNetRequest` | Activar las listas de bloqueo de servidores de seguimiento y de anuncios incluidas en la extensión. El navegador aplica las reglas: la extensión no ve las peticiones. |
| `storage` | Guardar en el propio navegador el idioma, los sitios en pausa y qué ajustes ha arreglado el usuario. |
| `activeTab` | Mostrar el nombre del sitio de la pestaña actual cuando el usuario abre la ventana de Velar, para que pueda ponerlo en pausa. |
| Acceso opcional a todas las webs | Solo se solicita si el usuario activa la señal Global Privacy Control o la limpieza de enlaces. Chrome exige este permiso para añadir una cabecera a las peticiones o quitar parámetros de una dirección. La extensión no lee ni modifica el contenido de las páginas. El permiso se devuelve al desactivar esas dos funciones. |

Código remoto: no se usa. Todo el código y todas las listas van dentro del paquete.

## Uso de datos (formulario de privacidad)

- No se recopila ningún dato de usuario.
- El informe de web rota abre el formulario de incidencias de GitHub con el nombre del sitio, la versión y las protecciones activas. Solo ocurre si el usuario pulsa el enlace, después de ver el texto. La extensión no recibe ni guarda ese dato. Conviene mencionarlo en el formulario de la tienda si pregunta por la actividad web.
- No se venden ni transfieren datos a terceros.
- No se usan datos para fines ajenos a la finalidad única.
- Política de privacidad: https://github.com/brigghouse/velar/blob/main/PRIVACY.md

## Recursos gráficos

- Icono 128 x 128: `extension/icons/icon-128.png`.
- Capturas 1280 x 800: en `docs/capturas/` (revisión, explicación, protegido y tema oscuro). Se regeneran con `npm run screenshots`.
- Imagen promocional pequeña 440 x 280: pendiente.

## Historial de versiones

| Versión | Fecha | Cambios |
| --- | --- | --- |
| 0.1.0 | 24/12/2026 | Primera versión. |
| 0.4.1 | 26/12/2026 | Solo cambia la app de iPhone. |
| 0.4.2 | 26/12/2026 | Corrige rutas de ajustes del iPhone en seis idiomas. El aviso nuevo solo sale en Safari. |
| 0.4.3 | 26/12/2026 | Solo cambia la app de iPhone. |
| 0.4.4 | 26/12/2026 | Solo cambian Safari y la app de iPhone. |
| 0.5.0 | 27/12/2026 | Solo cambian Safari y la app de iPhone. |
| 0.5.1 | 27/12/2026 | Segunda ruta para borrar el identificador de publicidad de Android. |
| 0.4.0 | 26/12/2026 | 23 idiomas y listas del 26 de diciembre. |
| 0.3.3 | 25/12/2026 | Activación de las listas en un solo paso y comprobada. |
| 0.3.2 | 25/12/2026 | Paquetes reproducibles y texto de límites corregido. |
| 0.3.1 | 24/12/2026 | Corrección en Firefox y prueba en un Firefox real. |
| 0.3.0 | 24/12/2026 | Modo estricto, informe de web rota, francés, italiano y portugués. |
| 0.2.0 | 24/12/2026 | Más listas, más ajustes, «qué ve una web», plan de privacidad e informe. |
