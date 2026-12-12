---
name: Lavander
description: Portada de revista retro-pop en aguamarina, negro y blanco; la portada es la app y sus titulares son los caminos.
colors:
  aguamarina: "#4fb8ad"
  aguamarina-oscura: "#1d6b63"
  rojo: "#d7191f"
  rojo-oscuro: "#a3121a"
  fucsia: "#cc1d6c"
  amarillo: "#ffd23f"
  negro: "#141414"
  blanco: "#faf8f3"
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
  lema:
    fontFamily: "Anton, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.025em"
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
    backgroundColor: "{colors.rojo}"
    textColor: "{colors.blanco}"
    typography: "{typography.headline}"
    padding: "8px 16px 10px"
  boton-portada-principal-hover:
    backgroundColor: "{colors.rojo-oscuro}"
  boton-portada-secundario:
    textColor: "{colors.negro}"
    typography: "{typography.headline}"
    padding: "8px 4px 4px"
  boton-portada-secundario-hover:
    backgroundColor: "{colors.blanco}"
  logotipo-letrero:
    textColor: "{colors.rojo}"
    typography: "{typography.logotipo}"
  banda-lema:
    backgroundColor: "{colors.negro}"
    textColor: "{colors.blanco}"
    typography: "{typography.lema}"
    padding: "4px 8px 2px"
  sticker-verificados:
    backgroundColor: "{colors.fucsia}"
    textColor: "{colors.blanco}"
    typography: "{typography.label}"
    rounded: "{rounded.sticker}"
    padding: "6px"
  sticker-estallido:
    backgroundColor: "{colors.amarillo}"
    textColor: "{colors.negro}"
    typography: "{typography.sticker}"
    size: "96px"
  ficha-lavandero:
    backgroundColor: "{colors.blanco}"
    textColor: "{colors.negro}"
    rounded: "{rounded.ficha}"
    padding: "20px"
  sello-verificado:
    textColor: "{colors.fucsia}"
    typography: "{typography.label}"
    rounded: "{rounded.sello}"
    padding: "2px 6px"
  marca-ejemplo:
    backgroundColor: "{colors.amarillo}"
    textColor: "{colors.negro}"
    typography: "{typography.nota}"
    rounded: "{rounded.etiqueta}"
    padding: "2px 6px"
  boton-contorno:
    textColor: "{colors.negro}"
    rounded: "{rounded.sello}"
    padding: "12px 20px"
---

# Design System: Lavander

## Overview

**Creative North Star: "La Portada Aguamarina"**

Lavander se ve como la portada de una revista retro-pop, y la portada es la app. La paleta sale de una foto de un pasillo de lavadoras con azulejos aguamarina: la tapa abre con ese pasillo en perspectiva de un punto, dibujado en código y a sangre completa, con paredes de azulejo aguamarina, filas de lavadoras de acero, lámparas colgantes y piso de damero negro y blanco que se oscurece hacia abajo para sostener el titular. Encima va el logotipo "Lavander" como letrero: Shrikhand rojo, sesgado, con borde blanco de 6px y extrusión negra escalonada; bajo él, la banda negra "Lavado, secado y doblado". Completan la tapa destellos amarillos y blancos de cuatro puntas, el sticker fucsia "Lavanderos verificados", la línea lateral "Cédula / Antecedentes / Reseñas" y el estallido amarillo "Por kilo"; una franja de cassette noventero (amarillo, rojo, fucsia, aguamarina) cierra el pasillo. Los dos caminos (pedir lavado, ganar lavando) son titulares de portada que se tocan.

El pasillo es una imagen, no el negocio: Lavander es un marketplace de personas, y el lenguaje nunca lo presenta como un local. El sistema rechaza la app de lavado celeste con burbujas y el aspecto de tarjeta SaaS: no hay tarjetas flotantes, degradados decorativos ni íconos de glifo. La jerarquía sale de la tipografía y del contraste de tinta, no de contenedores. El cuerpo en Archivo es sobrio a propósito, para que el titular y la promesa se lean en segundos en un celular de 390 px.

Bajo la tapa, la revista cambia de soporte y cada cambio se marca con una franja de damero: una página negra de confianza con título aguamarina y una ficha de lavandero blanca pegada (documento de ejemplo con sello fucsia "Verificado"), y luego la página blanca "En este número", con reglas horizontales en lugar de cajas.

**The Persona, No Local Rule.** Lavander no es una lavandería: ni el texto ni la imagen lo describen como local, y quienes lavan son "lavanderos", nunca "vecinos".

