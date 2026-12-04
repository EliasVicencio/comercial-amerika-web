from pathlib import Path
from PIL import Image
from bs4 import BeautifulSoup
from datetime import datetime
import shutil
import re
import sys

ROOT = Path(__file__).resolve().parent.parent
APLICAR = "--apply" in sys.argv

fecha = datetime.now().strftime("%Y%m%d-%H%M%S")
respaldo = ROOT / "backups" / "estabilidad" / fecha

fuente = "fonts/inter-latin-wght-normal.woff2"

preload = (
    '<link rel="preload" '
    f'href="{fuente}" '
    'as="font" type="font/woff2" crossorigin>'
)

if not (ROOT / fuente).is_file():
    raise SystemExit("ERROR: No existe la fuente Inter.")

cambios = []
errores = []

for archivo in sorted(ROOT.glob("*.html")):
    original = archivo.read_text(encoding="utf-8")
    contenido = original
    contador = [0]

    def corregir_logo(match):
        etiqueta = match.group(0)
        img = BeautifulSoup(etiqueta, "html.parser").img

        if img is None:
            return etiqueta

        if "footer-logo" not in img.get("class", []):
            return etiqueta

        if img.has_attr("width") and img.has_attr("height"):
            return etiqueta

        ruta = ROOT / img.get("src", "").lstrip("/")

        if not ruta.is_file():
            errores.append(f"Logo no encontrado: {ruta}")
            return etiqueta

        with Image.open(ruta) as imagen:
            ancho, alto = imagen.size

        etiqueta = re.sub(
            r'\s+(?:width|height)\s*=\s*'
            r'(?:"[^"]*"|\'[^\']*\'|[^\s>]+)',
            "",
            etiqueta,
            flags=re.I
        )

        contador[0] += 1

        return re.sub(
            r'\s*/?>$',
            f' width="{ancho}" height="{alto}">',
            etiqueta
        )

    contenido = re.sub(
        r"<img\b[^>]*>",
        corregir_logo,
        contenido,
        flags=re.I
    )

    soup = BeautifulSoup(contenido, "html.parser")

    existe_preload = any(
        fuente in link.get("href", "")
        and "preload" in link.get("rel", [])
        for link in soup.find_all("link")
    )

    fuente_agregada = False

    if not existe_preload:
        patron = r'<link\b[^>]*href=["\']css/fonts\.css["\'][^>]*>'

        contenido, cantidad = re.subn(
            patron,
            lambda m: preload + "\n    " + m.group(0),
            contenido,
            count=1,
            flags=re.I
        )

        fuente_agregada = cantidad == 1

        if not fuente_agregada:
            errores.append(
                f"{archivo.name}: No se encontro fonts.css"
            )

    print(
        f"{archivo.name:20} | "
        f"Logos: {contador[0]} | "
        f"Preload: {fuente_agregada}"
    )

    if contenido != original:
        cambios.append((archivo, contenido))

print(f"\nArchivos por modificar: {len(cambios)}")
print(f"Errores: {len(errores)}")

if errores:
    for error in errores:
        print(error)
    raise SystemExit(1)

if APLICAR and cambios:
    respaldo.mkdir(parents=True, exist_ok=True)

    for archivo, _ in cambios:
        shutil.copy2(archivo, respaldo / archivo.name)

    try:
        for archivo, contenido in cambios:
            archivo.write_text(contenido, encoding="utf-8")
    except Exception:
        for archivo, _ in cambios:
            shutil.copy2(respaldo / archivo.name, archivo)
        raise

    print("\nCAMBIOS APLICADOS CORRECTAMENTE")
    print(f"Respaldo: {respaldo}")
else:
    print("\nSIMULACION: No se modificaron archivos.")