# Decisiones aprobadas de Milton — sitio v3

Puntos de respaldo: `respaldos/punto-2026-11-01/` (inicial) y **`respaldos/punto-2026-11-01b/`** (vigente: textos, agenda, OG, manifest). Cada uno con `CHECKSUMS.txt`.
Verificador automático: `python3 docs/verificar-decisiones.py` (debe terminar en 0 fallos).

## Reglas de trabajo (de Milton)
1. Hacer **solo lo que pide**. Si se ve otra cosa por arreglar, avisar y esperar su OK.
2. Antes de tocar una sección, confirmar que es la que él nombró.
3. **Máximo 6 tarjetas por sección.**
4. Contacto solo por el kit (barra de mensaje → QR/WhatsApp/SMS/llamada/email). Sin formularios.
5. No mostrar precios. Sesión de 10 min sin costo; 20 y 60 min "pueden tener costo, se ve al agendar".
6. Fotos sin recortes feos; las imágenes con IA respetan su cara y sus gestos.
7. `milton-v2.html`, `index.html` y `about.html` originales no se tocan.
8. No volver a correr `apply_seo.py` (no tiene los cambios del 1-nov y borraría textos).

## Textos aprobados (home `milton-v3.html`)
| Sección | Texto aprobado |
|---|---|
| HERO · etiqueta (arriba del titular) | Tecnología a la medida de tu empresa |
| HERO · titular | Tu negocio necesita **una solución tecnológica que funcione.** |
| HERO · párrafo 1 | Si tus clientes no te encuentran, si no apareces en las respuestas de la inteligencia artificial, si no les contestas a tiempo o si tu equipo pierde horas en tareas manuales, yo lo resuelvo. |
| HERO · párrafo 2 (negrita) | Empezamos con una conversación de 10 minutos, sin costo. |
| Barra de mensaje | Centrada: "Hablemos de tu necesidad" / "¿Qué necesitas resolver?" |
| Problema 06 | **Quiero construir algo propio para mi empresa** — Si puedes explicar lo que necesitas, diseñamos el sistema o la herramienta a la medida. |
| Problemas (3 tarjetas simples: título corto, una línea y un botón) | "¿Qué está frenando tu negocio?" — "No tienes que saber de tecnología. Solo elige el problema que más se parezca al tuyo." |
| Sección 4 (pausa) | Hoy mismo alguien está buscando lo que tú vendes.<br>**¿Te va a encontrar a ti?** — botón "Quiero que me encuentren →" |
| Sectores (6 tarjetas) | Real Estate · Seguros · Abogados · Salud (médicos, clínicas y hospitales) · Empresas y negocios · Marca personal. Línea final: "¿No ves tu sector? Escríbeme…" |
| Sesiones | **Habla conmigo y descubre tu siguiente paso.** — "No importa si aún no sabes qué necesitas. Me cuentas cómo está tu negocio y lo vemos juntos." |
| Cifras | +3.000 · 20+ años · 4 plataformas ("propias: 10MinutesWebsite, La Solución Web, El HUB y SEO Total") · IA aplicada |
| FAQ | 10 preguntas (HTML = schema FAQPage). Incluye "¿Qué es un CRM…?" y "¿Cuánto cuesta trabajar con Milton?" |

