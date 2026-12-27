# Velar

Página del proyecto: https://brigghouse.github.io/velar/

Revisor de privacidad gratuito y de código abierto. Mira qué deja ver tu navegador, te lo explica sin tecnicismos y lo arregla con un clic. Todo se puede deshacer.

Sin servidores, sin cuentas, sin telemetría y sin versión de pago.

*[English summary below](#in-english).*

![Revisión de Velar: lo expuesto aparece marcado en amarillo](docs/capturas/1-revision.png)

## Qué hace

1. **Revisa.** Comprueba los ajustes de privacidad del navegador y qué protecciones tienes activas.
2. **Explica.** Cada punto dice qué pasa, quién lo ve, qué cambia si lo arreglas y qué puede fallar.
3. **Arregla.** Un clic por punto, o «Arreglar todo lo recomendado».
4. **Deshace.** Cada cambio se revierte y el navegador vuelve a quedar como estaba.
5. **Vigila.** Si una actualización del navegador revierte un ajuste, Velar te avisa.

Protecciones incluidas:

- **Bloqueo** de más de 400.000 dominios, sin ver tu navegación: rastreadores y anuncios (EasyPrivacy y EasyList), rastreadores disfrazados de dominio propio (AdGuard) y webs con malware o suplantación (URLhaus y phishing-filter).
- **Ajustes del navegador:** cookies de terceros, fuga de IP por WebRTC, protección contra webs peligrosas, precarga de páginas y avisos al pulsar enlaces.
- **Publicidad integrada en Chrome:** temas de anuncios, anuncios sugeridos, medición y grupos de webs relacionadas.
- **Envíos al fabricante:** sugerencias de búsqueda, corrector en la nube, páginas de error e informes ampliados.
- **Extra, opcional:** forzar HTTPS, avisos de cookies y notificaciones, widgets sociales, señal Global Privacy Control, limpieza de etiquetas de seguimiento en enlaces (`utm_source`, `fbclid`, `gclid` y otras), página de procedencia, autocompletado y más.
- **Pausa por sitio**, por si una web deja de funcionar.

Además:

- **Qué ve una web de ti.** Una prueba local que enseña los datos que cualquier página lee de tu equipo sin pedir permiso: tarjeta gráfica, tipos de letra, huella de dibujo, direcciones por WebRTC y más.
- **Plan de privacidad.** 23 pasos que ninguna extensión puede dar por ti (DNS seguro, contraseñas, cuentas, móvil, red y datos personales), con casillas que se guardan solo en tu navegador.
- **Informe.** Un resumen de tu revisión que puedes copiar, sin sitios ni historial.
- **Modo estricto.** Un clic activa todo lo recomendado y las protecciones extra que no piden permisos.
- **Informe de web rota.** Si una web falla, Velar prepara una incidencia de GitHub con el sitio y la versión. Ves el texto antes y solo se publica si tú lo envías.
- **23 idiomas.** Español, inglés, francés, italiano, portugués, catalán, euskera, gallego, alemán, neerlandés, sueco, polaco, checo, rumano, turco, ucraniano, ruso, árabe, hindi, indonesio, chino, japonés y coreano. Las traducciones son automáticas y se agradecen correcciones.

## En qué se diferencia

| | Velar | Lo habitual en otras extensiones |
| --- | --- | --- |
| Acceso a tus páginas al instalar | Ninguno | «Leer y modificar todos tus datos en todos los sitios web» |
| Código inyectado en las webs | Ninguno | Scripts en todas las páginas |
| Recursos visibles desde las webs | Ninguno | Varios, lo que permite detectar la extensión |
| Peticiones de red propias | Ninguna, y el navegador lo impide | Actualizaciones de listas, estadísticas o ambas |
| Cambios al instalar | Ninguno hasta que tú lo pidas | Activación automática |
| Explicación de cada punto | Sí, en 23 idiomas | Rara vez |

El análisis completo, con los permisos reales de cada competidor, está en [docs/COMPETENCIA.md](docs/COMPETENCIA.md).

## De qué no te protege

Velar reduce mucho el rastreo comercial. No promete anonimato, y lo dice dentro de la propia extensión:

- No oculta tu dirección IP. Para eso hace falta una VPN de confianza o Tor.
- En iPhone, al abrir Safari desde cero, la extensión tarda unos segundos en empezar (entre 5 y 12 en el simulador). Es un fallo de Safari. Para cubrirlos, activa también el bloqueador nativo, «Velar», en Ajustes, Apps, Safari, Extensiones.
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

La extensión está probada dentro de Safari en un iPhone simulado con iOS 18 y con iOS 26: se activa, abre su ventana y corta la petición a un rastreador real.

![Velar dentro de Safari en un iPhone simulado](docs/capturas/5-safari-iphone.png)

## Desarrollo

```
npm ci                 # solo instala Playwright, para las pruebas
npm test               # pruebas unitarias y garantías de seguridad
npm run test:e2e       # ciclo completo en un Chromium real
npm run test:firefox   # ciclo completo en un Firefox real
npm run package        # zip reproducibles y dist/SHA256SUMS
node tools/build-rules.mjs   # regenera las reglas a partir de lists/upstream
```

La extensión no tiene dependencias en tiempo de ejecución ni paso de empaquetado: lo que ves en `extension/` es lo que se ejecuta.

- [docs/ARQUITECTURA.md](docs/ARQUITECTURA.md): cómo está hecha.
- [docs/SEGURIDAD.md](docs/SEGURIDAD.md): amenazas, garantías y cómo se comprueban.
- [docs/PUBLICAR.md](docs/PUBLICAR.md): pasos y costes para llegar a las tiendas.
- [docs/HOJA-DE-RUTA.md](docs/HOJA-DE-RUTA.md): qué está hecho y qué viene.
- [CONTRIBUTING.md](CONTRIBUTING.md): cómo colaborar.

## Licencia

Código bajo [GPL-3.0-or-later](LICENSE). Las listas de bloqueo proceden de EasyList y EasyPrivacy (GPL-3.0-or-later o CC BY-SA 3.0). La tipografía Archivo usa la licencia SIL Open Font 1.1. Detalles en [THIRD-PARTY.md](THIRD-PARTY.md).

## In English

Velar is a free, open source privacy checkup. It checks what your browser gives away, explains each point in plain language, fixes it in one click, and lets you undo everything.

It asks for no access to your pages at install time, injects nothing into websites, exposes nothing websites can detect, and makes no network requests of its own (the content security policy forbids it, and an automated test proves it in a real browser). It changes nothing until you ask.

It does not hide your IP address, defeat fingerprinting or protect against targeted surveillance. Use a trustworthy VPN, Mullvad Browser or Tor Browser for those.
