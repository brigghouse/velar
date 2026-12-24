# Arquitectura

Una sola base de código produce tres variantes de la extensión (Chromium, Firefox y Safari) y los recursos de la app de iPhone.

```
extension/            Lo que se ejecuta en el navegador, sin paso de empaquetado
  manifest.base.json  Manifiesto común (tools/build.mjs lo adapta a cada navegador)
  background.js       Servicio de fondo: bienvenida y aviso de ajustes revertidos
  core/
    platform.js       Acceso único a las API del navegador
    checks.js         Catálogo de comprobaciones (qué mira y cómo se arregla)
    engine.js         Revisar, arreglar, deshacer y sitios en pausa
    hosts.js          Validación de dominios y reglas de pausa
    score.js          Puntuación
    plan.js           Pasos del plan de privacidad
    store.js          Estado local
  i18n/               Textos en español, inglés, francés, italiano y portugués
  ui/                 Interfaz (ventana emergente y página completa comparten código)
    exposure.js       Prueba local «qué ve una web»
  rules/              Reglas declarativas generadas desde lists/upstream
  fonts/, icons/      Tipografía Archivo e iconos
lists/upstream/       Copia de las listas EasyList y EasyPrivacy usadas
tools/                Scripts de generación, sin dependencias
tests/unit/           Lógica y garantías de seguridad
tests/e2e/            Ciclo completo en un Chromium real
ios/                  App de iPhone (SwiftUI) y extensión de Safari
```

## Decisiones

**Bloqueo declarativo.** Velar entrega al navegador una lista de reglas y es el navegador quien las aplica. La extensión no ve las peticiones, las direcciones ni el contenido. Por eso no necesita acceso a las webs.

**Ajustes mediante la API `privacy`.** Cada ajuste se cambia con `set()` y se deshace con `clear()`. Así el navegador sabe en todo momento que el valor lo ha puesto Velar y lo retira solo al desinstalar.

**Dos niveles.** Lo «recomendado» no pide permisos nuevos y entra en la puntuación. Lo «extra» (señal GPC y limpieza de enlaces) necesita que el navegador conceda acceso a todas las webs, así que es opcional, se pide en el momento y se devuelve al desactivarlo.

**Sin red.** No hay actualización remota de listas. Las listas nuevas llegan con cada versión, revisada por la tienda y con su suma SHA-256.

**Sin dependencias.** El código es JavaScript estándar con módulos. No hay empaquetador, transpilador ni bibliotecas. Lo que está en el repositorio es exactamente lo que se instala.

**Detección de capacidades.** Cada comprobación declara qué API necesita. Si el navegador no la tiene, la comprobación se oculta y no cuenta para la puntuación. Así Chrome, Firefox y Safari comparten catálogo.

## Añadir una comprobación

1. Añádela a `extension/core/checks.js`.
2. Si es un ajuste del navegador, añade el par `[área, clave]` a `WATCHABLE` en `extension/background.js`.
3. Escribe sus textos en `extension/i18n/es.js` y `en.js` (`title`, `what`, `who`, `fix` y, si procede, `breaks`).
4. Ejecuta `npm test`: las pruebas avisan si falta algo.

## Actualizar las listas

1. Ejecuta `node tools/update-lists.mjs`. Descarga las listas, se detiene si alguna cambia más de un 25 %, apunta fecha y sumas en `lists/SOURCES.json` y regenera las reglas.
2. Revisa `git diff --stat`.
3. Ejecuta `npm run check`.