## Posicionamiento "forward deployed engineer" (aprobado 2026-11-02)
- Aplicado: proceso con 4º paso "Desplegamos y acompañamos — Lo instalo dentro de tu operación, lo medimos y lo mejoramos contigo."; FAQ "¿Se pueden conectar las herramientas que ya uso?" → "Sí. Me conecto a tu CRM, correo, teléfono, calendarios y bases de datos, y construyo lo que falte para que tu equipo deje de copiar datos a mano." (HTML = schema); Sobre mí abre con "Soy ingeniero de implementación (forward deployed engineer): trabajo dentro de tu empresa para construir, conectar y poner en marcha las herramientas que necesita."
- NO aplicado (Milton lo descartó): nuevo primer párrafo de la portada. Portada intacta.
- Tarjeta "Quiero construir algo propio para mi empresa" ahora es la 1.ª de 6 (Milton dijo "ejecuta lo que creas conveniente"). Texto: "Cuéntame cómo trabajas y lo construyo: sistemas, integraciones y agentes de IA hechos para tu operación." Se evitó "no existe en el mercado" porque Milton dijo que su experiencia es sobre todo con realtors y soluciones que ya existen.
- Pendiente de decidir: título/descripción de Sobre mí ("Estratega de IA y SEO"); FAQ "¿Qué hace Milton Dávila?" (dice "estratega"); canonical/OG/sitemap usan www pero www redirige a miltondavila.com.
- Capacidades que Milton confirmó: plataformas propias 10MinutesWebsite, Hub.lasolucionweb.net, SEO Total Artículos, SEO Total Redes, Blog AI, creador de páginas web posicionables, creador de agentes de IA para WhatsApp, etc.
- Íconos de app (iPhone y Android): logo 6 (Isotipo original, M de colores) sobre azul marino #071a49, elegido por Milton. Archivos: apple-touch-icon.png (180), icon-192.png, icon-512.png, icon-maskable-512.png. Favicon del navegador sin cambios. Los anteriores (M sobre blanco) están en el scratchpad de la sesión del 2026-11-02.
- Menú móvil con QR (assets/menu-v3.js): QR a https://miltondavila.com/, como tarjeta de presentación.

## Cambios del 2026-11-02 (pendientes de publicar)
- Eslogan del pie (home y Sobre mí): "Soluciones digitales construidas alrededor de lo que tu negocio necesita." (antes decía "del problema real de tu negocio").
- Sobre mí · «Detrás de la marca»: 3 fotos, `familia/pareja-parque` (la de naranja), `familia/sofa-con-hijos` y, ancha abajo, `familia/corriendo-playa` (la familia corriendo en la playa; Milton la mandó). Milton autorizó usar fotos con sus hijos. `acuario-familia` quedó sin usar en la página.
- Sobre mí · portada (APROBADA por Milton, "eso!"): foto ancha `playa/atardecer-agachado-ancho` COMPLETA a todo el ancho (sin recortar), con texto en blanco y degradado azul marino solo a la izquierda. NO usar velo blanco (Milton: "ese blanco no ayuda"). En celular (decidido por Milton, "trabájala"): la foto va ARRIBA, en formato 4:5 centrada en él (se recortan los lados de la arena, se ve su cuerpo entero y el sol), y se funde en azul marino con el texto blanco debajo.
- Nombre de la app instalable (manifest `name`): "Milton Dávila".

## Decisiones del 2026-11-02 (tarde, pendientes de publicar)
- Posicionamiento: ya no se usa «estratega». Título de Sobre mí: «Quién es Milton Dávila | Ingeniero de implementación en Miami». FAQ «¿Qué hace Milton Dávila?», schema (jobTitle/description) y llms.txt hablan de ingeniero de implementación.
- URL oficial SIN www: https://miltondavila.com (www redirige). Canonical, OG, schema, sitemap, robots y llms.txt actualizados.
- Correo enmascarado: se MUESTRA info@miltondavila.com pero los enlaces mailto y el botón EMAIL del kit envían a miltondavila@gmail.com (decisión del dueño, 2026-11-16; antes iban a info@miltondavila.net). Si alguien escribe el .com a mano puede rebotar: crear un reenvío en el hosting de correo si se quiere cubrir ese caso.
- Los clientes de Milton son pequeños negocios/profesionales: las pruebas (casos) deben ser de ese tamaño.

- Home · portada en CELULAR (pedido de Milton): se comporta igual que la de Sobre mí: foto arriba en 4:5 centrada en él (QR visible), se funde en azul marino y el texto va en blanco debajo. En escritorio no cambia.

- Celular (auditoría 2026-11-02, pendiente de publicar): botones todos de 50 px de alto, letra 700 más pequeña y con menos espaciado, sin partirse en 2 líneas; barra «¿Qué necesitas resolver?» con campo a todo el ancho y texto corto «¿Qué está pasando en tu negocio?» solo en celular (en escritorio sigue el texto largo); cifras en 2 columnas; etiquetas (kicker) más grandes y con barras más cortas. Revisado a 360, 390 px: sin desbordes, sin botones de menos de 44 px, todas las imágenes con alt.

