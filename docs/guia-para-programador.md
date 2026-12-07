# Cómo construir una web como miltondavila.com

Guía para el programador que va a hacer **otra** página con el mismo método. Léela completa antes de escribir código.

- Sitio de referencia: https://miltondavila.com
- Las rutas de archivo que aparecen aquí son del proyecto de referencia.
- **Copia el método, no los datos.** Textos, fotos, teléfono, correo, dominio, calendarios, cifras, reseñas e identificadores de analítica y verificación deben ser los del sitio nuevo.

---

## 1. Resumen de la arquitectura

| Tema | Decisión |
|---|---|
| Tecnología | HTML, CSS y JavaScript puros. Sin framework, sin CMS, sin base de datos, sin servidor propio |
| Páginas | Inicio, "Sobre mí" y landings, cada landing en su carpeta (`/hub`, `/clases-zoom`…) |
| Estilos | Una hoja principal (`milton-v3.css`) con variables CSS, más hojas pequeñas del kit de contacto y la barra de pregunta |
| Tipografía | Lato en `woff2`, alojada en el propio sitio (sin Google Fonts) |
| Imágenes | WebP en varios anchos |
| Contacto | Sin formularios: WhatsApp, SMS, llamada, email y QR |
| Agenda | TidyCal en ventana flotante, cargado solo al hacer clic |
| Idiomas | Español en el HTML; inglés reemplazado en el navegador con un diccionario JSON |
| Analítica | Google Analytics 4, Search Console y Bing Webmaster |
| Armado | Script en Python que genera la carpeta publicable (usa `npx` para minificar) |
| Hosting | GitHub Pages (rama `gh-pages`) con dominio propio |

Costo fijo: el dominio y lo que cobren los servicios externos que se elijan (por ejemplo, la agenda).

## 2. Pregunta esto antes de empezar

No inventes ninguna respuesta. Si falta un dato, pregunta.

1. ¿Qué vende y a quién? ¿Cuál es la **una** acción que debe hacer el visitante?
2. Dominio: quién lo administra, quién puede cambiar el DNS y cuándo vence.
3. ¿Con o sin `www`? Se decide una vez y se usa igual en todas partes.
4. Teléfono de WhatsApp, correo público y buzón real donde deben llegar los mensajes.
5. Logo, colores, tipografía y fotos con permiso de uso (en especial si aparecen menores).
6. Cifras, reseñas y testimonios: solo reales y confirmados por el cliente.
7. ¿Se muestran precios? ¿Qué sesiones o servicios se pueden agendar?
8. ¿Idiomas? ¿Redes sociales con sus URL exactas?
9. Política de privacidad y términos: quién escribe el texto.

## 3. Reglas de trabajo con el cliente

Estas reglas salieron de problemas reales en este proyecto.

- Haz **solo lo que se pide**. Si ves otra cosa por arreglar, avisa y espera aprobación.
- Antes de tocar una sección, confirma que es la que el cliente nombró.
- Guarda las decisiones aprobadas en un documento (`docs/decisiones-v3.md`): textos exactos, imágenes y lo que se descartó.
- Escribe un **verificador automático** de esas decisiones (`docs/verificar-decisiones.py`) y córrelo antes y después de cada cambio.
- Guarda un punto de respaldo de cada estado aprobado.
- Si el cliente "no ve el cambio", revisa la página servida y pide recarga forzada (Cmd/Ctrl+Shift+R).
- Cuando cambies un texto, cámbialo también en `title`, meta descripción, Open Graph, Twitter, schema, preguntas frecuentes, `llms.txt`, sitemap, manifest y diccionario de traducción.

## 4. Diseño

### Estilo
Fondo blanco, calmado, con mucho espacio. Sin marquesinas, brillos ni animaciones llamativas. Máximo 6 tarjetas por sección. Páginas cortas. El texto habla del problema del cliente y de lo que gana, no de un currículum.

