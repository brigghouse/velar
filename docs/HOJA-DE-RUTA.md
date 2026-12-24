# Hoja de ruta

Cada ciclo tiene tres partes: planificar, construir con pruebas y comprobar en un navegador real. Nada entra en `main` sin `npm run check` en verde.

## Hecho

### 0.1.0
- Revisión, explicación, arreglo y deshacer de los ajustes de privacidad.
- Bloqueo de rastreadores y anuncios, pausa por sitio, aviso de ajustes revertidos.
- Variantes para Chromium, Firefox y Safari, y app de iPhone.

### 0.2.0
- Rastreadores disfrazados, webs con malware o suplantación, HTTPS forzado, avisos de cookies y widgets sociales.
- Más ajustes del navegador, agrupados por tema.
- «Qué ve una web de ti», plan de privacidad de 23 pasos e informe copiable.
- App de iPhone con tres apartados, 19 ajustes guiados y el mismo plan.
- Validación de la variante de Firefox con el verificador oficial de Mozilla, sin errores ni avisos.
- Listas grandes repartidas en archivos de menos de 5 MB, como exigen las tiendas.

## Siguiente ciclo

| Prioridad | Qué | Por qué | Cómo se comprueba |
| --- | --- | --- | --- |
| 1 | Probar la extensión de Safari en el simulador y en un iPhone real | Es la parte menos verificada | Sesión de iphone-lab, capturas y lista de fallos |
| 2 | Prueba automática en Firefox | Hoy solo se valida el manifiesto | Firefox real con la extensión cargada en la integración continua |
| 3 | Flujo de TestFlight | Para que cualquiera pueda probar la app | Compilación firmada subida desde GitHub |
| 4 | Versiones automáticas con listas nuevas | Las listas de malware caducan rápido | Flujo semanal que actualiza, prueba y abre una propuesta de cambio |
| 5 | Informe de web rota | Para corregir bloqueos erróneos sin telemetría | Enlace que abre una incidencia rellenada por el usuario |
| 6 | Más idiomas | Francés, italiano y portugués | Prueba de claves de traducción |
| 7 | Página web del proyecto | Para explicar Velar sin tener que entrar en GitHub | GitHub Pages, sin analítica |

## Ideas en estudio

- Modo estricto con un clic para quien acepte que algunas webs fallen.
- Bloqueador de contenido nativo en iOS, que no necesita que Safari cargue la extensión.
- Compilaciones reproducibles con suma publicada, para que cualquiera pueda comprobar que la tienda sirve el mismo código.
- Revisión de seguridad externa.

## Lo que no se va a hacer

- VPN propia, cuentas, sincronización en la nube o cualquier cosa que necesite un servidor.
- Inyectar código en las páginas.
- Alterar la huella digital desde la extensión.
- Versión de pago.
