// Munición, armas y materiales. Unidades SI (kg, m, m/s, Pa).
const gr = 6.479891e-5; // 1 grain en kg

// kB: cuánto se deforma/voltea la bala en materiales blandos; kP: en piedra; kA: en acero
export const MUNICION = {
  '.22 LR':        { m: 40*gr,  d: .0057, v0: 330, bc: .138, tabla: 'G1', kB: 1.3, kP: 1.6, kA: 2.5, polvora: .00008, vaina: [.0028,.0155] },
  '9×19 mm':       { m: 124*gr, d: .0090, v0: 360, bc: .150, tabla: 'G1', kB: 1.0, kP: 1.5, kA: 1.6, polvora: .00036, vaina: [.0049,.0191] },
  '.44 Magnum':    { m: 240*gr, d: .0109, v0: 430, bc: .172, tabla: 'G1', kB: 1.5, kP: 1.5, kA: 2.0, polvora: .0015, vaina: [.0058,.0326] },
  '12 · 9 postas': { m: 53.8*gr, d: .00838, v0: 400, tabla: 'ESF', kB: 1.1, kP: 1.8, kA: 2.3, polvora: .0024, balines: 9, dispersion: 26, vaina: [.0102,.066], cartucho: true },
  '12 · bala':     { m: 437*gr, d: .0185, v0: 475, bc: .109, tabla: 'G1', kB: 1.5, kP: 1.6, kA: 2.6, polvora: .0024, vaina: [.0102,.066], cartucho: true },
  '5,56×45 mm':    { m: 55*gr,  d: .0057, v0: 990, bc: .122, tabla: 'G7', kB: 2.6, kP: 2.4, kA: 2.6, polvora: .0017, vaina: [.0048,.0447] },
  '7,62×39 mm':    { m: 123*gr, d: .0079, v0: 715, bc: .145, tabla: 'G7', kB: 1.5, kP: 1.5, kA: 2.2, polvora: .0016, vaina: [.0056,.0387] },
  '.308 Win':      { m: 168*gr, d: .0078, v0: 800, bc: .218, tabla: 'G7', kB: 1.6, kP: 1.6, kA: 2.9, polvora: .0029, vaina: [.006,.0512] },
  '.50 BMG':       { m: 660*gr, d: .01295, v0: 880, bc: .340, tabla: 'G7', kB: 1.2, kP: 1.15, kA: 1.9, polvora: .0152, vaina: [.0102,.099] },
  '.50 AE':        { m: 300*gr, d: .0127, v0: 450, bc: .160, tabla: 'G1', kB: 1.3, kP: 1.4, kA: 1.7, polvora: .0021, vaina: [.0069,.0325] },
  '7,62×51 mm':    { m: 147*gr, d: .0078, v0: 840, bc: .200, tabla: 'G7', kB: 1.5, kP: 1.6, kA: 2.5, polvora: .0030, vaina: [.006,.0512], traza: 4 },
  '20 mm perforante': { m: .130, d: .020, v0: 780, bc: .42, tabla: 'G7', kB: .9, kP: .85, kA: .75, polvora: .040, vaina: [.0146,.11], traza: 1 },
  '20 mm explosiva':  { m: .125, d: .020, v0: 760, bc: .38, tabla: 'G7', kB: 1, kP: 1, kA: 1.2, polvora: .040, vaina: [.0146,.11], traza: 1, expl: .4 },
  '40 mm':         { m: .23, d: .040, v0: 78, bc: .20, tabla: 'G1', kB: 1, kP: 1, kA: 1, polvora: .0004, vaina: [.0205,.046], expl: 1.3 },
  'Cohete 84 mm':  { m: 2.9, d: .084, v0: 95, bc: .35, tabla: 'G1', kB: 1, kP: 1, kA: 1, polvora: .02, vaina: [.01,.05], expl: 7, hueca: true, empuje: [420, .5], humo: true },
  '105 mm perforante': { m: 5.8, d: .040, v0: 1450, bc: 1.6, tabla: 'G7', kB: .8, kP: .7, kA: .6, polvora: .5, vaina: [.05,.3], traza: 1 },
  '105 mm explosiva':  { m: 15, d: .105, v0: 650, bc: 1.0, tabla: 'G7', kB: 1, kP: 1, kA: 1, polvora: .5, vaina: [.05,.3], traza: 1, expl: 18 },
  // no se eligen: fragmentos de una explosión y chorro de la carga del cohete
  esquirla:        { m: .0009, d: .006, v0: 1050, bc: .03, tabla: 'G1', kB: 1.3, kP: 2, kA: 2.2, polvora: 0 },
  chorro:          { m: .12, d: .010, v0: 3200, bc: .3, tabla: 'G7', kB: 1, kP: .8, kA: .55, polvora: 0 },
};

