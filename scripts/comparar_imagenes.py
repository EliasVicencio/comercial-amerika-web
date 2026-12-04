
import json
from html import escape
from pathlib import Path
from urllib.parse import quote

ROOT = Path(__file__).resolve().parent.parent

INFORME = ROOT / "scripts" / "informe_optimizacion.json"
PREVIEW = ROOT / "preview_imagenes"
DESTINO = PREVIEW / "comparacion.html"

datos = json.loads(
    INFORME.read_text(encoding="utf-8")
)

if datos["errores"]:
    raise SystemExit(
        "ERROR: Existen errores de optimizacion"
    )

imagenes = [
    r for r in datos["resultados"]
    if r["estado"] == "OPTIMIZADA"
]

tarjetas = []

for indice, imagen in enumerate(imagenes, start=1):

    archivo = imagen["archivo"]

    original = ROOT / archivo
    optimizada = PREVIEW / archivo

    if not original.is_file() or not optimizada.is_file():

        raise SystemExit(
            f"ERROR: Archivo inexistente: {archivo}"
        )

    ruta_original = "../" + quote(archivo)
    ruta_optimizada = quote(archivo)

    peso_original = imagen["bytes_originales"] / 1024
    peso_final = imagen["bytes_finales"] / 1024
    ahorro = imagen["ahorro_porcentaje"]

    dimensiones_originales = " x ".join(
        map(str, imagen["dimensiones_originales"])
    )

    dimensiones_finales = " x ".join(
        map(str, imagen["dimensiones_finales"])
    )

    tarjetas.append(f"""
    <article class="tarjeta">

        <div class="encabezado">
            <h2>{indice}. {escape(archivo)}</h2>
            <span class="ahorro">-{ahorro:.2f}%</span>
        </div>

        <div class="comparacion">

            <section>
                <h3>Original</h3>

                <a href="{ruta_original}" target="_blank"
                   rel="noopener">
                    <img src="{ruta_original}"
                         loading="lazy"
                         alt="Imagen original">
                </a>

                <p>
                    {peso_original:.2f} KB |
                    {dimensiones_originales} px
                </p>
            </section>

            <section>
                <h3>Optimizada</h3>

                <a href="{ruta_optimizada}" target="_blank"
                   rel="noopener">
                    <img src="{ruta_optimizada}"
                         loading="lazy"
                         alt="Imagen optimizada">
                </a>

                <p>
                    {peso_final:.2f} KB |
                    {dimensiones_finales} px
                </p>
            </section>

        </div>

        <label class="revision">
            <input type="checkbox" class="validacion">
            Calidad visual aprobada
        </label>

    </article>
    """)

contenido = "".join(tarjetas)

peso_original = datos["peso_original_bytes"] / 1024**2
peso_final = datos["peso_estimado_bytes"] / 1024**2
reduccion = datos["reduccion_porcentaje"]

html = f"""<!DOCTYPE html>
<html lang="es-CL">

<head>

    <meta charset="UTF-8">

    <meta name="viewport"
          content="width=device-width, initial-scale=1">

    <meta name="robots" content="noindex, nofollow">

    <title>Auditoria visual | Comercial Amerika</title>

    <style>

        * {{
            box-sizing: border-box;
        }}

        body {{
            margin: 0;
            font-family: Arial, sans-serif;
            background: #f1f5f9;
            color: #0D2240;
        }}

        header {{
            background: #0D2240;
            color: white;
            padding: 35px 20px;
            text-align: center;
        }}

        main {{
            max-width: 1200px;
            margin: auto;
            padding: 24px;
        }}

        .resumen {{
            background: white;
            padding: 24px;
            border-radius: 12px;
            margin-bottom: 24px;
        }}

        .progreso {{
            height: 12px;
            background: #e2e8f0;
            border-radius: 10px;
            overflow: hidden;
        }}

        #barra {{
            height: 100%;
            width: 0%;
            background: #52B044;
            transition: width .2s;
        }}

        .tarjeta {{
            background: white;
            border-radius: 12px;
            padding: 24px;
            margin-bottom: 24px;
            border: 1px solid #e2e8f0;
        }}

        .tarjeta.aprobada {{
            border-color: #52B044;
        }}

        .encabezado {{
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 12px;
        }}

        h2 {{
            font-size: 18px;
            overflow-wrap: anywhere;
        }}

        h3 {{
            font-size: 16px;
        }}

        .ahorro {{
            color: #287d20;
            font-weight: bold;
        }}

        .comparacion {{
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 20px;
        }}

        .comparacion section {{
            min-width: 0;
            text-align: center;
        }}

        img {{
            display: block;
            width: 100%;
            height: 350px;
            object-fit: contain;
            border-radius: 8px;
            background-color: white;
            background-image:
                conic-gradient(
                    #e2e8f0 25%,
                    white 0 50%,
                    #e2e8f0 0 75%,
                    white 0
                );
            background-size: 20px 20px;
        }}

        .revision {{
            display: block;
            padding: 15px;
            background: #f1f5f9;
            border-radius: 8px;
            margin-top: 15px;
            cursor: pointer;
        }}

        input {{
            accent-color: #52B044;
        }}

        @media (max-width: 650px) {{

            main {{
                padding: 12px;
            }}

            .tarjeta {{
                padding: 12px;
            }}

            .comparacion {{
                gap: 8px;
            }}

            img {{
                height: 200px;
            }}

        }}

    </style>

</head>

<body>

    <header>
        <h1>Comercial Amerika</h1>
        <p>Auditoria visual de optimizacion de imagenes</p>
    </header>

    <main>

        <div class="resumen">

            <h2>Resumen de optimizacion</h2>

            <p>
                Peso original:
                <strong>{peso_original:.2f} MB</strong>
            </p>

            <p>
                Peso optimizado:
                <strong>{peso_final:.2f} MB</strong>
            </p>

            <p>
                Reduccion:
                <strong>{reduccion:.2f}%</strong>
            </p>

            <p id="contador">
                Imagenes aprobadas: 0/{len(imagenes)}
            </p>

            <div class="progreso">
                <div id="barra"></div>
            </div>

            <p>
                Haz clic en las imagenes para
                revisar su resolucion completa.
            </p>

        </div>

        {contenido}

    </main>

    <script>

        const controles = [
            ...document.querySelectorAll('.validacion')
        ];

        function actualizar() {{

            const aprobadas = controles.filter(
                control => control.checked
            ).length;

            document.getElementById('contador').textContent =
                'Imagenes aprobadas: ' +
                aprobadas + '/' + controles.length;

            document.getElementById('barra').style.width =
                (aprobadas / controles.length * 100) + '%';

            controles.forEach(control => {{

                control.closest('.tarjeta')
                    .classList.toggle(
                        'aprobada',
                        control.checked
                    );

            }});

        }}

        controles.forEach(control => {{
            control.addEventListener('change', actualizar);
        }});

        actualizar();

    </script>

</body>
</html>
"""

DESTINO.write_text(
    html,
    encoding="utf-8"
)

print("=" * 65)
print("COMPARADOR VISUAL - COMERCIAL AMERIKA")
print("=" * 65)
print(f"Imagenes para comparar: {len(imagenes)}")
print(f"Archivo generado: {DESTINO}")
print("Ninguna imagen original fue modificada")
print("COMPARADOR VISUAL GENERADO")
