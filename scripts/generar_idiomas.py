
import json
import sys
from pathlib import Path
from urllib.parse import urlsplit, urlunsplit

from bs4 import BeautifulSoup

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "scripts" / "translations.json"
OUTPUT = ROOT / "preview_idiomas"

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
    "en": {
        "lang": "en",
        "locale": "en_US"
    },
    "pt": {
        "lang": "pt-BR",
        "locale": "pt_BR"
    }
}

with SOURCE.open(encoding="utf-8") as archivo:
    traducciones = json.load(archivo)


def traducir_pagina(soup, idioma):

    diccionario = traducciones[idioma]
    faltantes = set()
    contador = 0

    def obtener(clave):

        nonlocal contador

        valor = diccionario.get(clave)

        if not valor:
            faltantes.add(clave)
            return None

        contador += 1
        return valor

    # Textos y contenido HTML

    for elemento in soup.select("[data-i18n]"):

        clave = elemento["data-i18n"]
        valor = obtener(clave)

        if valor is None:
            continue

        elemento.clear()

        if elemento.name == "title":
            elemento.string = valor
        else:
            fragmento = BeautifulSoup(
                valor,
                "html.parser"
            )

            for hijo in list(fragmento.contents):
                elemento.append(hijo)

    # Traduccion de atributos

    atributos = {
        "data-i18n-content": "content",
        "data-i18n-placeholder": "placeholder",
        "data-i18n-aria-label": "aria-label"
    }

    for origen, destino in atributos.items():

        for elemento in soup.select(f"[{origen}]"):

            valor = obtener(elemento[origen])

            if valor is not None:
                elemento[destino] = valor

    return contador, faltantes


def adaptar_rutas(soup):

    recursos = (
        "img/",
        "css/",
        "js/",
        "php/",
        "fonts/",
        "assets/"
    )

    for atributo in ["href", "src", "action", "poster"]:

        for elemento in soup.select(f"[{atributo}]"):

            valor = elemento[atributo]
            partes = urlsplit(valor)

            # No modificar enlaces externos.
            if partes.scheme or partes.netloc:
                continue

            ruta = partes.path

            if ruta.startswith(recursos):

                elemento[atributo] = urlunsplit((
                    "",
                    "",
                    "/" + ruta,
                    partes.query,
                    partes.fragment
                ))

    return soup


def configurar_idioma(soup, idioma):

    configuracion = IDIOMAS[idioma]

    soup.html["lang"] = configuracion["lang"]
    soup.html["data-lang"] = idioma

    for boton in soup.select(".lang-btn"):

        activo = boton.get("data-lang") == idioma

        clases = [
            clase
            for clase in boton.get("class", [])
            if clase != "active"
        ]

        if activo:
            clases.append("active")

        boton["class"] = clases

        boton["aria-pressed"] = (
            "true" if activo else "false"
        )

    locale = soup.find(
        "meta",
        property="og:locale"
    )

    if locale:
        locale["content"] = configuracion["locale"]


def proteger_preview(soup, idioma):

    # Evitar indexacion de versiones de prueba.

    for meta in soup.find_all("meta"):
        if meta.get("name", "").lower() == "robots":
            meta.decompose()

    robots = soup.new_tag("meta")
    robots["name"] = "robots"
    robots["content"] = "noindex, nofollow"

    soup.head.append(robots)

    # No enviar formularios reales desde la prueba.

    for formulario in soup.find_all("form"):
        formulario["onsubmit"] = "return false;"

    # Evitar que localStorage cambie el idioma
    # inicial durante esta prueba.

    script = soup.new_tag("script")

    script.string = (
        "try { "
        f"localStorage.setItem('amerika-lang', '{idioma}');"
        " } catch (e) {}"
    )

    soup.head.insert(0, script)


resultados = []
errores = []

print("\n" + "=" * 70)
print("GENERACION MULTILINGUE - COMERCIAL AMERIKA")
print("=" * 70)

for idioma in IDIOMAS:

    destino = OUTPUT / idioma

    destino.mkdir(
        parents=True,
        exist_ok=True
    )

    for pagina in PAGINAS:

        origen = ROOT / pagina

        if not origen.is_file():

            errores.append(
                f"Archivo inexistente: {pagina}"
            )

            continue

        html = origen.read_text(
            encoding="utf-8-sig"
        )

        soup = BeautifulSoup(
            html,
            "html.parser"
        )

        contador, faltantes = traducir_pagina(
            soup,
            idioma
        )

        adaptar_rutas(soup)

        configurar_idioma(
            soup,
            idioma
        )

        proteger_preview(
            soup,
            idioma
        )

        if faltantes:

            for clave in sorted(faltantes):

                errores.append(
                    f"{idioma}/{pagina}: {clave}"
                )

            estado = "REVISAR"

        else:

            (destino / pagina).write_text(
                str(soup),
                encoding="utf-8"
            )

            estado = "CORRECTO"

        resultados.append({
            "idioma": idioma.upper(),
            "pagina": pagina,
            "traducciones": contador,
            "faltantes": len(faltantes),
            "estado": estado
        })


print(
    f"\n{'Idioma':<8}"
    f"{'Pagina':<20}"
    f"{'Textos':>10}"
    f"{'Faltantes':>12}"
    f"{'Estado':>15}"
)

print("-" * 70)

for resultado in resultados:

    print(
        f"{resultado['idioma']:<8}"
        f"{resultado['pagina']:<20}"
        f"{resultado['traducciones']:>10}"
        f"{resultado['faltantes']:>12}"
        f"{resultado['estado']:>15}"
    )

correctas = sum(
    r["estado"] == "CORRECTO"
    for r in resultados
)

print(f"\nPaginas generadas: {correctas}/20")

if errores:

    print("\nINCIDENCIAS:")

    for error in errores:
        print(f"ERROR | {error}")

    sys.exit(1)

print(f"\nDirectorio: {OUTPUT}")
print("GENERACION DE PRUEBA COMPLETADA")