**Key Characteristics:**
- Pasillo de lavadoras con azulejos aguamarina y piso de damero, a sangre completa, dibujado en SVG propio.
- Logotipo-letrero Shrikhand rojo con borde blanco y extrusión negra escalonada, sobre una banda negra de lema.
- Titulares Anton en mayúsculas; llamados a la acción como titulares de portada a todo el ancho.
- Tres soportes impresos con grano, unidos por franjas de damero: tapa aguamarina, página negra, papel blanco.
- Stickers, sellos y fichas pegados con giros leves entre -12° y -1°.

## Colors

Paleta de azulejo y señalética: aguamarina dominante, negro y blanco como tinta y papel, rojo para el letrero y la acción principal, fucsia para lo verificado y amarillo para detalles noventeros (estallido, destellos, cinta, destacador, franjas de cassette).

### Primary
- **Aguamarina Azulejo** (#4fb8ad): fondo de la tapa y de las páginas provisorias, título de la página negra, check de responsabilidad sobre negro y fondo del espacio de retrato. Es el `themeColor` de la PWA y el fondo de `html`. Siempre con texto negro.
- **Aguamarina Oscura** (#1d6b63): checks de controles y silueta del retrato sobre la ficha blanca; fondo del pasillo en la ilustración.

### Secondary
- **Rojo Letrero** (#d7191f): relleno del logotipo, botón principal "Pedir lavado", título y numerales de "En este número", y selección de texto.
- **Rojo Oscuro** (#a3121a): solo el hover del botón principal.

### Tertiary
- **Amarillo Noventa** (#ffd23f): estallido "Por kilo", destellos grandes, cinta adhesiva y marca "Ejemplo" de la ficha, check de la nota de responsabilidad, destacador bajo "En este número" y primera banda de las franjas de cassette. Siempre con texto negro (12,6:1) o como pieza no textual; nunca soporte de sección ni texto sobre blanco o aguamarina.
- **Fucsia Sello** (#cc1d6c): sticker "Lavanderos verificados" (con texto blanco) y sello de tinta "Verificado" sobre la ficha. Es el color de lo verificado y no se usa para otra cosa.

### Neutral
- **Negro** (#141414): texto sobre aguamarina y blanco, fondo de la página de confianza y de la banda de lema, extrusión del logotipo, contornos de titular, bordes y reglas, casillas del damero, anillo exterior de foco.
- **Blanco Papel** (#faf8f3): texto sobre negro, rojo y fucsia; fondo de "En este número" y de la ficha; borde del logotipo; titular y línea lateral de la tapa (siempre con contorno negro); destellos; casillas claras del damero; anillo interior de foco.

### Pigmentos de la ilustración
El pasillo (`Pasillo.tsx`) usa pigmentos propios que no son colores de interfaz: lavadoras de acero (#cfd2ce, contorno #6f7472, tablero #a9adaa, puerta #eef0ee, vidrio #2b3634, brillo #e9f2ee), paredes de azulejo (#55bdb2 y #4cb2a7) con juntas #dff2ee al 75%, techo #e6efec y #eef4f1, piso claro #f3f1ea, lámparas cálidas (#fff6d8 al 35%, #f4ead2, #fffaf0) con cable #2b3634, y una viñeta negra al 45%.

### Contraste medido (WCAG 2.2)
- Negro sobre Aguamarina: 7,7:1. Aguamarina sobre Negro: 7,7:1. AA en todo tamaño.
- Blanco sobre Negro y Negro sobre Blanco: 17,4:1.
- Blanco sobre Rojo y Rojo sobre Blanco: 4,9:1. AA en texto normal, con poco margen.
- Blanco sobre Rojo Oscuro: 7,4:1.
- Negro sobre Amarillo: 12,6:1. Rojo sobre Amarillo: 3,6:1, solo en títulos grandes (destacador).
- Blanco sobre Fucsia y Fucsia sobre Blanco: 5,0:1.
- Aguamarina Oscura sobre Blanco: 5,9:1. Negro al 70% sobre Blanco: 6,7:1.
- No pasan AA para texto: Blanco sobre Aguamarina (2,3:1), Rojo sobre Aguamarina (2,2:1), Negro sobre Rojo (3,5:1), Negro sobre Fucsia (3,5:1), Rojo sobre Negro (3,5:1), Fucsia sobre Negro (3,5:1), Aguamarina Oscura sobre Aguamarina (2,6:1).

### Named Rules
**The Tres Soportes Rule.** Solo hay tres soportes: tapa aguamarina con texto negro, página negra con texto blanco y aguamarina, o papel blanco con texto negro y rojo. El rojo y el fucsia son piezas pegadas encima, nunca soportes.

**The Tinta Según Soporte Rule.** Sobre aguamarina el texto es negro; sobre rojo y fucsia es blanco. El blanco y el rojo solo aparecen sobre aguamarina con contorno (titular, línea lateral, logotipo) o como pieza no textual (destellos).

**The Damero Rule.** El damero negro y blanco es el piso del pasillo y la franja de 1.5rem entre soportes; nunca fondo de contenido ni relleno de botones.

## Typography

**Logotipo y Sticker Font:** Shrikhand (serif de respaldo), letra de rótulo pintado; solo para el nombre "Lavander" y el estallido.
**Display Font:** Anton (sans-serif de respaldo), condensada de titular de revista, siempre en mayúsculas.
**Body Font:** Archivo (system-ui de respaldo), grotesca sobria para todo lo que se lee.

### Hierarchy
- **Logotipo** (Shrikhand 400, 4.6rem, lh 0.9, sesgo -8°, borde blanco y extrusión): el nombre en la tapa.
- **Display** (Anton 400, 4.6rem y 3.5rem por línea, lh 0.84): "Ropa lista / para guardar" sobre el piso oscurecido.
- **Título de sección** (Anton 400, 4rem, lh 0.86): título aguamarina de la página negra.
- **Display interior** (Anton 400, 3.5rem, lh 0.9): titular negro de páginas provisorias.
- **Headline** (Anton 400, 2.75rem, lh 1): titulares-botón y "En este número".
- **Masthead** (Shrikhand 400, 2.5rem, girado -3°, con el mismo letrero): el nombre en páginas interiores, enlazado a la portada.
- **Numeral** (Anton 400, 2rem, cifras tabulares): pasos numerados y nombre en la ficha.
- **Title** (Anton 400, 1.75rem): título de la ficha.
- **Lema** (Anton 400, 1.5rem, lh 1, tracking 0.025em): la banda "Lavado, secado y doblado".
- **Lateral** (Anton 400, 1.375rem, lh 1.02): la línea lateral "Cédula / Antecedentes / Reseñas".
- **Label** (Anton 400, 1.25rem, lh 0.95): sticker "Lavanderos verificados" y sello "Verificado".
- **Sticker** (Shrikhand 400, 1.25rem, lh 0.95): texto del estallido.
- **Body** (Archivo 400, 1rem a 1.0625rem, lh 1.375, medida 36ch): texto corrido; énfasis en 600.
- **Caption** (Archivo 500 a 600, 0.9375rem): bajadas de titulares-botón, detalle de controles, enlace de ingreso.
- **Nota** (Archivo 400 a 600, 0.8125rem): marca "Ejemplo" y la aclaración "Persona y foto de ejemplo".

### Named Rules
**The Titular Impreso Rule.** El texto blanco sobre el pasillo lleva contorno negro pintado detrás (`paint-order: stroke fill`): 2px en el titular, que además se apoya sobre el piso oscurecido, y 4px en la línea lateral.

**The Sin Antetítulo Rule.** Ningún texto pequeño en mayúsculas con tracking sobre un titular o sección. Las mayúsculas pequeñas existen solo dentro de una marca rellena ("Ejemplo", amarilla).

## Layout

Una sola columna centrada (máximo 28rem / 448px), pensada primero para 390 px. La tapa ilustrada mide 29rem de alto y el pasillo la cubre entera; logotipo a 96px del borde superior con su banda de lema desplazada 56px a la derecha, stickers y línea lateral posicionados en absoluto sobre el dibujo, titular pegado 12px sobre el borde inferior. Bajo el pasillo, la tapa sigue en aguamarina con margen lateral de 20px y 16px entre bajada, botones y enlace. Franja de damero de 24px entre tapa y página negra y entre página negra y papel blanco. Página negra con 48px arriba y 56px de cierre, 32px entre título, ficha y nota de responsabilidad; página blanca con 40px arriba y 56px de cierre. En escritorio la columna se mantiene; fondos de sección y franjas van a todo el ancho.

## Elevation & Depth

Plano, como papel impreso. La profundidad viene de la perspectiva del pasillo, del grano (ruido fractal en multiplicar, 16% en la tapa y 8% en las páginas negra y blanca), de piezas pegadas con giros leves y del único degradado: el piso que se oscurece a negro al 90% en los últimos 12rem de la tapa.

**Shadow Vocabulary**
- **etiqueta** (`0 5px 8px -3px rgb(20 20 20 / 0.5)`): sombra corta de algo pegado; banda de lema, sticker "Lavanderos verificados", botón principal y ficha de lavandero.
- **extrusión de letrero** (`text-shadow` escalonado de 1px a 6px en negro): solo el logotipo, en tapa y masthead.
- **mal registro** (estallido duplicado en negro, desplazado 2.5px y 3px): solo el estallido.

**The Pegado, No Flotando Rule.** Una sola sombra difusa, corta y pegada al borde. Si algo parece flotar sobre la página, sobra la sombra.

**The Extrusión de Letrero Rule.** La extrusión sólida es del letrero, no de la interfaz: vive solo en el logotipo (y el mal registro solo en el estallido), nunca en botones, tarjetas ni titulares.

## Shapes

Formas de papel cortado con esquinas apenas suavizadas: 4px en la marca "Ejemplo" y el retrato, 6px en sello, marco interior del sticker y botón de contorno, 8px en la ficha, 10px en el sticker. El botón principal y la banda de lema van en ángulo recto. Bordes negros de 3px en el botón principal y el de contorno, borde blanco de 3px en la ficha, reglas negras de 2px y 3px como separadores, estallido de 18 puntas. Giros pequeños y deliberados: logotipo sesgado -8°, sticker -7°, botón principal -1°, ficha -2°, sello y estallido -12°, masthead -3°.

## Components

### Botones de portada (titulares-botón)
Titulares de revista que se tocan, a todo el ancho.
- **Principal** ("Pedir lavado"): relleno rojo, borde negro de 3px, texto blanco en Headline con bajada Caption blanca, girado -1°, sombra etiqueta. Hover (solo puntero fino): fondo rojo oscuro.
- **Secundario** ("Ganar lavando"): sin relleno, regla negra de 3px arriba, texto negro. Hover (solo puntero fino): fondo blanco.
- **Presión:** escala 0.97 en 160ms.

### Foco
Anillo doble global: contorno negro de 3px a 2px de separación y anillo blanco de 7px por `box-shadow`, visible sobre aguamarina, negro y blanco.

**The Foco Doble Rule.** Todo lo que se enfoca muestra el anillo negro y blanco; ninguna pieza lo reemplaza por su propia sombra.

### Logotipo-letrero y banda de lema
Letrero rojo Shrikhand con borde blanco de 6px pintado detrás y extrusión negra escalonada de 6px (`.logo-letrero`), sesgado -8° junto a la banda. Bajo él, la banda negra "Lavado, secado y doblado" en Lema blanco, con sombra etiqueta. En páginas interiores el mismo letrero es el masthead.

### Sticker "Lavanderos verificados"
Rectángulo fucsia de 10px de radio, marco interior blanco de 2px y 6px de radio, texto Label blanco en dos líneas, girado -7° y con sombra etiqueta.

### Sticker estallido (signature)
Estallido amarillo de 18 puntas con contorno negro de 2.5px y mal registro negro, 96px, texto Shrikhand negro "Por kilo", girado -12°. Se pega una vez al cargar.

### Pasillo y destellos (signature)
Ilustración SVG en perspectiva de un punto, dibujada en código (`Pasillo.tsx`), decorativa y a sangre completa en la tapa, con filtro de grano fotográfico y viñeta. Destellos de cuatro puntas (`Destello.tsx`), los grandes amarillos y los chicos blancos, acompañan al logotipo.

### Franja de damero
Banda de 24px (`.damero`) con casillas negras y blancas de 12px entre soportes; decorativa (`aria-hidden`).

### Franjas de cassette
Banda de 20px (`.franjas-cassette`) con cuatro rayas horizontales iguales (amarillo, rojo, fucsia, aguamarina), como la etiqueta de un cassette de los 90. Va bajo el pasillo y al pie de la ficha; decorativa (`aria-hidden`).

### Destacador
Subrayado amarillo (`.destacador`) que cubre el 38% inferior del texto, como plumón; solo en el título "En este número".

### Ficha de lavandero
Documento blanco pegado sobre la página negra: borde blanco de 3px, radio 8px, girado -2°, sombra etiqueta. Cinta adhesiva amarilla al 85% pegada arriba al centro, girada 3°. Encabezado Title con marca amarilla "Ejemplo" (texto negro) sobre regla negra de 3px; retrato aguamarina con silueta aguamarina oscura (`Retrato.tsx`) hasta tener fotos reales; sello "Verificado" fucsia, borde 3px, girado -12°, en multiplicar como tinta; lista de controles con checks dibujados (`Check.tsx`, trazo 3.5) en aguamarina oscura y reglas negras al 15%; cierra con las franjas de cassette.

### Nota de responsabilidad
Bajo la ficha, check aguamarina y Body blanco: "El lavandero responde por tu ropa", con la frase inicial en 600. Es la única promesa sobre daño o pérdida.

### Lista "En este número"
Pasos en papel blanco: numeral Anton rojo, texto Body negro con frase inicial en 600, reglas negras de 2px.

### Enlace de texto
Archivo 600, subrayado de 2px con 4px de separación, en el color del texto que lo rodea.

### Página interior (flujos de la app)
Lo que se opera (pedir, pagar, seguir, registrarse, panel, administración) va en modo Operate: banda aguamarina con masthead Shrikhand de 2rem y la marca amarilla "Modo prueba", franja de damero fina y papel Blanco Papel para el trabajo. Display interior en Anton 2.75rem; títulos de sección en Anton 2rem; montos en Anton con cifras tabulares. Una sola acción principal roja, fija abajo en una barra con regla negra de 3px y respeto del área segura del teléfono; la acción secundaria es un botón de contorno a su izquierda.

### Filas con regla
Listas, opciones y desgloses se arman con reglas (3px negra arriba, 2px negra al 15% entre filas), nunca con tarjetas. Las opciones (radio y casilla) son filas tocables enteras con una marca negra de 24px; el desglose de precio es una lista de definición con el total en Anton sobre regla de 3px.

### Campos
Etiqueta Archivo 600 arriba, ayuda en Caption al 75%, campo de 48px con borde negro de 3px y radio 6px. El error va debajo en rojo Archivo 600 con marca SVG, se anuncia con `aria-describedby` y el foco salta al primer campo con error. Las fotos (cédula, selfie, balanza) se toman con la cámara y se reducen en el teléfono antes de guardarlas.

### Índice del pedido
El seguimiento es el índice de una revista: seis pasos numerados en círculos de Anton, el paso actual en rojo con su detalle, los hechos en negro con visto aguamarina y la hora a la derecha.

### Aviso
Recuadro de borde negro de 3px y radio 6px: blanco para información, aguamarina para lo resuelto y amarillo (texto negro) para el modo prueba y lo que hay que saber antes de pagar.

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
- **Do** usar Aguamarina Azulejo (#4fb8ad), Negro (#141414) y Blanco Papel (#faf8f3) como los tres soportes, unidos por franjas de damero.
- **Do** poner texto negro sobre aguamarina (7,7:1) y texto blanco sobre rojo (4,9:1) y fucsia (5,0:1).
- **Do** escribir titulares en Anton en mayúsculas y el nombre en Shrikhand como letrero rojo con borde blanco.
- **Do** hacer que las acciones principales sean titulares de portada a todo el ancho, con bajada en Archivo.
- **Do** reservar el fucsia para lo verificado (sticker y sello).
- **Do** dibujar la ilustración en código, propia, y marcar como "Ejemplo" toda persona o foto que no sea real.
- **Do** separar contenido con reglas de 2px, no con cajas; la ficha es la única pieza con borde completo.
- **Do** decir que el lavandero responde por la ropa si algo se daña o se pierde.
- **Do** usar `--ease-out`, menos de 300ms, presión `scale(0.97)` y hover solo con puntero fino.

### Don't:
- **Don't** llamar "lavandería" a Lavander ni describir a los lavanderos como "vecinos".
- **Don't** escribir "garantía" ni prometer reembolsos de la plataforma: no hay garantía de Lavander, el lavandero responde por daño o pérdida.
- **Don't** poner texto blanco o rojo sobre aguamarina sin contorno negro, ni texto negro sobre rojo o fucsia.
- **Don't** usar los pigmentos del pasillo (acero, juntas, lámparas) como colores de interfaz.
- **Don't** usar celeste, burbujas ni el lenguaje visual de lavado genérico.
- **Don't** usar texto pequeño en mayúsculas como antetítulo.
- **Don't** usar degradados fuera del oscurecimiento del piso bajo el titular, ni tarjetas flotantes o sombras difusas grandes.
- **Don't** usar extrusión ni sombras sólidas desplazadas fuera del logotipo y el estallido.
- **Don't** usar íconos de glifo ni de paquete; los checks, destellos y siluetas se dibujan en SVG.
- **Don't** inventar fotos, testimonios ni cifras presentados como reales.
- **Don't** animar en bucle ni pasar de 300ms en movimiento de interfaz.
