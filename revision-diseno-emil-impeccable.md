# Lavander: revisión con Emil Kowalski y chequeo con Impeccable (20 de diciembre de 2026)

Rama: `claude/refinar-diseno-emil` (sale de `mvp-flujos-completos`). Revisado en celular (390 px) en modo prueba.

## Referencias usadas (inspiración, sin copiar: se mantiene la marca Burbuja)

| Referencia | Qué se tomó | Por qué |
|---|---|---|
| Rinse | "Cómo funciona" en pasos cortos, uno bajo otro, con el precio arriba | En 390 px las tres columnas obligaban a leer en pedacitos |
| Uber y Rappi | Barra segmentada en el seguimiento del pedido: etapas hechas en amarillo sol y un brillo que avanza en la etapa actual | Es el estado que la gente en Chile ya reconoce: se entiende "va en camino" sin leer |
| Uber | Pasos de la portada unidos por una línea, igual que el seguimiento | La portada anticipa lo que el cliente verá después |
| Airbnb | Garantías en una sola tarjeta con ícono por promesa, junto a los controles de verificación | Las señales de confianza se leen juntas y cada una se distingue |
| Cash App | La cifra nueva entra con un desenfoque corto en las calculadoras | Se nota el cambio sin mover nada de lugar |
| iOS | Interruptor que se desliza y perilla que se estira al apretar | Es el gesto que el lavandero ya conoce |
| Sonner y Vaul (Emil Kowalski) | Transiciones cortas e interrumpibles, salidas más rápidas que las entradas, respuesta al toque | Que todo se sienta escuchado y rápido |
| Poplin | Nada nuevo: la calculadora de ganancias y el registro ya siguen esa idea | Se pulió solo la interacción de fichas y cifras |

## Revisión de Emil Kowalski (antes y después)

| Antes | Después | Por qué |
|---|---|---|
| Fichas de personas, kilos y días con `transition-colors` y sin respuesta al toque | Clase `.ficha`: `scale(0.94)` al apretar, color en 180 ms, hover solo con mouse | Un botón tiene que sentirse escuchado; en pantallas táctiles el hover se queda pegado |
| Cifras de las calculadoras cambian de golpe | El número nuevo entra con `blur(3px)` y opacidad en 240 ms | Se nota el cambio sin mover nada de lugar |
| Perilla del interruptor anima `left` | Anima `transform: translateX` con ease-out de 220 ms y se estira al apretar | Solo `transform` y `opacity` corren en la GPU |
| Barra de meta semanal anima `width` | `scaleX` desde la izquierda en 600 ms | Mismo motivo: sin recalcular el diseño |
| Check del pedido confirmado aparece quieto | El círculo entra desde `scale(0.85)` y el check se dibuja con `stroke-dashoffset` | Es un momento único: ahí sí cabe un detalle que alegra |
| Portada aparece toda junta | Título, bajada, dibujo y botón entran escalonados (0, 70 y 130 ms) | Escalonar en poco tiempo se siente natural y no bloquea nada |
| "Así de simple" en 3 columnas de 120 px con texto de 13 px | Filas con dibujo, número y texto de 15 px, unidas por una línea | En 390 px las columnas obligaban a leer en pedacitos |
| Tres garantías en bloques lavanda iguales | Una sola tarjeta con ícono por garantía | Menos ruido y se distingue cada promesa |
| Detalle de verificación aparece de golpe | Se despliega con `::details-content` (donde el navegador lo permite) | Evita un cambio brusco |
| Una sola curva (`--ease-out`) | También `--ease-in-out` y `--ease-drawer` (iOS) | Cada tipo de movimiento con su curva |
| Movimiento reducido apagaba solo algunas cosas | Sin desplazamientos ni escalas; quedan los fundidos | Menos movimiento, no cero: el cambio de estado se sigue notando |

## Chequeo Impeccable (audit)

| # | Dimensión | Nota | Hallazgo principal |
|---|---|---|---|
| 1 | Accesibilidad | 3 | Contraste bajo en la cabecera lavanda (corregido) |
| 2 | Rendimiento | 4 | Animaciones solo con `transform` y `opacity`; sin `will-change` |
| 3 | Temas | 3 | Tokens completos; sin modo oscuro (no está en el alcance del piloto) |
| 4 | Responsive | 4 | Pensada para celular; objetivos de toque de 48 px |
| 5 | Integridad | 3 | Sistema propio y coherente; el mapa de DESIGN.md quedó desactualizado |
| **Total** | | **17/20** | **Bueno** |

