
import argparse
import hashlib
import json
import os
import shutil
import sys

from datetime import datetime
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent

INFORME = ROOT / "scripts" / "informe_imagenes.json"

PREVIEW = ROOT / "preview_imagenes"

BACKUPS = ROOT / "backups" / "imagenes"

RESULTADO = ROOT / "scripts" / "informe_optimizacion.json"

PRODUCTOS = {
    "summer-blue",
    "milkshake-chocolate",
    "torta-de-limao",
    "tropical-sunset",
    "milkshake-morango",
    "milkshake-fresa",
    "vaso-pinkmoon"
}

FONDOS = {
    "horeca",
    "pinkmoon-brindis"
}

parser = argparse.ArgumentParser()

parser.add_argument(
    "--apply",
    action="store_true",
    help="Aplicar las imagenes optimizadas con respaldo"
)

args = parser.parse_args()


def sha256(archivo):

    return hashlib.sha256(
        archivo.read_bytes()
    ).hexdigest()


def configuracion(archivo, transparencia):

    nombre = archivo.stem.lower()

    if nombre in PRODUCTOS:

        dimension = 1000
        calidad = 90

    elif nombre in FONDOS:

        dimension = 1920
        calidad = 85

    else:

        dimension = 1600
        calidad = 85

    if transparencia:

        calidad = max(calidad, 90)

    return dimension, calidad


def optimizar(origen, destino):

    peso_original = origen.stat().st_size

    destino.parent.mkdir(
        parents=True,
        exist_ok=True
    )

    with Image.open(origen) as original:

        if getattr(original, "is_animated", False):

            raise ValueError(
                "Imagen animada protegida"
            )

        formato_original = original.format

        perfil_color = original.info.get(
            "icc_profile"
        )

        imagen = ImageOps.exif_transpose(original)

        dimensiones_originales = imagen.size

        # Comprobar transparencia real, no solo canal alfa.
        alfa = imagen.convert("RGBA").getchannel("A")

        transparencia = alfa.getextrema()[0] < 255

        dimension, calidad = configuracion(
            origen,
            transparencia
        )

        imagen = imagen.convert(
            "RGBA" if transparencia else "RGB"
        )

        imagen.thumbnail(
            (dimension, dimension),
            Image.Resampling.LANCZOS
        )

        opciones = {
            "format": "WEBP",
            "quality": calidad,
            "method": 6,
            "alpha_quality": 100,
            "exact": True
        }

        if perfil_color:

            opciones["icc_profile"] = perfil_color

        imagen.save(
            destino,
            **opciones
        )

    with Image.open(destino) as verificacion:

        verificacion.load()

        if verificacion.format != "WEBP":

            raise ValueError(
                "El formato generado no es WebP"
            )

        dimensiones_finales = verificacion.size

        # Validar que la transparencia efectiva se conserva.
        alfa_final = verificacion.convert("RGBA").getchannel("A")

        transparencia_final = alfa_final.getextrema()[0] < 255

        if transparencia != transparencia_final:

            raise ValueError(
                "Cambio inesperado en la transparencia real"
            )

    peso_final = destino.stat().st_size

    ahorro = peso_original - peso_final

    porcentaje = (
        ahorro / peso_original * 100
    )

    estado = (
        "OPTIMIZADA"
        if porcentaje >= 10
        else "OMITIDA"
    )

    if estado == "OMITIDA":

        destino.unlink()

    return {
        "archivo": origen.relative_to(ROOT).as_posix(),
        "formato_original": formato_original,
        "formato_final": "WEBP",
        "dimensiones_originales": list(
            dimensiones_originales
        ),
        "dimensiones_finales": list(
            dimensiones_finales
        ),
        "calidad": calidad,
        "transparencia": transparencia,
        "bytes_originales": peso_original,
        "bytes_finales": peso_final,
        "ahorro_bytes": ahorro,
        "ahorro_porcentaje": round(porcentaje, 2),
        "hash_original": sha256(origen),
        "estado": estado
    }


