@AGENTS.md

# Lavander

Marketplace de lavado de ropa por kilo. Clientes piden lavado, secado y doblado
("ropa lista para guardar") a lavanderos particulares que fijan su tarifa por kg.
Piloto en Vitacura, Santiago de Chile. Toda la interfaz va en español de Chile.

Plan completo: https://claude.ai/artifact/7SmuEY7ccDDFRpi5EJ5tze

## Stack

- Next.js (App Router) + TypeScript + Tailwind, como PWA pensada primero para celular.
- Supabase (Postgres, Auth, Storage), Vercel (vista previa por PR), Mercado Pago (pagos en la app).
- Secretos solo en variables de entorno, nunca en el código.

## Cómo trabajamos

- Bernardo revisa desde el celular. Todo cambio entra por pull request; nunca se empuja a `main`.
- Un PR por cambio, pequeño, con descripción en español de qué se ve distinto y capturas en tamaño celular (390 px de ancho).
- Claude no une PRs: Bernardo decide cuándo unir.
- Antes de abrir o actualizar un PR: `npm run lint`, `npm run typecheck` y `npm run build` en verde.

## Diseño con impeccable

- `PRODUCT.md` (producto) y `DESIGN.md` (sistema visual) son la fuente de verdad del diseño. Léelos antes de tocar UI.
- Antes de un flujo nuevo: `/impeccable shape <flujo>`.
- Todo PR que toque pantallas corre `/impeccable critique` y `/impeccable audit`, corrige lo relevante en el mismo PR y resume el resultado en la descripción.
- Al cerrar cada fase: `/impeccable polish`, `harden`, `clarify` y `adapt`.
- Accesibilidad WCAG AA como mínimo.
- Movimiento e interacción: sigue las skills de Emil Kowalski en `.claude/skills/` (`emil-design-eng`, `animate`). Todo PR que agregue o cambie animaciones corre `/review-animations`.
- Confianza ante todo: el precio total se muestra antes de confirmar; reseñas, seguimiento y verificación del lavandero visibles. No hay garantía de la plataforma: el lavandero responde por daño o pérdida.
- Lavander no es una lavandería: no usar "lavandería" ni "vecinos" para describir la oferta; quienes lavan son "lavanderos".
