---
name: Lavander
description: Portada de revista de lavandería retro; la portada es la app y sus titulares son los caminos.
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
  masthead:
    fontFamily: "Shrikhand, serif"
    fontSize: "3.75rem"
    fontWeight: 400
    lineHeight: 1
  display:
    fontFamily: "Anton, sans-serif"
    fontSize: "5.15rem"
    fontWeight: 400
    lineHeight: 0.84
  headline:
    fontFamily: "Anton, sans-serif"
    fontSize: "2.75rem"
    fontWeight: 400
    lineHeight: 1
  numeral:
    fontFamily: "Anton, sans-serif"
    fontSize: "2rem"
    fontWeight: 400
    lineHeight: 1
  label:
    fontFamily: "Anton, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1
  sticker:
    fontFamily: "Shrikhand, serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 0.95
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.375
  caption:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.5
  folio:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: "0.025em"
rounded:
  etiqueta: "4px"
spacing:
  xs: "4px"
  sm: "12px"
  md: "16px"
  margen: "20px"
  seccion: "40px"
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
  etiqueta:
    backgroundColor: "{colors.amarillo}"
    textColor: "{colors.rojo-oscuro}"
    typography: "{typography.label}"
    rounded: "{rounded.etiqueta}"
    padding: "4px 10px"
  sticker-estallido:
    backgroundColor: "{colors.amarillo}"
    textColor: "{colors.rojo-oscuro}"
    typography: "{typography.sticker}"
    size: "96px"
  folio:
    textColor: "{colors.crema}"
    typography: "{typography.folio}"
    padding: "4px 0"
---

# Design System: Lavander

## Overview

**Creative North Star: "La Portada de Lavandería"**

Lavander se ve como la portada de una revista de lavandería retro, y la portada es la app: el masthead manda arriba, los titulares condensados ocupan todo el ancho y los dos caminos (pedir lavado, ganar lavando) son titulares de portada que se tocan. Todo parece impreso: fondo rojo tomate con grano de papel, tintas planas, stickers recortados con borde crema y etiquetas pegadas un poco chuecas. La ilustración es un afiche serigrafiado propio (lavadoras naranjas, pared menta, piso de damero verde), con trama de puntos y contorno desfasado como un mal registro de imprenta.

El sistema rechaza la app de lavandería blanca y celeste con burbujas, y también el aspecto de tarjeta SaaS: aquí no hay tarjetas flotantes, degradados ni íconos de glifo. La jerarquía sale de la tipografía y del color de tinta, no de contenedores. El cuerpo de texto en Archivo es sobrio a propósito, para que el titular y la promesa se lean en segundos en un celular de 390 px.

Las secciones de lectura cambian de soporte: pasan de la tapa roja a papel crema con tinta oscura, como la página interior de la revista ("En este número"), con reglas horizontales en lugar de cajas.

**Key Characteristics:**
- Tapa roja tomate con grano de papel; interiores en crema con tinta.
- Masthead retro en Shrikhand, levemente girado; titulares en Anton en mayúsculas.
- Llamados a la acción que son titulares de portada a todo el ancho.
- Stickers y etiquetas recortados, con giros leves de -12° a 6°.
- Ilustración propia serigrafiada, recortada como un solo sticker.

## Colors

Paleta de imprenta retro: un rojo dominante, un amarillo sol que acentúa, crema como papel y como texto, y tintas de lavandería (naranja, menta, verde) que viven en la ilustración.

