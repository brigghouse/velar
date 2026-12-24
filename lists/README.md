# Listas de bloqueo

Copia local de las listas con las que se generan las reglas. Se guardan en el repositorio para que cualquiera pueda comprobar que las reglas publicadas salen exactamente de aquí.

El catálogo que manda es `tools/sources.mjs`. Esta tabla resume las listas originales de EasyList; las demás (AdGuard, malware, cookies, redes sociales) están descritas en [THIRD-PARTY.md](../THIRD-PARTY.md).

| Archivo | Origen |
| --- | --- |
| `easylist_adservers.txt` | `easylist/easylist_adservers.txt` |
| `easyprivacy_trackingservers.txt` | `easyprivacy/easyprivacy_trackingservers.txt` |
| `easyprivacy_trackingservers_general.txt` | `easyprivacy/easyprivacy_trackingservers_general.txt` |
| `easyprivacy_trackingservers_international.txt` | `easyprivacy/easyprivacy_trackingservers_international.txt` |
| `easyprivacy_trackingservers_mining.txt` | `easyprivacy/easyprivacy_trackingservers_mining.txt` |
| `easyprivacy_trackingservers_thirdparty.txt` | `easyprivacy/easyprivacy_trackingservers_thirdparty.txt` |

- Repositorio: https://github.com/easylist/easylist
- Fecha de la copia y suma SHA-256 de cada archivo: [SOURCES.json](SOURCES.json)
- Para actualizar: `node tools/update-lists.mjs`. El flujo `.github/workflows/listas.yml` lo hace cada lunes, pasa las pruebas y deja una propuesta de cambio; no publica nada por su cuenta.
- Licencia: GPL-3.0-or-later o CC BY-SA 3.0

## Qué se usa y qué no

`tools/build-rules.mjs` solo acepta reglas de dominio puro, como `||ejemplo.com^` o `||ejemplo.com^$third-party`. Descarta las que llevan rutas, excepciones, `document`, `popup` o `domain=`. Nunca se bloquea la página principal, solo lo que carga dentro.

El recuento de dominios aparece al ejecutar `node tools/build-rules.mjs`.
