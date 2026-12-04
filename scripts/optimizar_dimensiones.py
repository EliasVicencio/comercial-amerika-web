
import argparse
import re
import shutil

from datetime import datetime
from pathlib import Path
from urllib.parse import urlsplit, unquote

from bs4 import BeautifulSoup
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent

parser = argparse.ArgumentParser()
parser.add_argument("--apply", action="store_true")
args = parser.parse_args()

PROTEGIDAS = {
    "logo.webp",
    "logo-minsal.webp",
    "logo-pink-moon.webp",
    "drinkball.webp",
    "comary.webp",
    "logo_vieira-removebg-preview.webp"
}

EXCEPCIONES = {
    ("index.html", "drinkball02.webp")
}

PATRON_IMG = re.compile(
    r"""<img\b(?:[^>"']|"[^"]*"|'[^']*')*>""",
    re.IGNORECASE
)

cambios = []
omitidas = []
errores = []
resultados = {}


def agregar_atributo(etiqueta, nombre, valor):

    patron = re.compile(
        rf"""\s+{nombre}\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)""",
        re.IGNORECASE
    )

    atributo = f' {nombre}="{valor}"'

    if patron.search(etiqueta):

        return patron.sub(
            atributo,
            etiqueta,
            count=1
        )

    cierre = "/>" if etiqueta.endswith("/>") else ">"

    return (
        etiqueta[:-len(cierre)].rstrip()
        + atributo
        + (" />" if cierre == "/>" else ">")
    )


def optimizar(etiqueta, pagina):

    imagen = BeautifulSoup(
        etiqueta,
        "html.parser"
    ).find("img")

    if imagen is None:
        return etiqueta

    src = imagen.get("src", "")
    url = urlsplit(src)

    if not src or url.scheme or url.netloc:
        return etiqueta

    ruta = (
        ROOT / unquote(url.path).lstrip("/")
    ).resolve()

    nombre = ruta.name.lower()

    if ruta.suffix.lower() == ".svg":
        return etiqueta

    if (
        nombre in PROTEGIDAS
        or "/flags/" in src.lower()
        or (pagina, nombre) in EXCEPCIONES
    ):

        omitidas.append((pagina, src))
        return etiqueta

    # No modificar dimensiones existentes.
    # Los casos especiales se revisaran manualmente.

    if imagen.has_attr("width") or imagen.has_attr("height"):

        omitidas.append((pagina, src))
        return etiqueta

    try:

        with Image.open(ruta) as archivo:

            ancho, alto = archivo.size

        nueva = agregar_atributo(
            etiqueta, "width", ancho
        )

        nueva = agregar_atributo(
            nueva, "height", alto
        )

        cambios.append({
            "pagina": pagina,
            "imagen": src,
            "ancho": ancho,
            "alto": alto
        })

        return nueva

    except Exception as error:

        errores.append(
            (pagina, src, str(error))
        )

        return etiqueta


print("=" * 80)
print("OPTIMIZACION DE DIMENSIONES - COMERCIAL AMERIKA")
print("=" * 80)

print(
    "MODO:",
    "APLICACION" if args.apply else "SIMULACION"
)

paginas = sorted(ROOT.glob("*.html"))

for archivo in paginas:

    original = archivo.read_bytes()

    tiene_bom = original.startswith(
        b"\xef\xbb\xbf"
    )

    codigo = original.decode("utf-8-sig")

    cantidad_anterior = len(cambios)

    actualizado = PATRON_IMG.sub(
        lambda m: optimizar(
            m.group(0),
            archivo.name
        ),
        codigo
    )

    cantidad = len(cambios) - cantidad_anterior

    antes = BeautifulSoup(
        codigo, "html.parser"
    ).find_all("img")

    despues = BeautifulSoup(
        actualizado, "html.parser"
    ).find_all("img")

    if len(antes) != len(despues):

        raise SystemExit(
            f"ERROR: Cantidad de imagenes alterada en {archivo.name}"
        )

    # Verificar que solamente cambien width y height.

    for img_antes, img_despues in zip(antes, despues):

        atributos_antes = {
            k: v for k, v in img_antes.attrs.items()
            if k not in {"width", "height"}
        }

        atributos_despues = {
            k: v for k, v in img_despues.attrs.items()
            if k not in {"width", "height"}
        }

        if atributos_antes != atributos_despues:

            raise SystemExit(
                f"ERROR: Atributos inesperados en {archivo.name}"
            )

    if cantidad:

        resultados[archivo] = actualizado.encode(
            "utf-8-sig" if tiene_bom else "utf-8"
        )

    print(
        f"{archivo.name:<25} "
        f"{cantidad:>3} cambios"
    )


print("\nDETALLE DE CAMBIOS")
print("-" * 80)

for cambio in cambios:

    print(
        f"{cambio['pagina']:<20} | "
        f"{cambio['imagen']:<40} | "
        f"{cambio['ancho']}x{cambio['alto']}"
    )


print("\nRESUMEN")
print("-" * 80)

print(f"Paginas revisadas:    {len(paginas)}")
print(f"Paginas con cambios:  {len(resultados)}")
print(f"Imagenes mejoradas:   {len(cambios)}")
print(f"Imagenes omitidas:    {len(omitidas)}")
print(f"Errores:              {len(errores)}")

if errores:

    for error in errores:
        print("ERROR |", error)

    raise SystemExit(
        "Proceso detenido. Ningun HTML modificado."
    )


if args.apply and resultados:

    respaldo = (
        ROOT / "backups" / "dimensiones"
        / datetime.now().strftime(
            "%Y%m%d-%H%M%S-%f"
        )
    )

    respaldo.mkdir(
        parents=True,
        exist_ok=True
    )

    for archivo in resultados:

        shutil.copy2(
            archivo,
            respaldo / archivo.name
        )

    try:

        for archivo, contenido in resultados.items():

            archivo.write_bytes(contenido)

            print(f"APLICADO | {archivo.name}")

    except Exception:

        for archivo in resultados:

            shutil.copy2(
                respaldo / archivo.name,
                archivo
            )

        raise

    print(f"\nRespaldo: {respaldo}")
    print("OPTIMIZACION APLICADA")

elif args.apply:

    print("No existen cambios pendientes")

else:

    print("\nSIMULACION COMPLETADA")
    print("Ningun HTML fue modificado")
