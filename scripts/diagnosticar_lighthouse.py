
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CARPETA = ROOT / "informes_lighthouse"

AUDITORIAS = [
    "mainthread-work-breakdown",
    "bootup-time",
    "long-tasks",
    "unused-javascript",
    "unused-css-rules",
    "render-blocking-resources",
    "render-blocking-insight",
    "third-parties-insight",
    "forced-reflow-insight",
    "layout-shifts",
    "layout-shift-culprits-insight",
    "largest-contentful-paint-element",
    "lcp-breakdown-insight",
    "lcp-discovery-insight",
    "network-dependency-tree-insight",
    "font-display-insight",
    "font-display",
    "dom-size",
    "dom-size-insight"
]

informes = {}

# Seleccionar el informe mas reciente
# de cada pagina y dispositivo.

for archivo in sorted(
    CARPETA.glob("*/*.json"),
    key=lambda p: p.stat().st_mtime
):

    if archivo.name == "resumen.json":
        continue

    datos = json.loads(
        archivo.read_text(encoding="utf-8-sig")
    )

    if "audits" not in datos:
        continue

    informes[archivo.stem] = {
        "archivo": archivo,
        "datos": datos
    }

if not informes:
    raise SystemExit(
        "ERROR: No se encontraron informes Lighthouse"
    )

salida = []

def imprimir(texto=""):

    print(texto)
    salida.append(str(texto))


imprimir("=" * 80)
imprimir("DIAGNOSTICO LIGHTHOUSE - COMERCIAL AMERIKA")
imprimir("=" * 80)

imprimir(f"Informes encontrados: {len(informes)}")

for nombre, informe in sorted(informes.items()):

    datos = informe["datos"]
    audits = datos["audits"]

    imprimir("\n" + "=" * 80)
    imprimir(nombre.upper())
    imprimir("=" * 80)

    imprimir(
        f"Informe: {informe['archivo'].parent.name}"
    )

    imprimir(
        f"URL: {datos.get('finalDisplayedUrl', '')}"
    )

    for categoria, valor in datos.get(
        "categories", {}
    ).items():

        score = valor.get("score")

        if isinstance(score, (int, float)):

            imprimir(
                f"{categoria}: {score * 100:.0f}"
            )

    imprimir("\nMETRICAS PRINCIPALES")

    for clave in [
        "first-contentful-paint",
        "largest-contentful-paint",
        "total-blocking-time",
        "cumulative-layout-shift",
        "speed-index"
    ]:

        auditoria = audits.get(clave, {})

        imprimir(
            f"{clave}: "
            f"{auditoria.get('displayValue', auditoria.get('numericValue', '-'))}"
        )

    imprimir("\nDIAGNOSTICOS DE RENDIMIENTO")

    for clave in AUDITORIAS:

        auditoria = audits.get(clave)

        if not auditoria:
            continue

        imprimir("\n" + "-" * 60)
        imprimir(clave)
        imprimir(auditoria.get("title", ""))

        imprimir(
            f"Score: {auditoria.get('score')}"
        )

        imprimir(
            f"Valor: {auditoria.get('displayValue', '-')}"
        )

        detalles = auditoria.get("details")

        if detalles:

            imprimir(
                json.dumps(
                    detalles,
                    ensure_ascii=False,
                    indent=2
                )
            )

    imprimir("\nPROBLEMAS DE ACCESIBILIDAD")

    categoria = datos.get(
        "categories", {}
    ).get("accessibility", {})

    for referencia in categoria.get(
        "auditRefs", []
    ):

        clave = referencia["id"]
        auditoria = audits.get(clave, {})

        score = auditoria.get("score")

        if not isinstance(score, (int, float)):
            continue

        if score >= 1:
            continue

        imprimir("\n" + "-" * 60)
        imprimir(clave)
        imprimir(auditoria.get("title", ""))

        imprimir(
            json.dumps(
                auditoria.get("details", {}),
                ensure_ascii=False,
                indent=2
            )
        )

destino = ROOT / "scripts" / "diagnostico_lighthouse.txt"

destino.write_text(
    "\n".join(salida),
    encoding="utf-8"
)

print("\n" + "=" * 80)
print("DIAGNOSTICO COMPLETADO")
print(f"Informes analizados: {len(informes)}")
print(f"Archivo generado: {destino}")
print("Ningun archivo del sitio fue modificado")
