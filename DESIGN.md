---
name: Lavander
description: Marca "Burbuja". Lavanda intensa en grande, amarillo sol como acento, dibujos propios sobre fondos de color y la letra Figtree.
colors:
  lavanda: "#6A3FF0"
  lavanda-oscura: "#4B22C9"
  lavanda-50: "#F3EFFF"
  lavanda-100: "#E4DBFF"
  lavanda-200: "#C9B8FF"
  noche: "#22104F"
  sol: "#FFC83D"
  menta: "#14A06D"
  menta-oscura: "#0B7A52"
  cielo: "#3D9BE9"
  durazno: "#F2774B"
  papel: "#FAF9FC"
  superficie: "#F4F2F8"
  tinta: "#17131F"
  tinta-2: "#5E596A"
  tinta-3: "#6F6A7B"
typography:
  todo:
    fontFamily: "Figtree"
    titulos: "800, interletra -0.025em, en minúsculas normales (nunca todo en mayúsculas)"
---

# Lavander: diseño "Burbuja"

Reemplaza la versión "Portada Aguamarina". Fuente de la propuesta: carpeta del proyecto
`lavander/propuesta-diseno-burbuja` (pantallas, manual de marca y archivos que las generan).

## Marca
- Logo: ramita de lavanda cuyas flores son burbujas de jabón, con un anillo amarillo arriba
  (`src/components/Marca.tsx`, `Simbolo` y `Logo`). Nombre en minúsculas: "lavander".
- Ícono de la app: el símbolo blanco con acento sol sobre degradado lavanda.

## Reglas
- La lavanda se usa en grande: cabeceras con degradado (`.banda-lavanda`) y botón principal.
- El lado del lavandero usa cabecera noche (`Pagina tono="noche"`).
- Contenido en una hoja clara que sube sobre la cabecera (`.hoja`) y en tarjetas blancas (`.tarjeta`).
- Imágenes: solo dibujos propios (`src/components/Ilustraciones.tsx`) sobre fondos de color claro.
  Nada de fotos inventadas. Sin foto real, el lavandero se muestra con su inicial en un círculo de color (`Avatar`).
- Amarillo sol para lo que pide atención (paso actual, pedido nuevo, modo prueba). Menta para verificado y ganancias.
- Contraste: todo texto llega al menos a 4,5:1. Para cifras o texto en menta se usa `menta-oscura`;
  la menta normal queda para íconos y fondos. Las iniciales del `Avatar` van en noche sobre menta, cielo y durazno.
- Íconos de trazo 2px, redondeados.
- Respetar PRODUCT.md: no decir "lavandería", no llamar "vecinos" a los lavanderos, no prometer "garantía",
  no inventar fotos, testimonios ni cifras.
