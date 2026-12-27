# App de iPhone y iPad

La app tiene tres partes:

- **Velar (app).** Una pantalla en SwiftUI que explica cómo activar la extensión y guía por los ajustes de privacidad del iPhone. No se conecta a internet.
- **Extensión de Safari.** El mismo código que la extensión de escritorio, en su variante de Safari.
- **Bloqueador nativo.** Una lista fija de reglas que Safari compila por su cuenta. No ve la navegación, no se conecta a nada y no comparte datos con la extensión. Cubre los primeros segundos de Safari.

## Qué cambia respecto al escritorio

- Safari no deja que una extensión lea ni cambie los ajustes del navegador. En iPhone, Velar ofrece el bloqueo de rastreadores y anuncios, la pausa por sitio y las protecciones extra. Los ajustes se revisan a mano con la guía de la app.
- iOS no permite a ninguna app leer los ajustes del sistema. La lista de la app es una guía que marcas tú.

## Compilar sin Mac

El flujo `.github/workflows/ios.yml` compila la app para el simulador en un Mac de GitHub cuando cambia la app o la extensión. Para repositorios públicos es gratis. También se puede lanzar a mano desde la pestaña «Actions». Los Mac de GitHub tienen a veces colas largas.

## Compilar en un Mac

```
node tools/build.mjs --ios
brew install xcodegen
cd ios && xcodegen generate
open Velar.xcodeproj
```

En Xcode, elige tu equipo de desarrollo en los tres objetivos (Velar, VelarExtension y VelarBlocker) y ejecuta en un iPhone.

## Identificadores

- App: `app.velar.ios`
- Extensión: `app.velar.ios.extension`
- Bloqueador nativo: `app.velar.ios.bloqueador`

Se cambian en `ios/project.yml`. Hay que registrarlos en la cuenta de desarrollador de Apple antes de subir a TestFlight.

## Subir a TestFlight desde GitHub

El flujo manual `testflight.yml` compila, firma y sube la app. Faltan tres pasos que solo puede dar el titular de la cuenta de Apple, una sola vez:

1. En developer.apple.com, registrar los identificadores `app.velar.ios`, `app.velar.ios.extension` y `app.velar.ios.bloqueador`.
2. En App Store Connect, crear la ficha de la app nueva con el identificador `app.velar.ios`.
3. En su ordenador, guardar los secretos: `powershell -ExecutionPolicy Bypass -File tools\secretos-testflight.ps1`. Hace falta una clave de la API de App Store Connect con rol «Admin» (con «App Manager» la firma en la nube falla).

Después, `gh workflow run testflight.yml -R brigghouse/velar`. Nunca guardes la clave .p8 en el repositorio ni en notas.

## Prueba automática en Safari

El flujo manual `.github/workflows/safari.yml` («Prueba en Safari») enciende un iPhone simulado, abre la app, activa la extensión en Ajustes, carga una página de prueba en Safari, pulsa «Arreglar todo lo recomendado» en la ventana de Velar y comprueba que la petición a un rastreador conocido se corta y la petición normal pasa. Guarda una captura y el árbol de accesibilidad de cada paso, el registro completo y un diagnóstico de la extensión en el artefacto del flujo.

La prueba está en `ios/VelarUITests`. Apple cambia las pantallas de Ajustes y de Safari entre versiones, así que cuando falle hay que mirar las capturas y ajustar los nombres de los botones.

### Resultado del 24 de diciembre de 2026

- **iOS 18 (simulador): pasa entera.** Safari carga la extensión, la ventana se ve con el diseño y el tipo de letra de Velar, y tras «Arreglar todo lo recomendado» la página de prueba pasa de `tracker:ok` a `tracker:blocked` con `control:ok`. La captura está en `docs/capturas/5-safari-iphone.png`.
- **iOS 26.2 (simulador): pasa entera.** Captura en `docs/capturas/6-safari-ios26.png`.

### Historial en iOS 26

- 24 de diciembre: pasa por primera vez, tras corregir la automatización.
- Madrugada del 25: falla por un aviso de Safari que desapareció solo antes del toque. Corregido en la prueba.
- 25 de diciembre, 17:14: falla. Se pulsó «Arreglar todo lo recomendado», la ventana siguió en «0 de 3» sin mostrar error y el rastreador no se cortó. No se sabe si se perdió el toque o si Safari no activó las listas.
- 25 de diciembre, versión 0.3.3: pasa en iOS 18 y en iOS 26 con un solo toque.

La 0.3.3 activa las listas en una sola petición y avisa si no quedan activas, así que si el fallo se repite se sabrá cuál de las dos causas era. Una pasada buena no demuestra que no vuelva a ocurrir.

### 26 de diciembre: los primeros segundos de Safari sin protección

La 0.4.0 falló en iOS 18: Velar decía «3 de 3» y el rastreador pasaba. La primera explicación (que Safari tarda uno o dos minutos en aplicar los cambios) era incorrecta: la prueba reiniciaba Safari antes de cada carga. Medido desde la propia página, que se recarga cada 5 segundos:

