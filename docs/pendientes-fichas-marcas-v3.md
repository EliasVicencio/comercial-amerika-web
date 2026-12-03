# Pendientes de validación - fichas y marcas (evaluación v3, 30-11-2026)

## Cambios realizados
- Misión y visión oficiales, versiones cortas y traducciones ES / EN / PT; eliminada la repetición de «Misión» encima de las tarjetas.
- DrinkBall: corregidos ALT de Milkshake Chocolate, Milkshake Morango y Doce de Leite; Torta de Limao agrupada visualmente como cremoso, Mate Limao Spritz como clásico; unificación de «% vol.» y explicación de Doce de Leite.
- Pink Moon: la etiqueta visible ya no usa «Vinos Frisantes» sin respaldo de la inscripción SAG, sino «Bebidas frisantes».
- Ambas páginas: texto «Importa y distribuye: Comercial Amerika SpA» y prohibición de venta a menores, en los tres idiomas.
- Se conserva la advertencia sanitaria ya existente y el control 18+. **No se certifica conformidad normativa con la advertencia actual**.

## Pendientes antes de publicar / certificar la sección alcohol
1. **MINSAL:** el Decreto 98/2023, art. 7, y su manual gráfico requieren advertencia con fondo negro, letras blancas mayúsculas, logo MINSAL, **en la esquina superior derecha** y con **al menos el 15%** de la superficie de cada aviso gráfico o publicitario. El actual bloque separado dentro de la página **no demuestra cumplir ese formato**. Preparar un diseño y validar con asesoría legal la aplicación en cada formato gráfico responsive.
2. **SAG / documentación del producto:** comprobar denominación oficial de Pink Moon, sabores registrados de DrinkBall («Torta de Limao» frente a «Limão», «Mate Limao Spritz», «Doce de Leite»), ingredientes y graduaciones; hasta ese momento **no se corrigieron nombres registrados ni graduaciones por conjetura**.
3. **Comary:** verificar descripciones de todos los sabores y formatos de Pink Moon; el informe detectó textos duplicados o potencialmente no oficiales. No atribuir características organolépticas o disponibilidad en retail sin respaldo.
4. **Activos gráficos:** en el repositorio las imágenes se denominan `img/milkshare-chocolate.webp` y `img/milkshare-morango.webp`; aunque el ALT y título se corrigieron, renombrar los archivos binarios a `milkshake-...` requiere subirlos nuevamente, actualizar referencias y probar imágenes antes de borrar los antiguos.
5. **Pruebas:** revisar ES/EN/PT, imágenes en móvil, advertencias sanitarias en tamaño efectivo y CTA al formulario. En el sitio actual de Vercel, PHP solo funcionará tras migración a cPanel.

Fuentes: evaluación v3 aportada por Comercial Amerika; Decreto 98 (BCN): https://www.bcn.cl/leychile/navegar?idNorma=1194044 .