// rho densidad · R resistencia · C coef. inercial · rico: ángulo crítico de rebote (°)
export const MATERIALES = {
  madera:   { n: 'madera de pino', rho: 500,  R: 2.0e7, C: .4,  rico: 7,  mov: .75 },
  tronco:   { n: 'árbol',          rho: 700,  R: 2.6e7, C: .4,  rico: 7,  mov: .7 },
  hormigon: { n: 'hormigón',       rho: 2300, R: 4.0e8, C: .5,  rico: 20, mov: .55 },
  bloque:   { n: 'bloque de cemento', rho: 1900, R: 1.6e8, C: .5, rico: 15, mov: .5 },
  ladrillo: { n: 'ladrillo',       rho: 1800, R: 1.5e8, C: .5,  rico: 15, mov: .5 },
  acero:    { n: 'acero común',    rho: 7850, R: 2.0e9, C: .5,  rico: 24, mov: .7 },
  blindaje: { n: 'acero blindado', rho: 7850, R: 6.0e9, C: .5,  rico: 30, mov: .75 },
  vidrio:   { n: 'vidrio',         rho: 2500, R: 6.0e8, C: .5,  rico: 8,  mov: .6 },
  aluminio: { n: 'lata',           rho: 2700, R: 5.0e8, C: .5,  rico: 4,  mov: .7 },
  plastico: { n: 'plástico',       rho: 950,  R: 4.0e7, C: .5,  rico: 4,  mov: .7 },
  agua:     { n: 'agua',           rho: 1000, R: 2.0e5, C: .45, rico: 6,  mov: .7 },
  sandia:   { n: 'sandía',         rho: 950,  R: 8.0e5, C: .45, rico: 0,  mov: .7 },
  gel:      { n: 'gel balístico',  rho: 1060, R: 1.0e6, C: .5,  rico: 4,  mov: .7 },
  motor:    { n: 'bloque de motor', rho: 5200, R: 1.0e9, C: .5, rico: 12, mov: .5 },
  tapizado: { n: 'interior',       rho: 300,  R: 6.0e6, C: .4,  rico: 0,  mov: .6 },
  goma:     { n: 'cubierta',       rho: 1150, R: 5.0e7, C: .5,  rico: 3,  mov: .6 },
  ceramica: { n: 'cerámica',       rho: 2300, R: 3.0e8, C: .5,  rico: 5,  mov: .5 },
  tierra:   { n: 'tierra',         rho: 1600, R: 1.2e7, C: 1.0, rico: 9,  mov: .45 },
};

