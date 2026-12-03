// Plantillas de mantenimiento por modelo.
// Formato: cada ítem tiene sistema, repuesto, intervalos y costo estimado (ARS, referencia 2026).
// Esta plantilla es orientativa y debe contrastarse con el manual del fabricante.

export type TemplateItem = {
  id: string
  sistema: string
  item: string
  tipo: string
  cadaKm: number | null
  cadaMeses: number | null
  costoEstimado: number
  critico?: boolean
  notas?: string
}

export type Template = {
  slug: string
  marca: string
  modelo: string
  desde: number
  hasta: number
  motor: string
  items: TemplateItem[]
}

export const TEMPLATES: Template[] = [
  {
    slug: 'peugeot-207-compact-14-2008-2015',
    marca: 'Peugeot',
    modelo: '207',
    desde: 2008,
    hasta: 2016,
    motor: '1.4 nafta (TU3)',
    items: [
      // --- SERVICE: FLUIDOS Y FILTROS ---
      { id: 'aceite-motor', sistema: 'Service · Fluidos y filtros', item: 'Aceite de motor 10W-40 semisintético', tipo: 'Fluido', cadaKm: 10000, cadaMeses: 12, costoEstimado: 45000, critico: true, notas: 'Lleva aprox. 3,2 a 3,5 litros. Norma PSA B71 2300. Cambiar junto con filtro de aceite y arandela del tapón de cárter.' },
      { id: 'filtro-aceite', sistema: 'Service · Fluidos y filtros', item: 'Filtro de aceite', tipo: 'Filtro', cadaKm: 10000, cadaMeses: 12, costoEstimado: 15000, critico: true, notas: 'Obligatorio cambiarlo en cada service para no contaminar el aceite nuevo.' },
      { id: 'filtro-aire', sistema: 'Service · Fluidos y filtros', item: 'Filtro de aire del motor', tipo: 'Filtro', cadaKm: 15000, cadaMeses: null, costoEstimado: 22000, notas: 'Si circulás por caminos de tierra o ripio, conviene revisarlo cada 5.000 km.' },
      { id: 'filtro-combustible', sistema: 'Service · Fluidos y filtros', item: 'Filtro de combustible', tipo: 'Filtro', cadaKm: 20000, cadaMeses: null, costoEstimado: 25000, notas: 'Va ubicado debajo del auto, cerca del tanque trasero.' },
      { id: 'filtro-habitaculo', sistema: 'Service · Fluidos y filtros', item: 'Filtro de habitáculo (polen)', tipo: 'Filtro', cadaKm: 15000, cadaMeses: 12, costoEstimado: 18000, notas: 'Evita malos olores y protege el forzador del aire acondicionado. Aprovechar para limpieza de conductos.' },
      { id: 'refrigerante', sistema: 'Service · Fluidos y filtros', item: 'Líquido refrigerante', tipo: 'Fluido', cadaKm: 60000, cadaMeses: 24, costoEstimado: 30000, notas: 'Usar refrigerante orgánico puro al 50% con agua desmineralizada (protege el block de aluminio).' },
      { id: 'liquido-frenos', sistema: 'Service · Fluidos y filtros', item: 'Líquido de frenos DOT 4', tipo: 'Fluido', cadaKm: 60000, cadaMeses: 24, costoEstimado: 25000, critico: true, notas: 'Absorbe humedad con el tiempo y pierde eficacia. Al cambiarlo, revisar pastillas, discos y cintas traseras.' },

      // --- DISTRIBUCIÓN ---
      { id: 'correa-distribucion', sistema: 'Distribución', item: 'Kit de correa de distribución', tipo: 'Correa', cadaKm: 80000, cadaMeses: 60, costoEstimado: 280000, critico: true, notas: 'CRÍTICO: cambiar siempre el kit completo (correa + tensor + bomba de agua). Comparten mano de obra y si falla uno rompe el motor.' },
      { id: 'correa-accesorios', sistema: 'Distribución', item: 'Correa de accesorios (poly-V) + tensor', tipo: 'Correa', cadaKm: 80000, cadaMeses: 60, costoEstimado: 45000, notas: 'Aprovechar el desarme de la distribución para cambiarla sin pagar mano de obra extra.' },
      { id: 'bomba-agua', sistema: 'Distribución', item: 'Bomba de agua (con kit de distribución)', tipo: 'Motor', cadaKm: 80000, cadaMeses: 60, costoEstimado: 180000, critico: true, notas: 'Se cambia junto con el kit de distribución y renovar refrigerante.' },

      // --- FRENOS ---
      { id: 'pastillas-del', sistema: 'Frenos', item: 'Pastillas de freno delanteras', tipo: 'Freno', cadaKm: 35000, cadaMeses: null, costoEstimado: 90000, critico: true, notas: 'Depende del estilo de manejo (ciudad vs. ruta). Los discos se cambian cada 2 juegos de pastillas.' },
      { id: 'discos-del', sistema: 'Frenos', item: 'Discos de freno delanteros', tipo: 'Freno', cadaKm: 80000, cadaMeses: null, costoEstimado: 220000, notas: 'Reemplazar al segundo juego de pastillas o si marcan bajo espesor.' },
      { id: 'cintas-tras', sistema: 'Frenos', item: 'Cintas de freno traseras (tambor)', tipo: 'Freno', cadaKm: 80000, cadaMeses: null, costoEstimado: 70000, notas: 'El 207 Compact lleva tambores atrás. Revisar ajuste en cada service.' },

      // --- SUSPENSIÓN ---
      { id: 'amortiguadores', sistema: 'Suspensión', item: 'Amortiguadores (juego)', tipo: 'Suspensión', cadaKm: 70000, cadaMeses: null, costoEstimado: 350000, notas: 'Cambiar de a pares por eje.' },
      { id: 'cazoletas', sistema: 'Suspensión', item: 'Cazoletas, topes y fuelles', tipo: 'Suspensión', cadaKm: 70000, cadaMeses: null, costoEstimado: 80000, notas: 'Si cambiás amortiguadores delanteros, reemplazar siempre las cazoletas para evitar ruidos al girar. Alinear después.' },

      // --- EMBRAGUE ---
      { id: 'kit-embrague', sistema: 'Transmisión', item: 'Kit de embrague (placa, disco, rulemán)', tipo: 'Transmisión', cadaKm: 100000, cadaMeses: null, costoEstimado: 450000, notas: 'Según desgaste (80.000 a 120.000 km). Al bajar la caja, renovar aceite de transmisión: 2 litros de 75W-80.' },

      // --- ELÉCTRICO ---
      { id: 'bujias', sistema: 'Eléctrico', item: 'Bujías de encendido', tipo: 'Motor', cadaKm: 40000, cadaMeses: null, costoEstimado: 45000, notas: 'Electrodo estándar (ej. NGK BKR6EZ). Revisar cables/bobina de encendido.' },
      { id: 'bateria', sistema: 'Eléctrico', item: 'Batería 12V 50/55Ah', tipo: 'Eléctrico', cadaKm: null, cadaMeses: 42, costoEstimado: 150000, critico: true, notas: 'Borne positivo a la derecha. Revisar carga del alternador al reemplazar.' },

      // --- NEUMÁTICOS ---
      { id: 'rotacion-cubiertas', sistema: 'Neumáticos', item: 'Rotación de cubiertas', tipo: 'Neumático', cadaKm: 10000, cadaMeses: null, costoEstimado: 15000 },
      { id: 'cubiertas', sistema: 'Neumáticos', item: 'Cubiertas (juego de 4)', tipo: 'Neumático', cadaKm: 45000, cadaMeses: null, costoEstimado: 320000, critico: true, notas: 'Controlar presión cada 15 días.' },
    ],
  },

  {
    slug: 'fiat-cronos-2018-2025',
    marca: 'Fiat',
    modelo: 'Cronos',
    desde: 2018,
    hasta: 2025,
    motor: '1.3 Firefly 8v / 1.8 E.torQ (nafta)',
    items: [
      { id: 'aceite-motor', sistema: 'Service · Fluidos y filtros', item: 'Aceite de motor + filtro de aceite', tipo: 'Fluido', cadaKm: 15000, cadaMeses: 12, costoEstimado: 55000, critico: true, notas: 'Service Fiat cada 15.000 km o 1 año. Viscosidad según el manual de tu unidad (en el Firefly se menciona 0W-20); puede variar por motor y año.' },
      { id: 'filtro-aire', sistema: 'Service · Fluidos y filtros', item: 'Filtro de aire del motor', tipo: 'Filtro', cadaKm: 20000, cadaMeses: null, costoEstimado: 22000 },
      { id: 'filtro-combustible', sistema: 'Service · Fluidos y filtros', item: 'Filtro de combustible', tipo: 'Filtro', cadaKm: 40000, cadaMeses: null, costoEstimado: 30000 },
      { id: 'filtro-habitaculo', sistema: 'Service · Fluidos y filtros', item: 'Filtro de habitáculo (polen)', tipo: 'Filtro', cadaKm: 15000, cadaMeses: 12, costoEstimado: 18000 },
      { id: 'refrigerante', sistema: 'Service · Fluidos y filtros', item: 'Líquido refrigerante', tipo: 'Fluido', cadaKm: 60000, cadaMeses: 48, costoEstimado: 35000 },
      { id: 'liquido-frenos', sistema: 'Service · Fluidos y filtros', item: 'Líquido de frenos', tipo: 'Fluido', cadaKm: 60000, cadaMeses: 24, costoEstimado: 30000, critico: true },
      { id: 'cadena-distribucion', sistema: 'Distribución', item: 'Cadena de distribución (inspección)', tipo: 'Motor', cadaKm: 100000, cadaMeses: null, costoEstimado: 0, notas: 'El Firefly 1.3 y el 1.8 E.torQ llevan CADENA: no hay cambio programado. Revisar ruido tipo cascabel en frío y mantener aceite al día (protege tensor y guías).' },
      { id: 'correa-accesorios', sistema: 'Distribución', item: 'Correa de accesorios (poly-V) + tensor', tipo: 'Correa', cadaKm: 90000, cadaMeses: 60, costoEstimado: 50000 },
      { id: 'bujias', sistema: 'Eléctrico', item: 'Bujías de encendido', tipo: 'Motor', cadaKm: 40000, cadaMeses: null, costoEstimado: 50000 },
      { id: 'bateria', sistema: 'Eléctrico', item: 'Batería', tipo: 'Eléctrico', cadaKm: null, cadaMeses: 42, costoEstimado: 160000, critico: true },
      { id: 'pastillas-del', sistema: 'Frenos', item: 'Pastillas de freno delanteras', tipo: 'Freno', cadaKm: 35000, cadaMeses: null, costoEstimado: 90000, critico: true },
      { id: 'pastillas-tras', sistema: 'Frenos', item: 'Pastillas de freno traseras', tipo: 'Freno', cadaKm: 60000, cadaMeses: null, costoEstimado: 85000 },
      { id: 'discos', sistema: 'Frenos', item: 'Discos de freno', tipo: 'Freno', cadaKm: 80000, cadaMeses: null, costoEstimado: 230000 },
      { id: 'amortiguadores', sistema: 'Suspensión y dirección', item: 'Amortiguadores (juego)', tipo: 'Suspensión', cadaKm: 70000, cadaMeses: null, costoEstimado: 400000, notas: 'Cambiar de a pares por eje.' },
      { id: 'tren-delantero', sistema: 'Suspensión y dirección', item: 'Tren delantero (bujes, rótulas, terminales)', tipo: 'Suspensión', cadaKm: 80000, cadaMeses: null, costoEstimado: 150000, notas: 'Inspección periódica; alinear después del cambio.' },
      { id: 'embrague', sistema: 'Transmisión', item: 'Kit de embrague', tipo: 'Transmisión', cadaKm: 100000, cadaMeses: null, costoEstimado: 450000, notas: 'Según desgaste (manual).' },
      { id: 'cubiertas', sistema: 'Neumáticos', item: 'Cubiertas (juego de 4)', tipo: 'Neumático', cadaKm: 45000, cadaMeses: null, costoEstimado: 360000, critico: true, notas: 'Controlar presión cada 15 días.' },
      { id: 'alineacion', sistema: 'Neumáticos', item: 'Alineación y balanceo', tipo: 'Neumático', cadaKm: 10000, cadaMeses: null, costoEstimado: 32000 },
    ],
  },

  {
    slug: 'chevrolet-onix-2017-2025',
    marca: 'Chevrolet',
    modelo: 'Onix',
    desde: 2017,
    hasta: 2025,
    motor: '1.0T / 1.2 nafta (correa bañada en aceite)',
    items: [
      { id: 'aceite-motor', sistema: 'Service · Fluidos y filtros', item: 'Aceite de motor + filtro de aceite', tipo: 'Fluido', cadaKm: 10000, cadaMeses: 12, costoEstimado: 60000, critico: true, notas: 'OBLIGATORIO aceite GM dexos1 Gen2: es lo que protege la correa bañada en aceite. Service Chevrolet cada 10.000 km o 1 año.' },
      { id: 'filtro-aire', sistema: 'Service · Fluidos y filtros', item: 'Filtro de aire del motor', tipo: 'Filtro', cadaKm: 20000, cadaMeses: null, costoEstimado: 22000 },
      { id: 'filtro-habitaculo', sistema: 'Service · Fluidos y filtros', item: 'Filtro de habitáculo (polen)', tipo: 'Filtro', cadaKm: 15000, cadaMeses: 12, costoEstimado: 18000 },
      { id: 'refrigerante', sistema: 'Service · Fluidos y filtros', item: 'Líquido refrigerante', tipo: 'Fluido', cadaKm: 60000, cadaMeses: 48, costoEstimado: 35000 },
      { id: 'liquido-frenos', sistema: 'Service · Fluidos y filtros', item: 'Líquido de frenos', tipo: 'Fluido', cadaKm: 60000, cadaMeses: 24, costoEstimado: 30000, critico: true },
      { id: 'correa-distribucion', sistema: 'Distribución', item: 'Kit de correa de distribución (bañada en aceite)', tipo: 'Correa', cadaKm: 100000, cadaMeses: 72, costoEstimado: 380000, critico: true, notas: 'CRÍTICO: sin km oficial confirmado por Chevrolet (el 240.000 km que circula es una extensión de garantía, no un plan de service). Talleres recomiendan preventivo ~100.000 km. Cambiar kit completo y limpiar cárter/malla de bomba de aceite.' },
      { id: 'correa-accesorios', sistema: 'Distribución', item: 'Correa de accesorios (poly-V)', tipo: 'Correa', cadaKm: 90000, cadaMeses: 60, costoEstimado: 50000 },
      { id: 'bujias', sistema: 'Eléctrico', item: 'Bujías de encendido', tipo: 'Motor', cadaKm: 40000, cadaMeses: null, costoEstimado: 50000 },
      { id: 'bateria', sistema: 'Eléctrico', item: 'Batería', tipo: 'Eléctrico', cadaKm: null, cadaMeses: 42, costoEstimado: 160000, critico: true },
      { id: 'pastillas-del', sistema: 'Frenos', item: 'Pastillas de freno delanteras', tipo: 'Freno', cadaKm: 35000, cadaMeses: null, costoEstimado: 90000, critico: true },
      { id: 'pastillas-tras', sistema: 'Frenos', item: 'Pastillas de freno traseras', tipo: 'Freno', cadaKm: 60000, cadaMeses: null, costoEstimado: 85000 },
      { id: 'discos', sistema: 'Frenos', item: 'Discos de freno', tipo: 'Freno', cadaKm: 80000, cadaMeses: null, costoEstimado: 230000 },
      { id: 'amortiguadores', sistema: 'Suspensión y dirección', item: 'Amortiguadores (juego)', tipo: 'Suspensión', cadaKm: 70000, cadaMeses: null, costoEstimado: 400000, notas: 'Cambiar de a pares por eje.' },
      { id: 'tren-delantero', sistema: 'Suspensión y dirección', item: 'Tren delantero (bujes, rótulas, terminales)', tipo: 'Suspensión', cadaKm: 80000, cadaMeses: null, costoEstimado: 150000, notas: 'Inspección periódica.' },
      { id: 'embrague', sistema: 'Transmisión', item: 'Kit de embrague', tipo: 'Transmisión', cadaKm: 100000, cadaMeses: null, costoEstimado: 450000, notas: 'Según desgaste (manual).' },
      { id: 'cubiertas', sistema: 'Neumáticos', item: 'Cubiertas (juego de 4)', tipo: 'Neumático', cadaKm: 45000, cadaMeses: null, costoEstimado: 360000, critico: true },
      { id: 'alineacion', sistema: 'Neumáticos', item: 'Alineación y balanceo', tipo: 'Neumático', cadaKm: 10000, cadaMeses: null, costoEstimado: 32000 },
    ],
  },

  {
    slug: 'chevrolet-onix-14-2013-2020',
    marca: 'Chevrolet',
    modelo: 'Onix 1.4',
    desde: 2013,
    hasta: 2020,
    motor: '1.4 8v SPI (nafta, correa seca)',
    items: [
      { id: 'aceite-motor', sistema: 'Service · Fluidos y filtros', item: 'Aceite de motor + filtro de aceite', tipo: 'Fluido', cadaKm: 10000, cadaMeses: 12, costoEstimado: 55000, critico: true },
      { id: 'filtro-aire', sistema: 'Service · Fluidos y filtros', item: 'Filtro de aire del motor', tipo: 'Filtro', cadaKm: 20000, cadaMeses: null, costoEstimado: 22000 },
      { id: 'filtro-habitaculo', sistema: 'Service · Fluidos y filtros', item: 'Filtro de habitáculo (polen)', tipo: 'Filtro', cadaKm: 15000, cadaMeses: 12, costoEstimado: 18000 },
      { id: 'refrigerante', sistema: 'Service · Fluidos y filtros', item: 'Líquido refrigerante', tipo: 'Fluido', cadaKm: 60000, cadaMeses: 48, costoEstimado: 35000 },
      { id: 'liquido-frenos', sistema: 'Service · Fluidos y filtros', item: 'Líquido de frenos', tipo: 'Fluido', cadaKm: 60000, cadaMeses: 24, costoEstimado: 30000, critico: true },
      { id: 'correa-distribucion', sistema: 'Distribución', item: 'Kit de correa de distribución', tipo: 'Correa', cadaKm: 50000, cadaMeses: 48, costoEstimado: 280000, critico: true, notas: 'Correa seca: referencia de taller AR ~50.000 km. El motor 1.4 8v es de interferencia: no estirar el intervalo. Kit completo con tensor.' },
      { id: 'correa-accesorios', sistema: 'Distribución', item: 'Correa de accesorios (poly-V)', tipo: 'Correa', cadaKm: 60000, cadaMeses: 48, costoEstimado: 45000 },
      { id: 'bujias', sistema: 'Eléctrico', item: 'Bujías de encendido', tipo: 'Motor', cadaKm: 40000, cadaMeses: null, costoEstimado: 45000 },
      { id: 'bateria', sistema: 'Eléctrico', item: 'Batería', tipo: 'Eléctrico', cadaKm: null, cadaMeses: 42, costoEstimado: 160000, critico: true },
      { id: 'pastillas-del', sistema: 'Frenos', item: 'Pastillas de freno delanteras', tipo: 'Freno', cadaKm: 35000, cadaMeses: null, costoEstimado: 90000, critico: true },
      { id: 'pastillas-tras', sistema: 'Frenos', item: 'Pastillas de freno traseras', tipo: 'Freno', cadaKm: 60000, cadaMeses: null, costoEstimado: 85000 },
      { id: 'discos', sistema: 'Frenos', item: 'Discos de freno', tipo: 'Freno', cadaKm: 80000, cadaMeses: null, costoEstimado: 230000 },
      { id: 'amortiguadores', sistema: 'Suspensión y dirección', item: 'Amortiguadores (juego)', tipo: 'Suspensión', cadaKm: 70000, cadaMeses: null, costoEstimado: 380000 },
      { id: 'embrague', sistema: 'Transmisión', item: 'Kit de embrague', tipo: 'Transmisión', cadaKm: 90000, cadaMeses: null, costoEstimado: 450000 },
      { id: 'cubiertas', sistema: 'Neumáticos', item: 'Cubiertas (juego de 4)', tipo: 'Neumático', cadaKm: 45000, cadaMeses: null, costoEstimado: 360000, critico: true },
      { id: 'alineacion', sistema: 'Neumáticos', item: 'Alineación y balanceo', tipo: 'Neumático', cadaKm: 10000, cadaMeses: null, costoEstimado: 32000 },
    ],
  },

  {
    slug: 'toyota-corolla-2014-2026',
    marca: 'Toyota',
    modelo: 'Corolla',
    desde: 2014,
    hasta: 2026,
    motor: '1.8 híbrido (2ZR-FE) / 2.0 (M20A-FKS) — cadena',
    items: [
      { id: 'aceite-motor', sistema: 'Service · Fluidos y filtros', item: 'Aceite de motor + filtro de aceite', tipo: 'Fluido', cadaKm: 10000, cadaMeses: 12, costoEstimado: 65000, critico: true, notas: 'Service Toyota cada 10.000 km o 12 meses. Aceite sintético: 0W-20 en el 1.8, 0W-16 en el 2.0 (el manual admite 0W-20 como alternativa).' },
      { id: 'filtro-aire', sistema: 'Service · Fluidos y filtros', item: 'Filtro de aire del motor', tipo: 'Filtro', cadaKm: 20000, cadaMeses: 24, costoEstimado: 25000 },
      { id: 'filtro-habitaculo', sistema: 'Service · Fluidos y filtros', item: 'Filtro de habitáculo (polen)', tipo: 'Filtro', cadaKm: 15000, cadaMeses: 12, costoEstimado: 20000 },
      { id: 'refrigerante', sistema: 'Service · Fluidos y filtros', item: 'Líquido refrigerante Toyota SLLC', tipo: 'Fluido', cadaKm: 160000, cadaMeses: 120, costoEstimado: 45000, notas: 'Primera vez a 160.000 km / 10 años; luego cada 80.000 km / 5 años.' },
      { id: 'liquido-frenos', sistema: 'Service · Fluidos y filtros', item: 'Líquido de frenos', tipo: 'Fluido', cadaKm: null, cadaMeses: 36, costoEstimado: 30000, critico: true },
      { id: 'cadena-distribucion', sistema: 'Distribución', item: 'Cadena de distribución (inspección)', tipo: 'Motor', cadaKm: 100000, cadaMeses: null, costoEstimado: 0, notas: '1.8 y 2.0 llevan CADENA: no hay cambio programado. Si te presupuestan correa en un Corolla de estas generaciones, pedí aclaración.' },
      { id: 'correa-accesorios', sistema: 'Distribución', item: 'Correa de accesorios (poly-V)', tipo: 'Correa', cadaKm: 100000, cadaMeses: 72, costoEstimado: 55000 },
      { id: 'fluido-cvt', sistema: 'Transmisión', item: 'Fluido de caja CVT / e-CVT', tipo: 'Transmisión', cadaKm: 60000, cadaMeses: 48, costoEstimado: 140000, critico: true, notas: '2.0 CVT: cambio preventivo cada 60.000 km con fluido Toyota. Híbrido e-CVT: tren epicicloidal, revisar cada 100.000 km según manual.' },
      { id: 'bujias', sistema: 'Eléctrico', item: 'Bujías de encendido (iridio)', tipo: 'Motor', cadaKm: 120000, cadaMeses: null, costoEstimado: 90000 },
      { id: 'bateria', sistema: 'Eléctrico', item: 'Batería', tipo: 'Eléctrico', cadaKm: null, cadaMeses: 42, costoEstimado: 170000, critico: true, notas: 'En el híbrido revisar además la toma de aire de refrigeración de la batería híbrida.' },
      { id: 'pastillas-del', sistema: 'Frenos', item: 'Pastillas de freno delanteras', tipo: 'Freno', cadaKm: 40000, cadaMeses: null, costoEstimado: 100000, critico: true, notas: 'En el híbrido, el frenado regenerativo las hace durar mucho: revisar por TIEMPO, pueden oxidarse/cristalizarse antes de gastarse.' },
      { id: 'pastillas-tras', sistema: 'Frenos', item: 'Pastillas de freno traseras', tipo: 'Freno', cadaKm: 70000, cadaMeses: null, costoEstimado: 90000 },
      { id: 'discos', sistema: 'Frenos', item: 'Discos de freno', tipo: 'Freno', cadaKm: 90000, cadaMeses: null, costoEstimado: 260000 },
      { id: 'amortiguadores', sistema: 'Suspensión y dirección', item: 'Amortiguadores (juego)', tipo: 'Suspensión', cadaKm: 80000, cadaMeses: null, costoEstimado: 450000 },
      { id: 'tren-delantero', sistema: 'Suspensión y dirección', item: 'Tren delantero (bujes, rótulas, terminales)', tipo: 'Suspensión', cadaKm: 80000, cadaMeses: null, costoEstimado: 150000 },
      { id: 'cubiertas', sistema: 'Neumáticos', item: 'Cubiertas (juego de 4)', tipo: 'Neumático', cadaKm: 50000, cadaMeses: null, costoEstimado: 400000, critico: true },
      { id: 'alineacion', sistema: 'Neumáticos', item: 'Alineación y balanceo', tipo: 'Neumático', cadaKm: 10000, cadaMeses: null, costoEstimado: 32000 },
    ],
  },

  {
    slug: 'toyota-corolla-cross-2021-2026',
    marca: 'Toyota',
    modelo: 'Corolla Cross',
    desde: 2021,
    hasta: 2026,
    motor: '1.8 híbrido (2ZR-FXE) / 2.0 CVT — cadena',
    items: [
      { id: 'aceite-motor', sistema: 'Service · Fluidos y filtros', item: 'Aceite de motor + filtro de aceite', tipo: 'Fluido', cadaKm: 10000, cadaMeses: 12, costoEstimado: 65000, critico: true, notas: 'Service Toyota cada 10.000 km o 12 meses. 0W-20 en el 1.8 híbrido; 0W-16/0W-20 en el 2.0 según manual.' },
      { id: 'filtro-aire', sistema: 'Service · Fluidos y filtros', item: 'Filtro de aire del motor', tipo: 'Filtro', cadaKm: 20000, cadaMeses: 24, costoEstimado: 25000 },
      { id: 'filtro-habitaculo', sistema: 'Service · Fluidos y filtros', item: 'Filtro de habitáculo (polen)', tipo: 'Filtro', cadaKm: 15000, cadaMeses: 12, costoEstimado: 20000 },
      { id: 'refrigerante', sistema: 'Service · Fluidos y filtros', item: 'Líquido refrigerante Toyota SLLC', tipo: 'Fluido', cadaKm: 160000, cadaMeses: 120, costoEstimado: 45000 },
      { id: 'liquido-frenos', sistema: 'Service · Fluidos y filtros', item: 'Líquido de frenos', tipo: 'Fluido', cadaKm: null, cadaMeses: 36, costoEstimado: 30000, critico: true },
      { id: 'cadena-distribucion', sistema: 'Distribución', item: 'Cadena de distribución (inspección)', tipo: 'Motor', cadaKm: 100000, cadaMeses: null, costoEstimado: 0, notas: 'Motores nafteros de esta línea llevan CADENA: sin cambio programado. El mantenimiento pasa por el aceite correcto, a tiempo.' },
      { id: 'correa-accesorios', sistema: 'Distribución', item: 'Correa de accesorios (poly-V)', tipo: 'Correa', cadaKm: 100000, cadaMeses: 72, costoEstimado: 55000 },
      { id: 'fluido-cvt', sistema: 'Transmisión', item: 'Fluido de caja CVT / e-CVT', tipo: 'Transmisión', cadaKm: 60000, cadaMeses: 48, costoEstimado: 140000, critico: true, notas: '2.0 CVT Direct Shift: fluido cada 60.000 km (criterio preventivo). Híbrido: e-CVT epicicloidal sin correa interna, fluido propio según manual.' },
      { id: 'bujias', sistema: 'Eléctrico', item: 'Bujías de encendido (iridio)', tipo: 'Motor', cadaKm: 120000, cadaMeses: null, costoEstimado: 90000 },
      { id: 'bateria', sistema: 'Eléctrico', item: 'Batería', tipo: 'Eléctrico', cadaKm: null, cadaMeses: 42, costoEstimado: 170000, critico: true, notas: 'Híbrido: mantener despejadas las tomas de aire de refrigeración de la batería; services del sistema híbrido con taller capacitado (alta tensión).' },
      { id: 'pastillas-del', sistema: 'Frenos', item: 'Pastillas de freno delanteras', tipo: 'Freno', cadaKm: 40000, cadaMeses: null, costoEstimado: 100000, critico: true, notas: 'Híbrido: el regenerativo las hace durar muchísimo; revisar por TIEMPO (pueden oxidarse antes de gastarse).' },
      { id: 'pastillas-tras', sistema: 'Frenos', item: 'Pastillas de freno traseras', tipo: 'Freno', cadaKm: 70000, cadaMeses: null, costoEstimado: 90000 },
      { id: 'discos', sistema: 'Frenos', item: 'Discos de freno', tipo: 'Freno', cadaKm: 90000, cadaMeses: null, costoEstimado: 260000 },
      { id: 'amortiguadores', sistema: 'Suspensión y dirección', item: 'Amortiguadores (juego)', tipo: 'Suspensión', cadaKm: 80000, cadaMeses: null, costoEstimado: 480000 },
      { id: 'tren-delantero', sistema: 'Suspensión y dirección', item: 'Tren delantero (bujes, rótulas, terminales)', tipo: 'Suspensión', cadaKm: 80000, cadaMeses: null, costoEstimado: 160000 },
      { id: 'cubiertas', sistema: 'Neumáticos', item: 'Cubiertas (juego de 4)', tipo: 'Neumático', cadaKm: 50000, cadaMeses: null, costoEstimado: 450000, critico: true },
      { id: 'alineacion', sistema: 'Neumáticos', item: 'Alineación y balanceo', tipo: 'Neumático', cadaKm: 10000, cadaMeses: null, costoEstimado: 32000 },
    ],
  },

  {
    slug: 'ford-ranger-2012-2023',
    marca: 'Ford',
    modelo: 'Ranger',
    desde: 2012,
    hasta: 2023,
    motor: '2.2 / 3.2 Duratorq TDCi (diésel) / 2.5 nafta — cadena',
    items: [
      { id: 'aceite-motor', sistema: 'Service · Fluidos y filtros', item: 'Aceite de motor + filtro de aceite', tipo: 'Fluido', cadaKm: 10000, cadaMeses: 12, costoEstimado: 95000, critico: true, notas: 'Service cada 10.000 km o 12 meses. Aceite sintético 5W-30 según especificación Ford. Uso severo: reducir el intervalo a la mitad.' },
      { id: 'filtro-combustible', sistema: 'Service · Fluidos y filtros', item: 'Filtro de combustible (diésel)', tipo: 'Filtro', cadaKm: 20000, cadaMeses: null, costoEstimado: 55000, critico: true, notas: 'DRENAR agua del separador mensualmente. Reemplazar el elemento filtrante cada 20.000 km.' },
      { id: 'filtro-aire', sistema: 'Service · Fluidos y filtros', item: 'Filtro de aire del motor', tipo: 'Filtro', cadaKm: 30000, cadaMeses: null, costoEstimado: 30000, notas: 'Más seguido en ambientes polvorientos.' },
      { id: 'filtro-habitaculo', sistema: 'Service · Fluidos y filtros', item: 'Filtro de habitáculo (polen)', tipo: 'Filtro', cadaKm: 30000, cadaMeses: 24, costoEstimado: 22000 },
      { id: 'refrigerante', sistema: 'Service · Fluidos y filtros', item: 'Líquido refrigerante', tipo: 'Fluido', cadaKm: 100000, cadaMeses: 72, costoEstimado: 45000, notas: 'Sustituir cada 6 años o 100.000 km (líquido naranja/rosa Ford).' },
      { id: 'liquido-frenos', sistema: 'Service · Fluidos y filtros', item: 'Líquido de freno y embrague', tipo: 'Fluido', cadaKm: null, cadaMeses: 36, costoEstimado: 32000, critico: true },
      { id: 'cadena-distribucion', sistema: 'Distribución', item: 'Cadena de distribución', tipo: 'Motor', cadaKm: 250000, cadaMeses: 120, costoEstimado: 0, notas: 'Todos los motores T6 llevan CADENA. Oficial Ford: reemplazo cada 10 años o 250.000 km (inspeccionar antes).' },
      { id: 'correa-accesorios', sistema: 'Distribución', item: 'Correas auxiliares (poly-V)', tipo: 'Correa', cadaKm: 120000, cadaMeses: 60, costoEstimado: 60000, notas: 'Reemplazar cada 5 años o 120.000 km; comprobar estado/ajuste en cada service.' },
      { id: 'bujias', sistema: 'Eléctrico', item: 'Bujías de encendido (solo nafta 2.5)', tipo: 'Motor', cadaKm: 60000, cadaMeses: null, costoEstimado: 50000, notas: 'No aplica a diésel.' },
      { id: 'fluido-caja', sistema: 'Transmisión', item: 'Fluido caja + transferencia + diferenciales (4x4)', tipo: 'Transmisión', cadaKm: 250000, cadaMeses: 120, costoEstimado: 180000, notas: 'Oficial Ford: cada 10 años o 250.000 km; inspeccionar en cada service.' },
      { id: 'bateria', sistema: 'Eléctrico', item: 'Batería', tipo: 'Eléctrico', cadaKm: null, cadaMeses: 42, costoEstimado: 200000, critico: true },
      { id: 'pastillas-del', sistema: 'Frenos', item: 'Pastillas de freno delanteras', tipo: 'Freno', cadaKm: 40000, cadaMeses: null, costoEstimado: 120000, critico: true, notas: 'Pickup pesada: revisar pastillas y discos en cada service (se desmontan ruedas).' },
      { id: 'pastillas-tras', sistema: 'Frenos', item: 'Pastillas/cintas de freno traseras', tipo: 'Freno', cadaKm: 60000, cadaMeses: null, costoEstimado: 100000 },
      { id: 'discos', sistema: 'Frenos', item: 'Discos de freno', tipo: 'Freno', cadaKm: 90000, cadaMeses: null, costoEstimado: 320000 },
      { id: 'amortiguadores', sistema: 'Suspensión y dirección', item: 'Amortiguadores (juego)', tipo: 'Suspensión', cadaKm: 80000, cadaMeses: null, costoEstimado: 650000, notas: 'Pickup 4x4: cambiar de a pares por eje; revisar bujes y flexion en cada service.' },
      { id: 'tren-delantero', sistema: 'Suspensión y dirección', item: 'Tren delantero (bujes, rótulas, terminales)', tipo: 'Suspensión', cadaKm: 80000, cadaMeses: null, costoEstimado: 200000, notas: 'Reapriete de tren delantero/trasero cada 20.000 km; alinear después.' },
      { id: 'cubiertas', sistema: 'Neumáticos', item: 'Cubiertas (juego de 4)', tipo: 'Neumático', cadaKm: 55000, cadaMeses: null, costoEstimado: 1250000, critico: true, notas: 'Medida AT/HT pickup. Rotación incluida en cada service.' },
      { id: 'alineacion', sistema: 'Neumáticos', item: 'Alineación y balanceo', tipo: 'Neumático', cadaKm: 10000, cadaMeses: null, costoEstimado: 40000 },
    ],
  },

  {
    slug: 'vw-amarok-2010-2023',
    marca: 'Volkswagen',
    modelo: 'Amarok',
    desde: 2010,
    hasta: 2023,
    motor: '2.0 TDI (correa 90.000 km) / V6 3.0 TDI (cadena)',
    items: [
      { id: 'aceite-motor', sistema: 'Service · Fluidos y filtros', item: 'Aceite de motor + filtro de aceite', tipo: 'Fluido', cadaKm: 10000, cadaMeses: 12, costoEstimado: 95000, critico: true, notas: 'Amarok: service cada 10.000 km o 1 año (Libro Blanco VW AR), con cualquier motor.' },
      { id: 'filtro-combustible', sistema: 'Service · Fluidos y filtros', item: 'Filtro de combustible (diésel)', tipo: 'Filtro', cadaKm: 30000, cadaMeses: null, costoEstimado: 60000, critico: true, notas: 'Desde 2017: drenar (purga) en cada service de 10.000 y cambio completo en el de 30.000 km.' },
      { id: 'filtro-aire', sistema: 'Service · Fluidos y filtros', item: 'Filtro de aire del motor', tipo: 'Filtro', cadaKm: 20000, cadaMeses: null, costoEstimado: 30000 },
      { id: 'filtro-habitaculo', sistema: 'Service · Fluidos y filtros', item: 'Filtro de habitáculo (polen)', tipo: 'Filtro', cadaKm: 30000, cadaMeses: 24, costoEstimado: 22000 },
      { id: 'correa-distribucion', sistema: 'Distribución', item: 'Kit de correa de distribución + bomba de agua', tipo: 'Correa', cadaKm: 90000, cadaMeses: 72, costoEstimado: 500000, critico: true, notas: 'SOLO el 2.0 TDI (turbo y biturbo): intervalo oficial VW AR 90.000 km, no estirar (motor de interferencia). Kit completo: correa + tensores + rodillos + bomba de agua. El V6 3.0 TDI lleva CADENA: sin cambio programado, vigilar tensor y guías.' },
      { id: 'correa-accesorios', sistema: 'Distribución', item: 'Correa de accesorios (poly-V)', tipo: 'Correa', cadaKm: 90000, cadaMeses: 72, costoEstimado: 60000, notas: 'VW recomienda cambiarla junto con la distribución (90.000 km).' },
      { id: 'refrigerante', sistema: 'Refrigeración', item: 'Líquido refrigerante', tipo: 'Fluido', cadaKm: 100000, cadaMeses: 60, costoEstimado: 45000, notas: 'Renovar junto con el cambio de la bomba de agua.' },
      { id: 'liquido-frenos', sistema: 'Service · Fluidos y filtros', item: 'Líquido de frenos', tipo: 'Fluido', cadaKm: null, cadaMeses: 24, costoEstimado: 32000, critico: true },
      { id: 'aceite-diferenciales', sistema: 'Transmisión', item: 'Aceite de diferenciales y caja de transferencia (4x4)', tipo: 'Transmisión', cadaKm: 100000, cadaMeses: 60, costoEstimado: 180000, notas: 'Según plan VW: cambio periódico en 4x4.' },
      { id: 'bateria', sistema: 'Eléctrico', item: 'Batería', tipo: 'Eléctrico', cadaKm: null, cadaMeses: 42, costoEstimado: 200000, critico: true },
      { id: 'pastillas-del', sistema: 'Frenos', item: 'Pastillas de freno delanteras', tipo: 'Freno', cadaKm: 45000, cadaMeses: null, costoEstimado: 130000, critico: true },
      { id: 'pastillas-tras', sistema: 'Frenos', item: 'Pastillas/cintas de freno traseras', tipo: 'Freno', cadaKm: 65000, cadaMeses: null, costoEstimado: 100000 },
      { id: 'discos', sistema: 'Frenos', item: 'Discos de freno', tipo: 'Freno', cadaKm: 90000, cadaMeses: null, costoEstimado: 330000 },
      { id: 'amortiguadores', sistema: 'Suspensión y dirección', item: 'Amortiguadores (juego)', tipo: 'Suspensión', cadaKm: 80000, cadaMeses: null, costoEstimado: 650000, notas: 'Pickup de uso rudo: cambiar de a pares por eje.' },
      { id: 'tren-delantero', sistema: 'Suspensión y dirección', item: 'Tren delantero (bujes, rótulas, terminales)', tipo: 'Suspensión', cadaKm: 80000, cadaMeses: null, costoEstimado: 200000 },
      { id: 'cubiertas', sistema: 'Neumáticos', item: 'Cubiertas (juego de 4)', tipo: 'Neumático', cadaKm: 55000, cadaMeses: null, costoEstimado: 1250000, critico: true },
      { id: 'alineacion', sistema: 'Neumáticos', item: 'Alineación y balanceo', tipo: 'Neumático', cadaKm: 10000, cadaMeses: null, costoEstimado: 40000 },
    ],
  },

  {
    slug: 'toyota-etios-2013-2023',
    marca: 'Toyota',
    modelo: 'Etios',
    desde: 2013,
    hasta: 2023,
    motor: '1.5 2NR-FE (nafta) — cadena',
    items: [
      { id: 'aceite-motor', sistema: 'Service · Fluidos y filtros', item: 'Aceite de motor + filtro de aceite', tipo: 'Fluido', cadaKm: 10000, cadaMeses: 12, costoEstimado: 50000, critico: true, notas: 'Service cada 10.000 km o 1 año, todas las versiones. Viscosidad según manual (común 5W-30). Primer service gratuito a los 1.000 km.' },
      { id: 'filtro-aire', sistema: 'Service · Fluidos y filtros', item: 'Filtro de aire del motor', tipo: 'Filtro', cadaKm: 20000, cadaMeses: null, costoEstimado: 22000 },
      { id: 'filtro-combustible', sistema: 'Service · Fluidos y filtros', item: 'Filtro de combustible', tipo: 'Filtro', cadaKm: 80000, cadaMeses: null, costoEstimado: 30000, notas: 'Intervalo largo según plan Toyota; confirmar en el manual de tu año.' },
      { id: 'filtro-habitaculo', sistema: 'Service · Fluidos y filtros', item: 'Filtro de habitáculo (polen)', tipo: 'Filtro', cadaKm: 15000, cadaMeses: 12, costoEstimado: 18000 },
      { id: 'refrigerante', sistema: 'Service · Fluidos y filtros', item: 'Líquido refrigerante Toyota SLLC', tipo: 'Fluido', cadaKm: 160000, cadaMeses: 120, costoEstimado: 45000, notas: 'Primera vez a 160.000 km / 10 años.' },
      { id: 'liquido-frenos', sistema: 'Service · Fluidos y filtros', item: 'Líquido de frenos', tipo: 'Fluido', cadaKm: null, cadaMeses: 36, costoEstimado: 30000, critico: true },
      { id: 'cadena-distribucion', sistema: 'Distribución', item: 'Cadena de distribución (inspección)', tipo: 'Motor', cadaKm: 100000, cadaMeses: null, costoEstimado: 0, notas: 'El 1.5 2NR-FE con VVT-i lleva CADENA: sin cambio programado.' },
      { id: 'correa-accesorios', sistema: 'Distribución', item: 'Correa de accesorios (poly-V)', tipo: 'Correa', cadaKm: 100000, cadaMeses: 72, costoEstimado: 50000 },
      { id: 'bujias', sistema: 'Eléctrico', item: 'Bujías de encendido', tipo: 'Motor', cadaKm: 100000, cadaMeses: 72, costoEstimado: 60000, notas: 'Iridio de larga duración según plan Toyota.' },
      { id: 'bateria', sistema: 'Eléctrico', item: 'Batería', tipo: 'Eléctrico', cadaKm: null, cadaMeses: 42, costoEstimado: 160000, critico: true },
      { id: 'pastillas-del', sistema: 'Frenos', item: 'Pastillas de freno delanteras', tipo: 'Freno', cadaKm: 40000, cadaMeses: null, costoEstimado: 95000, critico: true },
      { id: 'pastillas-tras', sistema: 'Frenos', item: 'Zapatas de freno traseras (tambor)', tipo: 'Freno', cadaKm: 80000, cadaMeses: null, costoEstimado: 70000, notas: 'Tambor trasero en la mayoría de las versiones.' },
      { id: 'discos', sistema: 'Frenos', item: 'Discos de freno', tipo: 'Freno', cadaKm: 90000, cadaMeses: null, costoEstimado: 240000 },
      { id: 'amortiguadores', sistema: 'Suspensión y dirección', item: 'Amortiguadores (juego)', tipo: 'Suspensión', cadaKm: 70000, cadaMeses: null, costoEstimado: 380000 },
      { id: 'cubiertas', sistema: 'Neumáticos', item: 'Cubiertas (juego de 4)', tipo: 'Neumático', cadaKm: 45000, cadaMeses: null, costoEstimado: 340000, critico: true },
      { id: 'alineacion', sistema: 'Neumáticos', item: 'Alineación y balanceo', tipo: 'Neumático', cadaKm: 10000, cadaMeses: null, costoEstimado: 32000 },
    ],
  },

  {
    slug: 'fiat-toro-2016-2025',
    marca: 'Fiat',
    modelo: 'Toro',
    desde: 2016,
    hasta: 2025,
    motor: '1.8 E.torQ / 1.3 Firefly turbo / 2.0 Multijet diésel',
    items: [
      { id: 'aceite-motor', sistema: 'Service · Fluidos y filtros', item: 'Aceite de motor + filtro de aceite', tipo: 'Fluido', cadaKm: 15000, cadaMeses: 12, costoEstimado: 70000, critico: true, notas: 'Service Fiat cada 15.000 km o 1 año. En uso urbano severo conviene anticipar a 10.000 km.' },
      { id: 'filtro-aire', sistema: 'Service · Fluidos y filtros', item: 'Filtro de aire del motor', tipo: 'Filtro', cadaKm: 20000, cadaMeses: null, costoEstimado: 25000 },
      { id: 'filtro-combustible', sistema: 'Service · Fluidos y filtros', item: 'Filtro de combustible', tipo: 'Filtro', cadaKm: 40000, cadaMeses: null, costoEstimado: 35000, notas: 'En el 2.0 Multijet diésel: crítico, con drenado periódico de agua.' },
      { id: 'filtro-habitaculo', sistema: 'Service · Fluidos y filtros', item: 'Filtro de habitáculo (polen)', tipo: 'Filtro', cadaKm: 15000, cadaMeses: 12, costoEstimado: 18000 },
      { id: 'refrigerante', sistema: 'Service · Fluidos y filtros', item: 'Líquido refrigerante', tipo: 'Fluido', cadaKm: 60000, cadaMeses: 48, costoEstimado: 35000 },
      { id: 'liquido-frenos', sistema: 'Service · Fluidos y filtros', item: 'Líquido de frenos', tipo: 'Fluido', cadaKm: 60000, cadaMeses: 24, costoEstimado: 30000, critico: true },
      { id: 'correa-distribucion', sistema: 'Distribución', item: 'Kit de correa de distribución (solo 2.0 Multijet)', tipo: 'Correa', cadaKm: 100000, cadaMeses: 60, costoEstimado: 480000, critico: true, notas: 'CRÍTICO: solo el 2.0 Multijet diésel lleva CORREA con cambio obligatorio; validar el intervalo exacto de tu año en el plan oficial Fiat. Kit completo con tensores y bomba.' },
      { id: 'cadena-distribucion', sistema: 'Distribución', item: 'Cadena de distribución (inspección)', tipo: 'Motor', cadaKm: 100000, cadaMeses: null, costoEstimado: 0, notas: '1.8 E.torQ y 1.3 Firefly llevan CADENA: sin cambio programado (el 1.3 turbo no tiene confirmación oficial: consultar con Fiat). Revisar ruido en frío.' },
      { id: 'correa-accesorios', sistema: 'Distribución', item: 'Correa de accesorios (poly-V)', tipo: 'Correa', cadaKm: 90000, cadaMeses: 60, costoEstimado: 55000 },
      { id: 'bujias', sistema: 'Eléctrico', item: 'Bujías de encendido (nafta)', tipo: 'Motor', cadaKm: 40000, cadaMeses: null, costoEstimado: 50000, notas: 'No aplica al diésel.' },
      { id: 'fluido-at', sistema: 'Transmisión', item: 'Fluido de caja automática / aceite diferencial 4x4', tipo: 'Transmisión', cadaKm: 100000, cadaMeses: 60, costoEstimado: 180000, notas: 'Versiones automáticas y 4x4 según plan Fiat.' },
      { id: 'bateria', sistema: 'Eléctrico', item: 'Batería', tipo: 'Eléctrico', cadaKm: null, cadaMeses: 42, costoEstimado: 190000, critico: true },
      { id: 'pastillas-del', sistema: 'Frenos', item: 'Pastillas de freno delanteras', tipo: 'Freno', cadaKm: 45000, cadaMeses: null, costoEstimado: 120000, critico: true },
      { id: 'pastillas-tras', sistema: 'Frenos', item: 'Pastillas de freno traseras', tipo: 'Freno', cadaKm: 65000, cadaMeses: null, costoEstimado: 100000 },
      { id: 'discos', sistema: 'Frenos', item: 'Discos de freno', tipo: 'Freno', cadaKm: 90000, cadaMeses: null, costoEstimado: 310000 },
      { id: 'amortiguadores', sistema: 'Suspensión y dirección', item: 'Amortiguadores (juego)', tipo: 'Suspensión', cadaKm: 80000, cadaMeses: null, costoEstimado: 620000 },
      { id: 'cubiertas', sistema: 'Neumáticos', item: 'Cubiertas (juego de 4)', tipo: 'Neumático', cadaKm: 55000, cadaMeses: null, costoEstimado: 1200000, critico: true },
      { id: 'alineacion', sistema: 'Neumáticos', item: 'Alineación y balanceo', tipo: 'Neumático', cadaKm: 10000, cadaMeses: null, costoEstimado: 40000 },
    ],
  },

  {
    slug: 'jeep-renegade-2015-2025',
    marca: 'Jeep',
    modelo: 'Renegade',
    desde: 2015,
    hasta: 2025,
    motor: '1.8 / 1.3 T270 / 1.4 MultiAir / 2.0 diésel',
    items: [
      { id: 'aceite-motor', sistema: 'Service · Fluidos y filtros', item: 'Aceite de motor + filtro de aceite', tipo: 'Fluido', cadaKm: 15000, cadaMeses: 12, costoEstimado: 60000, critico: true, notas: 'Service FCA/Jeep cada 15.000 km o 1 año. En ciudad/trayectos cortos conviene cada 10.000 km. Aceite 0W-30 FCA 9.55535 (1.3 T270: 0W-30, ~4,5 L).' },
      { id: 'filtro-aire', sistema: 'Service · Fluidos y filtros', item: 'Filtro de aire del motor', tipo: 'Filtro', cadaKm: 30000, cadaMeses: 24, costoEstimado: 25000, notas: 'Zonas polvorientas: cada 15.000 km.' },
      { id: 'filtro-combustible', sistema: 'Service · Fluidos y filtros', item: 'Filtro de combustible (solo diésel)', tipo: 'Filtro', cadaKm: 60000, cadaMeses: 36, costoEstimado: 50000, notas: 'Solo 2.0 MultiJet diésel.' },
      { id: 'filtro-habitaculo', sistema: 'Service · Fluidos y filtros', item: 'Filtro de habitáculo (polen)', tipo: 'Filtro', cadaKm: 15000, cadaMeses: 12, costoEstimado: 18000 },
      { id: 'refrigerante', sistema: 'Service · Fluidos y filtros', item: 'Líquido refrigerante OAT', tipo: 'Fluido', cadaKm: 100000, cadaMeses: 60, costoEstimado: 40000, notas: 'Refrigerante OAT (Paraflu/MS.90032); inspección del PH en cada service.' },
      { id: 'liquido-frenos', sistema: 'Service · Fluidos y filtros', item: 'Líquido de frenos DOT 4', tipo: 'Fluido', cadaKm: null, cadaMeses: 24, costoEstimado: 30000, critico: true },
      { id: 'correa-distribucion', sistema: 'Distribución', item: 'Correa de distribución (solo 1.4 MultiAir / diésel)', tipo: 'Correa', cadaKm: 120000, cadaMeses: 72, costoEstimado: 400000, critico: true, notas: 'Solo el 1.4 MultiAir y los MultiJet diésel: correa cada 120.000 km / 6 años (uso severo: 60.000/4 años). El 1.3 T270 GSE lleva CADENA: sin cambio programado.' },
      { id: 'cadena-distribucion', sistema: 'Distribución', item: 'Cadena de distribución (inspección, 1.3 T270)', tipo: 'Motor', cadaKm: 100000, cadaMeses: null, costoEstimado: 0, notas: '1.3 GSE T270: cadena; revisar ruido en frío.' },
      { id: 'correa-accesorios', sistema: 'Distribución', item: 'Correa de accesorios (poly-V)', tipo: 'Correa', cadaKm: 120000, cadaMeses: 72, costoEstimado: 50000 },
      { id: 'bujias', sistema: 'Eléctrico', item: 'Bujías de encendido', tipo: 'Motor', cadaKm: 40000, cadaMeses: null, costoEstimado: 55000, notas: 'Según motor: 1.8/1.6 E.torQ ~30.000 km; 1.3 GSE ~60.000 km.' },
      { id: 'fluido-at', sistema: 'Transmisión', item: 'Fluido de caja automática (9AT) / DDCT', tipo: 'Transmisión', cadaKm: 240000, cadaMeses: null, costoEstimado: 160000, notas: '9AT: cada 240.000 km con filtro (plan EU). DDCT: revisar nivel de aceite del actuador a 120.000 km.' },
      { id: 'bateria', sistema: 'Eléctrico', item: 'Batería', tipo: 'Eléctrico', cadaKm: null, cadaMeses: 42, costoEstimado: 170000, critico: true },
      { id: 'pastillas-del', sistema: 'Frenos', item: 'Pastillas de freno delanteras', tipo: 'Freno', cadaKm: 40000, cadaMeses: null, costoEstimado: 100000, critico: true },
      { id: 'pastillas-tras', sistema: 'Frenos', item: 'Pastillas de freno traseras', tipo: 'Freno', cadaKm: 70000, cadaMeses: null, costoEstimado: 90000 },
      { id: 'discos', sistema: 'Frenos', item: 'Discos de freno', tipo: 'Freno', cadaKm: 90000, cadaMeses: null, costoEstimado: 260000 },
      { id: 'amortiguadores', sistema: 'Suspensión y dirección', item: 'Amortiguadores (juego)', tipo: 'Suspensión', cadaKm: 80000, cadaMeses: null, costoEstimado: 450000, notas: 'Versiones 4x4 Trailhawk: revisar además PTU y diferencial trasero.' },
      { id: 'cubiertas', sistema: 'Neumáticos', item: 'Cubiertas (juego de 4)', tipo: 'Neumático', cadaKm: 50000, cadaMeses: null, costoEstimado: 420000, critico: true },
      { id: 'alineacion', sistema: 'Neumáticos', item: 'Alineación y balanceo', tipo: 'Neumático', cadaKm: 10000, cadaMeses: null, costoEstimado: 32000 },
    ],
  },

  {
    slug: 'renault-kangoo-2010-2025',
    marca: 'Renault',
    modelo: 'Kangoo',
    desde: 2010,
    hasta: 2025,
    motor: '1.6 K4M / 1.5 dCi / 1.3 TCe',
    items: [
      { id: 'aceite-motor', sistema: 'Service · Fluidos y filtros', item: 'Aceite de motor + filtro de aceite', tipo: 'Fluido', cadaKm: 10000, cadaMeses: 12, costoEstimado: 55000, critico: true, notas: 'Ren service AR cada 10.000 km o 1 año (plan es máximo, no estirar).' },
      { id: 'filtro-aire', sistema: 'Service · Fluidos y filtros', item: 'Filtro de aire del motor', tipo: 'Filtro', cadaKm: 30000, cadaMeses: 24, costoEstimado: 24000 },
      { id: 'filtro-combustible', sistema: 'Service · Fluidos y filtros', item: 'Filtro de combustible (diésel dCi)', tipo: 'Filtro', cadaKm: 60000, cadaMeses: 48, costoEstimado: 50000, notas: 'Solo 1.5 dCi. Uso de fletes/ruta: vigilar más seguido.' },
      { id: 'filtro-habitaculo', sistema: 'Service · Fluidos y filtros', item: 'Filtro de habitáculo (polen)', tipo: 'Filtro', cadaKm: 15000, cadaMeses: 12, costoEstimado: 18000 },
      { id: 'refrigerante', sistema: 'Service · Fluidos y filtros', item: 'Líquido refrigerante Glaceol RX', tipo: 'Fluido', cadaKm: 100000, cadaMeses: 60, costoEstimado: 40000, notas: 'Renovar junto con la bomba de agua cuando toque distribución.' },
      { id: 'liquido-frenos', sistema: 'Service · Fluidos y filtros', item: 'Líquido de frenos', tipo: 'Fluido', cadaKm: null, cadaMeses: 24, costoEstimado: 30000, critico: true, notas: 'Renault: cada 2 años, independiente del kilometraje.' },
      { id: 'correa-distribucion', sistema: 'Distribución', item: 'Kit de correa de distribución + bomba de agua', tipo: 'Correa', cadaKm: 90000, cadaMeses: 72, costoEstimado: 380000, critico: true, notas: '1.6 K4M: correa cada 90.000-120.000 km, SIEMPRE con bomba de agua (la acciona la correa) + refrigerante nuevo. 1.5 dCi: correa a ~150.000 km. 1.3 TCe lleva CADENA: sin cambio programado.' },
      { id: 'correa-accesorios', sistema: 'Distribución', item: 'Correa de accesorios (poly-V)', tipo: 'Correa', cadaKm: 90000, cadaMeses: 60, costoEstimado: 50000 },
      { id: 'bujias', sistema: 'Eléctrico', item: 'Bujías de encendido (nafta)', tipo: 'Motor', cadaKm: 40000, cadaMeses: null, costoEstimado: 50000 },
      { id: 'bateria', sistema: 'Eléctrico', item: 'Batería', tipo: 'Eléctrico', cadaKm: null, cadaMeses: 42, costoEstimado: 160000, critico: true },
      { id: 'pastillas-del', sistema: 'Frenos', item: 'Pastillas de freno delanteras', tipo: 'Freno', cadaKm: 40000, cadaMeses: null, costoEstimado: 95000, critico: true, notas: 'Uso de carga/flete: revisar en cada service.' },
      { id: 'pastillas-tras', sistema: 'Frenos', item: 'Pastillas o cintas traseras', tipo: 'Freno', cadaKm: 70000, cadaMeses: null, costoEstimado: 85000 },
      { id: 'discos', sistema: 'Frenos', item: 'Discos de freno', tipo: 'Freno', cadaKm: 90000, cadaMeses: null, costoEstimado: 240000 },
      { id: 'amortiguadores', sistema: 'Suspensión y dirección', item: 'Amortiguadores (juego)', tipo: 'Suspensión', cadaKm: 80000, cadaMeses: null, costoEstimado: 420000, notas: 'Furgón cargado pega más en suspensión trasera.' },
      { id: 'cubiertas', sistema: 'Neumáticos', item: 'Cubiertas (juego de 4)', tipo: 'Neumático', cadaKm: 50000, cadaMeses: null, costoEstimado: 400000, critico: true },
      { id: 'alineacion', sistema: 'Neumáticos', item: 'Alineación y balanceo', tipo: 'Neumático', cadaKm: 10000, cadaMeses: null, costoEstimado: 32000 },
    ],
  },

  {
    slug: 'peugeot-208-2013-2025',
    marca: 'Peugeot',
    modelo: '208',
    desde: 2013,
    hasta: 2025,
    motor: '1.2 PureTech (correa bañada en aceite) / 1.6',
    items: [
      { id: 'aceite-motor', sistema: 'Service · Fluidos y filtros', item: 'Aceite de motor + filtro de aceite', tipo: 'Fluido', cadaKm: 10000, cadaMeses: 12, costoEstimado: 60000, critico: true, notas: 'CRÍTICO en PureTech: usar EXCLUSIVAMENTE aceite norma PSA B71 2290/2312. Revisión completa cada 20.000 km (uso severo 15.000); talleres recomiendan aceite cada 10.000 km.' },
      { id: 'filtro-aire', sistema: 'Service · Fluidos y filtros', item: 'Filtro de aire del motor', tipo: 'Filtro', cadaKm: 40000, cadaMeses: 48, costoEstimado: 25000, notas: 'Uso urbano/polvo: cada 30.000 km.' },
      { id: 'filtro-habitaculo', sistema: 'Service · Fluidos y filtros', item: 'Filtro de habitáculo (polen)', tipo: 'Filtro', cadaKm: 20000, cadaMeses: 12, costoEstimado: 18000 },
      { id: 'refrigerante', sistema: 'Service · Fluidos y filtros', item: 'Líquido refrigerante', tipo: 'Fluido', cadaKm: 180000, cadaMeses: 120, costoEstimado: 40000, notas: 'Controlar PH a los 4 años y luego cada año.' },
      { id: 'liquido-frenos', sistema: 'Service · Fluidos y filtros', item: 'Líquido de frenos', tipo: 'Fluido', cadaKm: null, cadaMeses: 24, costoEstimado: 30000, critico: true },
      { id: 'correa-distribucion', sistema: 'Distribución', item: 'Kit de correa de distribución (bañada en aceite)', tipo: 'Correa', cadaKm: 100000, cadaMeses: 72, costoEstimado: 350000, critico: true, notas: 'CRÍTICO: correa bañada en aceite. Oficial post-rappel Stellantis: 6 años/100.000 km. Talleres AR recomiendan PREVENTIVO a 50.000-60.000 km. Al cambiar: kit completo + desmontar cárter y limpiar malla de aspiración de la bomba de aceite.' },
      { id: 'correa-accesorios', sistema: 'Distribución', item: 'Correa de accesorios (poly-V)', tipo: 'Correa', cadaKm: 100000, cadaMeses: 72, costoEstimado: 50000 },
      { id: 'bujias', sistema: 'Eléctrico', item: 'Bujías de encendido', tipo: 'Motor', cadaKm: 40000, cadaMeses: 48, costoEstimado: 50000 },
      { id: 'bateria', sistema: 'Eléctrico', item: 'Batería', tipo: 'Eléctrico', cadaKm: null, cadaMeses: 42, costoEstimado: 160000, critico: true },
      { id: 'pastillas-del', sistema: 'Frenos', item: 'Pastillas de freno delanteras', tipo: 'Freno', cadaKm: 35000, cadaMeses: null, costoEstimado: 90000, critico: true },
      { id: 'pastillas-tras', sistema: 'Frenos', item: 'Pastillas de freno traseras', tipo: 'Freno', cadaKm: 60000, cadaMeses: null, costoEstimado: 85000 },
      { id: 'discos', sistema: 'Frenos', item: 'Discos de freno', tipo: 'Freno', cadaKm: 80000, cadaMeses: null, costoEstimado: 230000 },
      { id: 'amortiguadores', sistema: 'Suspensión y dirección', item: 'Amortiguadores (juego)', tipo: 'Suspensión', cadaKm: 70000, cadaMeses: null, costoEstimado: 400000 },
      { id: 'embrague', sistema: 'Transmisión', item: 'Kit de embrague', tipo: 'Transmisión', cadaKm: 100000, cadaMeses: null, costoEstimado: 450000 },
      { id: 'cubiertas', sistema: 'Neumáticos', item: 'Cubiertas (juego de 4)', tipo: 'Neumático', cadaKm: 45000, cadaMeses: null, costoEstimado: 360000, critico: true },
      { id: 'alineacion', sistema: 'Neumáticos', item: 'Alineación y balanceo', tipo: 'Neumático', cadaKm: 10000, cadaMeses: null, costoEstimado: 32000 },
    ],
  },

  {
    slug: 'vw-gol-trend-2008-2022',
    marca: 'Volkswagen',
    modelo: 'Gol',
    desde: 2008,
    hasta: 2022,
    motor: '1.6 EA111 8v (nafta)',
    items: [
      { id: 'aceite-motor', sistema: 'Service · Fluidos y filtros', item: 'Aceite de motor + filtro de aceite', tipo: 'Fluido', cadaKm: 15000, cadaMeses: 12, costoEstimado: 50000, critico: true, notas: 'VW nafta: service cada 15.000 km o 1 año. Motor viejo o uso urbano: anticipar a 10.000 km.' },
      { id: 'filtro-aire', sistema: 'Service · Fluidos y filtros', item: 'Filtro de aire del motor', tipo: 'Filtro', cadaKm: 30000, cadaMeses: 24, costoEstimado: 22000 },
      { id: 'filtro-combustible', sistema: 'Service · Fluidos y filtros', item: 'Filtro de combustible', tipo: 'Filtro', cadaKm: 40000, cadaMeses: null, costoEstimado: 30000 },
      { id: 'filtro-habitaculo', sistema: 'Service · Fluidos y filtros', item: 'Filtro de habitáculo (polen)', tipo: 'Filtro', cadaKm: 15000, cadaMeses: 12, costoEstimado: 18000 },
      { id: 'refrigerante', sistema: 'Service · Fluidos y filtros', item: 'Líquido refrigerante G12/G13', tipo: 'Fluido', cadaKm: 100000, cadaMeses: 60, costoEstimado: 40000, notas: 'Nunca mezclar con agua de red.' },
      { id: 'liquido-frenos', sistema: 'Service · Fluidos y filtros', item: 'Líquido de frenos', tipo: 'Fluido', cadaKm: null, cadaMeses: 24, costoEstimado: 30000, critico: true },
      { id: 'correa-distribucion', sistema: 'Distribución', item: 'Kit de correa de distribución + bomba de agua', tipo: 'Correa', cadaKm: 60000, cadaMeses: 48, costoEstimado: 300000, critico: true, notas: 'CRÍTICO: cambio preventivo a 60.000 km — hay fallas documentadas desde los 65.000 km en el EA111 8v; NO estirar al criterio de otros VW (motor de interferencia). Kit completo con tensor y bomba.' },
      { id: 'correa-accesorios', sistema: 'Distribución', item: 'Correa de accesorios (poly-V)', tipo: 'Correa', cadaKm: 90000, cadaMeses: 60, costoEstimado: 45000 },
      { id: 'bujias', sistema: 'Eléctrico', item: 'Bujías de encendido', tipo: 'Motor', cadaKm: 60000, cadaMeses: null, costoEstimado: 45000, notas: 'Recomendación VW AR para nafteros: cada 60.000 km.' },
      { id: 'bateria', sistema: 'Eléctrico', item: 'Batería', tipo: 'Eléctrico', cadaKm: null, cadaMeses: 42, costoEstimado: 160000, critico: true },
      { id: 'pastillas-del', sistema: 'Frenos', item: 'Pastillas de freno delanteras', tipo: 'Freno', cadaKm: 35000, cadaMeses: null, costoEstimado: 90000, critico: true },
      { id: 'pastillas-tras', sistema: 'Frenos', item: 'Pastillas de freno traseras', tipo: 'Freno', cadaKm: 60000, cadaMeses: null, costoEstimado: 85000 },
      { id: 'discos', sistema: 'Frenos', item: 'Discos de freno', tipo: 'Freno', cadaKm: 80000, cadaMeses: null, costoEstimado: 230000 },
      { id: 'amortiguadores', sistema: 'Suspensión y dirección', item: 'Amortiguadores (juego)', tipo: 'Suspensión', cadaKm: 70000, cadaMeses: null, costoEstimado: 380000 },
      { id: 'tren-delantero', sistema: 'Suspensión y dirección', item: 'Tren delantero (bujes, rótulas, terminales)', tipo: 'Suspensión', cadaKm: 80000, cadaMeses: null, costoEstimado: 150000, notas: 'Alinear después del cambio.' },
      { id: 'embrague', sistema: 'Transmisión', item: 'Kit de embrague', tipo: 'Transmisión', cadaKm: 100000, cadaMeses: null, costoEstimado: 420000 },
      { id: 'cubiertas', sistema: 'Neumáticos', item: 'Cubiertas (juego de 4)', tipo: 'Neumático', cadaKm: 45000, cadaMeses: null, costoEstimado: 340000, critico: true },
      { id: 'alineacion', sistema: 'Neumáticos', item: 'Alineación y balanceo', tipo: 'Neumático', cadaKm: 10000, cadaMeses: null, costoEstimado: 32000 },
    ],
  },

  // PLANTILLA GENERAL: aplica a cualquier vehículo sin plantilla específica.
  // Solo nombres de piezas e intervalos estándar de industria; se irá personalizando por marca/modelo.
  {
    slug: 'general-universal',
    marca: 'Plantilla',
    modelo: 'general',
    desde: 0,
    hasta: 0,
    motor: 'Aplica a cualquier vehículo (valores orientativos)',
    items: [
      { id: 'aceite-motor', sistema: 'Service · Fluidos y filtros', item: 'Aceite de motor + filtro de aceite', tipo: 'Fluido', cadaKm: 10000, cadaMeses: 12, costoEstimado: 60000, critico: true, notas: 'Volumen y viscosidad según el manual del fabricante.' },
      { id: 'filtro-aire', sistema: 'Service · Fluidos y filtros', item: 'Filtro de aire del motor', tipo: 'Filtro', cadaKm: 15000, cadaMeses: null, costoEstimado: 25000, notas: 'En zonas de polvo, revisar más seguido.' },
      { id: 'filtro-combustible', sistema: 'Service · Fluidos y filtros', item: 'Filtro de combustible', tipo: 'Filtro', cadaKm: 20000, cadaMeses: null, costoEstimado: 30000 },
      { id: 'filtro-habitaculo', sistema: 'Service · Fluidos y filtros', item: 'Filtro de habitáculo (polen)', tipo: 'Filtro', cadaKm: 15000, cadaMeses: 12, costoEstimado: 20000 },
      { id: 'refrigerante', sistema: 'Service · Fluidos y filtros', item: 'Líquido refrigerante', tipo: 'Fluido', cadaKm: 60000, cadaMeses: 24, costoEstimado: 35000 },
      { id: 'liquido-frenos', sistema: 'Service · Fluidos y filtros', item: 'Líquido de frenos', tipo: 'Fluido', cadaKm: 60000, cadaMeses: 24, costoEstimado: 30000, critico: true },
      { id: 'correa-distribucion', sistema: 'Distribución', item: 'Kit de correa de distribución', tipo: 'Correa', cadaKm: 80000, cadaMeses: 60, costoEstimado: 300000, critico: true, notas: 'Cambiar kit completo (correa + tensor + bomba si aplica).' },
      { id: 'correa-accesorios', sistema: 'Distribución', item: 'Correa de accesorios (poly-V)', tipo: 'Correa', cadaKm: 80000, cadaMeses: 60, costoEstimado: 50000 },
      { id: 'bujias', sistema: 'Eléctrico', item: 'Bujías de encendido', tipo: 'Motor', cadaKm: 40000, cadaMeses: null, costoEstimado: 50000, notas: 'Solo vehículos nafteros/GNC.' },
      { id: 'bateria', sistema: 'Eléctrico', item: 'Batería', tipo: 'Eléctrico', cadaKm: null, cadaMeses: 42, costoEstimado: 160000, critico: true },
      { id: 'pastillas-del', sistema: 'Frenos', item: 'Pastillas de freno delanteras', tipo: 'Freno', cadaKm: 35000, cadaMeses: null, costoEstimado: 100000, critico: true },
      { id: 'pastillas-tras', sistema: 'Frenos', item: 'Pastillas o cintas traseras', tipo: 'Freno', cadaKm: 60000, cadaMeses: null, costoEstimado: 90000 },
      { id: 'discos', sistema: 'Frenos', item: 'Discos de freno', tipo: 'Freno', cadaKm: 80000, cadaMeses: null, costoEstimado: 250000 },
      { id: 'amortiguadores', sistema: 'Suspensión y dirección', item: 'Amortiguadores (juego)', tipo: 'Suspensión', cadaKm: 70000, cadaMeses: null, costoEstimado: 400000, notas: 'Cambiar de a pares por eje.' },
      { id: 'tren-delantero', sistema: 'Suspensión y dirección', item: 'Tren delantero (bujes, rótulas, terminales)', tipo: 'Suspensión', cadaKm: 80000, cadaMeses: null, costoEstimado: 150000, notas: 'Inspección periódica; reemplazo según desgaste.' },
      { id: 'embrague', sistema: 'Transmisión', item: 'Kit de embrague', tipo: 'Transmisión', cadaKm: 100000, cadaMeses: null, costoEstimado: 450000, notas: 'Manual. Según desgaste.' },
      { id: 'cubiertas', sistema: 'Neumáticos', item: 'Cubiertas (juego de 4)', tipo: 'Neumático', cadaKm: 45000, cadaMeses: null, costoEstimado: 400000, critico: true, notas: 'Controlar presión cada 15 días.' },
      { id: 'alineacion', sistema: 'Neumáticos', item: 'Alineación y balanceo', tipo: 'Neumático', cadaKm: 10000, cadaMeses: null, costoEstimado: 30000 },
    ],
  },
]

export function findTemplate(marca?: string, modelo?: string): Template | null {
  if (marca || modelo) {
    const m = (marca || '').toLowerCase().trim()
    const mo = (modelo || '').toLowerCase().trim()
    const specific =
      TEMPLATES.find(t => t.marca.toLowerCase() === m && t.modelo.toLowerCase() === mo) ||
      TEMPLATES.find(t => mo && t.marca.toLowerCase() === m && t.modelo.toLowerCase().includes(mo)) ||
      TEMPLATES.find(t => mo && t.modelo.toLowerCase().includes(mo))
    if (specific) return specific
  }
  // Fallback: plantilla general universal para cualquier marca/modelo sin plantilla propia
  return TEMPLATES.find(t => t.slug === 'general-universal') || null
}
