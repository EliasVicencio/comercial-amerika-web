
from pathlib import Path
from PIL import Image, ImageOps, ImageDraw, ImageFont, ImageEnhance
from io import BytesIO

# ==================================================
# CONFIGURACION
# ==================================================

ROOT = Path(__file__).resolve().parent.parent
IMG = ROOT / "img"
OUTPUT = IMG / "og"

OUTPUT.mkdir(parents=True, exist_ok=True)

WIDTH = 1200
HEIGHT = 630

NAVY = "#0D2240"
GREEN = "#52B044"
WHITE = "#FFFFFF"
PINK = "#F3DCE5"

RESAMPLE = Image.Resampling.LANCZOS

# ==================================================
# FUNCIONES AUXILIARES
# ==================================================

def fuente(size, bold=False):
    nombre = "arialbd.ttf" if bold else "arial.ttf"

    for ruta in [
        Path("C:/Windows/Fonts") / nombre,
        Path(nombre)
    ]:
        try:
            return ImageFont.truetype(str(ruta), size)
        except OSError:
            continue

    return ImageFont.load_default(size=size)


def lienzo(color=NAVY):
    return Image.new("RGBA", (WIDTH, HEIGHT), color)


def cargar(nombre):
    ruta = IMG / nombre

    if not ruta.exists():
        raise FileNotFoundError(f"No existe: {ruta}")

    with Image.open(ruta) as imagen:
        return ImageOps.exif_transpose(imagen).convert("RGBA")


def fotografia(canvas, nombre, caja, brillo=1):
    x, y, ancho, alto = caja

    imagen = ImageOps.fit(
        cargar(nombre),
        (ancho, alto),
        method=RESAMPLE
    )

    if brillo != 1:
        imagen = ImageEnhance.Brightness(imagen).enhance(brillo)

    canvas.alpha_composite(imagen, (x, y))


def logo(canvas, nombre, caja):
    x, y, ancho, alto = caja

    imagen = cargar(nombre)

    imagen.thumbnail(
        (ancho, alto),
        RESAMPLE
    )

    posicion = (
        x + (ancho - imagen.width) // 2,
        y + (alto - imagen.height) // 2
    )

    canvas.alpha_composite(imagen, posicion)


def texto(canvas, contenido, posicion, size, color=WHITE):
    draw = ImageDraw.Draw(canvas)

    draw.text(
        posicion,
        contenido,
        font=fuente(size, bold=True),
        fill=color,
        anchor="mm"
    )


def barra_inferior(canvas):
    draw = ImageDraw.Draw(canvas)

    draw.rectangle(
        (0, HEIGHT - 12, WIDTH, HEIGHT),
        fill=GREEN
    )


def guardar(canvas, nombre):
    ruta = OUTPUT / nombre
    imagen = canvas.convert("RGB")

    for calidad in range(92, 49, -4):
        buffer = BytesIO()

        imagen.save(
            buffer,
            format="JPEG",
            quality=calidad,
            optimize=True,
            progressive=True
        )

        if buffer.tell() <= 300 * 1024 or calidad == 52:
            ruta.write_bytes(buffer.getvalue())
            break

    peso = ruta.stat().st_size / 1024

    print(f"OK | {nombre} | 1200 x 630 | {peso:.1f} KB")


# ==================================================
# 1. COMERCIAL AMERIKA
# ==================================================

def generar_amerika():
    canvas = lienzo()

    fotografia(
        canvas,
        "hero-comercial.webp",
        (650, 0, 550, 630),
        brillo=0.75
    )

    logo(
        canvas,
        "logo.webp",
        (70, 130, 510, 320)
    )

    barra_inferior(canvas)
    guardar(canvas, "og-amerika.jpg")


# ==================================================
# 2. PORTAFOLIO DE MARCAS
# ==================================================

def generar_marcas():
    canvas = lienzo()

    logo(canvas, "logo.webp", (425, 30, 350, 110))

    draw = ImageDraw.Draw(canvas)

    tarjetas = [
        ("drinkball.webp", 70, 175),
        ("logo-pink-moon.webp", 620, 175),
        ("comary.webp", 70, 385),
        ("Logo_Vieira-removebg-preview.webp", 620, 385)
    ]

    for nombre, x, y in tarjetas:

        draw.rounded_rectangle(
            (x, y, x + 510, y + 175),
            radius=24,
            fill=WHITE
        )

        logo(
            canvas,
            nombre,
            (x + 45, y + 25, 420, 125)
        )

    barra_inferior(canvas)
    guardar(canvas, "og-marcas.jpg")


# ==================================================
# 3. DRINKBALL
# ==================================================

def generar_drinkball():
    canvas = lienzo(WHITE)

    logo(
        canvas,
        "drinkball.webp",
        (110, 100, 980, 300)
    )

    draw = ImageDraw.Draw(canvas)

    draw.rectangle(
        (0, 470, WIDTH, HEIGHT),
        fill=NAVY
    )

    logo(
        canvas,
        "logo.webp",
        (400, 485, 400, 115)
    )

    barra_inferior(canvas)
    guardar(canvas, "og-drinkball.jpg")


# ==================================================
# 4. PINK MOON
# ==================================================

def generar_pinkmoon():
    canvas = lienzo(PINK)

    logo(
        canvas,
        "logo-pink-moon.webp",
        (110, 100, 980, 300)
    )

    draw = ImageDraw.Draw(canvas)

    draw.rectangle(
        (0, 470, WIDTH, HEIGHT),
        fill=NAVY
    )

    logo(
        canvas,
        "logo.webp",
        (400, 485, 400, 115)
    )

    barra_inferior(canvas)
    guardar(canvas, "og-pinkmoon.jpg")


# ==================================================
# 5. ROUTE TO MARKET
# ==================================================

def generar_routemarket():
    canvas = lienzo()

    fotografia(
        canvas,
        "bodega_corporativa.webp",
        (600, 0, 600, 315),
        brillo=0.85
    )

    fotografia(
        canvas,
        "punto_venta.webp",
        (600, 315, 600, 315),
        brillo=0.85
    )

    logo(
        canvas,
        "logo.webp",
        (60, 80, 480, 220)
    )

    texto(
        canvas,
        "ROUTE TO MARKET",
        (300, 390),
        42
    )

    barra_inferior(canvas)
    guardar(canvas, "og-routemarket.jpg")


# ==================================================
# EJECUCION
# ==================================================

if __name__ == "__main__":

    print("\nGenerando imagenes Open Graph...\n")

    generar_amerika()
    generar_marcas()
    generar_drinkball()
    generar_pinkmoon()
    generar_routemarket()

    print("\nProceso finalizado.")
    print(f"Carpeta: {OUTPUT}")