| Simulador | Tras «Arreglar todo», Safari abierto | Safari recién abierto (dos veces) |
| --- | --- | --- |
| iOS 18, vuelta 1 | 0 s | 6 s y 6 s |
| iOS 18, vuelta 2 | 0 s | 11 s y 6 s |
| iOS 26, vuelta 1 | 0 s | 12 s y 11 s |
| iOS 26, vuelta 2 | 0 s | 8 s y 11 s |

Con la 0.4.4 se repitieron las cuatro vueltas con el mismo resultado: 0 s con Safari abierto y entre 5 y 11 s recién abierto.

- En una versión anterior de la prueba, que abría Safari de cero en cada carga, una vuelta de iOS 18 no bloqueó en ninguna de las cinco cargas.
- Es un fallo conocido de Safari: [otros desarrolladores lo describieron en iOS 18](https://developer.apple.com/forums/thread/767080) y Safari Technology Preview 258 [anuncia un arreglo](https://ppc.land/apples-safari-preview-drops-the-unload-event-that-analytics-scripts-used/). No hay fecha para iOS.
- Los tiempos son de simuladores lentos. Falta medirlo en un iPhone real.
- Velar lo avisa en su ventana y pide recargar la primera página.
- Desde la 0.5.0 lo cubre el bloqueador nativo. Medido él solo, con la extensión apagada:

| Simulador | Recién encendido, Safari ya usado | Safari recién abierto (cuatro veces) |
| --- | --- | --- |
| iOS 18, vuelta 1 | no bloqueó en 401 s | 0 s las cuatro |
| iOS 18, vuelta 2 | 35 s | 0 s las cuatro |
| iOS 26, vuelta 1 | 15 s | 0 s las cuatro |
| iOS 26, vuelta 2 | 48 s | 0 s las cuatro |

- Con la extensión y el bloqueador encendidos a la vez, 5 de 16 aperturas volvieron a dejar unos segundos sin bloqueo. El registro de Safari de una de esas vueltas dice que la carga del bloqueador se interrumpió (`SFErrorDomain` 3). La prueba cerraba Safari justo después de encenderlo. Por eso ahora prepara las reglas la app, que avisa cuando están listas.
- Con ese cambio y los dos encendidos, el rastreador se cortó en la primera carga en las 16 aperturas (ocho en iOS 18 y ocho en iOS 26). La app tardó entre 35 y 67 segundos en decir que estaba listo en tres vueltas. En la cuarta dijo por error que iOS no había podido prepararlo, y desde entonces reintenta sola.
- Medida final de la 0.5.0, con los reintentos: 16 de 16 aperturas bloquean en la primera carga y la app acaba diciendo que está listo en las cuatro vueltas (entre 36 y 75 segundos). Una de las cargas de iOS 18 tardó 163 segundos en dar resultado, aunque con el rastreador bloqueado. No se sabe por qué; hay que vigilarlo en un iPhone real.
- Los sitios en pausa de la extensión no afectan al bloqueador nativo. iOS ya deja apagarlo web por web en el menú de Safari («Turn Off Content Blockers» en inglés). Compartir la lista habría pedido más permisos.

### Lo que la prueba ha enseñado

- En nuestras pruebas la extensión no salía en Ajustes, Apps, Safari, Extensiones hasta haber abierto la app una vez. La guía de la app ya pide abrirla primero.
- Safari presentaba el permiso `activeTab` como acceso al «Historial de navegación» de la pestaña actual. Desde la 0.4.0 la variante de Safari no lo pide: los sitios en pausa se escriben a mano en la ventana de Velar.
- En el simulador, activar todas las listas tarda más de seis segundos. Durante ese rato el botón muestra «Aplicando…».

## Idiomas y nombres de los ajustes

La app está en 21 idiomas, todos los de la extensión salvo euskera y gallego, que iOS no tiene. Los textos están en `ios/textos.mjs` y `ios/textos/` y `tools/build.mjs --ios` los convierte en `textos.json`.

Los nombres de ajustes y pantallas de iOS salen del propio sistema. El flujo manual «Nombres de los ajustes de iOS» (`ajustes.yml`) abre Ajustes en cada idioma en un simulador y guarda el árbol de accesibilidad de la raíz, Privacidad y seguridad, Apps, Safari y Avanzado. Los ajustes tienen identificadores que no cambian con el idioma, así que cada identificador se empareja con su nombre.

No se recogieron los nombres de dentro de Rastreo, Publicidad de Apple, Mail, Wi-Fi, Localización, el apartado del código ni iCloud. En esos puntos la guía describe el ajuste con palabras propias, sin comillas. Con iOS 18 los nombres pueden diferir.

## Pendiente de verificar en un iPhone real

- Que Safari acepta los conjuntos de reglas grandes (más de 50.000 dominios). En el simulador de iOS 18 los acepta.
- Que la pausa por sitio y las protecciones extra se comportan igual que en Chromium.
- El aspecto de la ventana de la extensión en pantallas pequeñas.
