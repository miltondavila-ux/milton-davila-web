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
     imagen     ruta de la imagen (opcional)
     alt        descripción de la imagen
     enlace     URL del proyecto en vivo (opcional)  */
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
      id: 'propiedades-usa', imagen: '/assets/proyectos/propiedades-usa.webp', alt: 'Captura de la portada de propiedades-usa.com', titulo: 'Dilcia Pankonin · Propiedades USA', categoria: 'Bienes raíces · Sur de la Florida',
      resumen: 'Un portal inmobiliario con búsqueda de propiedades, nuevos desarrollos y contacto directo para compradores e inversionistas.',
      detalle: [
        'El sitio de Dilcia Pankonin, de United Realty Group, reúne condominios, casas, ingresos residenciales, comercial y oportunidades de negocio del sur de la Florida, con búsqueda rápida y avanzada.',
        'Presenta las razones para comprar en la zona, los desarrollos nuevos más importantes de Miami y una invitación cálida a quienes se mudan, se retiran o quieren invertir.'
      ],
      resultados: ['Búsqueda de propiedades integrada', 'Desarrollos nuevos destacados', 'Contacto directo con la agente'],
      enlace: 'https://propiedades-usa.com/'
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
    }
  ];

  var tr = function (s) { return window.MDI18n ? window.MDI18n.t(s) : s; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };

  function mensaje(p) {
    return 'Hola Milton, vengo desde tu sección de proyectos ejecutados. Vi el proyecto «' + p.titulo + '» y quiero conversar sobre algo parecido para mi negocio.';
  }

  function card(p, i) {
    return '<article class="card pj-card">' +
      (p.imagen ? '<img class="pj-img" decoding="async" loading="lazy" src="' + esc(p.imagen) + '" alt="' + esc(p.alt || p.titulo) + '">' : '') +
      '<div class="pj-body">' +
      (p.categoria ? '<span class="n">' + esc(p.categoria) + '</span>' : '') +
      '<h3>' + esc(p.titulo) + '</h3><p>' + esc(p.resumen) + '</p>' +
      '<button type="button" class="pj-open" data-pj="' + i + '" aria-haspopup="dialog">Ver proyecto <span aria-hidden="true">→</span></button>' +
      '</div></article>';
  }

  function build() {
    if (!PROYECTOS.length || document.getElementById('proyectos')) return;
    var host = document.querySelector('main') || document.body;
    var sec = document.createElement('section');
    sec.className = 'sec soft pj-sec'; sec.id = 'proyectos'; sec.setAttribute('aria-labelledby', 'pj-t');
    sec.innerHTML = '<div class="sh"><div class="head c"><p class="kick">Resultados reales</p>' +
      '<h2 id="pj-t">Proyectos <em>ejecutados.</em></h2>' +
      '<p>Una muestra de lo que ya construimos y pusimos a funcionar. Elige uno para ver el resumen.</p></div>' +
      '<div class="grid3 pj-grid">' + PROYECTOS.map(card).join('') + '</div></div>';
    host.appendChild(sec);

    var modal = document.createElement('div');
    modal.className = 'pj-modal'; modal.setAttribute('role', 'dialog'); modal.setAttribute('aria-modal', 'true'); modal.setAttribute('aria-labelledby', 'pj-mt'); modal.hidden = true;
    document.body.appendChild(modal);

    var last = null;
    function close() { modal.hidden = true; document.documentElement.classList.remove('pj-lock'); if (last) last.focus(); }
    function open(i, trigger) {
      var p = PROYECTOS[i]; if (!p) return;
      last = trigger;
      modal.innerHTML = '<div class="pj-box"><button type="button" class="pj-x" aria-label="Cerrar">&times;</button>' +
        (p.imagen ? '<img class="pj-mimg" src="' + esc(p.imagen) + '" alt="' + esc(p.alt || p.titulo) + '">' : '') +
        '<div class="pj-mbody">' + (p.categoria ? '<p class="kick">' + esc(p.categoria) + '</p>' : '') +
        '<h3 id="pj-mt">' + esc(p.titulo) + '</h3>' +
        (p.detalle || [p.resumen]).map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('') +
        (p.resultados && p.resultados.length ? '<ul>' + p.resultados.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' : '') +
        '<div class="pj-acts"><button type="button" class="btn pj-talk">Conversar con Milton <span aria-hidden="true">→</span></button>' +
        (p.enlace ? '<a class="pj-live" href="' + esc(p.enlace) + '" target="_blank" rel="noopener noreferrer" data-no-qr>Ver el proyecto en vivo ↗</a>' : '') +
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
    modal.addEventListener('click', function (e) { if (e.target === modal || (e.target.classList && e.target.classList.contains('pj-x'))) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.hidden) close(); });

    if (window.MDI18n) window.MDI18n.scan(sec);
  }

  window.MDProyectos = { list: PROYECTOS, build: build };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
