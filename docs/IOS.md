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

Pendiente de configurar, porque necesita secretos que solo puede crear el titular de la cuenta:

1. En App Store Connect, crear una clave de API (Usuarios y accesos, Integraciones) con rol «App Manager».
2. En GitHub, Ajustes del repositorio, Secretos, añadir `ASC_KEY_ID`, `ASC_ISSUER_ID`, `ASC_KEY_P8` (contenido del archivo .p8) y `APPLE_TEAM_ID`.
3. Añadir un flujo de trabajo manual que archive con firma automática y suba la compilación.

Nunca guardes la clave .p8 en el repositorio ni en notas.

## Prueba automática en Safari

El flujo manual `.github/workflows/safari.yml` («Prueba en Safari») enciende un iPhone simulado, activa la extensión en Ajustes, abre una página de prueba en Safari, pulsa «Arreglar todo lo recomendado» en la ventana de Velar y comprueba que la petición a un rastreador conocido se corta y la petición normal pasa. Guarda una captura y el árbol de accesibilidad de cada paso en el artefacto `safari`.

La prueba está en `ios/VelarUITests`. Apple cambia las pantallas de Ajustes y de Safari entre versiones, así que cuando falle hay que mirar las capturas y ajustar los nombres de los botones.

## Pendiente de verificar en un iPhone real

- Que Safari acepta los conjuntos de reglas grandes (más de 50.000 dominios).
- Que la pausa por sitio y las protecciones extra se comportan igual que en Chromium.
- El aspecto de la ventana de la extensión en pantallas pequeñas.