### Variables (punto de partida)
```css
:root{--navy:#071a49;--blue:#0069c9;--ink:#171717;--mute:#5f6368;--soft:#f5f8fc;--line:#e5e9f0;--wa:#25d366}
```
- Cuerpo: Lato, `line-height:1.65`. Títulos en azul marino, tamaño fluido con `clamp()`.
- Contenedor: `max-width:1180px`, margen lateral 28 px.
- Botones en píldora, mayúsculas. Tarjetas con borde fino y radio de 24 px.
- Encabezado fijo (`sticky`) con una línea de color debajo.
- Secciones con 84 px de espacio vertical en escritorio y 60 px en celular.
- Punto de corte principal: **900 px**. Hay ajustes extra para pantallas angostas (≤520, ≤380, ≤350) y bajas (≤700 px de alto).

### Estructura del inicio
Portada (titular, párrafo y llamado a la acción) → barra "¿Qué necesitas resolver?" → problemas → frase sobre foto a todo el ancho → sectores → foto de escenario → proceso → producto destacado (HUB) → sesiones → reseñas → preguntas frecuentes → cierre con QR → pie. El orden exacto y los textos del sitio nuevo se aprueban con el cliente.

### Celular
- Revisa 320, 360, 390, 430, 600, 768, 900, 901, 1024, 1280, 1440 y 1920 px.
- Áreas táctiles de mínimo 44 px. Sin desborde horizontal.
- La portada usa una foto **distinta ya recortada en 4:5** para celular, con `<picture>`. El texto va debajo, sobre un degradado.
- Escritorio muestra QR; celular muestra botones directos.

### Accesibilidad
Enlace "Saltar al contenido", contraste AA, foco visible, `prefers-reduced-motion`, `alt` en todas las imágenes, un solo `h1`, sin saltos de nivel en encabezados, ventanas que se cierran con Esc y devuelven el foco.

## 5. Imágenes e íconos

- WebP en varios anchos con `srcset` y `sizes`.
- Siempre `width` y `height` en cada `<img>`.
- Precarga la imagen principal con `<link rel="preload" as="image">`, una para escritorio y otra para celular según `media`.
- Precarga las fuentes que se usan arriba.
- Imagen para compartir (Open Graph): **1200×630**, menos de 300 KB, una por página.
- Íconos: `favicon.ico`, PNG 16 y 32, `apple-touch-icon` 180, 192, 512 y 512 *maskable*. Copia `apple-touch-icon.png` y `apple-touch-icon-precomposed.png` en la **raíz**.
- Manifest con nombre, colores, íconos y capturas.
- Las redes y Safari guardan copias por dirección: si cambias un ícono o una imagen OG, **usa un nombre de archivo nuevo**.
- Si hay imágenes generadas con IA, respeta el rostro de la persona y no las presentes como eventos o clientes reales.

## 6. Funciones en JavaScript

Sin librerías, salvo `qrcode.min.js` para dibujar los QR. Cada archivo hace una sola cosa.

| Archivo | Qué hace |
|---|---|
| `contact-widget-v3.js` | Kit de contacto: en escritorio muestra QR, en celular botones (WhatsApp, SMS, llamada, email, agendar) con el mensaje ya escrito |
| `menu-v3.js` | Menú móvil (copia los enlaces del `<nav>`), barra de pregunta y botón de QR en escritorio |
| `agenda-modal.js` | Calendario en ventana flotante |
| `lang-boot.js` + `i18n.js` | Traductor |
| `qrcode.min.js` | Generador de QR; se carga antes que los que lo usan |

### Contacto
- Número de WhatsApp en formato internacional, solo dígitos: `https://wa.me/<numero>?text=<mensaje codificado>`.
- Sin JavaScript, los botones deben seguir abriendo WhatsApp.
- El correo que se muestra puede ser distinto del buzón que recibe. Prueba que **ambos** reciben.
- Todo correo escrito en el código queda público. Usa una dirección del negocio, no una personal.

