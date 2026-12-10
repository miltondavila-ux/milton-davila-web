/* Sección «Proyectos ejecutados»: tarjetas + ventana emergente con el resumen y botón para conversar con Milton.
   Se inserta sola al final de cada página (antes del pie). Requiere assets/proyectos.css.
   Para AGREGAR un proyecto: añade un objeto a la lista PROYECTOS (un solo lugar, vale para todo el sitio).
   Si la lista está vacía, la sección no se muestra.

   Campos de cada proyecto:
     id         texto corto sin espacios (ej. 'inmobiliaria-miami')
     titulo     nombre del proyecto
     categoria  etiqueta pequeña sobre el título (ej. 'Sitio web y SEO')
     resumen    1–2 frases para la tarjeta
     detalle    párrafo(s) del resumen en la ventana (array de textos)
     resultados lista corta de logros (array de textos; opcional)
     imagen     ruta de la imagen (opcional); ajuste: 'contain' para imágenes con transparencia
     lema       frase que explica qué hace el proyecto (portada de la tarjeta); fondo / acento: colores
     marca      sin imagen: texto del panel de marca que ocupa su lugar (opcional)
     alt        descripción de la imagen
     enlace     URL del proyecto (opcional): botón «Ver el proyecto» en el pop-up, abre en pestaña aparte; enlaceTexto cambia el texto del botón; enlaceCard, el del enlace de la tarjeta  */
