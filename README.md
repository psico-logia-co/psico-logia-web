# psico-logia-web

Página web de [psico.logia.co](https://psico-logia.co): landing de la suscripción en ACT, con enlaces a redes y los datos generales de David Patiño, psicólogo clínico.

Es un sitio estático (un solo `index.html` con estilos y script incluidos) publicado con GitHub Pages. El dominio está en `CNAME`.

## Qué puedes editar sin tocar el diseño

Al final de `index.html` está el bloque `CONFIG`:

| Ajuste | Qué hace |
|---|---|
| `suscripcionURL` | Enlace de pago o inscripción. Si queda vacío, todos los botones "Avísame cuando abra" llevan al formulario de correo de la misma página. |
| `precio` | Texto del precio, hoy `'19.900 COP al mes'`. Si queda vacío, la tarjeta de la suscripción dice que el valor se envía por correo. |
| `mensajeURL` | Enlace al mensaje directo para agendar consulta (por defecto, Instagram). |

Otros textos que conviene revisar cuando cambien: la respuesta a "¿Tiene costo?" en las preguntas frecuentes (busca `EDITAR`) y la etiqueta "Abre en enero" de la tarjeta, que se cambia el día del lanzamiento.

## Estructura

- `index.html`: la página completa.
- `assets/`: logos, foto, favicon e imagen para compartir (`og-image.jpg`).
- `robots.txt` y `sitemap.xml`: para buscadores.
- `CNAME`: dominio personalizado.

## Marca

Azul `#0047B3`, naranja `#C2730C` y blanco; azul noche `#001C48` en lugar del negro. Jost para títulos y Lora para textos. El logo se usa solo en blanco o negro.
