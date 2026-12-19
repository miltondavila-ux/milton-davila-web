#!/usr/bin/env python3
"""Arma la carpeta lista para publicar a partir de milton-v3.html y about-v3.html.
Solo copia los archivos que el sitio usa (no sube docs/, respaldos/ ni fotos sin usar).
Uso (desde la raíz del proyecto):   python3 publicar/armar-sitio.py <carpeta-destino>
Requiere Node.js (npx) para minificar el CSS y el JS del kit de contacto.
"""
import html, json, os, re, shutil, subprocess, sys
from html.parser import HTMLParser

R = os.getcwd()
# Los perfiles sociales (persona / negocio) salen de publicar/perfiles.json: si las páginas no coinciden, no se arma el sitio.
if subprocess.run([sys.executable, "publicar/verificar-perfiles.py"], cwd=R).returncode != 0:
    sys.exit("Perfiles incoherentes: corrige milton-v3.html y about-v3.html según publicar/perfiles.json")
D = os.path.abspath(sys.argv[1])
if os.path.exists(D):
    shutil.rmtree(D)
os.makedirs(D + "/assets")


def sh(cmd):
    subprocess.run(cmd, shell=True, check=True, cwd=R)


def convertir(src, dst):
    s = open(src, encoding="utf-8").read()
    s = s.replace('href="milton-v3.html', 'href="/').replace('href="about-v3.html', 'href="about.html')
    s = s.replace("assets/manifest-v3.webmanifest", "manifest.webmanifest")
    open(dst, "w", encoding="utf-8").write(s)


convertir("milton-v3.html", D + "/index.html")
convertir("about-v3.html", D + "/about.html")
# Landings en subcarpeta: archivo de origen -> carpeta (rutas absolutas porque viven en una subcarpeta)
LANDINGS = [("hub.html", "hub"), ("programa-de-posicionamiento.html", "programa-de-posicionamiento"), ("clases-zoom.html", "clases-zoom")]
# Instagram: aquí solo va la plantilla; publicar/instagram.py crea instagram/index.html con las publicaciones
PAGINAS = [(origen, f"{c}/index.html") for origen, c in LANDINGS] + [("instagram.html", "instagram/plantilla.html"), ("roge-mentoria.html", "roge-mentoria/index.html")]
for origen_html, salida in PAGINAS:
    os.makedirs(os.path.dirname(f"{D}/{salida}"), exist_ok=True)
    h = open(origen_html, encoding="utf-8").read()
    h = re.sub(r'(?<=["\s,])assets/', '/assets/', h)  # href, src, srcset, imagesrcset
    h = h.replace('href="about.html"', 'href="/about.html"').replace('href="privacy.html"', 'href="/privacy.html"').replace('href="terms.html"', 'href="/terms.html"')
    h = h.replace('<link rel="stylesheet" href="/assets/milton-v3.css">', '<link rel="stylesheet" href="/assets/site.min.css">')
    h = h.replace('\n<link rel="stylesheet" href="/assets/contact-widget.css">', '').replace("/assets/contact-widget-v3.js", "/assets/contact-widget.min.js")
    open(f"{D}/{salida}", "w", encoding="utf-8").write(h)
for origen, destino in [("publicar/robots.txt", "robots.txt"), ("publicar/sitemap.xml", "sitemap.xml"),
                        ("publicar/llms.txt", "llms.txt"), ("publicar/404.html", "404.html"),
                        ("assets/icons/favicon.ico", "favicon.ico"),
                        ("assets/icons/apple-touch-icon.png", "apple-touch-icon.png"),
                        ("assets/icons/apple-touch-icon.png", "apple-touch-icon-precomposed.png")]:
    shutil.copy(origen, D + "/" + destino)

manifest = open("assets/manifest-v3.webmanifest", encoding="utf-8").read()
manifest = manifest.replace('"icons/', '"assets/icons/').replace('"screenshots/', '"assets/screenshots/')
open(D + "/manifest.webmanifest", "w", encoding="utf-8").write(manifest)