(function () {
  var PROYECTOS = [
    {
      id: 'rafael-zuzolo', imagen: '/assets/proyectos/rafael-zuzolo.webp', alt: 'Captura de la portada de rafaelzuzolo.com', titulo: 'Rafael Zuzolo', categoria: 'Bienes raíces · Miami',
      resumen: 'Un sitio que le habla a cada tipo de cliente según su situación: comprar, invertir, vender o rentar.',
      detalle: [
        'Rafael es Broker Associate en Miami desde 2012 y su sitio no es un catálogo de propiedades: empieza preguntando «¿cuál es tu situación hoy?» y lleva a cada persona por el camino que le corresponde.',
        'Cuatro entradas claras (primera propiedad, inversión, vender o rentar y alquiler), mensajes centrados en decidir bien y no solo en listar, preguntas frecuentes que resuelven las dudas antes de la primera llamada y un botón constante para agendar una cita.'
      ],
      resultados: ['Cada visitante se identifica con su caso en segundos', 'Mensaje de confianza y criterio, no de lista de precios', 'Agenda directa con el broker desde cualquier sección'],
      enlace: 'https://www.rafaelzuzolo.com/'
    },
    {
      id: 'seguros-salud-vida', imagen: '/assets/proyectos/seguros-salud-vida.webp', alt: 'Captura de la portada de segurosdesaludyvida.com', titulo: 'Seguros de Salud y Vida', categoria: 'Seguros · Florida',
      resumen: 'Un sitio en español que convierte un tema difícil, los seguros, en pasos simples y en conversaciones por WhatsApp.',
      detalle: [
        'Lorena Álvarez atiende familias hispanas en Florida. El sitio parte de la situación real de la persona (cambio de familia, trabajo por cuenta propia, pérdida de cobertura, dudas migratorias) y no de un listado de productos.',
        'Incluye guías claras sobre deducibles, copagos y costos, todas las líneas de seguros (salud, vida, Medicare, empresas, dental, visión y más), reseñas reales de Google y un código QR para hablar con Lorena por WhatsApp en un toque.'
      ],
      resultados: ['Lenguaje claro y sin presiones, en español', 'Reseñas de Google visibles: 5,0 con 11 reseñas', 'Contacto inmediato por QR y WhatsApp'],
      enlace: 'https://www.segurosdesaludyvida.com/'
    },
    {
      id: 'wheel-deco', imagen: '/assets/proyectos/wheel-deco.webp', alt: 'Captura de la portada de wheeldeco-plus.com', titulo: 'Wheel Deco', categoria: 'Negocio local · Miami',
      resumen: 'De un taller familiar con décadas de historia a un catálogo en línea que atiende preguntas por SMS y WhatsApp.',
      detalle: [
        'Wheel Deco lleva desde 1996 en el sur de la Florida vendiendo accesorios para camionetas con instalación profesional. Su sitio presenta las cuatro colecciones principales, explica el servicio de instalación y deja claro dónde está el local, el horario y cómo llegar.',
        'En la portada, una barra de pregunta permite escribir qué busca el cliente y enviarlo por SMS o WhatsApp al equipo, sin formularios ni esperas.'
      ],
      resultados: ['Catálogo ordenado en cuatro colecciones', 'Pregunta directa por SMS o WhatsApp', 'Ubicación, horario y teléfono a la vista'],
      enlace: 'https://wheeldeco-plus.com/'
    },
    {
      id: 'propiedades-usa', enlace: 'https://propiedades-usa.com/', imagen: '/assets/proyectos/propiedades-usa.webp', alt: 'Captura de la portada del sitio de Dilcia Pankonin', titulo: 'Dilcia Pankonin', categoria: 'Bienes raíces · Florida y Honduras',
      resumen: 'Un sitio corporativo que conecta a quienes compran, venden o invierten en Estados Unidos con quienes quieren volver a su país.',
      detalle: [
        'Dilcia es agente en Florida desde 2007 y trabaja con RE/MAX Concierge Realty. Su sitio no es un listado de propiedades: pregunta «¿en qué podemos ayudarte?» y lleva a cada persona por su camino: vender en Estados Unidos, regresar a su país, comprar o invertir.',
        'Diseño moderno con los colores de su marca, español e inglés, preguntas frecuentes de quienes compran desde otro país y un contacto en un paso por WhatsApp, SMS, correo o llamada.'
      ],
      resultados: ['Cuatro caminos claros según lo que necesita el cliente', 'Pensado para clientes en Estados Unidos y Centroamérica', 'Contacto en un paso, en español e inglés']
    },
    {
      id: 'milton-davila', imagen: '/assets/proyectos/milton-davila.webp', alt: 'Captura de la portada de miltondavila.com', titulo: 'MiltonDavila.com', categoria: 'Marca personal · Sistemas e IA',
      resumen: 'Mi propio sitio: habla de los problemas del negocio y lleva al visitante a una conversación en un solo paso.',
      detalle: [
        'Está construido con la misma idea que aplico a mis clientes: empezar por el problema que la persona quiere resolver, hablar en palabras simples y ofrecer un siguiente paso claro.',
        'Una barra de mensaje abre el contacto por QR en computadora o por botones en celular, hay agenda de sesiones, preguntas frecuentes preparadas para Google y para las respuestas de la inteligencia artificial, y todo carga rápido en cualquier dispositivo.'
      ],
      resultados: ['Contacto en un paso: WhatsApp, SMS, llamada o email', 'Pensado para aparecer en Google y en la IA', 'Sin formularios: del interés a la conversación'],
      enlace: 'https://miltondavila.com/'
    },
    {
      id: 'el-hub', imagen: '/assets/proyectos/hub.webp', alt: 'El HUB: panel «Mis aplicaciones» en computadora y celular', titulo: 'El HUB', categoria: 'Plataforma de aplicaciones',
      resumen: 'Un solo lugar con las aplicaciones que construí para que una empresa se encuentre, publique y atienda mejor.',
      detalle: [
        'El HUB reúne en un panel las herramientas que le dan productividad y posicionamiento a una empresa, sin que el dueño tenga que saber de tecnología.',
        'Desde ahí se crean artículos que ayudan a aparecer en Google y en la IA, se automatizan las redes sociales y se crean agentes de IA que atienden a los clientes las 24 horas.'
      ],
      resultados: ['Todas las aplicaciones en un solo acceso', 'Hecho para dueños de negocio, no para técnicos', 'Atención al cliente que no se detiene fuera de horario'],
      enlace: '/hub/'
    },
    {
      id: 'seo-total-articulos', enlace: '/hub/', enlaceTexto: 'Conocer el HUB', enlaceCard: 'Conocer el HUB', imagen: '/assets/proyectos/seo-total-articulos.webp', alt: 'Portada de SEO Total Artículos', titulo: 'SEO Total Artículos', categoria: 'Aplicación del HUB · Contenido',
      resumen: 'Crea artículos pensados para que tu negocio aparezca en Google, Bing y las respuestas de la inteligencia artificial.',
      detalle: [
        'Es el sistema que produce los artículos de una empresa con un objetivo claro: que tus posibles clientes te encuentren y confíen en ti antes de contratarte.',
        'Trabaja dentro del HUB y está pensado para el posicionamiento en buscadores y en las búsquedas con IA.'
      ],
      resultados: ['Más oportunidades de aparecer en Google y Bing', 'Presencia en las búsquedas con inteligencia artificial', 'Confianza del cliente antes del primer contacto']
    },
    {
      id: 'seo-total-redes', enlace: '/hub/', enlaceTexto: 'Conocer el HUB', enlaceCard: 'Conocer el HUB', imagen: '/assets/proyectos/seo-total-redes.webp', alt: 'Portada de SEO Total Redes', titulo: 'SEO Total Redes', categoria: 'Aplicación del HUB · Redes sociales',
      resumen: 'Automatiza tus redes sociales con el contenido que ya genera interés en buscadores.',
      detalle: [
        'Aprovecha el contenido que ya funciona en Google y Bing para publicarlo en tus redes y blogs, y mantener activa y coherente tu presencia digital.',
        'Es la aplicación del HUB que convierte un artículo en publicaciones, sin que tengas que repetir el trabajo a mano.'
      ],
      resultados: ['Redes activas sin trabajo manual repetido', 'Un mismo contenido, aprovechado en varios canales', 'Presencia digital más sólida']
    },
    {
      id: 'blog-ai', imagen: '/assets/proyectos/blog-ai.webp', alt: 'Portada de Blog AI', titulo: 'Blog AI', categoria: 'Aplicación del HUB · Blog',
      resumen: 'El motor del blog de miltondavila.com: artículos ordenados por categorías, listos para Google y para la IA.',
      detalle: [
        'Blog AI es la aplicación que da vida al blog de este sitio. Publica artículos con categorías, buscador y página propia para cada tema, escritos para responder lo que los clientes preguntan.',
        'Hoy sostiene un blog con más de 20 artículos sobre automatización, aplicaciones a la medida, marketing digital y análisis de datos.'
      ],
      resultados: ['Artículos organizados por categorías y con buscador', 'Contenido pensado para posicionar en Google y en la IA', 'Funcionando hoy en blog.miltondavila.com'],
      enlace: 'https://blog.miltondavila.com/'
    }
  ];

  var tr = function (s, a) { return window.MDI18n ? window.MDI18n.t(s, a) : (a ? s.replace(/\{(\d+)\}/g, function (_, i) { return a[+i]; }) : s); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };

  function mensaje(p) {
    return tr('Hola Milton, vengo desde tu sección de proyectos ejecutados. Vi el proyecto «') + p.titulo + tr('» y quiero conversar sobre algo parecido para mi negocio.');
  }

  function card(p, i) {
    return '<article class="card pj-card">' +
      (p.lema ? '<div class="pj-cover" style="--bg:' + esc(p.fondo || '#071a49') + ';--ac:' + esc(p.acento || '#ff6a13') + '"><strong class="pj-lema">' + esc(p.lema) + '</strong>' +
          (p.imagen ? '<img class="pj-shot' + (p.ajuste === 'contain' ? ' fit' : '') + '" decoding="async" loading="lazy" src="' + esc(p.imagen) + '" alt="' + esc(p.alt || p.titulo) + '">' : '') + '</div>'
        : p.imagen ? '<img class="pj-img' + (p.ajuste === 'contain' ? ' fit' : '') + '" decoding="async" loading="lazy" src="' + esc(p.imagen) + '" alt="' + esc(p.alt || p.titulo) + '">'
        : p.marca ? '<div class="pj-img pj-ph" aria-hidden="true"><span>' + esc(p.marca) + '</span></div>' : '') +
      '<div class="pj-body">' +
      (p.categoria ? '<span class="n">' + esc(p.categoria) + '</span>' : '') +
      '<h3>' + esc(p.titulo) + '</h3><p>' + esc(p.resumen) + '</p>' +
      '<div class="pj-links"><button type="button" class="pj-open" data-pj="' + i + '" aria-haspopup="dialog">Ver proyecto <span aria-hidden="true">→</span></button>' +
      (p.enlace ? '<a class="pj-site" href="' + esc(p.enlace) + '" target="_blank" rel="noopener noreferrer" data-no-qr>' + esc(p.enlaceCard || 'Visitar sitio') + ' <span aria-hidden="true">↗</span></a>' : '') +
      '</div>' +
      '<div class="pj-texto" hidden>' + (p.detalle || []).concat(p.resultados || []).map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('') + '</div>' +
      '</div></article>';
  }

  function build() {
    var estatico = document.querySelector('#proyectos[data-estatico]');   // copia en HTML que deja el armado para buscadores e IA
    if (estatico) estatico.remove();
    if (!PROYECTOS.length || document.getElementById('proyectos')) return;
    var host = document.querySelector('main') || document.body;
    var sec = document.createElement('section');
    sec.className = 'sec soft pj-sec'; sec.id = 'proyectos'; sec.setAttribute('aria-labelledby', 'pj-t');
    sec.innerHTML = '<div class="sh"><div class="head c"><p class="kick">Resultados reales</p>' +
      '<h2 id="pj-t">Proyectos <em>ejecutados.</em></h2>' +
      '<p>Una muestra de lo que ya construimos y pusimos a funcionar. Elige uno para ver el resumen.</p></div>' +
      '<div class="grid3 pj-grid">' + PROYECTOS.map(card).join('') + '</div></div>';
    var anchor = document.getElementById('proceso');   // home: va después de «Del problema a la solución»
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(sec, anchor.nextSibling); else host.appendChild(sec);

    var modal = document.createElement('div');
    modal.className = 'pj-modal'; modal.setAttribute('role', 'dialog'); modal.setAttribute('aria-modal', 'true'); modal.setAttribute('aria-labelledby', 'pj-mt'); modal.hidden = true;
    document.body.appendChild(modal);

    var last = null, cur = 0;
    function close() { modal.hidden = true; document.documentElement.classList.remove('pj-lock'); if (last) last.focus(); }
    function open(i, trigger) {
      var n = PROYECTOS.length; i = (i + n) % n;
      var p = PROYECTOS[i]; cur = i;
      if (trigger) last = trigger;
      var multi = n > 1;
      modal.innerHTML = '<div class="pj-box"><button type="button" class="pj-x" aria-label="Cerrar">&times;</button>' +
        '<div class="pj-mmedia">' +
          (p.imagen ? '<img class="pj-mimg' + (p.ajuste === 'contain' ? ' fit' : '') + '" src="' + esc(p.imagen) + '" alt="' + esc(p.alt || p.titulo) + '">' : '') +
          (multi ? '<div class="pj-nav"><button type="button" class="pj-prev" aria-label="Proyecto anterior">←</button><span aria-live="polite">' + tr('{0} de {1}', [i + 1, n]) + '</span><button type="button" class="pj-next" aria-label="Proyecto siguiente">→</button></div>' : '') +
        '</div>' +
        '<div class="pj-mcol"><div class="pj-mscroll">' + (p.categoria ? '<p class="kick">' + esc(p.categoria) + '</p>' : '') +
          '<h3 id="pj-mt">' + esc(p.titulo) + '</h3>' +
          (p.detalle || [p.resumen]).map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('') +
          (p.resultados && p.resultados.length ? '<ul class="pj-res">' + p.resultados.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' : '') +
        '</div>' +
        '<div class="pj-acts"><button type="button" class="btn pj-talk">Conversar con Milton <span aria-hidden="true">→</span></button>' +
        (p.enlace ? '<a class="btn pj-view" href="' + esc(p.enlace) + '" target="_blank" rel="noopener noreferrer" data-no-qr>' + esc(p.enlaceTexto || 'Ver el proyecto') + ' <span aria-hidden="true">↗</span></a>' : '') +
        '</div></div></div>';
      if (window.MDI18n) window.MDI18n.scan(modal);
      modal.hidden = false; document.documentElement.classList.add('pj-lock');
      modal.querySelector('.pj-x').focus();
      modal.querySelector('.pj-talk').onclick = function () {
        var msg = mensaje(p);
        close();
        if (window.ContactKit) window.ContactKit.open(null, msg);
        else location.href = 'https://wa.me/13052062675?text=' + encodeURIComponent(msg);
      };
    }

    sec.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('.pj-open');
      if (b) open(+b.getAttribute('data-pj'), b);
    });
    modal.addEventListener('click', function (e) {
      var t = e.target, c = t.classList;
      if (t === modal || (c && c.contains('pj-x'))) close();
      else if (c && c.contains('pj-prev')) { open(cur - 1); modal.querySelector('.pj-prev').focus(); }
      else if (c && c.contains('pj-next')) { open(cur + 1); modal.querySelector('.pj-next').focus(); }
    });
    document.addEventListener('keydown', function (e) {
      if (modal.hidden) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') open(cur - 1);
      else if (e.key === 'ArrowRight') open(cur + 1);
    });

    if (window.MDI18n) window.MDI18n.scan(sec);
  }

  window.MDProyectos = { list: PROYECTOS, build: build };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
