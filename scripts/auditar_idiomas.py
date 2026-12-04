
import json
import sys
from pathlib import Path
from urllib.parse import urlsplit, unquote

from bs4 import BeautifulSoup

ROOT = Path(__file__).resolve().parent.parent
PREVIEW = ROOT / "preview_idiomas"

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

IDIOMAS = {
    "en": "en",
    "pt": "pt-BR"
}

with (ROOT / "scripts" / "translations.json").open(
    encoding="utf-8"
) as archivo:
    traducciones = json.load(archivo)


def normalizar_html(valor):

    fragmento = BeautifulSoup(
        valor,
        "html.parser"
    )

    return " ".join(
        fragmento.get_text(" ", strip=True).split()
    )


def resolver_ruta(valor, archivo):

    partes = urlsplit(valor)

    if partes.scheme or partes.netloc:
        return None

    if not partes.path:
        return None

    ruta = unquote(partes.path)

    if ruta.startswith("/"):
        return ROOT / ruta.lstrip("/")

    return archivo.parent / ruta


def auditar_pagina(archivo, idioma):

    errores = []
    avisos = []

    if not archivo.is_file():
        return ["Archivo inexistente"], []

    soup = BeautifulSoup(
        archivo.read_text(encoding="utf-8"),
        "html.parser"
    )

    diccionario = traducciones[idioma]

    # Idioma del documento

    if soup.html.get("lang") != IDIOMAS[idioma]:
        errores.append("Atributo lang incorrecto")

    if soup.html.get("data-lang") != idioma:
        errores.append("Atributo data-lang incorrecto")

    # Proteccion contra indexacion de pruebas

    robots = soup.find("meta", attrs={"name": "robots"})

    if not robots or "noindex" not in robots.get(
        "content", ""
    ):
        errores.append("Falta proteccion noindex")

    # Textos traducidos

    for elemento in soup.select("[data-i18n]"):

        clave = elemento["data-i18n"]
        esperado = diccionario.get(clave)

        if esperado is None:
            errores.append(f"Clave inexistente: {clave}")
            continue

        actual = " ".join(
            elemento.get_text(" ", strip=True).split()
        )

        if actual != normalizar_html(esperado):
            errores.append(
                f"Texto diferente: {clave}"
            )

    # Atributos traducidos

    atributos = {
        "data-i18n-content": "content",
        "data-i18n-placeholder": "placeholder",
        "data-i18n-aria-label": "aria-label"
    }

    for origen, destino in atributos.items():

        for elemento in soup.select(f"[{origen}]"):

            clave = elemento[origen]
            esperado = diccionario.get(clave)

            if esperado is None:
                errores.append(
                    f"Clave inexistente: {clave}"
                )

            elif elemento.get(destino) != esperado:
                errores.append(
                    f"Atributo diferente: {clave}"
                )

    # Recursos y enlaces locales

    for atributo in ["href", "src", "action", "poster"]:

        for elemento in soup.select(f"[{atributo}]"):

            valor = elemento[atributo]
            ruta = resolver_ruta(valor, archivo)

            if ruta is None:
                continue

            if not ruta.exists():
                errores.append(
                    f"Ruta inexistente: {valor}"
                )

    # Encabezados

    if len(soup.find_all("h1")) != 1:
        errores.append("Cantidad incorrecta de H1")

    # Metadatos principales

    if not soup.title or not soup.title.get_text(strip=True):
        errores.append("Titulo inexistente o vacio")

    descripcion = soup.find(
        "meta",
        attrs={"name": "description"}
    )

    if not descripcion or not descripcion.get("content"):
        errores.append("Meta description inexistente")

    # Formularios de prueba

    for formulario in soup.find_all("form"):

        if formulario.get("onsubmit") != "return false;":
            errores.append(
                "Formulario de prueba sin bloqueo"
            )

    # Selector de idiomas: escritorio y movil

    menus = soup.select(".lang-menu")

    if len(menus) != 2:
        errores.append(
            "Cantidad incorrecta de selectores de idiomas"
        )

    for indice, menu in enumerate(menus, start=1):

        botones = menu.select(".lang-btn")
        activos = menu.select(".lang-btn.active")

        idiomas = sorted(
            boton.get("data-lang", "")
            for boton in botones
        )

        if idiomas != ["en", "es", "pt"]:
            errores.append(
                f"Idiomas incorrectos en selector {indice}"
            )

        if len(activos) != 1:
            errores.append(
                f"Cantidad incorrecta de activos en selector {indice}"
            )

        elif activos[0].get("data-lang") != idioma:
            errores.append(
                f"Idioma activo incorrecto en selector {indice}"
            )

        for boton in botones:

            esperado = (
                "true"
                if boton.get("data-lang") == idioma
                else "false"
            )

            if boton.get("aria-pressed") != esperado:
                errores.append(
                    f"aria-pressed incorrecto en selector {indice}"
                )

    # Canonical provisional

    canonical = soup.find("link", rel="canonical")

    if not canonical:
        errores.append("Canonical inexistente")

    # El canonical definitivo se configurara
    # en la siguiente etapa.

    return (
        list(dict.fromkeys(errores)),
        list(dict.fromkeys(avisos))
    )


resultados = []

print("\n" + "=" * 70)
print("AUDITORIA MULTILINGUE - COMERCIAL AMERIKA")
print("=" * 70)

for idioma in IDIOMAS:

    for pagina in PAGINAS:

        archivo = PREVIEW / idioma / pagina

        errores, avisos = auditar_pagina(
            archivo,
            idioma
        )

        estado = (
            "ERROR" if errores else
            "REVISAR" if avisos else
            "CORRECTO"
        )

        resultados.append({
            "idioma": idioma.upper(),
            "pagina": pagina,
            "errores": errores,
            "avisos": avisos,
            "estado": estado
        })


print(
    f"\n{'Idioma':<8}"
    f"{'Pagina':<20}"
    f"{'Errores':>10}"
    f"{'Avisos':>10}"
    f"{'Estado':>15}"
)

print("-" * 70)

for resultado in resultados:

    print(
        f"{resultado['idioma']:<8}"
        f"{resultado['pagina']:<20}"
        f"{len(resultado['errores']):>10}"
        f"{len(resultado['avisos']):>10}"
        f"{resultado['estado']:>15}"
    )

print("\nDETALLE DE INCIDENCIAS")

for resultado in resultados:

    for error in resultado["errores"]:

        print(
            f"ERROR | "
            f"{resultado['idioma']}/"
            f"{resultado['pagina']} | "
            f"{error}"
        )

    for aviso in resultado["avisos"]:

        print(
            f"AVISO | "
            f"{resultado['idioma']}/"
            f"{resultado['pagina']} | "
            f"{aviso}"
        )

correctas = sum(
    r["estado"] == "CORRECTO"
    for r in resultados
)

print(f"\nPaginas correctas: {correctas}/20")

informe = ROOT / "scripts" / "informe_idiomas.json"

informe.write_text(
    json.dumps(
        resultados,
        ensure_ascii=False,
        indent=2
    ),
    encoding="utf-8"
)

print(f"Informe: {informe}")

if correctas == 20:
    print("AUDITORIA MULTILINGUE SUPERADA")

sys.exit(
    1 if any(r["errores"] for r in resultados) else 0
)