### Agenda
- Cada botón es un enlace normal con el atributo `data-agenda`:
  `<a href="https://tidycal.com/usuario/sesion" data-agenda>Agendar</a>`
- El script de TidyCal se carga solo al pulsar. Sin JavaScript o con Ctrl/Cmd+clic se abre en pestaña nueva.
- El aviso "Cargando calendario…" se mantiene hasta que el calendario se dibuja.
- Revisa dentro de la plataforma de agenda que títulos, duraciones y descripciones coincidan con la web.

### Traductor
- El HTML sale en español. Al pulsar el botón se reemplazan los textos usando `assets/i18n/en.json` (clave = frase en español, valor = inglés).
- Las etiquetas internas se escriben numeradas: `texto <a1>enlace</a1>`.
- La elección se guarda en `localStorage`. `lang-boot.js` va en el `<head>` y marca la página como pendiente para evitar el parpadeo en español.
- Las ventanas creadas con JavaScript llaman a `MDI18n.scan(elemento)`.
- Después de cambiar textos:
  ```bash
  node publicar/i18n-extract.mjs --write
  ```
  Debe terminar con `faltan: 0`. Necesita `linkedom` (solo en desarrollo; si está en otra carpeta, indícala con `I18N_DEPS`).
- Los textos que crea el JavaScript se añaden a mano a la lista del extractor.
- Cambia las claves con prefijo `md-` y el nombre `MDI18n` si quieres nombres propios; hazlo en todos los archivos a la vez.
- **Límite:** no crea URL en inglés, así que los buscadores indexan el español. Si el inglés debe posicionar, haz páginas separadas con `hreflang`.
- En la referencia, las landings no están traducidas.

## 7. SEO, buscadores de IA y datos estructurados

En el `<head>` de **cada** página:
- `<html lang="es">`, `title` de 30–60 caracteres, descripción de 110–160.
- `canonical` y `hreflang` con la URL oficial exacta.
- Open Graph y Twitter Card con el mismo título y descripción.
- Un bloque JSON-LD con `@graph`.

Schema usado:
- Inicio: `WebSite`, `ProfessionalService`, `Person`, `WebPage`, `FAQPage`.
- Sobre mí: además `AboutPage` y `BreadcrumbList`.
- Las preguntas frecuentes visibles deben ser **idénticas** a las del schema.
- Teléfono en formato internacional; correo sin `mailto:`.
- No pongas `aggregateRating` con reseñas propias.

Archivos en la raíz:
- `robots.txt`: permite buscadores y robots de IA; apunta al sitemap.
- `sitemap.xml`: todas las páginas públicas, con `lastmod` real.
- `llms.txt`: resumen del negocio en texto plano para asistentes de IA.
- `404.html`.

Un verificador (`docs/verificar-seo.py`) comprueba casi todo esto. Está escrito para las páginas y valores de la referencia: **cambia dominio, nombres de archivo, textos prohibidos e identificadores** antes de usarlo. Necesita Pillow para medir algunas imágenes.

No se garantiza una posición en Google ni aparecer en respuestas de IA; esto solo deja el sitio bien preparado.

## 8. Estructura de carpetas recomendada

```
/
├── index.html                  ← un solo archivo fuente por página
├── about.html
├── <landing>.html
├── assets/
│   ├── site.css
│   ├── *.js
│   ├── fonts/  fotos/  icons/  og/  i18n/
│   └── manifest.webmanifest
├── publicar/                   ← armado, robots, sitemap, llms, 404, headers
└── docs/                       ← decisiones, marca, verificadores
```

**No repitas esto de la referencia:** quedaron versiones antiguas junto a las vigentes (`index.html`, `milton-v2.html`, `milton-v3.html`, carpeta `sitio/`, muestras). El `index.html` de la raíz del repositorio **no** es el que se publica: el sitio sale de `milton-v3.html`. En un proyecto nuevo usa un archivo por página y deja el historial a git.

## 9. Armado y publicación