- Sección «Conoce mi HUB» (pedida por Milton 2026-11-02) en la home (antes de Sesiones privadas) y en Sobre mí (antes de Opiniones): título «Conoce mi HUB.», botón «Conocer mi HUB →» a https://www.lasolucionweb.com/es/aplicaciones/ en Sobre mí, y en la home a la landing interna `/hub` (cambiado por Milton 2026-11-18; la landing `hub.html` tiene su botón «Conectarme al HUB» a https://hub.lasolucionweb.net/) (antes, ambos, cambiado por Milton 2026-11-16; antes https://hub.lasolucionweb.net), imagen `fotos/hub/hub-aplicaciones` (maqueta del panel «Mis aplicaciones» que Milton mandó, SIN fondo: recortada con transparencia a pedido suyo; sombra suave por CSS). El HUB reúne las aplicaciones de Milton: crear artículos, automatizar redes sociales, crear agentes de IA para atender clientes.

## Tono de comunicación (2026-11-02, pedido de Milton)
- «Forward deployed engineer» NO se nombra ni se dice «soy ingeniero». Es la vara del nivel: lenguaje elevado, técnico y directo, orientado a ejecución y resultados (referencia de tono: iqthink.com: frases cortas, «de la estrategia al lanzamiento», «cosas que funcionan»).
- Sobre mí · portada: «Diseño, construyo y despliego sistemas, integraciones e IA dentro de tu empresa, de la estrategia a la operación. Más de veinte años haciendo que las cosas funcionen.»
- Título Sobre mí: «Quién es Milton Dávila | Sistemas e IA a la medida». Cargo (schema): «Sistemas, IA y automatización para empresas». FAQ «¿Qué hace Milton Dávila?», descripciones, schema, llms.txt, sitemap y manifest actualizados con el mismo lenguaje.
- Regla: si se cambia un texto, se cambia también en SEO/AEO (title, meta, OG, Twitter, schema, FAQ, llms.txt, sitemap, manifest).

## Auditoría total (2026-11-02, pendiente de publicar)
- Verificadores: `python3 docs/verificar-decisiones.py` (textos/imágenes aprobados) y `python3 docs/verificar-seo.py` (SEO, AEO, schema, OG, íconos; necesita Pillow). Ambos deben terminar en 0 fallos antes de publicar.
- Responsive: probado a 320, 360, 390, 430, 600, 768, 900, 901, 1024, 1280, 1440 y 1920 px en las dos páginas: sin desbordes, sin imágenes deformadas, sin texto cortado, sin botones bajos.
- Portadas en celular usan fotos ya recortadas 4:5 (`*-m-640.webp`, `*-m-900.webp`) con `<picture>` y precarga por tamaño de pantalla (mejor LCP).
- Ventana de contacto: compacta en pantallas bajas (≤700 px de alto) y bloquea el scroll de fondo. Ventana de agenda: el aviso «Cargando calendario…» se queda hasta que TidyCal dibuja el calendario.
- OG de Sobre mí nueva: `assets/og/og-about-2.jpg` (nombre nuevo para forzar a WhatsApp/LinkedIn/Facebook a actualizar la vista previa). Capturas de la app (`assets/screenshots/`) regeneradas con el diseño actual.
- Schema: email sin `mailto:`, `url` del HUB en la marca, `serviceType` en el negocio.
- Texto reducido en Sobre mí (portada, «Una historia de evolución», intro de plataformas).

## Verificación y analítica (2026-11-02)
- Google Search Console: `<meta name="google-site-verification" content="0oY5QsV_KrcmhCDnGydMDdyDD-YTuLB7_HaIJm8OBhQ">` en el `<head>` de las dos páginas (Google exige `<head>`, no `<body>`).
- Google Analytics 4: etiqueta gtag `G-GLQKNHSCNW` en el `<head>` de las dos páginas.
- Bing Webmaster: `<meta name="msvalidate.01" content="533679B07f70B69C407E124DB9011B4A">` en el `<head>` de las dos páginas.
- Formato de las sesiones (confirmado por Milton): 10 min y 20 min son por LLAMADA TELEFÓNICA; solo la de 60 min es por ZOOM.

