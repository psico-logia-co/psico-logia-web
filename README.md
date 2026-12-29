# psico-logia-web

Página web de [psico.logia.co](https://psico-logia.co): landing de la suscripción en ACT, con enlaces a redes y los datos generales de David Patiño, psicólogo clínico.

Es un sitio estático (un solo `index.html` con estilos y script incluidos) publicado con GitHub Pages. El dominio está en `CNAME`.

## Qué puedes editar sin tocar el diseño

Al final de `index.html` está el bloque `CONFIG`:

| Ajuste | Qué hace |
|---|---|
| `suscripcionURL` | Enlace de pago o inscripción. Si queda vacío, todos los botones "Avísame cuando abra" llevan al formulario de correo de la misma página. |
| `precio` | Texto del precio, hoy `'19.900 COP al mes'`. Si queda vacío, la tarjeta de la suscripción dice que el valor se envía por correo. |

En `origen.js` están el número de WhatsApp (`whatsapp`), el texto del mensaje (`mensaje`) y las claves permitidas en los enlaces (`origenes`). Lo usan `index.html` y `consulta.html`.

Otros textos que conviene revisar cuando cambien: la respuesta a "¿Tiene costo?" en las preguntas frecuentes (busca `EDITAR`) y la etiqueta "Abre en enero" de la tarjeta, que se cambia el día del lanzamiento.

## Códigos de origen

Comparte la web con `?o=` y la clave del lugar donde pones el enlace. El mensaje de WhatsApp termina con ese código y la letra del botón: `C` si tocó «Agendar primera consulta» `P` si fue el enlace de las preguntas y `U` si fue la página de consulta uno a uno.

| Dónde pones el enlace | Enlace | Código que recibes |
|---|---|---|
| Perfil de Instagram | `https://psico-logia.co/?o=ig` | `IG-C` o `IG-P` |
| Historias de Instagram | `https://psico-logia.co/?o=ih` | `IH-C` o `IH-P` |
| TikTok | `https://psico-logia.co/?o=tt` | `TT-C` o `TT-P` |
| YouTube | `https://psico-logia.co/?o=yt` | `YT-C` o `YT-P` |
| Facebook | `https://psico-logia.co/?o=fb` | `FB-C` o `FB-P` |
| Ficha de Google (botón «Sitio web») | `https://psico-logia.co/?o=gm` | `GM-C` o `GM-P` |
| Un anuncio que lleva a la web | `https://psico-logia.co/?o=pa-a1` | `PA-A1-C` o `PA-A1-P` |
| Anuncio de Google | `https://psico-logia.co/consulta.html?o=pa-g1` | `PA-G1-U` |

Después de la clave puedes añadir un guion y hasta seis letras o números para distinguir la pieza (`ig-mapa`). No uses temas de salud en ese texto. Sin clave, la web reconoce visitas que llegan de Instagram, TikTok, YouTube, Facebook o Google cuando el navegador lo informa; el resto queda como `WEB`.

## Estructura

- `index.html`: la página completa.
- `consulta.html`: página de consulta uno a uno. Los precios también están en `index.html`: cámbialos en los dos.
- `origen.js`: WhatsApp y códigos de origen.
- `datos.html`: política de tratamiento de datos personales (ajusta la fecha de vigencia al día en que la publiques).
- `assets/`: logos, foto, favicon e imagen para compartir (`og-image.jpg`).
- `robots.txt` y `sitemap.xml`: para buscadores.
- `CNAME`: dominio personalizado.

## Marca

Azul `#0047B3`, naranja `#C2730C` y blanco; azul noche `#001C48` en lugar del negro. Jost para títulos y Lora para textos. El logo se usa solo en blanco o negro.
