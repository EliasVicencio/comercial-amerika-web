
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
IMG = ROOT / "img"
OUTPUT = IMG / "favicon"

OUTPUT.mkdir(parents=True, exist_ok=True)

with Image.open(IMG / "logo.webp") as original:
    logo = original.convert("RGBA")

# Eliminar margenes transparentes
bbox = logo.getbbox()

if bbox:
    logo = logo.crop(bbox)

def crear_icono(size, fondo=(255, 255, 255, 255)):

    canvas = Image.new("RGBA", (size, size), fondo)

    margen = max(1, round(size * 0.08))
    disponible = size - margen * 2

    imagen = logo.copy()

    imagen.thumbnail(
        (disponible, disponible),
        Image.Resampling.LANCZOS
    )

    x = (size - imagen.width) // 2
    y = (size - imagen.height) // 2

    canvas.alpha_composite(imagen, (x, y))

    return canvas

archivos = {
    "favicon-16x16.png": 16,
    "favicon-32x32.png": 32,
    "favicon-192x192.png": 192,
    "apple-touch-icon.png": 180
}

for nombre, size in archivos.items():

    icono = crear_icono(size)

    icono.save(
        OUTPUT / nombre,
        optimize=True
    )

    print(f"OK | {nombre} | {size} x {size}")

crear_icono(48).save(
    ROOT / "favicon.ico",
    format="ICO",
    sizes=[(16, 16), (32, 32), (48, 48)]
)

print("OK | favicon.ico")
print("\nFavicons generados correctamente.")
