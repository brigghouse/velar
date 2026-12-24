# Velar

Revisor de privacidad gratuito y de código abierto. Mira qué deja ver tu navegador, te lo explica sin tecnicismos y lo arregla con un clic. Todo se puede deshacer.

Sin servidores, sin cuentas, sin telemetría y sin versión de pago.

*[English summary below](#in-english).*

## Qué hace

1. **Revisa.** Comprueba los ajustes de privacidad del navegador y qué protecciones tienes activas.
2. **Explica.** Cada punto dice qué pasa, quién lo ve, qué cambia si lo arreglas y qué puede fallar.
3. **Arregla.** Un clic por punto, o «Arreglar todo lo recomendado».
4. **Deshace.** Cada cambio se revierte y el navegador vuelve a quedar como estaba.
5. **Vigila.** Si una actualización del navegador revierte un ajuste, Velar te avisa.

Protecciones incluidas:

- Bloqueo de más de 50.000 servidores de seguimiento y de anuncios (listas EasyPrivacy y EasyList).
- Cookies de terceros, fuga de IP por WebRTC, Privacy Sandbox de Chrome, precarga de páginas, sugerencias de búsqueda y otros ajustes del navegador.
- Opcionales: señal Global Privacy Control y limpieza de etiquetas de seguimiento en enlaces (`utm_source`, `fbclid`, `gclid` y otras).
- Pausa por sitio, por si una web deja de funcionar.

## En qué se diferencia

| | Velar | Lo habitual en otras extensiones |
| --- | --- | --- |
| Acceso a tus páginas al instalar | Ninguno | «Leer y modificar todos tus datos en todos los sitios web» |
| Código inyectado en las webs | Ninguno | Scripts en todas las páginas |
| Recursos visibles desde las webs | Ninguno | Varios, lo que permite detectar la extensión |
| Peticiones de red propias | Ninguna, y el navegador lo impide | Actualizaciones de listas, estadísticas o ambas |
| Cambios al instalar | Ninguno hasta que tú lo pidas | Activación automática |
| Explicación de cada punto | Sí, en español e inglés | Rara vez |

El análisis completo, con los permisos reales de cada competidor, está en [docs/COMPETENCIA.md](docs/COMPETENCIA.md).

## De qué no te protege

Velar reduce mucho el rastreo comercial. No promete anonimato, y lo dice dentro de la propia extensión:

- No oculta tu dirección IP. Para eso hace falta una VPN de confianza o Tor.
- No te protege de una vigilancia dirigida ni de un gobierno. Para eso está Tor Browser.
- No evita la huella digital del navegador. Para eso sirven Brave, Mullvad Browser o Tor Browser.
- No bloquea el seguimiento que hace la propia web que visitas.

El modelo de amenazas está en [docs/SEGURIDAD.md](docs/SEGURIDAD.md).

## Instalar

Todavía no está en las tiendas. Para probarla:

**Chrome, Brave o Edge**

1. Descarga el código y ejecuta `node tools/build.mjs` (hace falta Node 22 o superior, sin instalar nada más).
2. Abre `chrome://extensions`, activa «Modo de desarrollador» y pulsa «Cargar descomprimida».
3. Elige la carpeta `dist/chromium`.

**Firefox**

1. Ejecuta `node tools/build.mjs`.
2. Abre `about:debugging`, «Este Firefox», «Cargar complemento temporal» y elige `dist/firefox/manifest.json`.

**iPhone y iPad**

La app está en la carpeta `ios/`. Se compila en un Mac o en GitHub Actions. Los pasos están en [docs/IOS.md](docs/IOS.md).

## Desarrollo

```
npm ci                 # solo instala Playwright, para las pruebas
npm test               # pruebas unitarias y garantías de seguridad
npm run test:e2e       # ciclo completo en un Chromium real
node tools/build-rules.mjs   # regenera las reglas a partir de lists/upstream
```

La extensión no tiene dependencias en tiempo de ejecución ni paso de empaquetado: lo que ves en `extension/` es lo que se ejecuta.

- [docs/ARQUITECTURA.md](docs/ARQUITECTURA.md): cómo está hecha.
- [docs/SEGURIDAD.md](docs/SEGURIDAD.md): amenazas, garantías y cómo se comprueban.
- [docs/PUBLICAR.md](docs/PUBLICAR.md): pasos y costes para llegar a las tiendas.
- [CONTRIBUTING.md](CONTRIBUTING.md): cómo colaborar.

## Licencia

Código bajo [GPL-3.0-or-later](LICENSE). Las listas de bloqueo proceden de EasyList y EasyPrivacy (GPL-3.0-or-later o CC BY-SA 3.0). La tipografía Archivo usa la licencia SIL Open Font 1.1. Detalles en [THIRD-PARTY.md](THIRD-PARTY.md).

## In English

Velar is a free, open source privacy checkup. It checks what your browser gives away, explains each point in plain language, fixes it in one click, and lets you undo everything.

It asks for no access to your pages at install time, injects nothing into websites, exposes nothing websites can detect, and makes no network requests of its own (the content security policy forbids it, and an automated test proves it in a real browser). It changes nothing until you ask.

It does not hide your IP address, defeat fingerprinting or protect against targeted surveillance. Use a trustworthy VPN, Mullvad Browser or Tor Browser for those.