## TidyCal optimizado (2026-11-02, autorizado por Milton, hecho desde la vista lateral)
- 10 min (`10-minutos-con-milton-davila`): «Sesión express de 10 minutos con Milton Dávila»; primer párrafo: «Una llamada corta para contarme qué está frenando tu negocio y ver cómo puedo ayudarte.»
- 20 min (`20-minutos-con-milton`): «Sesión de preguntas de 20 minutos con Milton Dávila»; encabezado «Sesión de preguntas de 20 minutos»; párrafo sobre sistemas/CRM, automatización, IA, web y Google/ChatGPT.
- 60 min (`consulta-1-hora-con-milton`): «Sesión de estrategia de 60 minutos con Milton Dávila»; «revisamos tu operación, definimos qué construir y sales con pasos concretos».
- Los nombres de la página (URL) no se tocaron. Quedan sin tocar los otros 5 tipos de reserva.

- Sección «¿Qué necesitas resolver?» (pedido de Milton 2026-11-02, pendiente de publicar): sin tarjeta intermedia ni borde doble; franja del mismo azul claro (--soft) que la sección siguiente, SIN línea divisoria con la sección siguiente (se funden en un solo bloque continuo); la barra blanca con borde y sombra suave es el único elemento destacado. En celular la barra gana ancho (332 px en vez de 260).

- «¿Qué necesitas resolver?» en CELULAR (2026-11-02, estilo MINIMALISTA tomado de america.gov, pendiente de publicar): sin etiqueta superior, título limpio centrado, una sola caja blanca sin borde con sombra suave (textarea que crece), texto de ayuda que rota con ejemplos reales, botón circular azul marino con flecha blanca dibujada en SVG y centrada exactamente (no es un carácter de texto) y Enter envía. Sin botones de ejemplo (siguen en el HTML, ocultos) y sin botón naranja. En escritorio sigue la barra de una línea sin cambios. Encabezado compacto en pantallas ≤350 px para que el logo no quede tapado.

- Ícono de iPhone (2026-11-02): Safari no lo mostraba al «Añadir a pantalla de inicio»; se agregó `apple-touch-icon.png` y `apple-touch-icon-precomposed.png` en la RAÍZ del sitio y el enlace de las páginas apunta al archivo con NOMBRE NUEVO `assets/icons/m-azul-180.png` (idéntico, 180×180, M azul marino) porque Safari seguía sin mostrarlo (cachea por dirección). Si se cambia el ícono otra vez, usar otro nombre de archivo. Android: el manifest y sus íconos también llevan `?v=2` y las páginas declaran `mobile-web-app-capable`; así Chrome descarga el manifest e íconos nuevos.

- Botón de QR en el encabezado de ESCRITORIO, junto a «Hablemos» (pedido de Milton 2026-11-02): abre una ventana flotante «¡Pásalo a móvil!» con el QR de la página que se está viendo. En celular no aparece (ya existe el menú con QR).
- Menú superior (pedido de Milton 2026-12-02): incluye «Clases» (/clases-zoom) y aparece también en las landings (/hub, /programa-de-posicionamiento, /clases-zoom). En las landings no va el botón de idioma porque aún no están traducidas.

## Imágenes aprobadas
- HERO: `assets/fotos/ia/hero-sonrisa-qr` (brazos cruzados, QR en la camiseta).
- Sección 4: `assets/fotos/ia/reunion-qr` (sala de reuniones, QR en la camiseta).
- Sesiones: `assets/fotos/playa/camisa-blanca-manos-cintura`.
- Escenario: `assets/fotos/evento/escenario-01`.

## Agenda (TidyCal)
- Sesión de 10 min: botón "Agendar" → https://tidycal.com/miltondavila/10-minutos-con-milton-davila en **ventana flotante** (`assets/agenda-modal.js`; carga el embed.js oficial de TidyCal solo al pulsar "Agendar"; Ctrl/Cmd+clic o sin JS abre pestaña nueva). Requiere en `publicar/_headers`: `frame-src https://tidycal.com` y `script-src … https://asset-tidycal.b-cdn.net` (ya agregados).
- Sesión de 20 min: https://tidycal.com/miltondavila/20-minutos-con-milton (ventana flotante).
- Sesión de 60 min: https://tidycal.com/miltondavila/consulta-1-hora-con-milton (ventana flotante).

## Eliminado por decisión de Milton
- Sección de servicios ("Sistemas que hacen que tu empresa funcione mejor", 6 tarjetas) y, con ella, el catálogo de servicios del schema.
- Sección "Contenido para que lo hagas tú mismo" (el blog va en el menú).

