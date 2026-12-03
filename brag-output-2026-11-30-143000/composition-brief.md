# Hyperframes Composition Brief: MiService

## Objective
Create a short launch-style brag video for MiService — "El historial clínico de tu vehículo".

## Output
- Composition directory: `C:\Users\admin\Documents\CODE\MISERVICE\brag-output-2026-11-30-143000\composition\`
- Rendered video: `C:\Users\admin\Documents\CODE\MISERVICE\brag-output-2026-11-30-143000\brag.mp4`
- Format: vertical — 1080x1920
- Duration: 20 seconds

## Source Material
- Project root: `C:\Users\admin\Documents\CODE\MISERVICE\frontend\`
- Primary files read: `src/App.tsx` (full), `package.json`, `index.html`
- Product name: MiService
- Tagline / strongest claim: "El historial clínico de tu vehículo"
- Key UI or visual moment to recreate: **KM Bar sticky** — patente badge + odómetro grande (124.587 km) + "42 km/día" — persiste en todas las pestañas
- Copy that must appear verbatim:
  - "El historial clínico de tu vehículo"
  - "AA 123 CD" (patente ejemplo)
  - "124.587 km" / "42 km/día"
  - "Freno delantero" / "¡Vencido! 0 km restantes"
  - "Próximo cambio estimado: 12/03/2027 (según 42 km/día)"
  - "Tu vehículo merece continuidad"

## Creative Direction
- Tone preset: polished
- Creative direction: Apple-style product film — quiet premium, tactile, generous whitespace, motion as communication
- Interpretation: Fewer scenes (3-4), longer holds (4-6s each). Confidence through restraint. Typography: mixed case, light-to-medium weight, generous letter-spacing. Transitions: slow crossfade (0.6-0.8s). SFX sparse, motion-matched, professional. Music: warm bed, volume ~0.18, fade under final logo.

## Visual Identity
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
- Strongest visual element: KM Bar sticky (patente estilo chapa + odómetro grande + consumo diario)

## Audio Direction
- Role: warm bed / sparse professional accents
- Music: happy-beats-business-moves-vol-1-by-ende-dot-app.mp3 — upbeat but restrained, ~110 BPM
- Music treatment: start at 0:08 (skip intro), volume 0.18, fade in 0.5s, fade out last 1.5s under logo. Beat grid for sequential reveals.
- Music cue guidance: tempo ~110 BPM. Strong cues at ~2.1s, 5.8s, 12.3s, 18.7s. Target: Scene 1 hook at 2.1s, Scene 2 alert reveal at 5.8s, Scene 3 form complete at 12.3s, Outro at 18.7s.
- Audio-reactive treatment: subtle; use RMS to make the KM bar value glow breathe (scale 1.0→1.02), and the cyan accent line under patente pulse width. Not waveform bars.
- SFX posture: sparse / motion-matched; professional restraint
- Audio-coupled moments:
  - Scene 1: patente types out char-by-char with subtle key ticks (switch_001)
  - Scene 1: KM counter counts up with soft ticks (click_001)
  - Scene 2: alert card enters with card sound (drop_001), 🛑 icon pops with bong_001
  - Scene 3: form fields fill with key ticks, "Guardar" tap with click_003, success toast with select_008
  - Outro: logo lands with soft bong_001
- Restraint rule: Never more than 1 SFX per 1.5s. Music always audible underneath. No SFX during holds.

## Storyboard Summary

### Scene 1 — Patente + KM Bar — 5.5s
Black screen → patente types char-by-char → crossfade to live Dashboard with KM Bar sticky → odometer counts up → "42 km/día" → ghost swipe changes vehicle.

### Scene 2 — Alerta Crítica + Agendar — 6.0s
Crossfade to Alertas tab → red alert card "Freno delantero" enters → 🛑 icon pops → ghost tap "📅 Agendar" → Google Calendar modal → modal closes → card exits.

### Scene 3 — Registrar Service (Form nativo) — 6.5s
Crossfade to form → "Frenos" selected from datalist → fields fill char-by-char → "Próximo cambio estimado: 12/03/2027 (según 42 km/día)" reveals in cyan → photo thumb appears → "Guardar" tap → success toast.

### Scene 4 — Outro / Logo — 2.0s
Crossfade to black → 🔧 MiService logo centered → "Tu vehículo merece continuidad" → music fade → end.