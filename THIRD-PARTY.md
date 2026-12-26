# Material de terceros

## Listas de bloqueo

Los archivos de `lists/upstream/` y las reglas generadas en `extension/rules/trackers.json` y `extension/rules/ads.json` proceden de:

- **EasyList** y **EasyPrivacy**, de los autores de EasyList (https://easylist.to/), repositorio https://github.com/easylist/easylist.
- Licencia doble: GNU General Public License versión 3 o posterior, o Creative Commons Attribution-ShareAlike 3.0. Velar las usa bajo GPL-3.0-or-later.
- Fecha y sumas SHA-256 en [lists/SOURCES.json](lists/SOURCES.json).

Velar solo usa las reglas de dominio puro y las convierte a formato declarativo. No modifica su contenido.

Otras listas, en `lists/upstream/` y en `extension/rules/`:

- **AdGuard CNAME trackers** (https://github.com/AdguardTeam/cname-trackers), licencia MIT. Copyright 2021 Adguard Software Ltd. Va a `cloaked.json`.
- **urlhaus-filter** (https://gitlab.com/malware-filter/urlhaus-filter), CC0 1.0 y MIT, con datos de URLhaus (abuse.ch, CC0). Va a `danger.json`.
- **phishing-filter** (https://gitlab.com/malware-filter/phishing-filter), lista bajo CC BY-SA 4.0, con datos de OpenPhish, PhishTank e IPThreat. Va a `danger.json`.
- **EasyList Spanish** (https://github.com/easylist/easylistspanish), misma licencia doble que EasyList. Va a `ads.json`.
- **EasyList Cookie List** y listas **Fanboy** de notificaciones, molestias y redes sociales (repositorio de EasyList), misma licencia doble. Van a `annoyances.json` y `social.json`.

El catálogo completo, con la dirección de cada archivo, está en `tools/sources.mjs`.

## Tipografía

- **Archivo**, de Omnibus-Type (https://github.com/Omnibus-Type/Archivo), licencia SIL Open Font 1.1. Texto de la licencia en `extension/fonts/OFL.txt`.
- Archivo distribuido a través de Fontsource (`@fontsource-variable/archivo` 5.3.1), subconjunto latino, y 6.0.0, subconjunto latino ampliado.

## Herramientas de desarrollo

- **Playwright** (Apache-2.0), solo para las pruebas. No forma parte de la extensión.
- **XcodeGen** (MIT), solo para generar el proyecto de Xcode.
