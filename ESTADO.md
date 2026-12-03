# MiService — Estado del proyecto

Última actualización: 2026-12-01

## Cómo levantar la app

**Backend** (API en http://127.0.0.1:8788):
```
cd C:\Users\admin\Documents\CODE\MISERVICE\backend\miservice
npx wrangler dev --remote --port 8788
```
Para probar sin tocar producción: `npx wrangler dev --port 8788` (local) con un `.dev.vars` que defina
`ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`, `AUTH_SESSION_SECRET`, `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`,
`VAPID_SUBJECT` y `ADMIN_EMAIL`. La primera vez hay que crear las tablas locales:
`npx wrangler d1 execute miservice-db --local --file=..\..\database\schema.sql`.

**Frontend** (App en http://localhost:5173):
```
cd C:\Users\admin\Documents\CODE\MISERVICE\frontend
npm run dev
```

## Stack
- Frontend: React + Vite + TypeScript (`frontend/`)
- Backend: Hono en Cloudflare Workers (`backend/miservice/`)
- Base de datos: Cloudflare D1 `miservice-db` (id 38dad4d4-10ba-48b4-bb9f-5ca92bf52a7c)
- Auth: **propia** (D1 + PBKDF2-SHA256 + JWT HS256 firmado por el Worker). Supabase fue eliminado.

## Funcionalidad implementada
- Login / registro con auth propia (`/api/auth/register`, `/api/auth/login`), contraseña mínimo 8 caracteres.
- Sesión de usuario con token JWT de 30 días; sesión de admin de 8 h. Ambas se descartan si están vencidas.
- Prueba gratuita automática de **7 días** en el primer ingreso (tabla `memberships`).
- Control de acceso por membresía: `trial` → `expired` → paywall.
- Paywall con 3 planes y alias de billetera `onedigital.dolarapp` (configurable en `wrangler.toml`). Precios: mensual ARS $7.400, anual ARS $39.000 (destacado, -56%, equivale a $3.250/mes), de por vida ARS $69.900.
- Flujo de pago manual: usuario avisa pago → `pending` → admin aprueba.
- Panel de admin (solo el email definido en `ADMIN_EMAIL`): pendientes, aprobar / rechazar, alta, modificación, baja y **fijar contraseña** de cualquier cuenta.
- **Acceso directo del dueño** (`POST /api/admin/login`): email + contraseña, sin pasar por la base de usuarios. No muestra cartel de membresía.
- **Pestaña Plantilla** en el panel del vehículo: estructura de mantenimiento por sistema, con costo estimado y estado (registrado / pendiente) según el historial.
- **CRUD de vehículos** (crear, listar, eliminar) conectado a D1.
- **Panel del vehículo con pestañas**: Resumen, Service, Historial, Alertas, Plantilla.
- **Registro de mantenimientos** con repuestos (tipo, costo, link de compra, cambio cada X km, vencimiento, observaciones).
- **Alertas por kilometraje** calculadas a partir del intervalo de cambio.
- **Alertas por fecha de vencimiento**: campo `Vence (fecha)` por repuesto, sección propia en la pestaña Alertas, aviso con la API `Notification` y enlace "Agendar" a Google Calendar con la fecha del evento.
- **Notificaciones push reales (Web Push)**: suscripción por dispositivo, cifrado `aes128gcm` (RFC 8291) y VAPID ES256, service worker `sw.js` y manifest PWA. Funcionan con la app cerrada.
- **Aviso diario automático** (cron `0 11 * * *` = 08:00 Argentina) con **dos relojes**: fecha de vencimiento y kilometraje del ciclo de vida. Avisa en la última semana de cualquiera de los dos, lo que ocurra primero, y también si el repuesto ya está vencido (hasta 30 días de gracia). Con `avg_daily_km` estima los días que faltan por km; sin promedio usa los últimos 300 km.
- Actualización de odómetro y KM promedio/día con historial en `mileage_logs`.

## Endpoints del backend
Toda la API (salvo `/`, `/api/test-db`, `/api/templates`, `GET /api/receipts/:id` y `GET /api/push/key`) exige
`Authorization: Bearer <token>`. El token es el JWT de usuario o el de administrador.

- `GET /api/test-db`
- `POST /api/auth/register` { email, password } → { token, exp }
- `POST /api/auth/login` { email, password } → { token, exp }
- `GET /api/auth/me`
- `GET /api/membership/status`
- `POST /api/membership/request` { plan, reference }
- `POST /api/admin/login` { email, password } → { token, exp } (rate limit 5/min por IP)
- `POST /api/admin/set-password` { userEmail, password }
- `GET /api/admin/pending`
- `POST /api/admin/approve` { userEmail, plan? }
- `POST /api/admin/reject` { userEmail }
- `GET /api/admin/users`
- `POST /api/admin/users` { userEmail, plan, status }
- `PUT /api/admin/users` { userEmail, newEmail?, plan?, status? }
- `DELETE /api/admin/users` { userEmail }
- `GET /api/vehicles`
- `POST /api/vehicles` { brand, model, year, category, plate, current_km, avg_daily_km }
- `PUT /api/vehicles/:id` { brand?, model?, year?, category?, plate? }
- `DELETE /api/vehicles/:id`
- `POST /api/vehicles/:id/km` { km_added, current_km, avg_daily_km }
- `GET /api/vehicles/:id/maintenances`
- `POST /api/vehicles/:id/maintenances` { date, km_at_service, description, total_cost, receipt_url, parts[] }
- `DELETE /api/maintenances/:id`
- `DELETE /api/parts/:id`
- `POST /api/receipts` { vehicle_id, data_url } → { url }
- `GET /api/receipts/:id` (público por UUID, con allowlist de MIME y `nosniff`)
- `GET /api/push/key` → { publicKey } (clave pública VAPID)
- `GET /api/push/status` → { devices }
- `POST /api/push/subscribe` { endpoint, keys: { p256dh, auth } }
- `POST /api/push/unsubscribe` { endpoint }
- `POST /api/push/test` → envía una notificación de prueba a los dispositivos del usuario
- `POST /api/admin/run-alerts` → solo dueño: ejecuta el mismo aviso del cron y devuelve `{ users, sent, alerts }`
- `GET /api/admin/broadcast/audience` → solo dueño: destinatarios actuales `{ devices, users }`
- `POST /api/admin/broadcast` → solo dueño: notificación manual a todos los suscriptos, con `title`, `message` y `url` opcionales; devuelve `{ sent, devices, users }`

## Seguridad aplicada
- **2026-12-01**: cerrada la exposición previa. Antes, `GET /api/admin/users?adminEmail=...` y `/api/vehicles?email=...` respondían sin token; hoy devuelven 401/403.
- Autenticación real en la API: identidad tomada del token verificado, nunca de `?email=` ni de datos del cliente.
- Rol de dueño decidido por el backend (`isAdmin`); el cliente solo lo muestra.
- Contraseñas con PBKDF2-SHA256, 100.000 iteraciones (límite de Cloudflare Workers), salt aleatorio de 16 bytes y comparación en tiempo constante.
- Login sin enumeración de emails: mismo error para email inexistente y contraseña incorrecta; hash ficticio para igualar tiempos.
- Tokens JWT HS256 firmados por el Worker con secretos distintos para usuario (`AUTH_SESSION_SECRET`) y admin (`ADMIN_SESSION_SECRET`).
- Ownership: cada usuario solo accede a sus vehículos, services y repuestos (admin, a todos). Acceso ajeno devuelve 403.
- Rate limit de login/registro por IP (en memoria del isolate).
- Validación y saneamiento de entrada en todos los endpoints (largos, rangos numéricos, emails, planes).
- Comprobantes: límite de tamaño, allowlist `image/jpeg|png|webp|gif`, `nosniff` al servirlos.
- CORS con `Authorization` y sin credenciales; configurable por `ALLOWED_ORIGINS`.
- Cabeceras de seguridad en la API y en el frontend (`frontend/public/_headers`: CSP, HSTS, `X-Frame-Options`, etc.). La CSP ya no permite Supabase.
- Logs de auditoría en acciones de admin y de auth (login, registro, alta, modificación, baja, suscripción push).
- El bundle público no contiene contraseñas, secretos, `service_role` ni el email del dueño.

## Producción

- Frontend: `https://miservice.iaconsultorpro.workers.dev` (worker `miservice`, assets de `dist/`).
- Backend: `https://miservice-backend.iaconsultorpro.workers.dev` (worker `miservice-backend`).
- D1: `miservice-db` (id `38dad4d4-10ba-48b4-bb9f-5ca92bf52a7c`).
- Secretos del Worker: `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`, `AUTH_SESSION_SECRET`, `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT`.
- `ALLOWED_ORIGINS` en `wrangler.toml`: dominio real + localhost.
- Cron: `[triggers] crons = ["0 11 * * *"]` en `backend/miservice/wrangler.toml`.

## Deploy (importante)
1. **No** desplegar el backend nuevo antes que el frontend nuevo: el backend exige token y el frontend viejo no lo manda (la app quedaría rota). Desplegar **primero el frontend**, después el backend.
2. Si un binding ya existe como `plain_text`, no se puede crear el secreto por separado. Desplegar código + secreto en una sola versión:
   `npx wrangler deploy --secrets-file <archivo.json>` (y borrar el archivo después).
3. Backend: `npx wrangler deploy`; secretos nuevos con `npx wrangler secret put NOMBRE` o `npx wrangler secret bulk <archivo.json>`.
4. Frontend: `npm run build` y `npx wrangler deploy` (sube `dist/` con `_headers`, `sw.js` y `manifest.webmanifest`).
5. No usar PowerShell 5.1 con `Get-Content`/`Set-Content` para editar `App.tsx`: corrompe los acentos (Windows-1252).

## Pendiente
- Los usuarios que venían de Supabase (`lic.gaveglio@gmail.com`, `test-debug@example.com`) no tienen contraseña propia: el dueño debe fijarla desde el panel (botón "🔑 Contraseña") para que puedan entrar.
- Subida real de comprobantes a R2 (hoy es un link).
- Modo demo para venta.
- Página de términos / deslinde (texto en `legal/disclaimer.md`).

## Notas
- El token de Cloudflare está asociado a `iaconsultorpro@gmail.com`.
- Credenciales de Supabase: **eliminadas del código**. El proyecto Supabase ya no existe (DNS NXDOMAIN).
- Precios de planes en `PLANS` dentro de `frontend/src/App.tsx`.