## Confirmado por Milton
- 2026-11-01: la sesión de **10 minutos es sin costo** (confirmado). Las de 20 y 60 min "pueden tener costo".

## SEO / compartir / app (actualizado 2026-11-01)
- `<title>` home: **Milton Dávila | Sistemas, IA y automatización para empresas**.
- Descripción: "Diseño sistemas, CRM, automatizaciones e inteligencia artificial para que tu empresa atienda mejor, ahorre tiempo y aparezca en Google y en ChatGPT."
- Imagen OG home regenerada (`assets/og/og-home.jpg`, 1200×630): foto del HERO con QR + titular actual. Alt de OG/Twitter actualizado.
- Schema: ProfessionalService/Person/WebPage actualizados (sin catálogo de servicios). About: descripción con "sistemas y CRM".
- Manifest (`assets/manifest-v3.webmanifest`): nombre/descr. nuevos + capturas `assets/screenshots/home-movil.png` (1080×1920) y `home-escritorio.png` (1280×720). Iconos de teléfono (180/192/512/maskable) y favicon: sin cambios (logo M).
- `publicar/llms.txt` y `publicar/sitemap.xml` actualizados.

## Pendientes conocidos (no resueltos todavía)
- TidyCal (actualizado 2026-11-01 por Claude con permiso de Milton): 10 min → título "Conversación de 10 minutos con Milton Dávila" + descripción general; 20 min → duración 20 y encabezado corregido; 60 min → título "Sesión de estrategia de 60 minutos con Milton Dávila" + descripción general. Se conservaron los "Detalles importantes" (Zoom, WhatsApp). No se tocaron otros tipos de reserva (Co Sponsorship, Consultoría de IA, Seguros, Primera Cita, Configuración Total), que siguen visibles en tidycal.com/miltondavila.
- Datos por confirmar: "+3.000", "20+ años / Desde 1997", reseñas 5,0 / 249, enlace de calendario con pago, blog.miltondavila.com activo.

## Proyectos ejecutados (2026-12-06)
- Sección al final de home, Sobre mí, HUB, Clases Zoom y Programa de posicionamiento, generada por `assets/proyectos.js` (lista única `PROYECTOS`; si está vacía no se muestra). Pop-up con resumen y botón «Conversar con Milton» que abre el kit de contacto con el nombre del proyecto en el mensaje.
- Milton decidió dejar **9 tarjetas** en esta sección (excepción a la regla de máx. 6): Rafael Zuzolo, Seguros de Salud y Vida, Wheel Deco, Dilcia Pankonin, MiltonDavila.com, El HUB, SEO Total Artículos, SEO Total Redes y Blog AI.
- Dilcia: la tarjeta usa la OG del sitio nuevo. Desde 2026-12-10 (dominio cambiado, pedido de Milton) lleva enlace a https://propiedades-usa.com/.
- SEO Total Artículos / Redes no tienen enlace (sistemas internos del HUB).
- Imágenes: las tarjetas y el pop-up usan la imagen OG de cada sitio (completa, sin recortes). Decisión de Milton: no usar capturas del panel (800 px, borrosas). SEO Total Artículos, SEO Total Redes y Blog AI no tienen OG propia: portadas SVG diseñadas (1200×630, estilo de las OG de miltondavila.com) en `assets/proyectos/*.svg`.
- Se quitó la sección de cierre «Cuéntame qué está frenando tu negocio» (repetía el formulario «¿Qué necesitas resolver?»). Decisión de Milton.

