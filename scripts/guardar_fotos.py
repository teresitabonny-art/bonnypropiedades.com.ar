
"""Baja las fotos de cada propiedad, las achica y las guarda en la web.

Lee bonny-web/data/properties.json, descarga cada foto que todavia apunte a
otro sitio (por ejemplo Tokko), la guarda en bonny-web/images/propiedades/<id>/
y cambia el enlace en el JSON para que use la copia propia.
"""
import io, json, sys, time, urllib.request
from pathlib import Path
from PIL import Image

RAIZ = Path(sys.argv[1] if len(sys.argv) > 1 else "bonny-web")
JSON = RAIZ / "data" / "properties.json"
DEST = RAIZ / "images" / "propiedades"
MAX_LADO = 1600
CALIDAD = 82

def bajar(url):
    pedido = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    for intento in range(3):
        try:
            with urllib.request.urlopen(pedido, timeout=40) as r:
                return r.read()
        except Exception as e:
            print(f"   reintento {intento + 1} ({e})")
            time.sleep(2)
    return None

def guardar(datos, destino):
    img = Image.open(io.BytesIO(datos))
    img = img.convert("RGB")
    img.thumbnail((MAX_LADO, MAX_LADO))
    destino.parent.mkdir(parents=True, exist_ok=True)
    img.save(destino, "JPEG", quality=CALIDAD, optimize=True)

data = json.loads(JSON.read_text(encoding="utf-8"))
ok = fallo = 0
for p in data["listado"]:
    nuevas = []
    for i, url in enumerate(p.get("fotos", []), start=1):
        if not url.startswith("http"):
            nuevas.append(url)          # ya es una foto propia
            continue
        archivo = DEST / p["id"] / f"{i:02d}.jpg"
        ruta_web = f"/images/propiedades/{p['id']}/{i:02d}.jpg"
        if not archivo.exists():
            datos = bajar(url)
            if datos is None:
                print(f"NO SE PUDO: {p['id']} foto {i}")
                nuevas.append(url)
                fallo += 1
                continue
            guardar(datos, archivo)
        nuevas.append(ruta_web)
        ok += 1
    p["fotos"] = nuevas
    if nuevas:
        p["imagen"] = nuevas[0]
    print(f"{p['id']}: {len(nuevas)} fotos")

JSON.write_text(json.dumps(data, ensure_ascii=False, indent=1), encoding="utf-8")
print(f"\nListo. Guardadas: {ok}. Fallaron: {fallo}.")
sys.exit(1 if fallo else 0)