// masa (kg) · moa: agrupación mecánica · cero: distancia de puesta a cero
export const ARMAS = [
  { id: 'cal22',    n: 'Carabina .22',      tipo: 'Semiautomática', mun: ['.22 LR'],     masa: 2.6,  carg: 10, cad: 300, auto: false, moa: 1.8, cero: 50,  recarga: 2.0 },
  { id: 'pistola',  n: 'Pistola 9 mm',      tipo: 'Semiautomática', mun: ['9×19 mm'],    masa: .85,  carg: 17, cad: 420, auto: false, moa: 4,   cero: 15,  recarga: 1.7 },
  { id: 'revolver', n: 'Revólver .44',      tipo: 'Doble acción',   mun: ['.44 Magnum'], masa: 1.35, carg: 6,  cad: 140, auto: false, moa: 3.5, cero: 25,  recarga: 2.8 },
  { id: 'subfusil', n: 'Subfusil 9 mm',     tipo: 'Automático',     mun: ['9×19 mm'],    masa: 2.9,  carg: 30, cad: 800, auto: true,  moa: 3.5, cero: 25,  recarga: 2.1, dv: 1.1 },
  { id: 'escopeta', n: 'Escopeta 12',       tipo: 'Corredera',      mun: ['12 · 9 postas','12 · bala'], masa: 3.3, carg: 7, cad: 75, auto: false, moa: 4, cero: 25, recarga: 3.2, manual: true },
  { id: 'fusil556', n: 'Fusil 5,56',        tipo: 'Automático',     mun: ['5,56×45 mm'], masa: 3.4,  carg: 30, cad: 750, auto: true,  moa: 2,   cero: 100, recarga: 2.2 },
  { id: 'fusil762', n: 'Fusil 7,62×39',     tipo: 'Automático',     mun: ['7,62×39 mm'], masa: 3.8,  carg: 30, cad: 600, auto: true,  moa: 3.2, cero: 100, recarga: 2.4 },
  { id: 'cerrojo',  n: 'Cerrojo .308',      tipo: 'Cerrojo',        mun: ['.308 Win'],   masa: 5.6,  carg: 5,  cad: 42,  auto: false, moa: .7,  cero: 100, recarga: 2.8, manual: true, mira: [4,16] },
  { id: 'pesado',   n: 'Antimaterial .50',  tipo: 'Semiautomático', mun: ['.50 BMG'],    masa: 13.6, carg: 10, cad: 90,  auto: false, moa: 1.2, cero: 100, recarga: 3.4, mira: [4,20], freno: .45 },
  { id: 'pistola50', n: 'Pistola .50',      tipo: 'Semiautomática', mun: ['.50 AE'],     masa: 2.0,  carg: 7,  cad: 200, auto: false, moa: 3.5, cero: 25,  recarga: 1.9 },
  { id: 'escopetaA', n: 'Escopeta automática', tipo: 'Automática',  mun: ['12 · 9 postas','12 · bala'], masa: 5.2, carg: 20, cad: 300, auto: true, moa: 5, cero: 25, recarga: 2.8 },
  { id: 'ametra',   n: 'Ametralladora 7,62', tipo: 'Automática',    mun: ['7,62×51 mm'], masa: 11,   carg: 100, cad: 750, auto: true, moa: 3,  cero: 100, recarga: 4.2 },
  { id: 'rotativa', n: 'Rotativa 7,62',     tipo: 'Seis caños',     mun: ['7,62×51 mm'], masa: 26,   carg: 600, cad: 2600, auto: true, moa: 6, cero: 100, recarga: 4.8, arranque: .7 },
  { id: 'granadas', n: 'Lanzagranadas 40',  tipo: 'Tambor',         mun: ['40 mm'],      masa: 5.3,  carg: 6,  cad: 90,  auto: false, moa: 8,  cero: 60,  recarga: 3.6 },
  { id: 'veinte',   n: 'Antimaterial 20',   tipo: 'Semiautomático', mun: ['20 mm perforante','20 mm explosiva'], masa: 26, carg: 5, cad: 55, auto: false, moa: 1.5, cero: 100, recarga: 3.8, mira: [4,20], freno: .5 },
  { id: 'cohete',   n: 'Lanzacohetes',      tipo: 'Sin retroceso',  mun: ['Cohete 84 mm'], masa: 9,  carg: 1,  cad: 60,  auto: false, moa: 4,  cero: 60,  recarga: 3.2, freno: .97 },
  { id: 'canon',    n: 'Cañón 105',         tipo: 'Artillería',     mun: ['105 mm explosiva','105 mm perforante'], masa: 1400, carg: 1, cad: 40, auto: false, moa: 1, cero: 100, recarga: 2.6, mira: [2,12] },
];
