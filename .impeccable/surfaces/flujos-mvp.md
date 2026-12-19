---
version: 1
slug: "flujos-mvp"
primary_target: "src/app/pedir/page.tsx"
related_targets: ["src/app/ingresar/page.tsx", "src/app/pedidos/page.tsx", "src/app/lavandero/page.tsx", "src/app/admin/page.tsx"]
---

# Flujos del MVP (pedir, seguir, lavar, aprobar)

Scope: todas las pantallas interiores después de la portada. Mode: Operate. Audience: clientes de Vitacura que piden en pocos minutos desde el celular; lavanderos de todas las edades (incluidos jubilados) que administran pedidos entre tareas de la casa; Bernardo como administrador. Job: completar un pedido de punta a punta (pedir con precio total a la vista, pagar, seguir, recibir, calificar) y que el lavandero se registre, sea aprobado, acepte, pese con foto y entregue.

## Direction (heredada de "La Portada Aguamarina")

- El mundo está fijado por DESIGN.md: se reutiliza, no se reinventa. Las pantallas interiores son "páginas de la revista": banda superior aguamarina con el masthead Shrikhand enlazado a la portada, y el trabajo sobre papel blanco con reglas negras en lugar de tarjetas.
- Operate manda dentro del mundo: Anton solo para el título de cada pantalla, numerales y montos grandes; Archivo para etiquetas, campos, botones secundarios y todo lo que se lee. Una sola acción principal por pantalla: el titular-botón rojo con borde negro de 3px, fijo al pie en celular.
- El precio total se ve antes de confirmar, siempre desglosado (kilos por tarifa, traslado por tramo, cargo de servicio).
- Estados del pedido como un "índice" numerado con reglas, no como barra de progreso.
- Campos grandes (48px), etiquetas visibles, errores que dicen qué pasó y cómo seguir.

## States

Vacío (sin lavanderos, sin pedidos), primer uso, registro en revisión, rechazado, pedido en cada estado, peso ajustado arriba o abajo, error de validación (RUT, teléfono), sin conexión al backend (modo prueba).

## Constraints and open decisions

- Sin backend conectado todavía: modo prueba con datos guardados solo en el celular (localStorage), marcado con la etiqueta amarilla "Modo prueba". La capa de datos se aísla en `src/lib/datos.ts` para cambiarla por Supabase.
- Pago: Mercado Pago aún sin cuenta; el pago es simulado y lo dice.
- Comisión y tramos de traslado son valores por defecto editables en Administración.
- Nunca "lavandería" ni "vecinos"; nunca "garantía": el lavandero responde por la ropa.
