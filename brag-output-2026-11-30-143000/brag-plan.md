# Brag Plan: MiService

## What is this app?
MiService — "El historial clínico de tu vehículo". Una app completa de mantenimiento vehicular: múltiples vehículos, historial de services con repuestos detallados, alertas por kilometraje con fechas estimadas según uso real, plantillas de mantenimiento por marca/modelo con items críticos, subida de comprobantes/fotos, trial de 7 días automático y paywall de 3 planes, panel de admin. Backend en Cloudflare Workers + D1, frontend React/Vite/TS, auth Supabase.

## The angle
Tratar el auto como un paciente: su "historial clínico" vivo, con signos vitales (KM, consumo diario), alertas tempranas y plan de cuidados por especialidad (motor, frenos, suspensión...). No es una planilla — es continuidad de cuidado. Estilo Apple: limpio, enfocado en el gesto, sonido táctil, tipografía generosa, transiciones suaves. El video muestra el *gesto* de usar la app, no sus features.

## Hook (first 2-3 seconds)
Pantalla negra. Suena el click suave de un botón físico (switch_001). Aparece la patente en grande, estilo chapa metálica: **AA 123 CD**. Debajo, en tipografía ligera: *El historial clínico de tu vehículo*. Corte seco a la app viva.

## Key moments (the middle)
- **KM Bar vivo**: La barra sticky arriba muestra odómetro 124.587 km, promedio 42 km/día. Los números respiran (contador suave). Un swipe cambia de vehículo → la patente y KM cambian con spring animation.
- **Alerta crítica**: Tarjeta roja 🛑 "Freno delantero" — "¡Vencido! 0 km restantes". Tap en 📅 Agendar → abre Google Calendar prellenado. Sonido de confirmación (bong_001).
- **Registrar service**: Formulario nativo. Seleccionas "Frenos" del datalist → aparece "Próximo cambio estimado: 12/03/2027 (según 42 km/día)". Foto de comprobante (tap → cámara/galería). Guardar → toast sutil + haptics.
- **Plantilla por sistema**: Vista "Plantilla" → grupos colapsables: Motor, Frenos, Suspensión... Badge ámbar **CRÍTICO** en "Correa de distribución". Items ya registrados muestran ✓ verde.

## Outro / punchline
Fondo negro. Logo MiService (🔧) en cyan #38bdf8, weight 800. Debajo: **MiService** — *Tu vehículo merece continuidad*. Fade a negro con el último acorde de la música.

## User flow worth showing
Login (Supabase) → Garage (vehicle cards) → Tap vehicle → Dashboard con KM bar sticky → Tab Alertas (ver urgencia) → Tab Historial (ver tabla) → Tab Plantilla (ver sistemas) → Registrar maintenance (form nativo con fecha estimada auto) → Done. El centro del video: **KM bar + Alertas + Registrar service**.

## Tone
- Preset: polished
- Creative direction: Apple-style product film — quiet premium, tactile, generous whitespace, motion as communication
- Interpretation: Fewer scenes (3-4), longer holds (4-6s each). Confidence through restraint. Typography: mixed case, light-to-medium weight, generous letter-spacing. Transitions: slow crossfade (0.6-0.8s). SFX sparse, motion-matched, professional. Music: warm bed, volume ~0.18, fade under final logo.

## Format: vertical — 1080x1920
## Duration: 20 seconds

## Visual identity (from the project)
- Background: #0b1220 (deep navy)
- Accent: #38bdf8 (cyan/sky blue)
- Text primary: #e8eefc (cool white)
- Text muted: #8ba3c7 (muted blue-gray)
- Alert critical: #ef4444 (red)
- Alert soon: #f59e0b (amber)
- Alert info: #1e2d47 (dark blue)
- Success: #4ade80 / #16a34a (green)
- Critical badge: #fbbf24 on #78350f border
- Display font: Inter (system-ui fallback), weight 800/900 for headlines
- Body font: Inter, regular/medium
- Strongest visual element: La **KM Bar sticky** (patente estilo chapa + odómetro grande + consumo diario) — persiste en todas las pestañas, es el "signo vital" permanente.

## Share copy (draft)
Tu vehículo merece su historial clínico. MiService: odómetro vivo, alertas por uso real, plantillas por marca, comprobantes en la nube. Ya en producción.

## Audio direction
- Role: warm bed / sparse professional accents
- Music: happy-beats-business-moves-vol-1-by-ende-dot-app.mp3 — upbeat but restrained, ~110 BPM
- Music treatment: start at 0:08 (skip intro), volume 0.18, fade in 0.5s, fade out last 1.5s under logo. Beat grid for sequential reveals (patente → KM → avg).
- Music cue guidance: preset available at skills/brag/assets/music/cues/happy-beats-business-moves-vol-1-by-ende-dot-app.music-cues.json — tempo ~110 BPM. Strong cues at ~2.1s, 5.8s, 12.3s, 18.7s. Target: Scene 1 hook at 2.1s, Scene 2 alert reveal at 5.8s, Scene 3 form complete at 12.3s, Outro at 18.7s.
- Audio-reactive treatment: subtle; use RMS to make the KM bar value glow breathe (scale 1.0→1.02), and the cyan accent line under patente pulse width. Not waveform bars.
- SFX posture: sparse / motion-matched; professional restraint
- Audio-coupled moments:
  - Scene 1: patente types out char-by-char with subtle key ticks (switch_001)
  - Scene 1: KM counter counts up with soft ticks (click_001)
  - Scene 2: alert card enters with card sound (drop_001), 🛑 icon pops with bong_001
  - Scene 3: form fields fill with key ticks, "Guardar" tap with click_003, success toast with select_008
  - Outro: logo lands with soft bong_001
