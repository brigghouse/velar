# App de iPhone y iPad

La app tiene dos partes:

- **Velar (app).** Una pantalla en SwiftUI que explica cómo activar la extensión y guía por los ajustes de privacidad del iPhone. No se conecta a internet.
- **Extensión de Safari.** El mismo código que la extensión de escritorio, en su variante de Safari.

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

En Xcode, elige tu equipo de desarrollo en los dos objetivos (Velar y VelarExtension) y ejecuta en un iPhone.

## Identificadores

- App: `app.velar.ios`
- Extensión: `app.velar.ios.extension`

Se cambian en `ios/project.yml`. Hay que registrarlos en la cuenta de desarrollador de Apple antes de subir a TestFlight.

## Subir a TestFlight desde GitHub

El flujo manual `testflight.yml` compila, firma y sube la app. Faltan tres pasos que solo puede dar el titular de la cuenta de Apple, una sola vez:

1. En developer.apple.com, registrar los identificadores `app.velar.ios` y `app.velar.ios.extension`.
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

### Lo que la prueba ha enseñado

- En nuestras pruebas la extensión no salía en Ajustes, Apps, Safari, Extensiones hasta haber abierto la app una vez. La guía de la app ya pide abrirla primero.
- Safari describe el permiso `activeTab` como «Historial de navegación: puede ver tu historial en la página de la pestaña actual cuando usas la extensión». Es exacto (Velar lee el nombre del sitio al abrir su ventana, para la pausa por sitio), pero llama la atención en una herramienta de privacidad. Alternativa: quitar `activeTab` en la variante de Safari y que la pausa por sitio se escriba a mano.
- En el simulador, activar todas las listas tarda más de seis segundos. Durante ese rato el botón muestra «Aplicando…».

## Idiomas y nombres de los ajustes

La app está en español, inglés, francés, italiano y portugués. Los textos están en `ios/textos.mjs` y `tools/build.mjs --ios` los convierte en `textos.json`.

Los nombres de ajustes y pantallas de iOS salen del propio sistema. El flujo manual «Nombres de los ajustes de iOS» (`ajustes.yml`) abre Ajustes en cada idioma en un simulador y guarda el árbol de accesibilidad de la raíz, Privacidad y seguridad, Apps, Safari y Avanzado. Los ajustes tienen identificadores que no cambian con el idioma, así que cada identificador se empareja con su nombre.

No se recogieron los nombres de dentro de Rastreo, Publicidad de Apple, Mail, Wi-Fi, Localización, el apartado del código ni iCloud. En esos puntos la guía describe el ajuste con palabras propias, sin comillas. Con iOS 18 los nombres pueden diferir.

## Pendiente de verificar en un iPhone real

- Que Safari acepta los conjuntos de reglas grandes (más de 50.000 dominios). En el simulador de iOS 18 los acepta.
- Que la pausa por sitio y las protecciones extra se comportan igual que en Chromium.
- El aspecto de la ventana de la extensión en pantallas pequeñas.