def aplicar(resultados):

    marca = datetime.now().strftime(
        "%Y%m%d-%H%M%S-%f"
    )

    respaldo = BACKUPS / marca

    optimizadas = [
        r for r in resultados
        if r["estado"] == "OPTIMIZADA"
    ]

    if not optimizadas:

        print("No hay imagenes para aplicar")
        return

    # Comprobar que los originales no cambiaron.

    for resultado in optimizadas:

        origen = ROOT / resultado["archivo"]

        if sha256(origen) != resultado["hash_original"]:

            raise RuntimeError(
                f"Archivo modificado: {origen}"
            )

    # Respaldar todos los originales primero.

    for resultado in optimizadas:

        origen = ROOT / resultado["archivo"]

        copia = respaldo / resultado["archivo"]

        copia.parent.mkdir(
            parents=True,
            exist_ok=True
        )

        shutil.copy2(origen, copia)

        if sha256(copia) != resultado["hash_original"]:

            raise RuntimeError(
                f"Respaldo invalido: {copia}"
            )

    aplicadas = []

    try:

        for resultado in optimizadas:

            origen = ROOT / resultado["archivo"]

            optimizada = PREVIEW / resultado["archivo"]

            temporal = origen.with_name(
                origen.name + ".tmp"
            )

            shutil.copy2(
                optimizada,
                temporal
            )

            os.replace(
                temporal,
                origen
            )

            aplicadas.append(resultado)

            print(
                f"APLICADA | {resultado['archivo']}"
            )

    except Exception:

        for resultado in aplicadas:

            shutil.copy2(
                respaldo / resultado["archivo"],
                ROOT / resultado["archivo"]
            )

        raise

    print(f"\nRespaldo: {respaldo}")
    print(f"Imagenes sustituidas: {len(aplicadas)}")


def main():

    if not INFORME.is_file():

        sys.exit(
            "Ejecuta primero auditar_imagenes.py"
        )

    datos = json.loads(
        INFORME.read_text(encoding="utf-8")
    )

    resultados = []
    errores = []

    print("\n" + "=" * 100)
    print("OPTIMIZACION DE IMAGENES - COMERCIAL AMERIKA")
    print("=" * 100)

    print(
        "MODO:",
        "APLICACION" if args.apply else "SIMULACION"
    )

    print(
        f"\n{'Archivo':<36}"
        f"{'Original KB':>13}"
        f"{'Final KB':>13}"
        f"{'Ahorro':>12}"
        f"{'Estado':>15}"
    )

    print("-" * 100)

    for candidata in datos["candidatas"]:

        if candidata.get("protegido"):

            continue

        origen = ROOT / candidata["archivo"]

        # Mantener nombres y extensiones originales.
        # Esta etapa solo trabaja con archivos .webp.

        if origen.suffix.lower() != ".webp":

            continue

        destino = PREVIEW / candidata["archivo"]

        try:

            resultado = optimizar(
                origen,
                destino
            )

            resultados.append(resultado)

            print(
                f"{resultado['archivo']:<36}"
                f"{resultado['bytes_originales']/1024:>13.2f}"
                f"{resultado['bytes_finales']/1024:>13.2f}"
                f"{resultado['ahorro_porcentaje']:>11.2f}%"
                f"{resultado['estado']:>15}"
            )

        except Exception as error:

            errores.append({
                "archivo": candidata["archivo"],
                "error": str(error)
            })

    optimizadas = [
        r for r in resultados
        if r["estado"] == "OPTIMIZADA"
    ]

    ahorro = sum(
        r["ahorro_bytes"]
        for r in optimizadas
    )

    peso_original = datos["peso_total_bytes"]

    peso_estimado = peso_original - ahorro

    reduccion = (
        ahorro / peso_original * 100
    )

    informe = {
        "modo": "apply" if args.apply else "preview",
        "imagenes_optimizadas": len(optimizadas),
        "peso_original_bytes": peso_original,
        "peso_estimado_bytes": peso_estimado,
        "ahorro_bytes": ahorro,
        "reduccion_porcentaje": round(reduccion, 2),
        "resultados": resultados,
        "errores": errores
    }

    RESULTADO.write_text(
        json.dumps(
            informe,
            ensure_ascii=False,
            indent=2
        ),
        encoding="utf-8"
    )

    print("\nRESUMEN DE OPTIMIZACION")
    print("-" * 60)

    print(f"Imagenes optimizadas: {len(optimizadas)}")
    print(f"Peso original:        {peso_original/1024**2:.2f} MB")
    print(f"Peso estimado:        {peso_estimado/1024**2:.2f} MB")
    print(f"Ahorro total:         {ahorro/1024**2:.2f} MB")
    print(f"Reduccion global:     {reduccion:.2f}%")
    print(f"Errores:              {len(errores)}")

    print(f"\nInforme: {RESULTADO}")

    if errores:

        for error in errores:

            print(
                f"ERROR | {error['archivo']} | "
                f"{error['error']}"
            )

        sys.exit(
            "Proceso detenido. Originales no sustituidos."
        )

    if args.apply:

        aplicar(resultados)

        print("\nOPTIMIZACION APLICADA")

    else:

        print(f"\nVista previa: {PREVIEW}")
        print("SIMULACION COMPLETADA")
        print("Ninguna imagen original fue modificada")


if __name__ == "__main__":

    main()