### Primary
- **Rojo Tomate** (#c8201a): fondo de la tapa y de toda página de marca; también color de los titulares y numerales sobre crema. Es el `themeColor` de la PWA.
- **Rojo Tinta** (#a81b15): texto sobre amarillo (botón principal, etiquetas, stickers), contorno del titular y selección de texto.

### Secondary
- **Amarillo Sol** (#ffe14d): relleno del titular de portada, del botón principal, de etiquetas y stickers, y anillo de foco. Sobre rojo solo en tamaños grandes (contraste 4,4:1).

### Tertiary
- **Naranja Lavadora** (#f26b1d), **Menta Pared** (#8ccfc0), **Verde Damero** (#17473d): tintas de la ilustración. No se usan como color de interfaz.

### Neutral
- **Crema Papel** (#f6ebd3): texto sobre rojo (4,8:1), fondo de páginas interiores y borde de recorte de stickers y botones.
- **Tinta** (#1e1a17): texto de cuerpo sobre crema, reglas de la lista interior y bajadas sobre amarillo.

### Named Rules
**The Tapa y Papel Rule.** Solo hay dos soportes: tapa roja con texto crema y amarillo, o papel crema con texto tinta y rojo. Ningún fondo blanco, gris ni celeste.

**The Amarillo Grande Rule.** El amarillo sobre rojo se usa solo en titulares y etiquetas grandes; el texto corrido sobre rojo va siempre en crema.

## Typography

**Masthead y Sticker Font:** Shrikhand (serif de respaldo), letra retro gruesa de rótulo de vitrina; solo para el nombre "Lavander" y stickers.
**Display Font:** Anton (sans-serif de respaldo), condensada de titular de revista, siempre en mayúsculas.
**Body Font:** Archivo (system-ui de respaldo), grotesca sobria para todo lo que se lee.

### Hierarchy
- **Masthead** (Shrikhand 400, 3.75rem, lh 1, girado -3°): el nombre en la tapa; 2.5rem en páginas interiores.
- **Display** (Anton 400, 5.15rem y 3.9rem por línea, lh 0.84, mayúsculas): el titular de portada, con cada línea ajustada al ancho; 3.5rem en páginas interiores.
- **Headline** (Anton 400, 2.75rem, lh 1, mayúsculas): titulares-botón y títulos de sección.
- **Numeral** (Anton 400, 2rem, cifras tabulares): pasos numerados.
- **Label** (Anton 400, 1.125rem, mayúsculas): etiquetas pegadas.
- **Body** (Archivo 400, 1rem a 1.0625rem, lh 1.375, medida 34 a 36ch): texto corrido; énfasis con 600.
- **Caption** (Archivo 500 a 600, 0.9375rem): bajadas bajo los titulares-botón y enlace de ingreso.
- **Folio** (Archivo 600, 0.8125rem, mayúsculas, tracking 0.025em): la línea de folio bajo el masthead (lugar, edición, oferta).

### Named Rules
**The Titular Impreso Rule.** El titular display sobre ilustración lleva relleno amarillo con contorno rojo tinta de 7px pintado detrás del relleno (`paint-order: stroke fill`), para que se lea encima del dibujo.

**The Folio Único Rule.** El texto pequeño en mayúsculas con tracking existe solo en el folio del masthead, entre reglas crema. Nunca como antetítulo sobre un titular o sección.

## Layout

Una sola columna centrada (máximo 28rem / 448px) con margen lateral de 20px, pensada primero para 390 px. Ritmo vertical: 12px entre masthead y folio, 20px entre bloques de la tapa, 16px entre titulares-botón; páginas interiores con 40px arriba y 56px de cierre. La ilustración ocupa el 92% del ancho y se monta 48px bajo el titular para que este se sobreimprima. Los stickers y etiquetas se posicionan en absoluto sobre la ilustración y pueden salir levemente del borde. En escritorio la columna se mantiene; la tapa no se convierte en grilla.

## Elevation & Depth

Plano, como papel impreso. La profundidad viene del grano (ruido fractal en multiplicar, 16% en la tapa y 8% en papel crema), de los recortes con borde crema y de giros leves, no de capas flotantes.

**Shadow Vocabulary**
- **etiqueta** (`0 5px 8px -3px rgb(30 26 23 / 0.5)`): sombra corta de algo pegado sobre el papel; solo en etiquetas y en el botón principal.

**The Pegado, No Flotando Rule.** Una sola sombra, corta y pegada al borde. Si algo parece flotar sobre la página, sobra la sombra.

## Shapes

Formas de papel cortado: rectángulos casi rectos (4px en etiquetas, esquinas vivas en el botón principal), bordes crema de 3px en recortes y botones, reglas de 2px como separadores editoriales, y el estallido de 18 puntas para stickers. La ilustración es un solo recorte con borde crema que sigue la silueta. Los giros son pequeños y deliberados: masthead -3°, ilustración y botón principal -1°, etiqueta 6°, sticker -12°.

## Components

### Botones de portada (titulares-botón)
Titulares de revista que se tocan, a todo el ancho.
- **Principal** ("Pedir lavado"): relleno amarillo, borde crema de 3px, texto rojo tinta en Headline, bajada en Caption color tinta, girado -1°, sombra etiqueta. Hover (solo puntero fino): fondo #fff0a0.
- **Secundario** ("Ganar lavando"): sin relleno, regla crema de 3px arriba, texto crema. Hover (solo puntero fino): texto amarillo.
- **Presión:** escala 0.97 en 160ms; foco con anillo amarillo de 3px a 3px de distancia.

### Etiqueta
Rectángulo amarillo con borde crema de 3px, radio 4px, texto Label rojo tinta, girado y con sombra etiqueta. Para promesas cortas ("Con garantía").

### Sticker estallido (signature)
Estallido amarillo de 18 puntas con contorno rojo tinta, 96px, texto Shrikhand rojo tinta, girado -12°. Se pega una vez al cargar.

### Folio
Línea de tres datos en Folio, crema, entre reglas crema de 2px, justificada a los extremos. Solo bajo el masthead.

### Lista "En este número"
Pasos en papel crema: numeral Anton rojo a la izquierda, texto Body tinta con frase inicial en 600, separados por reglas tinta de 2px.

### Enlace de texto
Archivo 600, subrayado de 2px con 4px de separación, en el color del texto que lo rodea.

### Página interior provisoria
Tapa roja con masthead pequeño enlazado a la portada, Display amarillo 3.5rem, Body crema y botón de contorno crema de 3px "Volver a la portada".

### Movimiento (gramática común)
Movimiento según las skills de Emil Kowalski: corto, con propósito y nunca decorativo.
- **Curva:** `--ease-out` (cubic-bezier(0.23, 1, 0.32, 1)) para todo movimiento de interfaz.
- **Duración:** menos de 300ms (presión 160ms, sticker 260ms con 120ms de retraso).
- **Presión:** `scale(0.97)` en 160ms en todo lo que se toca.
- **Hover:** solo dentro de `(hover: hover) and (pointer: fine)`.
- **Entrada:** el sticker se pega una sola vez con `@starting-style` (de -24° y 0.9 a -12°); nada se anima en bucle.
- **Movimiento reducido:** se conserva solo la opacidad; sin escala ni giro.

## Do's and Don'ts

### Do:
- **Do** usar Rojo Tomate (#c8201a) como tapa y Crema Papel (#f6ebd3) como interior, con texto crema o tinta según el soporte.
- **Do** escribir titulares en Anton en mayúsculas y el nombre en Shrikhand girado -3°.
- **Do** hacer que las acciones principales sean titulares de portada a todo el ancho, con bajada en Archivo.
- **Do** recortar ilustraciones y stickers con borde crema de 3px y girarlos entre -12° y 6°.
- **Do** separar contenido con reglas de 2px, no con cajas.
- **Do** usar `--ease-out`, menos de 300ms, presión `scale(0.97)` y hover solo con puntero fino.

### Don't:
- **Don't** usar fondos blancos, celestes, burbujas ni el lenguaje de lavandería genérica.
- **Don't** poner texto corrido amarillo sobre rojo; el amarillo sobre rojo es solo para tamaños grandes.
- **Don't** usar texto pequeño en mayúsculas como antetítulo; el folio vive solo bajo el masthead.
- **Don't** usar tarjetas flotantes, degradados, sombras difusas grandes ni íconos de glifo.
- **Don't** inventar fotos, testimonios ni cifras; la imagen es ilustración propia hasta tener fotos reales.
- **Don't** animar en bucle ni pasar de 300ms en movimiento de interfaz.
