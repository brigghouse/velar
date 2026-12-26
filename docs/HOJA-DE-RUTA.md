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
- Prueba automática de la extensión dentro de Safari en el simulador. Pasa en iOS 18 y en iOS 26.

### 0.3.1
- Prueba en un Firefox real en cada cambio. Encontró y corrigió un conflicto entre dos ajustes de Firefox.
- Página web del proyecto en `docs/`, en español e inglés, sin scripts ni recursos de terceros. Falta activarla en GitHub Pages.

### 0.3.2
- Paquetes reproducibles con suma SHA-256.
- Texto de límites corregido en los cinco idiomas.

### 0.3.3
- Listas activadas en un solo paso y comprobadas.
- App de iPhone en cinco idiomas. Falta ver las pantallas en cada idioma.

### 0.4.0
- 23 idiomas en la extensión.
- Safari sin permiso de pestaña activa.
- Página web publicada y flujo semanal de listas funcionando.

## Siguiente ciclo

| Prioridad | Qué | Por qué | Cómo se comprueba |
| --- | --- | --- | --- |
| 1 | Repetir la prueba de Safari en un iPhone real | En el simulador pasa en iOS 18 y 26, aunque en iOS 26 hubo un fallo sin explicar el 25 de diciembre | Capturas en un iPhone 13 |
| 2 | Primera subida a TestFlight | El flujo está listo; faltan la ficha de la app y los secretos de Apple | Compilación instalada en un iPhone |
| 3 | App de iPhone en los idiomas nuevos | La extensión ya los tiene | Nombres de ajustes recogidos de iOS en cada idioma |

## Ideas en estudio

- Bloqueador de contenido nativo en iOS, que no necesita que Safari cargue la extensión.
- Alemán y otros idiomas, con revisión de hablantes nativos.
- Revisión de seguridad externa.

## Lo que no se va a hacer

- VPN propia, cuentas, sincronización en la nube o cualquier cosa que necesite un servidor.
- Inyectar código en las páginas.
- Alterar la huella digital desde la extensión.
- Versión de pago.
