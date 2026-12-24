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

### 0.3.0
- Modo estricto con un clic.
- Informe de web rota sin telemetría.
- Francés, italiano y portugués.
- Flujo semanal de listas con propuesta de cambio.
- Prueba automática de la extensión dentro de Safari en el simulador. Pasa en iOS 18.

## Siguiente ciclo

| Prioridad | Qué | Por qué | Cómo se comprueba |
| --- | --- | --- | --- |
| 1 | Que la prueba de Safari pase también en iOS 26 y repetirla en un iPhone real | En iOS 18 ya pasa; en iOS 26 falla la automatización | Flujo «Prueba en Safari» en verde en las dos versiones |
| 2 | Prueba automática en Firefox | Hoy solo se valida el manifiesto | Firefox real con la extensión cargada en la integración continua |
| 3 | Flujo de TestFlight | Para que cualquiera pueda probar la app | Compilación firmada subida desde GitHub |
| 4 | App de iPhone en los cinco idiomas | La extensión ya los tiene | Capturas del simulador en cada idioma |
| 5 | Página web del proyecto | Para explicar Velar sin tener que entrar en GitHub | GitHub Pages, sin analítica |
| 6 | Compilaciones reproducibles con suma publicada | Para comprobar que la tienda sirve el mismo código | Suma SHA-256 de cada paquete en la versión |

## Ideas en estudio

- Bloqueador de contenido nativo en iOS, que no necesita que Safari cargue la extensión.
- Alemán y otros idiomas, con revisión de hablantes nativos.
- Revisión de seguridad externa.

## Lo que no se va a hacer

- VPN propia, cuentas, sincronización en la nube o cualquier cosa que necesite un servidor.
- Inyectar código en las páginas.
- Alterar la huella digital desde la extensión.
- Versión de pago.
