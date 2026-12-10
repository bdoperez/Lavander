---
name: Lavander
description: Portada de revista de lavandería retro-pop; la portada es la app y sus titulares son los caminos.
colors:
  rojo: "#c8201a"
  rojo-oscuro: "#a81b15"
  crema: "#f6ebd3"
  amarillo: "#ffe14d"
  naranja: "#f26b1d"
  menta: "#8ccfc0"
  verde: "#17473d"
  tinta: "#1e1a17"
typography:
  logotipo:
    fontFamily: "Shrikhand, serif"
    fontSize: "4.6rem"
    fontWeight: 400
    lineHeight: 0.9
  display:
    fontFamily: "Anton, sans-serif"
    fontSize: "4.6rem"
    fontWeight: 400
    lineHeight: 0.84
  titulo-seccion:
    fontFamily: "Anton, sans-serif"
    fontSize: "4rem"
    fontWeight: 400
    lineHeight: 0.86
  display-interior:
    fontFamily: "Anton, sans-serif"
    fontSize: "3.5rem"
    fontWeight: 400
    lineHeight: 0.9
  headline:
    fontFamily: "Anton, sans-serif"
    fontSize: "2.75rem"
    fontWeight: 400
    lineHeight: 1
  masthead:
    fontFamily: "Shrikhand, serif"
    fontSize: "2.5rem"
    fontWeight: 400
    lineHeight: 1
  numeral:
    fontFamily: "Anton, sans-serif"
    fontSize: "2rem"
    fontWeight: 400
    lineHeight: 1
  title:
    fontFamily: "Anton, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 400
    lineHeight: 1
  lateral:
    fontFamily: "Anton, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 400
    lineHeight: 1.02
  label:
    fontFamily: "Anton, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 0.95
  sticker:
    fontFamily: "Shrikhand, serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 0.95
  body-lg:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.375
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.375
  caption:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.375
  nota:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.5
rounded:
  etiqueta: "4px"
  sello: "6px"
  ficha: "8px"
  sticker: "10px"
spacing:
  xs: "4px"
  sm: "12px"
  md: "16px"
  margen: "20px"
  bloque: "32px"
  seccion: "40px"
  seccion-alta: "48px"
  cierre: "56px"
components:
  boton-portada-principal:
    backgroundColor: "{colors.amarillo}"
    textColor: "{colors.rojo-oscuro}"
    typography: "{typography.headline}"
    padding: "8px 16px 10px"
  boton-portada-principal-hover:
    backgroundColor: "#fff0a0"
  boton-portada-secundario:
    textColor: "{colors.crema}"
    typography: "{typography.headline}"
    padding: "8px 4px 4px"
  boton-portada-secundario-hover:
    textColor: "{colors.amarillo}"
  sticker-verificados:
    backgroundColor: "{colors.rojo-oscuro}"
    textColor: "{colors.amarillo}"
    typography: "{typography.label}"
    rounded: "{rounded.sticker}"
    padding: "6px"
  sticker-estallido:
    backgroundColor: "{colors.amarillo}"
    textColor: "{colors.rojo-oscuro}"
    typography: "{typography.sticker}"
    size: "96px"
  ficha-lavandero:
    backgroundColor: "{colors.crema}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.ficha}"
    padding: "20px"
  sello-verificado:
    textColor: "{colors.rojo}"
    typography: "{typography.label}"
    rounded: "{rounded.sello}"
    padding: "2px 6px"
  marca-ejemplo:
    backgroundColor: "{colors.rojo}"
    textColor: "{colors.crema}"
    typography: "{typography.nota}"
    rounded: "{rounded.etiqueta}"
    padding: "2px 6px"
  boton-contorno:
    textColor: "{colors.crema}"
    rounded: "{rounded.sello}"
    padding: "12px 20px"
---

# Design System: Lavander

## Overview

**Creative North Star: "La Portada de Lavandería"**

Lavander se ve como la portada de una revista de lavandería retro-pop, y la portada es la app. La tapa abre con un pasillo de lavandería en perspectiva de un punto, dibujado en código y a sangre completa: paredes y techo menta, filas de lavadoras naranjas, lámparas colgantes y piso de damero verde que se oscurece hacia abajo para sostener el titular. Encima va el logotipo "Lavander" en Shrikhand rojo, inclinado, con extrusión sólida escalonada como un letrero pintado; destellos morados de cuatro puntas; un sticker cuadrado rojo "Lavanderos verificados"; una línea lateral amarilla de portada y el estallido "Por kilo". Los dos caminos (pedir lavado, ganar lavando) son titulares de portada que se tocan.

