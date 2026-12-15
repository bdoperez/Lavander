# Lavander

Marketplace de lavado de ropa por kilo. Piloto en Vitacura, Santiago de Chile.

## Qué hay hoy

Una app web instalable (PWA) con el recorrido completo en **modo prueba**: los datos se guardan en el navegador del teléfono y el pago es simulado.

- **Cliente:** se registra, elige lavandero por cercanía, arma el pedido (kilos, tipo de ropa, retiro o entrega en casa del lavandero, día y franja), ve el precio completo, paga (simulado), sigue el pedido, ve el peso real con la foto de la balanza, califica y reporta problemas.
- **Lavandero:** se registra en 4 pasos (datos con RUT validado, cédula, selfie y antecedentes, tarifa y horario, compromiso), espera la revisión, acepta o rechaza pedidos, pesa la ropa con foto, avanza el estado y ve lo ganado.
- **Administración:** aprueba o rechaza registros, resuelve reclamos, ve pedidos y cambia la comisión y los tramos de traslado.

Para probarlo todo en un solo teléfono, entra a **Cuenta** (`/ingresar`) y cambia de rol. "Empezar de cero" borra lo creado.

## Precio

Lavado = kilos × tarifa del lavandero. Traslado por tramo, ida y vuelta (hasta 2 km $1.500, de 2 a 5 km $2.500, más lejos no hay retiro). Servicio Lavander = 10% del lavado. Al pesar, el lavado y el servicio se recalculan con el peso real; el traslado se mantiene. Todo se cambia en Administración.

## Instalarla en el teléfono

- **Android (Chrome):** menú ⋮ → "Instalar app" o "Agregar a la pantalla principal".
- **iPhone (Safari):** botón Compartir → "Agregar a pantalla de inicio".

Funciona sin conexión para las pantallas ya visitadas.

## Desarrollo

```bash
npm ci
npm run dev
npm run lint && npm run typecheck && npm run build
```

La capa de datos está aislada en `src/lib/datos.ts` para reemplazar el modo prueba por Supabase sin tocar las pantallas.

## Pendiente para el piloto real

Supabase (cuentas reales y datos compartidos), Mercado Pago, avisos por WhatsApp o correo, distancia real con Google Maps (hoy se usa el centro aproximado de cada sector) y almacenamiento seguro de los documentos de identidad.
