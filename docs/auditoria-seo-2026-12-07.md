# Auditoría SEO, semántica e IA de miltondavila.com (7 de diciembre de 2026)

Estado: corregido en local, pendiente de publicar.

## 1. Técnica y estructural

| Hallazgo | Corrección |
|---|---|
| /hub, /programa-de-posicionamiento y /clases-zoom declaraban como oficial una dirección que redirige (301) | Canonical, sitemap, schema, llms.txt y enlaces usan la barra final |
| Las tres landings no tenían Google Analytics | Añadido, con las etiquetas de verificación y el manifest |
| La página 404 cargaba una hoja de estilos que no existe en el sitio publicado | Usa la hoja publicada |
| El Programa de Posicionamiento no tenía ningún enlace interno | Enlace en el pie del inicio, HUB y Clases |
| El Programa compartía la imagen OG del inicio | Imagen propia `assets/og/og-posicionamiento.jpg` |
| Descripción del HUB demasiado larga | Acortada |

## 2. Semántica y datos estructurados

- Cada página describía a «Milton Dávila» como una entidad distinta y apuntaba a un sitio no definido: ahora comparten `#milton` y `#web`.
- Perfiles (`sameAs`): se añadieron LinkedIn, Pinterest, Tumblr y Google Business, que ya estaban en el pie.
- Las clases declaran fecha y hora de inicio con zona horaria.

## 3. IA y AEO

- «Proyectos ejecutados» solo existía con JavaScript: ahora el inicio lo incluye en el HTML.
- Nuevo `llms-full.txt` con el texto completo, regenerado en cada armado. `llms.txt` menciona los proyectos.
- Llave de IndexNow (`publicar/indexnow.txt`). Falta enviar el aviso después de publicar.

## Pendiente (requiere decisión o acceso)

1. Enviar el sitemap en Google Search Console y Bing Webmaster.
2. Medir velocidad (Lighthouse); no se midió en esta revisión.
3. La versión en inglés se traduce con JavaScript y no se posiciona. Para eso harían falta páginas `/en/`.
4. Los titulares del inicio son comerciales; ajustarlos a búsquedas concretas cambia textos aprobados.
5. Si las clases son gratis, declararlo en la página y en el schema.
6. Faltan las direcciones de TikTok y Bluesky.

## Verificación

`python3 docs/verificar-seo.py` (216 correctos, 0 fallos; ahora cubre las landings) y `python3 docs/verificar-decisiones.py` (98 correctos, 0 fallos).