El sistema rechaza la app de lavandería blanca y celeste con burbujas, y también el aspecto de tarjeta SaaS: no hay tarjetas flotantes, degradados decorativos ni íconos de glifo. La jerarquía sale de la tipografía y del color de tinta, no de contenedores. El cuerpo en Archivo es sobrio a propósito, para que el titular y la promesa se lean en segundos en un celular de 390 px.

Bajo la tapa, la revista cambia de soporte: una página verde de confianza con una ficha de lavandero pegada (documento de ejemplo con sello de tinta "Verificado") y luego la página crema "En este número", con reglas horizontales en lugar de cajas.

**Key Characteristics:**
- Pasillo de lavandería retro a sangre completa, dibujado en SVG propio.
- Logotipo Shrikhand rojo, sesgado, con extrusión sólida escalonada.
- Titulares Anton en mayúsculas; llamados a la acción como titulares de portada a todo el ancho.
- Tres soportes impresos con grano: tapa roja, página verde, papel crema.
- Stickers, sellos y fichas pegados con giros leves entre -12° y 6°.

## Colors

Paleta de imprenta retro-pop: rojo dominante, amarillo sol que acentúa, crema como papel y como texto, verde como segunda página y menta y naranja como tintas del pasillo.

### Primary
- **Rojo Tomate** (#c8201a): fondo de la tapa y de las páginas provisorias; titulares y numerales sobre crema; sello "Verificado" y marca "Ejemplo". Es el `themeColor` de la PWA.
- **Rojo Tinta** (#a81b15): texto sobre amarillo (botón principal, estallido), contorno del titular y de la línea lateral, desfase del estallido y selección de texto.

### Secondary
- **Amarillo Sol** (#ffe14d): titular de portada, línea lateral, botón principal, estallido, sticker "Lavanderos verificados", título de la página verde, check de garantía y anillo de foco. Sobre rojo solo en tamaños grandes (4,4:1).

### Tertiary
- **Verde Damero** (#17473d): fondo de la página de confianza (con texto crema y amarillo), color de los checks y de la silueta del retrato sobre crema y menta.
- **Menta Pared** (#8ccfc0): paredes del pasillo y fondo del espacio de retrato en la ficha.
- **Naranja Lavadora** (#f26b1d): lavadoras del pasillo y la línea "Lavandería de barrio" bajo el logotipo.

### Neutral
- **Crema Papel** (#f6ebd3): texto sobre rojo (4,8:1) y verde, fondo de "En este número" y de la ficha, borde de recorte de botones y fichas.
- **Tinta** (#1e1a17): texto sobre crema, reglas de listas, bajada del botón principal.

### Pigmentos del pasillo y del letrero
El logotipo usa un rojo letrero (#e4321f) con extrusión #8f1711; los destellos van en morado #4d3f6b; el piso se oscurece hacia #0f2a24 al 90%. Viven solo en la tapa ilustrada y no son colores de interfaz.

### Named Rules
**The Tres Soportes Rule.** Solo hay tres soportes: tapa roja con texto crema y amarillo, página verde con texto crema y amarillo, o papel crema con texto tinta y rojo. Ningún fondo blanco, gris ni celeste.

**The Amarillo Grande Rule.** El amarillo sobre rojo se usa solo en titulares y piezas grandes; el texto corrido sobre rojo va siempre en crema.

## Typography

**Logotipo y Sticker Font:** Shrikhand (serif de respaldo), letra de rótulo de vitrina; solo para el nombre "Lavander" y el estallido.
**Display Font:** Anton (sans-serif de respaldo), condensada de titular de revista, siempre en mayúsculas.
**Body Font:** Archivo (system-ui de respaldo), grotesca sobria para todo lo que se lee.

### Hierarchy
- **Logotipo** (Shrikhand 400, 4.6rem, lh 0.9, sesgo -8°, extrusión): el nombre en la tapa.
- **Display** (Anton 400, 4.6rem y 3.5rem por línea, lh 0.84): "Ropa lista / para guardar" sobre el piso oscuro.
- **Título de sección** (Anton 400, 4rem, lh 0.86): título de la página verde.
- **Display interior** (Anton 400, 3.5rem, lh 0.9): titular de páginas provisorias.
- **Headline** (Anton 400, 2.75rem, lh 1): titulares-botón y "En este número".
- **Masthead** (Shrikhand 400, 2.5rem, girado -3°): el nombre en páginas interiores, enlazado a la portada.
- **Numeral** (Anton 400, 2rem, cifras tabulares): pasos numerados y nombre en la ficha.
- **Title** (Anton 400, 1.75rem): "Lavandería de barrio" (tracking 0.025em, con extrusión) y título de la ficha.
- **Lateral** (Anton 400, 1.375rem, lh 1.02): la línea lateral de portada "Cédula / Antecedentes / Reseñas".
- **Label** (Anton 400, 1.25rem, lh 0.95): sticker "Lavanderos verificados" y sello "Verificado".
- **Sticker** (Shrikhand 400, 1.25rem, lh 0.95): texto del estallido.
- **Body** (Archivo 400, 1rem a 1.0625rem, lh 1.375, medida 36ch): texto corrido; énfasis en 600.
- **Caption** (Archivo 500 a 600, 0.9375rem): bajadas de titulares-botón, detalle de controles, enlace de ingreso.
- **Nota** (Archivo 400 a 600, 0.8125rem): marca "Ejemplo" y la aclaración "Persona y foto de ejemplo".

### Named Rules
**The Titular Impreso Rule.** El display sobre el pasillo lleva relleno amarillo con contorno rojo tinta de 2px pintado detrás (`paint-order: stroke fill`) y se apoya sobre el piso oscurecido; la línea lateral usa el mismo recurso con 4px.

**The Sin Antetítulo Rule.** Ningún texto pequeño en mayúsculas con tracking sobre un titular o sección. Las mayúsculas pequeñas existen solo dentro de una marca rellena ("Ejemplo").

## Layout

Una sola columna centrada (máximo 28rem / 448px), pensada primero para 390 px. La tapa ilustrada mide 29rem de alto y el pasillo la cubre entera; logotipo a 96px del borde superior, stickers y línea lateral posicionados en absoluto sobre el dibujo, titular pegado 12px sobre el borde inferior. Bajo la tapa, margen lateral de 20px; 16px entre bajada, botones y enlace. Página verde con 48px arriba y 56px de cierre, 32px entre título, ficha y garantía; página crema con 40px arriba y 56px de cierre. En escritorio la columna se mantiene; los fondos de sección van a todo el ancho.

## Elevation & Depth

Plano, como papel impreso. La profundidad viene de la perspectiva del pasillo, del grano (ruido fractal en multiplicar, 16% en la tapa y 8% en verde y crema), de recortes con borde crema y de giros leves.

**Shadow Vocabulary**
- **etiqueta** (`0 5px 8px -3px rgb(30 26 23 / 0.5)`): sombra corta de algo pegado; botón principal, sticker "Lavanderos verificados" y ficha de lavandero.
- **extrusión de letrero** (`text-shadow` escalonado de 1px a 5px en #8f1711): solo el logotipo y su línea "Lavandería de barrio".
- **mal registro** (estallido duplicado en rojo tinta, desplazado 2.5px y 3px): solo el estallido.

**The Pegado, No Flotando Rule.** Una sola sombra difusa, corta y pegada al borde. Si algo parece flotar sobre la página, sobra la sombra.

**The Extrusión de Letrero Rule.** La extrusión sólida es del rótulo de lavandería, no de la interfaz: vive solo en el logotipo y su lema, nunca en botones, tarjetas ni titulares.

## Shapes

Formas de papel cortado con esquinas apenas suavizadas: 4px en marcas y retrato, 6px en sello y botón de contorno, 8px en la ficha, 10px en el sticker cuadrado (con marco interior amarillo de 2px a 6px). Bordes crema de 3px en botones y ficha, reglas de 2px como separadores, estallido de 18 puntas. Giros pequeños y deliberados: logotipo sesgado -8°, sticker -7°, botón principal -1°, ficha -2°, sello y estallido -12°.

## Components

### Botones de portada (titulares-botón)
Titulares de revista que se tocan, a todo el ancho.
- **Principal** ("Pedir lavado"): relleno amarillo, borde crema de 3px, texto rojo tinta en Headline, bajada Caption en tinta, girado -1°, sombra etiqueta. Hover (solo puntero fino): fondo #fff0a0.
- **Secundario** ("Ganar lavando"): sin relleno, regla crema de 3px arriba, texto crema. Hover (solo puntero fino): texto amarillo.
- **Presión:** escala 0.97 en 160ms; foco con anillo amarillo de 3px a 3px.

### Sticker "Lavanderos verificados"
Cuadrado rojo oscuro (#a81b15, 5,6:1 con el amarillo, para cumplir AA a 20px) de 10px de radio, marco interior amarillo de 2px y 6px de radio, texto Label amarillo en dos líneas, girado -7° y con sombra etiqueta.

### Sticker estallido (signature)
Estallido amarillo de 18 puntas con contorno y desfase rojo tinta, 96px, texto Shrikhand rojo tinta, girado -12°. Se pega una vez al cargar.

### Pasillo (signature)
Ilustración SVG en perspectiva de un punto, dibujada en código (`Pasillo.tsx`), decorativa y a sangre completa en la tapa. Los destellos morados de cuatro puntas (`Destello.tsx`) acompañan al logotipo.

### Ficha de lavandero
Documento crema pegado sobre la página verde: borde crema de 3px, radio 8px, girado -2°, sombra etiqueta. Encabezado Title con marca roja "Ejemplo" sobre regla tinta de 3px; retrato en menta con silueta verde (`Retrato.tsx`) hasta tener fotos reales; sello "Verificado" en rojo, borde 3px, girado -12°, en multiplicar como tinta; lista de controles con checks dibujados (`Check.tsx`, trazo 3.5) y reglas tinta al 15%.

### Lista "En este número"
Pasos en papel crema: numeral Anton rojo, texto Body tinta con frase inicial en 600, reglas tinta de 2px.

### Enlace de texto
Archivo 600, subrayado de 2px con 4px de separación, en el color del texto que lo rodea.

### Página interior provisoria
Tapa roja con masthead enlazado, Display interior amarillo, Body crema y botón de contorno crema de 3px, radio 6px, "Volver a la portada".

### Movimiento (gramática común)
Según las skills de Emil Kowalski: corto, con propósito y nunca decorativo.
- **Curva:** `--ease-out` (cubic-bezier(0.23, 1, 0.32, 1)).
- **Duración:** menos de 300ms (presión 160ms, estallido 260ms con 120ms de retraso).
- **Presión:** `scale(0.97)` en todo lo que se toca.
- **Hover:** solo dentro de `(hover: hover) and (pointer: fine)`.
- **Entrada:** el estallido se pega una sola vez con `@starting-style`; nada se anima en bucle.
- **Movimiento reducido:** solo opacidad; sin escala ni giro.

## Do's and Don'ts

### Do:
- **Do** usar Rojo Tomate (#c8201a), Verde Damero (#17473d) y Crema Papel (#f6ebd3) como los tres soportes, con texto crema, amarillo o tinta según corresponda.
- **Do** escribir titulares en Anton en mayúsculas y el nombre en Shrikhand.
- **Do** hacer que las acciones principales sean titulares de portada a todo el ancho, con bajada en Archivo.
- **Do** dibujar la ilustración en código, propia, y marcar como "Ejemplo" toda persona o foto que no sea real.
- **Do** separar contenido con reglas de 2px, no con cajas; la ficha es la única pieza con borde completo.
- **Do** usar `--ease-out`, menos de 300ms, presión `scale(0.97)` y hover solo con puntero fino.

### Don't:
- **Don't** usar fondos blancos, celestes, burbujas ni el lenguaje de lavandería genérica.
- **Don't** poner texto corrido amarillo sobre rojo; el amarillo sobre rojo es solo para tamaños grandes.
- **Don't** usar texto pequeño en mayúsculas como antetítulo.
- **Don't** usar degradados fuera del oscurecimiento del piso bajo el titular, ni tarjetas flotantes o sombras difusas grandes.
- **Don't** usar extrusión ni sombras sólidas desplazadas fuera del logotipo y el estallido.
- **Don't** usar íconos de glifo ni de paquete; los checks y siluetas se dibujan en SVG.
- **Don't** inventar fotos, testimonios ni cifras presentados como reales.
- **Don't** animar en bucle ni pasar de 300ms en movimiento de interfaz.
