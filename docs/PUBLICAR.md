# Publicar Velar

## Costes

| Destino | Coste | Notas |
| --- | --- | --- |
| Firefox (addons.mozilla.org) | Gratis | Sirve también para Firefox en Android |
| Microsoft Edge Add-ons | Gratis | Admite la misma variante que Chrome |
| Chrome Web Store | 5 dólares, una sola vez | Llega también a Brave, Opera y Vivaldi |
| App Store (iPhone y iPad) | Incluido en la cuenta de desarrollador de Apple | Compilación gratis en GitHub Actions para repositorios públicos |
| Mantenimiento | 0 euros al mes | No hay servidores |

Orden recomendado para salir sin gastar nada: Firefox y Edge primero, después iPhone, y Chrome cuando se quiera pagar la cuota única.

## Antes de publicar en cualquier tienda

1. `npm run check` en verde.
2. Subir el número de versión en `extension/manifest.base.json`, `package.json` e `ios/project.yml`.
3. Apuntar los cambios en `CHANGELOG.md`.
4. Generar los paquetes: la integración continua los deja como artefacto `velar-extension`, con sus sumas SHA-256.
5. Página de privacidad pública: sirve `PRIVACY.md` tal como se ve en GitHub.

## Paquetes

`node tools/package.mjs` deja en `dist/` los tres zip y `SHA256SUMS`. Son reproducibles: con el mismo código y la misma versión de Node (la 22) salen los mismos bytes. La integración continua los genera en cada cambio y enseña las sumas en el resumen. Antes de subir un paquete a una tienda, compara su suma con la de la integración continua.

## Firefox

1. Crear cuenta en https://addons.mozilla.org/developers/.
2. Subir `velar-firefox.zip`.
3. Cuando pidan el código fuente, enlazar el repositorio: no hay paso de empaquetado.
4. En «recopilación de datos» indicar que no se recopila ninguno (el manifiesto ya lo declara).

## Edge

1. Crear cuenta en Partner Center (https://partner.microsoft.com/dashboard/microsoftedge/overview).
2. Subir `velar-chromium.zip`.

## Chrome Web Store

1. Pagar la cuota única y activar la verificación en dos pasos.
2. Subir `velar-chromium.zip`.
3. Copiar los textos y las justificaciones de permisos de [CHROMEWEBSTORE.md](../CHROMEWEBSTORE.md).
4. Capturas de 1280 x 800: están en `docs/capturas/`.

## iPhone y iPad

Pasos en [IOS.md](IOS.md).

## Después de publicar

- Crear una versión en GitHub con los paquetes y `SHA256SUMS`.
- Actualizar las listas y publicar versión nueva cada pocas semanas: es la única forma de que lleguen rastreadores nuevos.