# CSS y JS del kit de contacto, minificados
sh(f'npx -y clean-css-cli -o "{D}/assets/site.min.css" assets/milton-v3.css assets/contact-widget.css assets/ask-section.css')
sh(f'npx -y terser assets/contact-widget-v3.js --compress --mangle -o "{D}/assets/contact-widget.min.js"')
for f in ("index.html", "about.html"):
    p = f"{D}/{f}"
    s = open(p, encoding="utf-8").read()
    s = re.sub(r'<link rel="stylesheet" href="assets/milton-v3.css">\s*<link rel="stylesheet" href="assets/contact-widget.css">(\s*<link rel="stylesheet" href="assets/proyectos.css">)?\s*<link rel="stylesheet" href="assets/ask-section.css">',
               lambda m: '<link rel="stylesheet" href="assets/site.min.css">' + ('\n<link rel="stylesheet" href="assets/proyectos.css">' if m.group(1) else ''), s)
    s = s.replace("assets/contact-widget-v3.js", "assets/contact-widget.min.js")
    open(p, "w", encoding="utf-8").write(s)

# «Proyectos ejecutados» escritos en el HTML del inicio: se generan desde assets/proyectos.js (única fuente)
js = ("const s=require('fs').readFileSync('assets/proyectos.js','utf8');const a=s.indexOf('var PROYECTOS = ')+16;"
      "console.log(JSON.stringify(new Function('return '+s.slice(a,s.indexOf('\\n  ];',a)+4).replace(/;$/,''))()))")
proyectos = json.loads(subprocess.check_output(["node", "-e", js], text=True))
e = html.escape
tarjetas = "".join(
    f'<article class="card"><h3>{e(p["titulo"])}</h3><p>{e(p.get("categoria", ""))}</p><p>{e(p["resumen"])}</p>'
    + "".join(f"<p>{e(t)}</p>" for t in p.get("detalle", []) + p.get("resultados", []))
    + (f'<img src="{e(p["imagen"])}" alt="{e(p.get("alt") or p["titulo"])}" loading="lazy" style="max-width:100%;height:auto">' if p.get("imagen") else "")
    + (f'<p><a href="{e(p["enlace"])}">{e(p["titulo"])}</a></p>' if p.get("enlace") else "") + "</article>" for p in proyectos)
estatico = ('<section class="sec soft" id="proyectos" data-estatico><div class="sh"><div class="head c"><p class="kick">Resultados reales</p>'
            f'<h2>Proyectos <em>ejecutados.</em></h2></div><div class="grid3">{tarjetas}</div></div></section>\n')
s = open(D + "/index.html", encoding="utf-8").read()
s, n = re.subn(r'(<section[^>]*id="proceso".*?</section>\n)', lambda m: m.group(1) + estatico, s, count=1, flags=re.S)
assert n == 1, "no se encontró la sección #proceso"
SITIO = "https://miltondavila.com"
absoluta = lambda u: SITIO + u if u.startswith("/") else u
lista = {"@type": "ItemList", "@id": SITIO + "/#lista-proyectos", "name": "Proyectos ejecutados por Milton Dávila",
         "itemListElement": [{"@type": "ListItem", "position": i, "item": {
             "@type": "CreativeWork", "name": p["titulo"], "description": p["resumen"], "creator": {"@id": SITIO + "/#milton"},
             **({"url": absoluta(p["enlace"])} if p.get("enlace") else {}),
             **({"image": absoluta(p["imagen"])} if p.get("imagen") else {})}} for i, p in enumerate(proyectos, 1)]}
s, n = re.subn(r'("@graph"\s*:\s*\[)', lambda m: m.group(1) + json.dumps(lista, ensure_ascii=False) + ",", s, count=1)
assert n == 1, "no se encontró el schema del inicio"
open(D + "/index.html", "w", encoding="utf-8").write(s)

