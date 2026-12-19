#!/usr/bin/env python3
"""Comprueba que los perfiles sociales del JSON-LD de milton-v3.html y about-v3.html coincidan con publicar/perfiles.json
y que ningún perfil esté en la persona y en el negocio a la vez. Sale con 1 si algo no coincide."""
import json, os, re, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
cfg = json.load(open(os.path.join(R, "publicar/perfiles.json"), encoding="utf-8"))
errores = []
if set(cfg["persona"]) & set(cfg["negocio"]):
    errores.append("perfiles.json: hay perfiles en persona y negocio a la vez")
for f in ("milton-v3.html", "about-v3.html"):
    h = open(os.path.join(R, f), encoding="utf-8").read()
    nodos = {}
    for m in re.finditer(r'<script type="application/ld\+json">(.*?)</script>', h, re.S):
        j = json.loads(m.group(1))
        for n in j.get("@graph", [j]):
            if n.get("@id"): nodos[n["@id"]] = n
    for clave, id_ in (("persona", cfg["persona_id"]), ("negocio", cfg["negocio_id"])):
        n = nodos.get(id_)
        if not n: errores.append(f"{f}: falta la entidad {id_}"); continue
        if sorted(n.get("sameAs", [])) != sorted(cfg[clave]):
            errores.append(f"{f}: sameAs de {id_} no coincide con perfiles.json")
for e in errores: print("FALLO:", e)
print("Perfiles coherentes" if not errores else f"{len(errores)} fallo(s)")
sys.exit(1 if errores else 0)
