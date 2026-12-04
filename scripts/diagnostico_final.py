from pathlib import Path
import json

ROOT = Path(__file__).resolve().parent.parent
CARPETA = ROOT / "informes_lighthouse"

ultima = max(
    (p for p in CARPETA.iterdir() if p.is_dir()),
    key=lambda p: p.name
)

resultado = []

for archivo in sorted(ultima.glob("*.json")):
    datos = json.loads(archivo.read_text(encoding="utf-8-sig"))

    if "audits" not in datos:
        continue

    audits = datos["audits"]

    informe = {
        "pagina": archivo.stem,
        "fecha": datos.get("fetchTime"),
        "metricas": {},
        "diagnostico": {},
        "accesibilidad": {}
    }

    for clave in [
        "total-blocking-time",
        "largest-contentful-paint",
        "cumulative-layout-shift"
    ]:
        informe["metricas"][clave] = audits.get(
            clave, {}
        ).get("numericValue")

    for clave in [
        "mainthread-work-breakdown",
        "bootup-time",
        "long-tasks",
        "forced-reflow-insight",
        "layout-shifts",
        "layout-shift-culprits-insight",
        "lcp-breakdown-insight",
        "third-parties-insight"
    ]:
        audit = audits.get(clave, {})

        informe["diagnostico"][clave] = {
            "valor": audit.get("displayValue"),
            "items": audit.get(
                "details", {}
            ).get("items", [])
        }

    for clave in [
        "color-contrast",
        "landmark-one-main"
    ]:
        audit = audits.get(clave, {})

        if audit.get("score") == 0:
            informe["accesibilidad"][clave] = [
                {
                    "selector": item.get(
                        "node", {}
                    ).get("selector"),
                    "explicacion": item.get(
                        "node", {}
                    ).get("explanation")
                }
                for item in audit.get(
                    "details", {}
                ).get("items", [])
            ]

    resultado.append(informe)
    print("OK |", archivo.stem)

salida = ROOT / "scripts" / "diagnostico_final.json"

salida.write_text(
    json.dumps(resultado, ensure_ascii=False, indent=2),
    encoding="utf-8"
)

print("-" * 60)
print("Auditoria:", ultima.name)
print("Informes analizados:", len(resultado))
print("Archivo generado:", salida)
print("Ningun archivo del sitio fue modificado.")