**Integridad: aprobada.** La marca Burbuja (lavanda, sol, dibujos propios, Figtree) se usa igual en todas las pantallas. El detector no marcó patrones genéricos.

### Hallazgos

| Prioridad | Hallazgo | Dónde | Estado |
|---|---|---|---|
| P1 | Píldora "Modo prueba" blanca sobre lavanda: 3,7:1 | `ui.tsx` | Corregido: fondo noche al 35 % |
| P1 | Precio "desde $7.440" y "(lavanderos de ejemplo)": 3,3 a 3,6:1 | `PrecioDesde.tsx` | Corregido |
| P1 | Bajadas de cabecera y enlace Volver al 85 %: 3,8 a 4,4:1 | `ui.tsx`, `page.tsx` | Corregido: degradado más oscuro arriba y texto al 95 % |
| P2 | Bajada de los botones principales al 80 %: 4,3:1 | `ui.tsx` | Corregido: 90 % |
| P2 | Palabras sueltas en la última línea de párrafos | global | Corregido: `text-wrap: pretty` |
| P2 | El mapa que genera Impeccable de DESIGN.md todavía muestra la paleta aguamarina | `DESIGN.md` y su archivo anexo | Pendiente: correr `/impeccable document` |
| P3 | "Tarjeta dentro de tarjeta" en las calculadoras | `TiempoAhorrado.tsx`, `presentacion.tsx` | Se deja: es un panel de color con resultados, como en Cash App |

Después de los arreglos, el detector ya no marca problemas de contraste en `/`, `/pedir`, `/lavandero` ni `/pedidos`. `lint`, `typecheck` y `build` en verde.

### Lo que no se probó

- El arrastre y el toque en un celular real (solo en Chromium con viewport de celular).
- Las pantallas de administración y del pedido en curso con datos (no se armó un pedido completo).

### Próximos pasos

1. `/impeccable document` para regenerar el mapa de DESIGN.md con la marca Burbuja.
2. `/review-animations` en la rama, como pide CLAUDE.md.
3. Probar en el celular de Bernardo: portada, calculadora, interruptor del lavandero y pedido confirmado.

---

## Segunda ronda: que no parezca un diseño genérico

Se mantiene Burbuja (lavanda, amarillo, azul noche, Figtree). Cada cambio toma algo de la referencia que trae el mismo problema resuelto, sin copiar su aspecto.

| # | Cambio | De dónde viene la idea | Archivos |
|---|---|---|---|
| L1 | Símbolos de cuidado (tina a 40°, a 60°, lavado a mano; sin secadora, gota, doblado) en "Qué lavamos" y en el pedido | Las etiquetas de la ropa: el idioma propio del lavado, que ninguna plantilla trae | `SimbolosLavado.tsx`, `page.tsx`, `pedir/lavandero/pantalla.tsx`, `ui.tsx` |
| L2 | Comprobante y resumen del pedido como ticket con borde dentado | Uber y Rappi: el recibo se ve como recibo | `globals.css` (`.ticket`), `comprobante`, `detalle` |
| L3 | Peso real como lectura de balanza (fondo noche, cifra amarilla) | Rinse y Poplin, que muestran el pesaje como un momento | `detalle/pantalla.tsx` |
| L4 | Los pasos del pedido quedan plegados bajo la barra de etapas | Uber: lo de ahora arriba, el historial a pedido | `detalle/pantalla.tsx`, `IndicePedido.tsx` |
| L5 | Cada tarjeta muestra cuánto costarían 6 kg y hay un solo aviso de "ejemplo" sobre la lista | Airbnb: el precio total desde la lista, sin esperar a la ficha | `pedir/pantalla.tsx` |
| L6 | Burbujas que suben desde el sello de pedido confirmado (se ocultan con movimiento reducido) | El sello de Cash App, en el idioma del jabón | `confirmado/pantalla.tsx`, `globals.css` |
| L7 | "Ver reseñas" como desplegable con chevron, igual que los demás | Coherencia con las fichas de verificación | `pedir/lavandero/pantalla.tsx` |

Se comprobó con capturas a 390 px: portada, lista, ficha, detalle con peso real, comprobante y confirmado. `lint`, `typecheck` y `build` en verde. El detector de Impeccable marca solo "tarjeta dentro de tarjeta" en la portada, que ya se había aceptado.

Queda pendiente: el distintivo "Ejemplo" sigue en la ficha individual del lavandero. Se deja porque ahí no hay un aviso de lista que lo reemplace.
