# Listas de bloqueo

Copia local de las listas con las que se generan las reglas. Se guardan en el repositorio para que cualquiera pueda comprobar que las reglas publicadas salen exactamente de aquí.

| Archivo | Origen |
| --- | --- |
| `easylist_adservers.txt` | `easylist/easylist_adservers.txt` |
| `easyprivacy_trackingservers.txt` | `easyprivacy/easyprivacy_trackingservers.txt` |
| `easyprivacy_trackingservers_general.txt` | `easyprivacy/easyprivacy_trackingservers_general.txt` |
| `easyprivacy_trackingservers_international.txt` | `easyprivacy/easyprivacy_trackingservers_international.txt` |
| `easyprivacy_trackingservers_mining.txt` | `easyprivacy/easyprivacy_trackingservers_mining.txt` |
| `easyprivacy_trackingservers_thirdparty.txt` | `easyprivacy/easyprivacy_trackingservers_thirdparty.txt` |

- Repositorio: https://github.com/easylist/easylist
- Commit: `da41a9d6e411882742b8aa2e424d3bc71a08632a`
- Fecha de la copia: 24 de diciembre de 2026
- Licencia: GPL-3.0-or-later o CC BY-SA 3.0

## Qué se usa y qué no

`tools/build-rules.mjs` solo acepta reglas de dominio puro, como `||ejemplo.com^` o `||ejemplo.com^$third-party`. Descarta las que llevan rutas, excepciones, `document`, `popup` o `domain=`. Nunca se bloquea la página principal, solo lo que carga dentro.

Resultado actual: 4.188 dominios de seguimiento y 50.397 de anuncios.