- Restraint rule: Never more than 1 SFX per 1.5s. Music always audible underneath. No SFX during holds.

## Storyboard

### Scene 1 — Patente + KM Bar — 5.5s
Pantalla vertical 1080x1920. Fondo #0b1220.
1. **0.0-0.8s**: Negro. SFX: switch_001 (click físico).
2. **0.8-2.0s**: Patente **AA 123 CD** aparece char-by-char (typing animation, 0.06s/char), font Inter 900, 48px, color #fff, background #1e3a5f rounded 8px, padding 4px 14px. Debajo: "El historial clínico de tu vehículo" en Inter 300, 18px, #8ba3c7, letter-spacing 0.02em. SFX: key ticks (click_001 cada 2 chars).
3. **2.0-2.5s**: Crossfade suave (0.5s) → Dashboard real. KM Bar sticky arriba: patente badge (cyan #0ea5e9), nombre "Mi Auto", odómetro **124.587 km** (Inter 900, 34px, #7dd3fc) contando up desde 0 en 1.2s (easeOutExpo), "42 km/día" (Inter 600, 14px, #8ba3c7). Línea cyan #38bdf8 bajo patente hace pulse width 0→100% en 0.8s (audio-reactive RMS).
4. **2.5-5.5s**: Hold. Swipe left simulado (ghost finger overlay 0.3s) → patente cambia a **BB 456 EF**, KM a **89.213 km**, avg a **28 km/día**. Spring animation (damping 18, stiffness 180). SFX: switch_001 suave. Hold final 1.5s.
Beat-lock: patente reveal at 2.1s (strongCue 1). KM counter ends at 3.2s (beat grid).

### Scene 2 — Alerta Crítica + Agendar — 6.0s
1. **5.5-6.5s**: Crossfade 0.6s → Tab Alertas. Fondo #0e1829. Tarjeta alerta **Freno delantero** entra desde abajo (translateY 30px→0, 0.5s, easeOut). Border rojo #ef4444. Icon 🛑 scale 0→1 spring (stiffness 200). Texto: "¡Vencido! 0 km restantes" en rojo #f87171 weight 800. SFX: drop_001 (card enter) + bong_001 (icon pop) en 5.8s (strongCue 2).
2. **6.5-9.0s**: Hold. Dedos fantasma tap en botón **"📅 Agendar"** (azul #0ea5e9). Botón scale 0.96→1.0 (tap feedback). SFX: click_003. Google Calendar modal aparece (overlay realista, 0.3s fade in). Título prellenado "Cambiar Freno delantero". Hold 2s.
3. **9.0-11.5s**: Modal cierra (fade 0.3s). Tarjeta alerta desliza arriba y sale (translateY 0→-30px, 0.4s). Fondo vuelve a KM Bar. SFX: switch_001 suave.
Beat-lock: alert reveal at 5.8s (strongCue 2). Tap at 7.2s (beat grid).

### Scene 3 — Registrar Service (Form nativo) — 6.5s
1. **11.5-12.5s**: Crossfade 0.6s → Form "Registrar mantenimiento". Sección 1: Fecha (hoy), Descripción datalist abierto → tap "Frenos" (highlight cyan). SFX: key ticks typing "Frenos", click_003 en selección.
2. **12.5-14.5s**: Sección 2: Ítem 1 — Marca "Brembo", Modelo "P85 065", Costo "45000", KM intervalo "30000". Cada campo fill char-by-char (0.04s/char). Aparece línea: **"Próximo cambio estimado: 12/03/2027 (según 42 km/día)"** en cyan #7dd3fc weight 600. SFX: key ticks, click_003 en cada focus.
3. **14.5-16.5s**: Sección 3: Tienda "Frenos Sur", Link, Foto comprobante (tap → thumb 54x54 aparece), Observaciones. Tap **"Guardar mantenimiento"** (CTA cyan #0ea5e9). Button ripple + scale tap. SFX: click_003.
4. **16.5-18.0s**: Toast sutil "✓ Service guardado" slide-in bottom (0.3s), haptics vibración. Hold 1.5s. SFX: select_008 (success).
Beat-lock: "Próximo cambio" reveal at 12.3s (strongCue 3). Guardar at 15.8s (beat grid). Toast at 16.8s.

### Scene 4 — Outro / Logo — 2.0s
1. **18.0-18.5s**: Crossfade 0.5s → Negro puro.
2. **18.5-20.0s**: Logo **🔧 MiService** centra. 🔧 emoji 48px, "MiService" Inter 800 36px #38bdf8. Debajo: **"Tu vehículo merece continuidad"** Inter 300 16px #8ba3c7. Música fade out 1.5s. SFX: bong_001 suave en logo land (18.7s, strongCue 4). Hold a negro 0.5s. Fin.

**Music mood for this video:** warm professional bed, upbeat but restrained
**Audio summary:** Music enters at 0.8s under patente typing, rides steady under KM bar (RMS glow), pulses under alert card, ducks slightly during form typing (0.12), swells under "Próximo cambio estimado" reveal, fades under final logo. SFX only on discrete actions: typing, taps, card enter, icon pop, success — never during holds.