#!/usr/bin/env python3
"""Llena la página /instagram/ con las publicaciones de @soymiltondavila (API oficial de Instagram).

Uso:  IG_TOKEN=... python3 publicar/instagram.py <carpeta-del-sitio-publicado>
Para probar sin conexión:  python3 publicar/instagram.py <carpeta> --ejemplo publicaciones.json
Solo escribe dentro de <carpeta>/instagram/ (index.html e img/). La clave nunca se imprime ni se guarda.
"""
import datetime, html, json, os, re, sys, urllib.parse, urllib.request

MAXIMO = 24
SITIO = "https://miltondavila.com"
MESES = "enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre".split()


def pedir(url):
    try:
        with urllib.request.urlopen(url, timeout=30) as r:
            return r.read()
    except Exception as e:  # el mensaje no incluye la dirección porque lleva la clave
        sys.exit(f"No se pudo leer de Instagram ({type(e).__name__} {getattr(e, 'code', '')}). La página anterior se conserva.")


def publicaciones(token):
    q = urllib.parse.urlencode({"fields": "id,caption,media_type,media_url,thumbnail_url,permalink,timestamp",
                                "limit": MAXIMO, "access_token": token})
    return json.loads(pedir("https://graph.instagram.com/me/media?" + q))["data"]


def main():
    carpeta = os.path.join(sys.argv[1], "instagram")
    ejemplo = sys.argv[3] if len(sys.argv) > 3 and sys.argv[2] == "--ejemplo" else None
    if ejemplo:
        datos = json.load(open(ejemplo, encoding="utf-8"))
    else:
        datos = publicaciones(os.environ.get("IG_TOKEN") or sys.exit("Falta IG_TOKEN."))
    plantilla = open(os.path.join(carpeta, "plantilla.html"), encoding="utf-8").read()
    os.makedirs(os.path.join(carpeta, "img"), exist_ok=True)

    tarjetas, lista, usadas = [], [], set()
    for p in datos[:MAXIMO]:
        ident, enlace = str(p.get("id", "")), p.get("permalink", "")
        origen = p.get("thumbnail_url") if p.get("media_type") == "VIDEO" else p.get("media_url")
        if not (ident.isdigit() and enlace.startswith("https://www.instagram.com/") and origen):
            continue
        nombre = ident + ".jpg"
        destino = os.path.join(carpeta, "img", nombre)
        if not os.path.exists(destino):  # las direcciones de Instagram caducan: se guarda una copia propia
            host = urllib.parse.urlparse(origen).hostname or ""
            if not ejemplo and not (origen.startswith("https://") and host.endswith((".cdninstagram.com", ".fbcdn.net"))):
                continue
            contenido = open(origen, "rb").read() if ejemplo else pedir(origen)
            with open(destino, "wb") as f:
                f.write(contenido)
        usadas.add(nombre)
        texto = (p.get("caption") or "").strip()
        fecha = datetime.datetime.strptime(p["timestamp"][:10], "%Y-%m-%d").date()
        corto = re.sub(r"\s+", " ", texto)[:110] or "Publicación de Milton Dávila en Instagram"
        tarjetas.append(
            f'    <article class="ig-post"><a href="{html.escape(enlace)}" target="_blank" rel="noopener noreferrer">'
            f'<img src="/instagram/img/{nombre}" alt="{html.escape(corto)}" width="1080" height="1350" loading="lazy"></a>'
            f'<div><time datetime="{fecha}">{fecha.day} de {MESES[fecha.month - 1]} de {fecha.year}</time>'
            f'<p>{html.escape(texto)}</p><a href="{html.escape(enlace)}" target="_blank" rel="noopener noreferrer">'
            f'{"Ver el video" if p.get("media_type") == "VIDEO" else "Ver en Instagram"} →</a></div></article>')
        lista.append({"@type": "ListItem", "position": len(lista) + 1, "item": {
            "@type": "SocialMediaPosting", "url": enlace, "headline": corto, "articleBody": texto,
            "datePublished": p["timestamp"], "image": f"{SITIO}/instagram/img/{nombre}",
            "author": {"@id": SITIO + "/#milton"}}})
    if not tarjetas:
        sys.exit("Instagram no devolvió publicaciones. La página anterior se conserva.")

    url = SITIO + "/instagram/"
    grafo = {"@context": "https://schema.org", "@graph": [
        {"@type": "WebSite", "@id": SITIO + "/#web", "url": SITIO + "/", "name": "Milton Dávila", "inLanguage": "es"},
        {"@type": "Person", "@id": SITIO + "/#milton", "name": "Milton Dávila", "url": SITIO + "/",
         "sameAs": ["https://www.instagram.com/soymiltondavila"]},
        {"@type": "CollectionPage", "@id": url + "#pagina", "url": url, "name": "Milton Dávila en Instagram",
         "inLanguage": "es", "isPartOf": {"@id": SITIO + "/#web"}, "about": {"@id": SITIO + "/#milton"},
         "mainEntity": {"@type": "ItemList", "itemListElement": lista}}]}
    schema = json.dumps(grafo, ensure_ascii=False).replace("<", "\\u003c")
    pagina = plantilla.replace("<!--SCHEMA-->", f'<script type="application/ld+json">{schema}</script>')
    pagina = pagina.replace("<!--PUBLICACIONES-->", "\n".join(tarjetas))
    pagina = pagina.replace('<meta name="robots" content="noindex">', '<meta name="robots" content="index, follow, max-image-preview:large">')
    with open(os.path.join(carpeta, "index.html"), "w", encoding="utf-8") as f:
        f.write(pagina)
    for f in os.listdir(os.path.join(carpeta, "img")):  # quita imágenes de publicaciones que ya no se muestran
        if f not in usadas:
            os.remove(os.path.join(carpeta, "img", f))
    print(f"Página de Instagram actualizada con {len(tarjetas)} publicaciones.")


main()
