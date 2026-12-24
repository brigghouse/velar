# Colaborar

Gracias por querer ayudar. Velar es pequeño a propósito: cada línea de más es algo más en lo que el usuario tiene que confiar.

## Reglas que no se negocian

1. Velar no hace peticiones de red.
2. Velar no pide acceso a páginas, pestañas, historial ni cookies al instalar.
3. Velar no inyecta código en las webs.
4. Nada se activa sin que el usuario lo pida y todo se puede deshacer.
5. La extensión no tiene dependencias.
6. Cada comprobación se explica en lenguaje normal, en español y en inglés.

Si una idea necesita romper una de estas reglas, abre antes una incidencia para hablarlo.

## Cómo proponer un cambio

1. Abre una incidencia describiendo el problema.
2. Haz el cambio en una rama.
3. Ejecuta `npm run check`. Tiene que pasar entero.
4. Abre la solicitud de cambios explicando qué has probado.

## Buenas primeras aportaciones

- Probar Velar en un navegador o versión nueva y contar qué falla.
- Mejorar una explicación que no se entienda.
- Traducir a otro idioma (`extension/i18n/`).
- Avisar de una web que se rompe y qué regla lo provoca.

## Estilo

- JavaScript estándar con módulos, sin transpilar.
- La interfaz se construye con nodos y `textContent`, nunca con HTML a partir de texto.
- Textos claros y frases cortas.