### Armar
Desde la raíz del proyecto:
```bash
python3 publicar/armar-sitio.py ../sitio-armado
```
**Atención:** el script **borra** la carpeta destino antes de crearla. Nunca le pases el proyecto ni una carpeta con trabajo.

Qué hace: convierte las páginas a sus nombres finales, pone cada landing en `<carpeta>/index.html` con rutas absolutas, une y minifica CSS, minifica el kit de contacto, copia solo los assets referenciados y falla si falta alguno.

Cuidado: usa reemplazos de texto exactos. Si cambias el orden o la forma de las etiquetas `<link>` o `<script>`, revisa la salida. Una página nueva debe añadirse a la lista `LANDINGS`, al sitemap y a `llms.txt`.

`publicar/publicar.sh` es un método **anterior**; no lo copies.

### Publicar en GitHub Pages
1. La rama `main` guarda el código fuente; la rama `gh-pages` guarda solo el sitio armado.
2. En un clon de `gh-pages`, reemplaza el contenido por el armado, **conservando `CNAME` y `.nojekyll`**.
3. Commit y push. El cambio puede tardar varios minutos.
4. DNS: registros A de la raíz a `185.199.108.153`, `185.199.109.153`, `185.199.110.153` y `185.199.111.153`; CNAME de `www` a `<usuario>.github.io`. Confirma estos valores en la documentación vigente de GitHub Pages.
5. Activa **Enforce HTTPS**.
6. No borres los registros de correo (MX, SPF, DKIM) al cambiar el DNS.

Si el repositorio es público, **todo** lo que tenga es público: documentos, respaldos y fotos. Usa un repositorio privado o no subas lo sensible.

### Encabezados de seguridad
`publicar/_headers` (CSP, HSTS, caché) funciona en Cloudflare Pages o Netlify. **GitHub Pages no lo aplica**, y el sitio de referencia hoy no envía esos encabezados. Si el sitio nuevo los necesita, elige un hosting que los permita. Al añadir un servicio externo, agrégalo a la CSP.

## 10. Errores conocidos de la referencia (no los copies)

Comprobados el 2026-12-05:

1. Hay enlaces a `privacy.html` y `terms.html`, pero en el sitio publicado dan **404**: el armado no los copiaba (ya está corregido en el código; falta publicarlo). Publica las páginas legales, revisa que su texto diga la verdad sobre analítica y servicios externos, y comprueba todos los enlaces del sitio ya publicado.
2. Los encabezados de seguridad de `_headers` no se aplican (ver arriba).
3. `docs/auditoria-sitio-v3.md` describe un estado antiguo (por ejemplo, usa `www` y dice que no está publicado). La referencia vigente es `docs/decisiones-v3.md`, que también conserva algunas notas "pendientes de publicar" desactualizadas.
4. Con analítica y agenda hay pedidos a terceros. Revisa si el público del sitio nuevo exige aviso de cookies o consentimiento.

## 11. Lista de entrega

- [ ] Todos los datos son del cliente nuevo (busca en todo el proyecto el dominio, nombre, teléfono y correo anteriores)
- [ ] Analítica y códigos de verificación propios
- [ ] Verificadores en 0 fallos
- [ ] Armado sin archivos faltantes
- [ ] Probado en todos los anchos, en iPhone y Android reales
- [ ] Probados con envío real: WhatsApp, SMS, llamada, email y cada calendario
- [ ] Cada QR escaneado
- [ ] Traducción con `faltan: 0`
- [ ] Sin enlaces rotos ni vacíos **en el sitio publicado**
- [ ] HTTPS activo; `www` y sin `www` llegan a la misma URL
- [ ] Sitemap enviado a Search Console y Bing
- [ ] Datos estructurados probados en la prueba de resultados enriquecidos de Google
- [ ] Vista previa al compartir revisada en WhatsApp y redes
- [ ] Cliente informado de accesos: dominio, repositorio, analítica y agenda
