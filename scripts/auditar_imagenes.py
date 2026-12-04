
import json
import sys
from pathlib import Path
from collections import defaultdict

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
IMG = ROOT / "img"

EXTENSIONES = {
    ".webp",
    ".jpg",
    ".jpeg",
    ".png",
    ".gif",
    ".avif",
    ".ico",
    ".svg"
}

resultados = []
errores = []

if not IMG.is_dir():
    sys.exit("ERROR: No existe la carpeta img")


def clasificar(peso_kb):

    if peso_kb >= 1000:
        return "CRITICO"

    if peso_kb >= 500:
        return "ALTO"

    if peso_kb >= 200:
        return "REVISAR"

    return "CORRECTO"


def proteger(ruta):

    nombre = ruta.stem.lower()
    carpetas = {
        parte.lower()
        for parte in ruta.relative_to(IMG).parts[:-1]
    }

    if ruta.suffix.lower() in {".svg", ".ico", ".gif"}:
        return True

    if carpetas.intersection({"favicon", "og", "flags"}):
        return True

    palabras = (
        "logo",
        "minsal",
        "advertencia",
        "warning",
        "comary",
        "vieira"
    )

    return any(
        palabra in nombre
        for palabra in palabras
    )


print("\n" + "=" * 100)
print("AUDITORIA DE IMAGENES - COMERCIAL AMERIKA")
print("=" * 100)

for archivo in sorted(IMG.rglob("*")):

    if not archivo.is_file():
        continue

    extension = archivo.suffix.lower()

    if extension not in EXTENSIONES:
        continue

    peso = archivo.stat().st_size
    peso_kb = peso / 1024

    ancho = None
    alto = None
    formato = extension.lstrip(".").upper()
    transparencia = None
    animada = False

    if extension != ".svg":

        try:

            with Image.open(archivo) as imagen:

                ancho, alto = imagen.size
                formato = imagen.format

                transparencia = (
                    "A" in imagen.getbands()
                    or "transparency" in imagen.info
                )

                animada = getattr(
                    imagen,
                    "is_animated",
                    False
                )

                imagen.verify()

        except Exception as error:

            errores.append({
                "archivo": archivo.relative_to(ROOT).as_posix(),
                "error": str(error)
            })

    protegido = proteger(archivo) or animada

    resultados.append({
        "archivo": archivo.relative_to(ROOT).as_posix(),
        "formato": formato,
        "ancho": ancho,
        "alto": alto,
        "bytes": peso,
        "peso_kb": round(peso_kb, 2),
        "transparencia": transparencia,
        "animada": animada,
        "protegido": protegido,
        "estado": clasificar(peso_kb)
    })


resultados.sort(
    key=lambda imagen: imagen["bytes"],
    reverse=True
)

print(
    f"\n{'Archivo':<43}"
    f"{'Dimensiones':>14}"
    f"{'Peso KB':>12}"
    f"{'Estado':>13}"
    f"{'Protegido':>12}"
)

print("-" * 100)

for imagen in resultados:

    dimensiones = (
        f"{imagen['ancho']}x{imagen['alto']}"
        if imagen["ancho"] is not None
        else "Vector"
    )

    protegido = (
        "SI" if imagen["protegido"] else "NO"
    )

    print(
        f"{imagen['archivo']:<43}"
        f"{dimensiones:>14}"
        f"{imagen['peso_kb']:>12.2f}"
        f"{imagen['estado']:>13}"
        f"{protegido:>12}"
    )


total_bytes = sum(
    imagen["bytes"]
    for imagen in resultados
)

por_formato = defaultdict(
    lambda: {"cantidad": 0, "bytes": 0}
)

for imagen in resultados:

    formato = imagen["formato"]

    por_formato[formato]["cantidad"] += 1
    por_formato[formato]["bytes"] += imagen["bytes"]


print("\nRESUMEN POR FORMATO")
print("-" * 50)

for formato, datos in sorted(por_formato.items()):

    print(
        f"{formato:<10}"
        f"{datos['cantidad']:>5} archivos | "
        f"{datos['bytes'] / 1024 / 1024:.2f} MB"
    )


criticas = sum(
    i["estado"] == "CRITICO"
    for i in resultados
)

altas = sum(
    i["estado"] == "ALTO"
    for i in resultados
)

revisar = sum(
    i["estado"] == "REVISAR"
    for i in resultados
)

correctas = sum(
    i["estado"] == "CORRECTO"
    for i in resultados
)

protegidas = sum(
    i["protegido"]
    for i in resultados
)

candidatas = [
    i for i in resultados
    if not i["protegido"]
    and i["peso_kb"] >= 200
]

print("\nRESUMEN GENERAL")
print("-" * 50)

print(f"Total de imagenes:        {len(resultados)}")
print(f"Peso total:               {total_bytes / 1024 / 1024:.2f} MB")
print(f"Imagenes criticas:        {criticas}")
print(f"Imagenes de peso alto:    {altas}")
print(f"Imagenes para revisar:    {revisar}")
print(f"Imagenes correctas:       {correctas}")
print(f"Imagenes protegidas:      {protegidas}")
print(f"Candidatas a optimizar:   {len(candidatas)}")
print(f"Errores de lectura:       {len(errores)}")

print("\nCANDIDATAS A OPTIMIZACION")
print("-" * 50)

for imagen in candidatas:

    print(
        f"{imagen['archivo']} | "
        f"{imagen['peso_kb']:.2f} KB"
    )


informe = {
    "total_imagenes": len(resultados),
    "peso_total_bytes": total_bytes,
    "peso_total_mb": round(
        total_bytes / 1024 / 1024,
        2
    ),
    "criticas": criticas,
    "altas": altas,
    "revisar": revisar,
    "correctas": correctas,
    "protegidas": protegidas,
    "candidatas": candidatas,
    "formatos": dict(por_formato),
    "imagenes": resultados,
    "errores": errores
}

destino = ROOT / "scripts" / "informe_imagenes.json"

destino.write_text(
    json.dumps(
        informe,
        ensure_ascii=False,
        indent=2
    ),
    encoding="utf-8"
)

if errores:

    print("\nERRORES DE LECTURA")

    for error in errores:

        print(
            f"ERROR | {error['archivo']} | "
            f"{error['error']}"
        )

print(f"\nInforme: {destino}")
print("AUDITORIA COMPLETADA")
print("Ninguna imagen ha sido modificada")

sys.exit(1 if errores else 0)