# llms-full.txt: el texto completo de las páginas, para asistentes de IA (se regenera en cada armado)
class Texto(HTMLParser):
    def __init__(self):
        super().__init__()
        self.out, self.off, self.on = [], 0, False
    def handle_starttag(self, t, a):
        if t == "main": self.on = True
        if t in ("script", "style", "svg", "form", "button"): self.off += 1
        if t in ("h1", "h2", "h3"): self.out.append("\n\n" + "#" * (int(t[1]) + 1) + " ")
        elif t in ("p", "li", "summary", "blockquote", "footer"): self.out.append("\n")
    def handle_endtag(self, t):
        if t == "main": self.on = False
        if t in ("script", "style", "svg", "form", "button"): self.off -= 1
    def handle_data(self, d):
        if self.on and not self.off: self.out.append(re.sub(r"\s+", " ", d))
completo = ["# Milton Dávila: contenido completo del sitio\n"]
for archivo in ["index.html", "about.html", *[c + "/index.html" for _, c in LANDINGS]]:
    h = open(f"{D}/{archivo}", encoding="utf-8").read()
    t = Texto()
    t.feed(h)
    url = re.search(r'rel="canonical" href="([^"]+)"', h).group(1)
    titulo = re.search(r"<title>(.*?)</title>", h).group(1)
    cuerpo = re.sub(r"\n[ \t]+", "\n", "".join(t.out))
    completo.append(f"\n---\n\n# {html.unescape(titulo)}\n{url}\n" + re.sub(r"\n{3,}", "\n\n", cuerpo))
open(D + "/llms-full.txt", "w", encoding="utf-8").write("".join(completo))
shutil.copy("publicar/indexnow.txt", D + "/" + open("publicar/indexnow.txt").read().strip() + ".txt")

# Páginas legales (enlazadas desde el pie de todas las páginas)
LEGALES = ["privacy.html", "terms.html"]
for f in LEGALES:
    shutil.copy(f, D + "/" + f)

# Copiar solo lo que se usa
refs = set()
fuentes = [D + "/instagram/plantilla.html", D + "/roge-mentoria/index.html", D + "/index.html", D + "/about.html", *[D + "/" + c + "/index.html" for _, c in LANDINGS], D + "/manifest.webmanifest", D + "/assets/site.min.css", *[D + "/" + f for f in LEGALES],
           D + "/assets/contact-widget.min.js", "assets/agenda-modal.js", "assets/menu-v3.js", "assets/i18n.js", "assets/proyectos.js"]
for p in fuentes:
    t = open(p, encoding="utf-8").read()
    refs |= set(re.findall(r"assets/[A-Za-z0-9_\-./]+\.(?:webp|png|jpg|jpeg|svg|ico|ics|woff2|json|js|css|webmanifest)", t))
for css in ("assets/milton-v2.css", "assets/milton-v3.css", "assets/contact-widget.css", "assets/ask-section.css"):
    t = open(css, encoding="utf-8").read()
    for u in re.findall(r'url\(["\']?([^)"\']+)', t):
        if not u.startswith(("data:", "http")):
            refs.add(os.path.normpath(os.path.join(os.path.dirname(css), u)))
refs |= {"assets/qrcode.min.js", "assets/agenda-modal.js", "assets/menu-v3.js",
         "assets/screenshots/home-movil.png", "assets/screenshots/home-escritorio.png"}
faltan = []
for r in sorted(refs):
    r = r.split("?")[0]
    if r in ("assets/site.min.css", "assets/contact-widget.min.js") or r.startswith("assets/manifest"):
        continue
    if os.path.exists(r):
        os.makedirs(os.path.dirname(f"{D}/{r}"), exist_ok=True)
        shutil.copy(r, f"{D}/{r}")
    else:
        faltan.append(r)
print("archivos:", sum(len(f) for _, _, f in os.walk(D)), "| faltantes:", faltan)
sys.exit(1 if faltan else 0)
