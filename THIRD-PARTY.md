# Material de terceros

## Listas de bloqueo

Los archivos de `lists/upstream/` y las reglas generadas en `extension/rules/trackers.json` y `extension/rules/ads.json` proceden de:

- **EasyList** y **EasyPrivacy**, de los autores de EasyList (https://easylist.to/), repositorio https://github.com/easylist/easylist.
- Licencia doble: GNU General Public License versión 3 o posterior, o Creative Commons Attribution-ShareAlike 3.0. Velar las usa bajo GPL-3.0-or-later.
- Fecha y sumas SHA-256 en [lists/SOURCES.json](lists/SOURCES.json).

Velar solo usa las reglas de dominio puro y las convierte a formato declarativo. No modifica su contenido.

## Tipografía

- **Archivo**, de Omnibus-Type (https://github.com/Omnibus-Type/Archivo), licencia SIL Open Font 1.1. Texto de la licencia en `extension/fonts/OFL.txt`.
- Archivo distribuido a través de Fontsource (`@fontsource-variable/archivo` 5.3.1), subconjunto latino.

## Herramientas de desarrollo

- **Playwright** (Apache-2.0), solo para las pruebas. No forma parte de la extensión.
- **XcodeGen** (MIT), solo para generar el proyecto de Xcode.
