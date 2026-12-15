# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js (App Router) + TypeScript + Tailwind como PWA pensada primero para celular; Supabase (Postgres, Auth, Storage); Vercel; Mercado Pago. Elegido en el plan de desarrollo y aprobado por Bernardo.

## Users

- **Clientes:** personas de Vitacura (Santiago de Chile) sin tiempo o energía para lavar, secar, planchar y doblar su ropa. El trabajo: entregar ropa sucia y recibirla lista para guardar, sin sorpresas de precio. Uso más frecuente esperado: sábanas, toallas y abrigos; luego ropa de uso regular.
- **Lavanderos:** personas que lavan desde su casa para ganar dinero extra: personas sin trabajo, mujeres en postnatal, dueñas y dueños de casa, jubilados y gente que prefiere trabajar desde casa. Con el tiempo, algunos pueden dedicarse por completo, como los conductores que viven de las apps de transporte.
- **Administración:** Bernardo aprueba lavanderos, sigue los pedidos y resuelve reclamos.

## Product Purpose

Lavander conecta a quienes no quieren lavar su ropa con lavanderos particulares cercanos que fijan su propia tarifa por kilo. Promesa al cliente: "ropa lista para guardar" (lavada, seca y doblada). Éxito en el piloto: pedidos completos de punta a punta en Vitacura, lavanderos que vuelven a aceptar pedidos y clientes que repiten.

## Positioning

Un marketplace de personas, no una lavandería: cada lavandero es una persona verificada con perfil, tarifa por kg y reseñas propias. El cliente ve el precio total antes de confirmar, y el lavandero obtiene un ingreso flexible desde su casa.

## Operating Context

- Se usa casi siempre desde el celular. El cliente pide en pocos minutos; el lavandero administra pedidos entre tareas de la casa.
- Flujo del pedido: solicitado, aceptado, retirado, lavando, listo, entregado, calificado.
- El lavandero registra el peso real con foto de la balanza al recibir la ropa; el precio se ajusta con ese peso.
- Retiro y despacho opcionales, cobrados por tramos de distancia; también se puede dejar y retirar la ropa en casa del lavandero.
- Avisos de cambio de estado por WhatsApp o correo (en la encuesta, WhatsApp y app se prefieren casi por igual).

## Capabilities and Constraints

- MVP: registro de clientes y lavanderos, verificación de lavanderos (RUT, foto y foto de la cédula, confirmados por Bernardo; selfie y foto de perfil comparadas con la cédula y certificado de antecedentes, confirmados por Bernardo el 15-12-2026: se revisan de verdad y la aprobación exige marcar cada control; la selfie la ve solo administración y los clientes ven nombre y foto de perfil), tarifa por kg, zona y horarios, pedido con precio estimado, estados, pago en la app con Mercado Pago desde el día uno, reseñas y reclamos. Sin garantía de la plataforma: el lavandero responde por daño o pérdida (decisión de Bernardo, para evitar estafas a la app).
- Piloto en Vitacura con 5 a 10 lavanderos.
- Pago al lavandero (Bernardo, 15-12-2026): el pago del cliente queda retenido hasta que confirma que recibió su ropa y está todo bien; se le paga al lavandero por cada lavado. Si el cliente no confirma ni reclama, se libera a las 48 horas de la entrega (plazo por defecto, ajustable). Un reclamo abierto lo deja retenido hasta resolverlo.
- Sin decidir: plazo para responder un reclamo, monto máximo de responsabilidad del lavandero, ofertas que cuesten plata, cómo se hace efectiva la responsabilidad del lavandero, si Mercado Pago permite retener y dividir el pago entre lavandero y plataforma.

## Brand Commitments

- Nombre: Lavander. Sin logo, colores ni otros activos: la identidad visual parte de cero.
- Voz: cercana, en español de Chile. Se tutea al usuario (inferido de "tono cercano").

## Evidence on Hand

- Encuesta de demanda (octubre 2025, 38 respuestas, red cercana de Bernardo; todos tienen lavadora). Mayor dolor: planchar y doblar (32 de 37). 14 de 38 habrían pagado en los últimos 3 meses. 24 de 37 esperan pagar $8.000 CLP o menos por 6 a 8 kg con retiro y despacho. Preocupaciones: precio alto (27) y pérdida o daño (24). Lo que da confianza: garantía (23), precios claros (22), reseñas (17), seguimiento (17).
- No hay testimonios, fotos reales, cifras de uso ni prensa. No inventarlos.

## Product Principles

1. Confianza primero: precio total antes de confirmar, lavandero verificado que responde por la ropa, reseñas y seguimiento siempre a la vista. Bernardo pidió recalcar la confianza en el lavandero por todos los antecedentes que se le exigen.
2. El lavandero es tan cliente como quien pide: registrarse, fijar tarifa y cobrar debe ser simple.
3. Vender el resultado ("ropa lista para guardar"), no el proceso.
4. Hecho para el celular y para momentos cortos.
5. Claro y honesto con el precio: se cobra por peso real, con foto, y el traslado por tramos fáciles de entender.

## Accessibility & Inclusion

WCAG 2.2 AA como mínimo. Lavanderos de todas las edades, incluidos jubilados: textos legibles, botones grandes y lenguaje simple.
