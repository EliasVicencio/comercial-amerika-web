
import json
import sys
from pathlib import Path
from urllib.parse import urlparse, unquote

import requests
from bs4 import BeautifulSoup

ROOT = Path(__file__).resolve().parent.parent
DOMAIN = "www.comercialamerika.cl"

SCHEMA_URL = (
    "https://schema.org/version/latest/"
    "schemaorg-current-https.jsonld"
)

PAGINAS = {
    "index.html": "WebPage",
    "nosotros.html": "AboutPage",
    "marcas.html": "CollectionPage",
    "routemarket.html": "WebPage",
    "drinkball.html": "WebPage",
    "pinkmoon.html": "WebPage",
    "contacto.html": "ContactPage",
    "equipo.html": "AboutPage"
}

def recorrer(obj):
    if isinstance(obj, dict):
        yield obj
        for valor in obj.values():
            yield from recorrer(valor)
    elif isinstance(obj, list):
        for elemento in obj:
            yield from recorrer(elemento)


def nombre_schema(valor):
    return valor.replace(
        "https://schema.org/", ""
    ).replace(
        "http://schema.org/", ""
    ).removeprefix("schema:")


def lista(valor):
    return valor if isinstance(valor, list) else [valor]


# ==========================================
# DESCARGAR VOCABULARIO OFICIAL
# ==========================================

print("\nDescargando vocabulario Schema.org...\n")

try:
    respuesta = requests.get(SCHEMA_URL, timeout=30)
    respuesta.raise_for_status()
    vocabulario = respuesta.json()
except (requests.RequestException, ValueError) as error:
    sys.exit(f"No se pudo obtener Schema.org: {error}")

tipos = set()
propiedades = set()

for nodo in vocabulario["@graph"]:

    identificador = nombre_schema(
        nodo.get("@id", "")
    )

    categorias = lista(nodo.get("@type", []))

    if "rdfs:Class" in categorias:
        tipos.add(identificador)

    if "rdf:Property" in categorias:
        propiedades.add(identificador)

print(f"Tipos reconocidos: {len(tipos)}")
print(f"Propiedades reconocidas: {len(propiedades)}")

if not tipos or not propiedades:
    sys.exit("No se pudo interpretar el vocabulario.")


# ==========================================
# CARGAR PAGINAS
# ==========================================

datos = {}
errores_carga = {}

for archivo in PAGINAS:

    try:
        html = (ROOT / archivo).read_text(
            encoding="utf-8-sig"
        )

        soup = BeautifulSoup(html, "html.parser")

        scripts = soup.find_all(
            "script",
            type="application/ld+json"
        )

        if not scripts:
            raise ValueError("No contiene JSON-LD")

        bloques = [
            json.loads(script.get_text())
            for script in scripts
        ]

        canonical = soup.find(
            "link", rel="canonical"
        )

        datos[archivo] = {
            "bloques": bloques,
            "canonical": (
                canonical.get("href", "")
                if canonical else ""
            )
        }

    except (OSError, ValueError) as error:
        errores_carga[archivo] = str(error)


# ==========================================
# IDENTIFICADORES GLOBALES
# ==========================================

ids_globales = set()

for pagina in datos.values():
    for nodo in recorrer(pagina["bloques"]):
        if "@id" in nodo and "@type" in nodo:
            ids_globales.add(nodo["@id"])


# ==========================================
# AUDITORIA
# ==========================================

resultados = []

for archivo, tipo_esperado in PAGINAS.items():

    errores = []
    advertencias = []

    if archivo in errores_carga:

        errores.append(errores_carga[archivo])

    else:

        pagina = datos[archivo]
        bloques = pagina["bloques"]
        canonical = pagina["canonical"]

        nodos = list(recorrer(bloques))
        ids_locales = set()

        # Contexto Schema.org

        for bloque in bloques:
            if not isinstance(bloque, dict):
                errores.append("Bloque JSON-LD no esperado")
                continue

            if bloque.get("@context") not in [
                "https://schema.org",
                "https://schema.org/"
            ]:
                errores.append("Contexto Schema.org incorrecto")

        # Canonical

        if not canonical:
            errores.append("Canonical no encontrado")

        paginas_schema = [
            nodo for nodo in nodos
            if tipo_esperado in lista(
                nodo.get("@type", [])
            )
        ]

        if not paginas_schema:
            errores.append(
                f"Falta tipo principal: {tipo_esperado}"
            )

        elif not any(
            nodo.get("url") == canonical
            for nodo in paginas_schema
        ):
            errores.append(
                "URL Schema.org distinta del canonical"
            )

        for nodo in nodos:

            # Validar tipos

            for tipo in lista(nodo.get("@type", [])):
                if nombre_schema(tipo) not in tipos:
                    errores.append(
                        f"Tipo desconocido: {tipo}"
                    )

            # Validar propiedades

            for propiedad in nodo:

                if propiedad.startswith("@"):
                    continue

                if nombre_schema(propiedad) not in propiedades:
                    errores.append(
                        f"Propiedad desconocida: {propiedad}"
                    )

            # Validar identificadores

            identificador = nodo.get("@id")

            if identificador:

                if "@type" in nodo:

                    if identificador in ids_locales:
                        advertencias.append(
                            f"Entidad repetida: {identificador}"
                        )

                    ids_locales.add(identificador)

                elif identificador not in ids_globales:

                    advertencias.append(
                        f"Referencia no definida: {identificador}"
                    )

            # Validar imagenes y logos locales

            for campo in ["image", "logo"]:

                for imagen in lista(nodo.get(campo, [])):

                    if not isinstance(imagen, str):
                        continue

                    url = urlparse(imagen)

                    if url.hostname == DOMAIN:

                        ruta = ROOT / unquote(
                            url.path.lstrip("/")
                        )

                        if not ruta.is_file():
                            errores.append(
                                f"Imagen inexistente: {url.path}"
                            )

    errores = list(dict.fromkeys(errores))
    advertencias = list(dict.fromkeys(advertencias))

    estado = (
        "ERROR" if errores else
        "REVISAR" if advertencias else
        "CORRECTO"
    )

    resultados.append({
        "archivo": archivo,
        "errores": errores,
        "advertencias": advertencias,
        "estado": estado
    })


# ==========================================
# INFORME
# ==========================================

print("\n" + "=" * 70)
print("AUDITORIA SCHEMA.ORG - COMERCIAL AMERIKA")
print("=" * 70)

print(
    f"{'Archivo':<20}"
    f"{'Errores':>10}"
    f"{'Avisos':>10}"
    f"{'Estado':>15}"
)

print("-" * 70)

for resultado in resultados:

    print(
        f"{resultado['archivo']:<20}"
        f"{len(resultado['errores']):>10}"
        f"{len(resultado['advertencias']):>10}"
        f"{resultado['estado']:>15}"
    )

print("\nDETALLE DE OBSERVACIONES")

for resultado in resultados:

    for error in resultado["errores"]:
        print(f"ERROR | {resultado['archivo']} | {error}")

    for aviso in resultado["advertencias"]:
        print(f"AVISO | {resultado['archivo']} | {aviso}")

correctas = sum(
    r["estado"] == "CORRECTO"
    for r in resultados
)

print(f"\nPaginas correctas: {correctas}/{len(PAGINAS)}")

if correctas == len(PAGINAS):
    print("AUDITORIA LOCAL SUPERADA")

sys.exit(
    1 if any(r["errores"] for r in resultados) else 0
)
