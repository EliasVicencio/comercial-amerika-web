
from pathlib import Path
from datetime import datetime
import shutil
import zipfile
import hashlib
import json
import re
import subprocess

ROOT = Path(__file__).resolve().parents[1]

FECHA = datetime.now().strftime("%Y%m%d-%H%M%S")

DIST = ROOT / "dist" / FECHA
PUBLIC = DIST / "public_html"
PRIVATE = DIST / "privado"

ZIP = DIST / "comercial-amerika-produccion.zip"

PAGINAS = [
    "index.html",
    "nosotros.html",
    "equipo.html",
    "marcas.html",
    "drinkball.html",
    "pinkmoon.html",
    "routemarket.html",
    "contacto.html",
    "privacidad.html",
    "cookies.html",
]

ARCHIVOS = PAGINAS + [
    ".htaccess",
    "robots.txt",
    "sitemap.xml",
    "favicon.ico",
    "php/enviar.php",
    "php/rate_limit.php",
]

DIRECTORIOS = {
    "css": {".css"},
    "js": {".js"},
    "img": {
        ".webp", ".png", ".jpg", ".jpeg",
        ".svg", ".gif", ".ico", ".avif"
    },
    "fonts": {".woff2", ".woff", ".ttf"},
    "licenses": {".txt"},
}

DIRECTORIOS_PROHIBIDOS = {
    ".git",
    "backups",
    "node_modules",
    "registro_consentimientos",
    "__pycache__",
    "tmp",
}

ERRORES = []
COPIADOS = []


def sha256(ruta):
    return hashlib.sha256(ruta.read_bytes()).hexdigest()


def copiar(origen, destino):
    if not origen.is_file():
        raise RuntimeError(f"Archivo inexistente: {origen}")

    if origen.is_symlink():
        raise RuntimeError(f"Enlace simbolico no permitido: {origen}")

    destino.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(origen, destino)

    if sha256(origen) != sha256(destino):
        raise RuntimeError(f"Error de integridad: {origen}")

    COPIADOS.append(destino)


def validar_origen():
    for archivo in ARCHIVOS:
        if not (ROOT / archivo).is_file():
            ERRORES.append(f"Falta archivo: {archivo}")

    for directorio in DIRECTORIOS:
        if not (ROOT / directorio).is_dir():
            ERRORES.append(f"Falta directorio: {directorio}")

    formulario = ROOT / "php" / "enviar.php"

    if formulario.exists():
        contenido = formulario.read_text(encoding="utf-8-sig")

        if not re.search(
            r"(?m)^\s*\$modo_prueba_local\s*=\s*false\s*;",
            contenido
        ):
            ERRORES.append(
                "El formulario no esta configurado en modo produccion"
            )

    depurador = ROOT / "php" / "depurar_consentimientos.php"

    if not depurador.is_file():
        ERRORES.append("Falta el depurador de consentimientos")

    for archivo in (ROOT / "php").glob("*.php"):
        resultado = subprocess.run(
            ["php", "-l", str(archivo)],
            capture_output=True,
            text=True
        )

        if resultado.returncode != 0:
            ERRORES.append(f"PHP invalido: {archivo.name}")


def generar():
    validar_origen()

    if ERRORES:
        print("\nERRORES DE VALIDACION")

        for error in ERRORES:
            print(f"ERROR | {error}")

        raise SystemExit(1)

    PUBLIC.mkdir(parents=True, exist_ok=False)
    PRIVATE.mkdir(parents=True, exist_ok=False)

    for archivo in ARCHIVOS:
        copiar(ROOT / archivo, PUBLIC / archivo)

    for nombre, extensiones in DIRECTORIOS.items():
        origen = ROOT / nombre

        for archivo in sorted(origen.rglob("*")):
            if not archivo.is_file():
                continue

            relativa = archivo.relative_to(origen)

            if any(
                parte.startswith(".")
                or parte in DIRECTORIOS_PROHIBIDOS
                for parte in relativa.parts
            ):
                continue

            if archivo.suffix.lower() not in extensiones:
                continue

            copiar(
                archivo,
                PUBLIC / nombre / relativa
            )

    # El depurador se ejecuta mediante CLI o cron.
    # No necesita estar dentro del directorio publico.
    copiar(
        ROOT / "php" / "depurar_consentimientos.php",
        PRIVATE / "depurar_consentimientos.php"
    )

    archivos_publicos = sorted(
        p for p in PUBLIC.rglob("*") if p.is_file()
    )

    total_bytes = sum(
        p.stat().st_size for p in archivos_publicos
    )

    # Crear ZIP sin carpeta public_html adicional.
    with zipfile.ZipFile(
        ZIP,
        "w",
        compression=zipfile.ZIP_DEFLATED,
        compresslevel=9
    ) as paquete:

        for archivo in archivos_publicos:
            paquete.write(
                archivo,
                archivo.relative_to(PUBLIC).as_posix()
            )

    # Comprobar integridad del ZIP.
    with zipfile.ZipFile(ZIP, "r") as paquete:
        archivo_danado = paquete.testzip()

        if archivo_danado:
            raise RuntimeError(
                f"Archivo ZIP danado: {archivo_danado}"
            )

        esperados = {
            p.relative_to(PUBLIC).as_posix()
            for p in archivos_publicos
        }

        if set(paquete.namelist()) != esperados:
            raise RuntimeError(
                "El contenido del ZIP no coincide con el original"
            )

        for archivo in archivos_publicos:
            nombre = archivo.relative_to(PUBLIC).as_posix()

            hash_zip = hashlib.sha256(
                paquete.read(nombre)
            ).hexdigest()

            if hash_zip != sha256(archivo):
                raise RuntimeError(
                    f"Error de integridad ZIP: {nombre}"
                )

    informe = {
        "proyecto": "Comercial Amerika",
        "fecha": FECHA,
        "paginas": len(PAGINAS),
        "archivos_publicos": len(archivos_publicos),
        "peso_publico_mib": round(
            total_bytes / 1024**2, 2
        ),
        "peso_zip_mib": round(
            ZIP.stat().st_size / 1024**2, 2
        ),
        "sha256_zip": sha256(ZIP),
        "modo_prueba_formulario": False,
        "integridad_zip": "OK",
        "archivos": [
            {
                "ruta": p.relative_to(PUBLIC).as_posix(),
                "bytes": p.stat().st_size,
                "sha256": sha256(p)
            }
            for p in archivos_publicos
        ]
    }

    (DIST / "informe_produccion.json").write_text(
        json.dumps(
            informe,
            indent=2,
            ensure_ascii=False
        ),
        encoding="utf-8"
    )

    print("\n" + "=" * 55)
    print("COMERCIAL AMERIKA - PAQUETE DE PRODUCCION")
    print("=" * 55)

    print(f"Paginas HTML:       {len(PAGINAS)}")
    print(f"Archivos publicos:  {len(archivos_publicos)}")
    print(f"Peso del sitio:     {informe['peso_publico_mib']} MiB")
    print(f"Peso del ZIP:       {informe['peso_zip_mib']} MiB")
    print("Sintaxis PHP:       OK")
    print("Modo prueba PHP:    DESACTIVADO")
    print("Integridad ZIP:     OK")
    print("Archivos originales: SIN MODIFICAR")

    print(f"\nDirectorio: {DIST}")
    print(f"Paquete:    {ZIP}")
    print(f"SHA256:     {informe['sha256_zip']}")

    print("\nPAQUETE GENERADO CORRECTAMENTE")


if __name__ == "__main__":
    generar()
