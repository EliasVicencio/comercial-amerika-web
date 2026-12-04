import json

from pathlib import Path
from urllib.parse import urlsplit, unquote
from bs4 import BeautifulSoup
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent

resultados = []
errores = []

print("=" * 100)
print("AUDITORIA DE DIMENSIONES - COMERCIAL AMERIKA")
print("=" * 100)

for pagina in sorted(ROOT.glob("*.html")):

    soup = BeautifulSoup(
        pagina.read_text(encoding="utf-8-sig"),
        "html.parser"
    )

    for imagen in soup.find_all("img"):

        src = imagen.get("src", "")
        url = urlsplit(src)

        if not src or url.scheme or url.netloc:
            continue

        ruta = (
            ROOT / unquote(url.path).lstrip("/")
        ).resolve()

        # Los SVG requieren una revision independiente.
        if ruta.suffix.lower() == ".svg":
            continue

        try:

            with Image.open(ruta) as archivo:
                ancho, alto = archivo.size

            width = imagen.get("width")
            height = imagen.get("height")

            if not width or not height:

                estado = "SIN DIMENSIONES"

            elif not (
                str(width).isdigit()
                and str(height).isdigit()
            ):

                estado = "DIMENSION INVALIDA"

            elif int(width) <= 0 or int(height) <= 0:

                estado = "DIMENSION INVALIDA"

            elif abs(
                (int(width) / int(height))
                / (ancho / alto) - 1
            ) > 0.02:

                estado = "REVISAR PROPORCION"

            else:

                estado = "CORRECTO"

            resultados.append({
                "pagina": pagina.name,
                "imagen": src,
                "ancho_real": ancho,
                "alto_real": alto,
                "width_html": width,
                "height_html": height,
                "estado": estado
            })

        except Exception as error:

            errores.append({
                "pagina": pagina.name,
                "imagen": src,
                "error": str(error)
            })


print(
    f"{'Pagina':<20} "
    f"{'Imagen':<40} "
    f"{'Real':>12} "
    f"{'HTML':>12} "
    f"{'Estado'}"
)

print("-" * 115)

for r in resultados:

    real = (
        f"{r['ancho_real']}x{r['alto_real']}"
    )

    html = (
        f"{r['width_html'] or '-'}"
        f"x{r['height_html'] or '-'}"
    )

    print(
        f"{r['pagina']:<20} "
        f"{r['imagen']:<40} "
        f"{real:>12} "
        f"{html:>12} "
        f"{r['estado']}"
    )


print("\nRESUMEN")
print("-" * 50)

print(f"Imagenes revisadas: {len(resultados)}")

for estado in [
    "CORRECTO",
    "SIN DIMENSIONES",
    "DIMENSION INVALIDA",
    "REVISAR PROPORCION"
]:

    cantidad = sum(
        r["estado"] == estado
        for r in resultados
    )

    print(f"{estado:<25}: {cantidad}")

print(f"Errores de lectura: {len(errores)}")

for error in errores:
    print("ERROR |", error)

informe = ROOT / "scripts" / "informe_dimensiones.json"

informe.write_text(
    json.dumps(
        {
            "resultados": resultados,
            "errores": errores
        },
        ensure_ascii=False,
        indent=2
    ),
    encoding="utf-8"
)

print(f"\nInforme: {informe}")
print("AUDITORIA COMPLETADA")
print("Ningun HTML fue modificado")