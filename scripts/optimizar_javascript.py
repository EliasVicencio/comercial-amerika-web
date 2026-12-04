
from pathlib import Path
from datetime import datetime
import argparse
import re
import shutil

ROOT = Path(__file__).resolve().parent.parent
ARCHIVO = ROOT / "js" / "main.js"

parser = argparse.ArgumentParser()
parser.add_argument("--apply", action="store_true")
args = parser.parse_args()

original = ARCHIVO.read_bytes()
codigo = original.decode("utf-8")

# Limitar la búsqueda exclusivamente a initNsStepper.
inicio = codigo.index("function initNsStepper()")
fin = codigo.index("function initAgeGate()", inicio)

funcion = codigo[inicio:fin]

patron = re.compile(
    r"(?m)^[ \t]*// Desplazamiento automático "
    r"de las etapas en móviles[ \t]*\r?\n"
    r".*?"
    r"^[ \t]{6}\}[ \t]*(?=\r?$)",
    re.DOTALL
)

bloques = list(patron.finditer(funcion))

print("=" * 65)
print("OPTIMIZACION DE JAVASCRIPT - COMERCIAL AMERIKA")
print("=" * 65)
print("Modo:", "APLICACION" if args.apply else "SIMULACION")
print("Archivo:", ARCHIVO)
print("Bloques encontrados:", len(bloques))

if len(bloques) != 2:
    raise SystemExit(
        "ERROR: Se esperaban exactamente dos bloques. "
        "No se modifico el archivo."
    )

primero, segundo = bloques

if primero.group().strip() != segundo.group().strip():
    raise SystemExit(
        "ERROR: Los bloques no son identicos. "
        "No se modifico el archivo."
    )

nuevo = (
    codigo[:inicio + segundo.start()]
    + codigo[inicio + segundo.end():]
)

nuevo_bytes = nuevo.encode("utf-8")

print("Bloques duplicados eliminados: 1")
print("Bloques conservados: 1")
print("Peso original:", len(original), "bytes")
print("Peso optimizado:", len(nuevo_bytes), "bytes")
print("Bytes eliminados:", len(original) - len(nuevo_bytes))
print("Errores: 0")

if args.apply:
    fecha = datetime.now().strftime("%Y%m%d-%H%M%S-%f")
    respaldo = ROOT / "backups" / "javascript" / fecha
    respaldo.mkdir(parents=True, exist_ok=False)

    shutil.copy2(ARCHIVO, respaldo / "main.js")

    temporal = ARCHIVO.with_suffix(".js.tmp")
    temporal.write_bytes(nuevo_bytes)
    temporal.replace(ARCHIVO)

    print("Respaldo:", respaldo)
    print("CAMBIOS APLICADOS CORRECTAMENTE")
else:
    print("SIMULACION COMPLETADA")
    print("No se modificaron archivos.")
