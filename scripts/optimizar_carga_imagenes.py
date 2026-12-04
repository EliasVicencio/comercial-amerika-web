
import argparse
import re
import shutil

from datetime import datetime
from pathlib import Path

from bs4 import BeautifulSoup

ROOT = Path(__file__).resolve().parent.parent

PAGINAS = [
    "index.html",
    "nosotros.html",
    "marcas.html",
    "routemarket.html",
    "drinkball.html",
    "pinkmoon.html",
    "contacto.html",
    "equipo.html",
    "privacidad.html",
    "cookies.html"
]

ROUTE_IMAGENES = {
    "supermercados.webp",
    "tiendas.webp",
    "image.webp",
    "horeca.webp",
    "tiendas_especializadas.webp",
    "e-commerce.webp",
    "evaluacion_mercado.webp",
    "cumplimiento_normativo.webp",
    "estrategia_comercial.webp",
    "bodega_corporativa.webp",
    "punto_venta.webp"
}

NOSOTROS_IMAGENES = {
    "comary.webp",
    "logo_vieira-removebg-preview.webp"
}

HERO = {
    "drinkball.html": "drinkball02.webp",
    "pinkmoon.html": "pinkmoon-brindis.webp"
}

parser = argparse.ArgumentParser()

parser.add_argument(
    "--apply",
    action="store_true"
)

args = parser.parse_args()

PATRON_IMG = re.compile(
    r"""<img\b(?:[^>"']|"[^"]*"|'[^']*')*>""",
    re.IGNORECASE
)

cambios = []
resultados = {}


def agregar_atributo(etiqueta, nombre, valor):

    patron = re.compile(
        rf"""\s+{re.escape(nombre)}\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)""",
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


def optimizar_etiqueta(etiqueta, pagina):

    soup = BeautifulSoup(
        etiqueta,
        "html.parser"
    )

    imagen = soup.find("img")

    if imagen is None:
        return etiqueta

    src = imagen.get("src", "")

    nombre = Path(
        src.split("?")[0]
    ).name.lower()

    clases = imagen.get("class", [])

    nueva = etiqueta

    # Proteger advertencias legales y banderas.

    if "minsal" in nombre or "/flags/" in src:
        return etiqueta

    # Priorizar imagen principal de cada marca.

    if HERO.get(pagina) == nombre:

        nueva = agregar_atributo(
            nueva, "loading", "eager"
        )

        nueva = agregar_atributo(
            nueva, "fetchpriority", "high"
        )

    # Completar carga diferida del contenido.

    elif (
        "footer-logo" in clases

        or imagen.get("loading") == "lazy"

        or (
            pagina == "routemarket.html"
            and nombre in ROUTE_IMAGENES
        )

        or (
            pagina == "nosotros.html"
            and nombre in NOSOTROS_IMAGENES
        )
    ):

        if imagen.get("fetchpriority") == "high":
            return etiqueta

        nueva = agregar_atributo(
            nueva, "loading", "lazy"
        )

        nueva = agregar_atributo(
            nueva, "decoding", "async"
        )

    if nueva != etiqueta:

        cambios.append({
            "pagina": pagina,
            "imagen": src,
            "antes": etiqueta,
            "despues": nueva
        })

    return nueva


print("=" * 80)
print("OPTIMIZACION DE CARGA - COMERCIAL AMERIKA")
print("=" * 80)

print(
    "MODO:",
    "APLICACION" if args.apply else "SIMULACION"
)

for pagina in PAGINAS:

    archivo = ROOT / pagina

    if not archivo.is_file():

        raise SystemExit(
            f"ERROR: No existe {pagina}"
        )

    original = archivo.read_bytes()

    tiene_bom = original.startswith(
        b"\xef\xbb\xbf"
    )

    codigo = original.decode("utf-8-sig")

    antes = len(cambios)

    actualizado = PATRON_IMG.sub(
        lambda coincidencia: optimizar_etiqueta(
            coincidencia.group(0),
            pagina
        ),
        codigo
    )

    cantidad = len(cambios) - antes

    # Validar que no se eliminen imagenes.

    imagenes_antes = BeautifulSoup(
        codigo, "html.parser"
    ).find_all("img")

    imagenes_despues = BeautifulSoup(
        actualizado, "html.parser"
    ).find_all("img")

    if len(imagenes_antes) != len(imagenes_despues):

        raise SystemExit(
            f"ERROR: Cantidad de imagenes alterada en {pagina}"
        )

    if [
        img.get("src") for img in imagenes_antes
    ] != [
        img.get("src") for img in imagenes_despues
    ]:

        raise SystemExit(
            f"ERROR: Rutas de imagenes alteradas en {pagina}"
        )

    if cantidad:

        resultados[archivo] = actualizado.encode(
            "utf-8-sig" if tiene_bom else "utf-8"
        )

    print(
        f"{pagina:<25} "
        f"{cantidad:>3} cambios"
    )


print("\nDETALLE DE CAMBIOS")
print("-" * 80)

for cambio in cambios:

    print(
        f"{cambio['pagina']} | "
        f"{cambio['imagen']}"
    )

    print("ANTES:  ", cambio["antes"])
    print("DESPUES:", cambio["despues"])
    print()


print("\nRESUMEN")
print("-" * 80)

print(f"Paginas revisadas:  {len(PAGINAS)}")
print(f"Paginas con cambios: {len(resultados)}")
print(f"Etiquetas mejoradas: {len(cambios)}")


if args.apply and resultados:

    respaldo = (
        ROOT / "backups" / "carga_imagenes"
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