## Orden de las secciones del home (2026-12-06, pedido de Milton: ordenar según la comunicación con la necesidad del futuro cliente)
Orden anterior: Hero · ¿Qué necesitas resolver? · Necesidades · Pausa · Rubros · Escenario · Proceso · HUB · Sesiones (+cifras) · Opiniones · Preguntas frecuentes · (Proyectos al final).
**Orden nuevo:** 1 Hero (promesa) · 2 ¿Qué necesitas resolver? (contacto rápido) · 3 Necesidades (identifica su problema) · 4 Pausa «Hoy mismo alguien está buscando lo que tú vendes» · 5 Rubros (¿es para mi sector?) · 6 Del problema a la solución (cómo trabajamos) · 7 **Proyectos ejecutados** (prueba por casos; se inserta tras el proceso) · 8 Cifras + Opiniones (prueba de clientes) · 9 Escenario (autoridad) · 10 El HUB · 11 Preguntas frecuentes (objeciones) · 12 **Sesiones privadas** (cierre: agendar).
Por qué: el visitante primero se reconoce (problema, sector), luego entiende cómo se trabaja, luego ve pruebas (casos y opiniones) y recién después se le pide agendar; las preguntas frecuentes resuelven dudas justo antes del cierre. Antes, el cierre quedaba en medio de la página y la página terminaba en preguntas y proyectos, sin una acción final.
Se respeta: «Conoce mi HUB» antes de Sesiones privadas; la barra «¿Qué necesitas resolver?» pegada a Necesidades (mismo fondo, sin línea). Fondos alternados: el HUB pasó a fondo claro (--soft) para no quedar pegado a otra sección blanca. Enlaces del pie reordenados (Necesidades, Soluciones, Opiniones, Sesiones privadas, Blog, Quién está detrás). El verificador comprueba este orden.
Confirmado por Milton (2026-12-06): las cifras «+3.000» y «20+ años» están bien.

## Menú superior (2026-12-06, pedido de Milton: agregar la landing del HUB y reordenar)
- Orden nuevo en las 5 páginas (y en el menú del celular, que se arma desde el mismo `<nav>`): **Soluciones · El HUB (/hub) · Clases · Sesiones · Blog · Quién está detrás** + botón Hablemos.
- Criterio: primero lo que ofrece (soluciones, HUB), luego cómo trabajar con Milton (clases, sesiones), al final contenido y confianza (blog, quién está detrás).
- En /hub, «El HUB» lleva `aria-current="page"`.

- 2026-12-10: SEO Total Artículos usa la imagen oficial que mandó Milton (`assets/proyectos/seo-total-articulos.webp`, 1200×676) en lugar de la portada SVG diseñada.
- 2026-12-10: SEO Total Redes y Blog AI también usan las imágenes oficiales de Milton (`seo-total-redes.webp`, `blog-ai.webp`); ya no queda ninguna portada SVG.

## Mensaje del home para personas e IA (2026-12-10, Milton: «resuélvelo, te doy libertad»)
Diagnóstico: el titular no decía qué es ni para quién; se ofrecían 10 cosas sin un eje; no aparecía «español» y «Miami» solo 1 vez; «+3.000 agentes» confundía; ~18 botones con verbos distintos; FAQ mezclaba voces.
Cambios aprobados:
- **Título:** «Milton Dávila | Tecnología e IA para negocios, en español · Miami». **Descripción:** «Páginas web, posicionamiento en Google y ChatGPT, automatización y agentes de IA para negocios hispanos. Milton Dávila, Miami. En español; 10 minutos sin costo.» (también OG, Twitter y WebPage).
- **Portada:** etiqueta «Tecnología e IA · Miami · En español»; H1 «Tu equipo de tecnología e IA, **en español.**»; párrafo «Soy Milton Dávila. Desde Miami ayudo a negocios y profesionales hispanos con lo que necesiten de tecnología: tu página web, aparecer en Google y en ChatGPT, atender a tus clientes a tiempo y automatizar el trabajo con inteligencia artificial.» Se mantiene «Empezamos con una conversación de 10 minutos, sin costo.» (La imagen OG todavía lleva el titular anterior; su alt la describe tal cual.)
- **Lo que hago** (antes «¿Qué está frenando tu negocio?»): «Lo que necesites de tecnología, lo resuelvo.» + 3 tarjetas: Que te encuentren · Atender y automatizar · IA a tu medida (textos en el HTML).
- **Acción principal única:** «Agenda 10 minutos sin costo» (TidyCal 10 min, ventana flotante) en portada, tarjetas, pausa y los 6 rubros. Se mantienen: barra «Preparar mi mensaje», «Hablemos» del menú/flotante, «Agendar» de las sesiones, botones de proyectos e «Invitar a Milton a un evento».
- **Cifras:** «+3.000 clientes: negocios y profesionales» (Milton: «son clientes»).
- **HUB:** «Las aplicaciones que construí para mis clientes, en un solo lugar y en español. Te conectas con tu cuenta y las usas sin saber de tecnología.»
- **FAQ:** 13 preguntas, todas en tercera persona (citable por IA). Nuevas: «¿Quién puede ayudarme a aparecer en ChatGPT y en Google en Miami?» (enlaza el Programa de Posicionamiento, sin precio), «¿Hay un consultor de inteligencia artificial que hable español?», «¿Milton Dávila hace páginas web?». Schema FAQPage regenerado desde el HTML.
- **Schema:** jobTitle «Consultor de tecnología e inteligencia artificial»; descripciones de Person y ProfessionalService con «en español», «hispanos», páginas web y Miami-Dade. **llms.txt** con el mismo resumen.
- Inglés: H1 «Your technology and AI team, for Hispanic businesses.»
Pendiente sugerido (fuera del sitio): que LinkedIn, Instagram, YouTube y la ficha de Google usen la misma frase; regenerar la imagen OG con el titular nuevo.

## Posicionamiento: especialista en IA que empieza por «que te encuentren» (2026-12-10, aprobado por Milton: «Publícalo»)
Milton: el mensaje anterior lo hacía ver como «todero». Decisión: identidad = IA aplicada (A); primera recomendación = que te encuentren en Google y la IA (B), con educación sobre redes sociales.
- Título: «Milton Dávila | Consultor de IA para negocios, en español · Miami». Descripción: «Inteligencia artificial para negocios hispanos: que te encuentren en Google y ChatGPT, atender a tus clientes y automatizar el trabajo. Miami, en español.»
- Portada: «Consultor de IA · Miami · En español» / H1 «Llevo la inteligencia artificial a tu negocio.» / «Implementación de IA para negocios hispanos, desde Miami y en español. Lo primero es lo que más dinero te deja: que tus clientes te encuentren.»
- Sección (id necesidades): «IA aplicada a tu negocio» / «Tres resultados con inteligencia artificial.» / tarjetas «01 · Por aquí empezamos — Que te encuentren», «Que tus clientes sean atendidos», «Que el trabajo se haga solo».
- Pausa: «Las redes te dan likes. Google y la IA te dan clientes.» + «Cuando alguien necesita lo que vendes, no lo busca en Instagram: se lo pregunta a Google o a ChatGPT. ¿Te va a nombrar a ti?»
- FAQ 14 (nueva: «¿Basta con publicar en redes sociales para conseguir clientes?»). jobTitle «Consultor de inteligencia artificial para negocios». llms.txt alineado.
- Reemplaza el enfoque «Tu equipo de tecnología e IA, en español» / «Lo que necesites de tecnología, lo resuelvo» de esta misma mañana.
- 2026-12-10 (Milton: «si crees que sumará hazlo»): la sección del escenario pasa a ser la puerta para quien quiere aprender IA: kicker «Aprende IA», H2 «Aprende a usar la IA conmigo.», texto «Clases en vivo y charlas para crear videos y contenido con inteligencia artificial y usar aplicaciones que te simplifican el trabajo.», botones «Ver las clases en Zoom» (/clases-zoom/) e «Invitar a Milton a un evento». FAQ 15: nueva «¿Milton Dávila enseña a usar la inteligencia artificial?» (enlaza las clases).

## Landing /roge-mentoria/ (2026-12-16, pedido de Milton)
- Mentoría de 10 minutos en Realty ONE Group Evolution, viernes 10:00 AM a 1:00 PM, 2822 NW 79th Ave, Miami, FL 33122.
- La dirección `miltondavila.com/roge-mentoria` está impresa en un código QR: no se cambia ni se borra.
- El botón va a https://tidycal.com/miltondavila/10-minutos-con-milton-davila
- Es solo para esa oficina: noindex, fuera del menú, del sitemap y de llms.
- Milton es el protagonista (su foto y su nombre en el titular); el logo de Realty ONE va como apoyo. Es una página de Milton, no de Realty ONE.

## Los botones vuelven a la caja de comunicación (2026-12-16, Milton: «Sí, restaura y publica»)
- Los 11 botones de la portada, las 3 tarjetas, la pausa y los 6 rubros abren otra vez la caja (WhatsApp, SMS, llamada o email), con sus textos y mensajes anteriores. Reemplaza la «acción principal única» del 2026-12-10.
- La agenda queda en las sesiones (10, 20 y 60 minutos).
- No cambiar el destino de estos botones sin preguntarle a Milton de forma explícita.
