// Minipelículas (norma del 05/12/2026): 30-45 s, vertical 1080×1920, planos que cambian cada 2-3 s,
// subtítulos grandes palabra a palabra y los personajes de los órganos. Se carga encima de organos.html
// (usa sus dibujos: escenario, higado, pancreas, azucar, llave, rayos, ESTADOS…) cuando el guion lleva "pelicula": true.
// Cada línea del guion puede llevar como tercer elemento un plano {tipo, ...} o una lista de planos (se reparten el tiempo de la línea).
const PV = { w: 1080, h: 1920 };
const TINTA = '#1d1a1f';
let PLANOS = [];

// ---------- Utilidades ----------
const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const txt = (s) => esc(String(s));
const fmt = (v, dec) => v.toFixed(dec).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
function fondoColor(color, id, t) {
  return `<defs><pattern id="${id}" width="34" height="34" patternUnits="userSpaceOnUse"><circle cx="9" cy="9" r="6" fill="${TINTA}" opacity=".09"/></pattern></defs>
    <rect width="${PV.w}" height="${PV.h}" fill="${color}"/><rect width="${PV.w}" height="${PV.h}" fill="url(#${id})"/>${rayos(PV.w / 2, 760, t)}`;
}
let INICIO = false; // primer plano: el rótulo ya se ve en el fotograma 0 (portada y primer segundo)
function rotuloGrande(texto, y, p, color = '#fff', tam) {
  const ent = INICIO ? 1 : ease(p / 0.12), s = tam || (texto.length > 22 ? 92 : texto.length > 14 ? 112 : 136);
  return `<div style="position:absolute;left:50%;top:${y}px;width:1000px;transform:translate(-50%,-50%) rotate(-2deg) scale(${0.6 + 0.4 * ent});opacity:${ent};text-align:center;font:400 ${s}px/1 Bangers,sans-serif;letter-spacing:3px;color:${color};-webkit-text-stroke:5px ${TINTA};text-shadow:9px 9px 0 ${TINTA}">${txt(texto.toUpperCase())}</div>`;
}
function nota(texto) { // fuente del dato, pequeña y legible
  return `<div style="position:absolute;left:60px;right:60px;top:1235px;text-align:center;font:700 34px/1.2 'Comic Neue',sans-serif;color:${TINTA};opacity:.85"><span style="background:#fff;border:4px solid ${TINTA};border-radius:20px;padding:6px 18px">Fuente: ${txt(texto)}</span></div>`;
}

// ---------- Dibujos nuevos ----------
function lata(abierta, t, s = 1, rotulo = 'REFRESCO') {
  let g = `<g transform="scale(${s})">`;
  g += `<rect x="-120" y="-200" width="240" height="400" rx="34" fill="#d62828" stroke="${TINTA}" stroke-width="9"/>`;
  g += `<rect x="-120" y="-150" width="240" height="40" fill="#b71c1c"/><rect x="-120" y="110" width="240" height="40" fill="#b71c1c"/>`;
  g += `<path d="M-120,-20 C-40,-70 40,30 120,-20 L120,40 C40,90 -40,-10 -120,40 Z" fill="#fff" opacity=".95"/>`;
  g += `<text x="0" y="-55" text-anchor="middle" font-family="Bangers" font-size="62" fill="#fff" letter-spacing="3">${rotulo}</text>`;
  g += `<text x="0" y="95" text-anchor="middle" font-family="Bangers" font-size="44" fill="#fff" letter-spacing="2">330 ML</text>`;
  g += `<rect x="-92" y="-196" width="30" height="392" fill="#fff" opacity=".18"/>`;
  g += `<ellipse cx="0" cy="-200" rx="118" ry="22" fill="#c9ccd1" stroke="${TINTA}" stroke-width="7"/>`;
  const a = abierta * 50;
  g += `<g transform="translate(20 -206) rotate(${-a})"><rect x="-46" y="-12" width="70" height="24" rx="12" fill="#e5e7ea" stroke="${TINTA}" stroke-width="5"/></g>`;
  return g + '</g>';
}
function burbujas(cx, cy, t, p, n = 26, ancho = 260) {
  let g = '';
  for (let i = 0; i < n; i++) {
    const v = 260 + rnd(i) * 420, ph = rnd(i + 50);
    const k = ((t * v / 900) + ph) % 1;
    const x = cx + (rnd(i + 9) - 0.5) * ancho + Math.sin(t * 5 + i) * 14, y = cy - k * 700;
    g += `<circle cx="${x}" cy="${y}" r="${6 + rnd(i + 3) * 16}" fill="#fff" stroke="${TINTA}" stroke-width="3" opacity="${p * (1 - k)}"/>`;
  }
  return g;
}
function cubo(x, y, s, rot) {
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M-40,-20 L0,-40 L40,-20 L0,0 Z" fill="#fff" stroke="${TINTA}" stroke-width="5" stroke-linejoin="round"/><path d="M-40,-20 L0,0 L0,46 L-40,26 Z" fill="#e6f3ff" stroke="${TINTA}" stroke-width="5" stroke-linejoin="round"/><path d="M40,-20 L0,0 L0,46 L40,26 Z" fill="#bfe3ff" stroke="${TINTA}" stroke-width="5" stroke-linejoin="round"/></g>`;
}
function lluviaCubos(t, p, n, montar = true) { // cubos que caen y se amontonan abajo
  let g = '';
  for (let i = 0; i < n; i++) {
    const d = i / n * 0.75, k = ease((p - d) / 0.25);
    if (k <= 0) continue;
    const col = i % 6, fila = Math.floor(i / 6);
    const xf = 250 + col * 116 + (fila % 2) * 50, yf = 1120 - fila * 70;
    const x0 = xf + (rnd(i) - 0.5) * 300, y0 = 200;
    const x = lerp(x0, xf, k), y = lerp(y0, montar ? yf : 1300, k * k);
    g += cubo(x, y, 1.2, (1 - k) * (rnd(i + 4) * 360 - 180));
  }
  return g;
}
function vaso(t, s = 1, limon = true) {
  let g = `<g transform="scale(${s})"><path d="M-110,-180 L110,-180 L90,190 L-90,190 Z" fill="#dff3ff" stroke="${TINTA}" stroke-width="9" stroke-linejoin="round"/>`;
  g += `<path d="M-100,-110 L100,-110 L90,180 L-90,180 Z" fill="#9fd8ff" opacity=".8"/>`;
  for (let i = 0; i < 9; i++) { const k = ((t * 0.6) + rnd(i)) % 1; g += `<circle cx="${(rnd(i + 2) - 0.5) * 150}" cy="${170 - k * 270}" r="${5 + rnd(i) * 7}" fill="#fff" opacity="${1 - k}"/>`; }
  if (limon) g += `<g transform="translate(70 -170) rotate(20)"><circle r="62" fill="#ffe066" stroke="${TINTA}" stroke-width="7"/><circle r="46" fill="#fff6b0"/>${[0, 1, 2, 3, 4, 5].map((j) => `<path d="M0,0 L${Math.cos(j * 1.047) * 44},${Math.sin(j * 1.047) * 44}" stroke="#ffe066" stroke-width="5"/>`).join('')}</g>`;
  return g + '</g>';
}
function avion(x, y, s, rot) {
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M-120,10 L130,-90 L40,110 L10,40 Z" fill="#fff" stroke="${TINTA}" stroke-width="9" stroke-linejoin="round"/><path d="M10,40 L130,-90 L-10,30" fill="#dfe9ff" stroke="${TINTA}" stroke-width="7" stroke-linejoin="round"/></g>`;
}
function movil(t, s = 1, p = 1) {
  let g = `<g transform="scale(${s})"><rect x="-150" y="-280" width="300" height="560" rx="44" fill="${TINTA}"/><rect x="-128" y="-240" width="256" height="470" rx="18" fill="#fff8ea"/>`;
  g += `<text x="0" y="-180" text-anchor="middle" font-family="Bangers" font-size="44" fill="${TINTA}" letter-spacing="2">TEST FINDRISC</text>`;
  for (let i = 0; i < 8; i++) {
    const y = -140 + i * 44, ok = p * 8 > i + 0.5;
    g += `<rect x="-100" y="${y}" width="30" height="30" rx="6" fill="${ok ? '#7fd6b5' : '#fff'}" stroke="${TINTA}" stroke-width="4"/>`;
    if (ok) g += `<path d="M-95,${y + 15} l8,9 l14,-18" fill="none" stroke="${TINTA}" stroke-width="5" stroke-linecap="round"/>`;
    g += `<rect x="-55" y="${y + 9}" width="${120 + rnd(i) * 40}" height="12" rx="6" fill="${TINTA}" opacity=".25"/>`;
  }
  return g + '</g>';
}
function etiquetaNutri(t, p) { // tabla nutricional con «Azúcares» resaltado
  const k = ease((p - 0.25) / 0.3);
  let g = `<g><rect x="-230" y="-300" width="460" height="560" rx="18" fill="#fff" stroke="${TINTA}" stroke-width="9"/>`;
  g += `<text x="-200" y="-235" font-family="Bangers" font-size="50" fill="${TINTA}" letter-spacing="2">POR 100 G</text><path d="M-205,-210 H205" stroke="${TINTA}" stroke-width="8"/>`;
  const filas = ['Energía', 'Grasas', 'Hidratos', 'de los cuales azúcares', 'Proteínas', 'Sal'];
  filas.forEach((f, i) => {
    const y = -150 + i * 72, az = i === 3;
    if (az) g += `<rect x="-215" y="${y - 44}" width="430" height="64" rx="12" fill="#ffe066" opacity="${k}" stroke="${TINTA}" stroke-width="${5 * k}"/>`;
    g += `<text x="-200" y="${y}" font-family="'Comic Neue'" font-weight="700" font-size="${az ? 34 : 36}" fill="${TINTA}">${f}</text><rect x="${az ? 120 : 110}" y="${y - 26}" width="${az ? 70 : 80}" height="14" rx="7" fill="${TINTA}" opacity=".3"/>`;
  });
  g += '</g>';
  if (k > 0) g += `<g transform="translate(250 -90) rotate(-12) scale(${k})"><circle r="95" fill="#7fd6b5" stroke="${TINTA}" stroke-width="8"/><text y="-8" text-anchor="middle" font-family="Bangers" font-size="58" fill="${TINTA}">≤ 5 G</text><text y="42" text-anchor="middle" font-family="Bangers" font-size="34" fill="${TINTA}">= POCO</text></g>`;
  return g;
}
function plato(t, p) { // plato normal con media de verdura + zapatilla de paseo
  const k = ease((p - 0.2) / 0.35);
  let g = `<g transform="translate(-60 0)"><circle r="250" fill="#fff" stroke="${TINTA}" stroke-width="10"/><circle r="200" fill="#f4f1ea" stroke="${TINTA}" stroke-width="5"/>`;
  g += `<path d="M0,0 L0,-200 A200,200 0 0 0 0,200 Z" fill="#7fd6b5" stroke="${TINTA}" stroke-width="5"/>`;
  g += `<path d="M0,0 L0,-200 A200,200 0 0 1 200,0 Z" fill="#ffb4a2" stroke="${TINTA}" stroke-width="5"/><path d="M0,0 L200,0 A200,200 0 0 1 0,200 Z" fill="#ffd166" stroke="${TINTA}" stroke-width="5"/>`;
  for (let i = 0; i < 7; i++) g += `<circle cx="${-60 - rnd(i) * 100}" cy="${-120 + i * 38}" r="${16 + rnd(i + 3) * 10}" fill="#2e8b57" stroke="${TINTA}" stroke-width="4"/>`;
  g += '</g>';
  if (k > 0) g += `<g transform="translate(${lerp(500, 260, k)} 230) rotate(${Math.sin(t * 6) * 8}) scale(${0.9 * k})"><path d="M-110,20 C-110,-40 -60,-60 -20,-50 L40,-20 C80,-5 120,0 130,30 L130,55 L-110,55 Z" fill="#4f9df7" stroke="${TINTA}" stroke-width="8" stroke-linejoin="round"/><rect x="-115" y="50" width="250" height="26" rx="12" fill="#fff" stroke="${TINTA}" stroke-width="7"/><text x="10" y="-80" text-anchor="middle" font-family="Bangers" font-size="58" fill="${TINTA}">15 MIN</text></g>`;
  return g;
}
function taza(t, p) { // taza de café solo, con vapor, y azucarillo tachado
  const k = ease((p - 0.25) / 0.3);
  let g = `<ellipse cx="0" cy="190" rx="260" ry="46" fill="#fff" stroke="${TINTA}" stroke-width="9"/>`;
  g += `<path d="M-170,-40 L170,-40 L140,170 Q0,205 -140,170 Z" fill="#fff" stroke="${TINTA}" stroke-width="10" stroke-linejoin="round"/>`;
  g += `<path d="M170,0 C260,0 260,110 150,120" fill="none" stroke="${TINTA}" stroke-width="16"/><ellipse cx="0" cy="-40" rx="170" ry="30" fill="#6b3e26" stroke="${TINTA}" stroke-width="8"/>`;
  for (let i = 0; i < 3; i++) { const y = -90 - ((t * 60 + i * 50) % 150); g += `<path d="M${-60 + i * 60},${y} q-25,-30 0,-60 q25,-30 0,-60" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity="${0.9 - ((t * 60 + i * 50) % 150) / 170}"/>`; }
  if (k > 0) g += `<g transform="translate(330 -150) rotate(12) scale(${k})"><rect x="-70" y="-70" width="140" height="140" rx="14" fill="#fff" stroke="${TINTA}" stroke-width="9"/><text x="0" y="22" text-anchor="middle" font-family="Bangers" font-size="40" fill="${TINTA}">AZÚCAR</text><path d="M-95,-95 L95,95 M95,-95 L-95,95" stroke="#e23d3d" stroke-width="20" stroke-linecap="round"/></g>`;
  return g;
}
function analitica(t, p) { // hoja de analítica con la pregunta por el hígado
  const k = ease((p - 0.25) / 0.3);
  let g = `<rect x="-230" y="-300" width="460" height="600" rx="26" fill="#fff" stroke="${TINTA}" stroke-width="10"/><rect x="-230" y="-300" width="460" height="90" rx="26" fill="#4f9df7" stroke="${TINTA}" stroke-width="10"/>`;
  g += `<text x="0" y="-238" text-anchor="middle" font-family="Bangers" font-size="58" fill="#fff" letter-spacing="3">ANALÍTICA</text>`;
  for (let i = 0; i < 6; i++) g += `<rect x="-180" y="${-170 + i * 66}" width="${200 + rnd(i) * 140}" height="22" rx="11" fill="#d9d4cc"/>`;
  g += `<rect x="-200" y="${-170 + 3 * 66 - 22}" width="400" height="66" rx="12" fill="#ffe066" opacity="${k}"/><text x="0" y="${-170 + 3 * 66 + 22}" text-anchor="middle" font-family="Bangers" font-size="52" fill="${TINTA}" opacity="${k}">¿Y MI HÍGADO?</text>`;
  if (k > 0) g += `<g transform="translate(250 230) rotate(${Math.sin(t * 3) * 6}) scale(${k})"><circle r="70" fill="#7fd6b5" stroke="${TINTA}" stroke-width="9"/><text x="0" y="26" text-anchor="middle" font-family="Bangers" font-size="80" fill="${TINTA}">?</text></g>`;
  return g;
}
function higadoSolo(graso, animo, t, boca = 0) {
  const st = { higadoGraso: graso, animo: { higado: animo } };
  return higado(st, boca, t, boca > 0);
}

// ---------- Planos ----------
// p: avance del plano (0-1), t: segundo absoluto, d: duración del plano, l: línea que suena
const PLANO = {
  lata(o, p, t, d) {
    const ab = ease((p - 0.06) / 0.08), zoom = 1 + p * 0.25, sh = p > 0.06 && p < 0.16 ? Math.sin(t * 80) * 10 : 0;
    let s = `<svg width="${PV.w}" height="${PV.h}" style="position:absolute;inset:0">${fondoColor(o.color || '#ffd166', 'fl', t)}
      <g transform="translate(${540 + sh} ${780}) scale(${zoom}) rotate(${Math.sin(t * 2) * 3})">${burbujas(0, -220, t, ab, 30, 220)}${lata(ab, t, 1.25)}</g></svg>`;
    if (o.titulo) s += rotuloGrande(o.titulo, 250, p);
    return s;
  },
  organos(o, p, t, d, l) {
    const st0 = ESTADOS[o.de || o.estado] || ESTADOS.sano, st1 = ESTADOS[o.estado] || ESTADOS.sano;
    const k = ease(p / 0.45), st = { escena: { id: o.estado }, k };
    for (const key of ['grasa', 'higadoGraso', 'puerta', 'glucosas', 'llaves', 'cansancio', 'inflama']) st[key] = lerp(st0[key], st1[key], k);
    st.animo = k < 0.5 ? st0.animo : st1.animo;
    const foco = { higado: [300, 470], pancreas: [720, 540], musculo: [1150, 480], grasa: [1640, 500], glucosa: [500, 780], insulina: [950, 780], sangre: [960, 780], todos: [960, 560] }[o.foco || 'todos'];
    const [z0, z1] = o.zoom || [1, 1.25];
    const z = lerp(z0, z1, ease(p)), vw = 1080 / z / 1.2, vh = 1300 / z / 1.2;
    const x = clamp(foco[0] - vw / 2, -40, 1960 - vw), y = clamp(foco[1] - vh / 2, -40, 1120 - vh);
    let s = `<svg width="${PV.w}" height="${PV.h}" style="position:absolute;inset:0">${fondoColor(o.color || '#ffd166', 'fo', t)}</svg>`;
    s += `<svg viewBox="${x} ${y} ${vw} ${vh}" width="${PV.w}" height="1300" preserveAspectRatio="xMidYMid slice" style="position:absolute;left:0;top:0">${escenario(t, st, l, () => 1)}</svg>`;
    s += `<div style="position:absolute;left:0;right:0;top:1300px;height:10px;background:${TINTA}"></div>`;
    if (o.titulo) s += rotuloGrande(o.titulo, 200, p, o.colorTitulo || '#fff', 96);
    return s;
  },
  captura(o, p, t, d) { // captura real de la web dentro de un móvil, con zoom lento y desplazamiento
    const W = 470, H = 1016, x0 = 540 - W / 2, y0 = 320, z = 1 + 0.08 * ease(p), dy = (o.baja || 0) * ease(p);
    const ent = ease(p / 0.15), rot = (o.giro ?? -3) * (1 - ent * 0.6);
    let s = `<svg width="${PV.w}" height="${PV.h}" style="position:absolute;inset:0">${fondoColor(o.color || '#bfe3ff', 'fk', t)}</svg>`;
    s += `<div style="position:absolute;left:${x0 - 22}px;top:${y0 - 22}px;width:${W + 44}px;height:${H + 44}px;border-radius:64px;background:${TINTA};box-shadow:16px 16px 0 rgba(29,26,31,.35);transform:rotate(${rot}deg) scale(${0.85 + 0.15 * ent});overflow:hidden">
      <div style="position:absolute;left:22px;top:22px;width:${W}px;height:${H}px;border-radius:44px;overflow:hidden;background:#fff">
      <img src="${o.src}" style="position:absolute;left:0;top:${-dy}px;width:${W}px;transform:scale(${z});transform-origin:50% ${o.foco ?? 30}%"></div></div>`;
    if (o.toque != null) { const kt = ((p - 0.45) / 0.25); if (kt > 0 && kt < 1) s += `<div style="position:absolute;left:${x0 + W * o.toque[0] - 50}px;top:${y0 + H * o.toque[1] - 50}px;width:100px;height:100px;border-radius:50%;border:8px solid #ffe066;transform:scale(${0.5 + kt});opacity:${1 - kt}"></div>`; }
    if (o.titulo) s += rotuloGrande(o.titulo, 210, p, o.colorTitulo || '#fff', 96);
    if (o.sello) s += `<div style="position:absolute;left:${o.selloX ?? 690}px;top:${o.selloY ?? 1040}px;transform:rotate(8deg) scale(${ease((p - 0.3) / 0.2)});padding:14px 30px 8px;background:#ffe066;border:7px solid ${TINTA};box-shadow:8px 8px 0 ${TINTA};font:400 62px/1 Bangers,sans-serif;letter-spacing:2px;color:${TINTA}">${txt(o.sello.toUpperCase())}</div>`;
    return s;
  },
  contador(o, p, t, d) {
    const k = ease(clamp(p / 0.7, 0, 1)), v = lerp(o.de || 0, o.a, k), dec = o.decimales || 0;
    let s = `<svg width="${PV.w}" height="${PV.h}" style="position:absolute;inset:0">${fondoColor(o.color || '#bfe3ff', 'fc', t)}`;
    if (o.cubos) s += lluviaCubos(t, p, o.cubos);
    if (o.icono === 'calendario') {
      const dia = Math.max(1, Math.round(lerp(1, o.hasta || 365, k)));
      s += `<g transform="translate(540 1000) rotate(-3)"><rect x="-190" y="-170" width="380" height="330" rx="30" fill="#fff" stroke="${TINTA}" stroke-width="9"/><rect x="-190" y="-170" width="380" height="90" rx="30" fill="#e23d3d" stroke="${TINTA}" stroke-width="9"/>
        <text x="0" y="-108" text-anchor="middle" font-family="Bangers" font-size="54" fill="#fff" letter-spacing="3">DÍA</text><text x="0" y="90" text-anchor="middle" font-family="Bangers" font-size="170" fill="${TINTA}">${dia}</text></g>`;
      if (o.latas !== false) for (let i = 0; i < 8; i++) { const kk = ((t * 0.9) + rnd(i)) % 1; s += `<g transform="translate(${130 + rnd(i + 1) * 820} ${1280 - kk * 500}) rotate(${kk * 200}) scale(.7)" opacity="${1 - kk}">${lata(1, t, 0.35)}</g>`; }
    }
    s += `</svg>`;
    s += `<div style="position:absolute;left:0;right:0;top:${o.cubos || o.icono ? 330 : 560}px;text-align:center;transform:rotate(-2deg) scale(${0.9 + 0.1 * Math.sin(Math.min(1, p / 0.7) * Math.PI)})">
      <div style="font:400 ${o.grande || 270}px/1 Bangers,sans-serif;color:${o.colorNum || '#fff'};-webkit-text-stroke:9px ${TINTA};text-shadow:14px 14px 0 ${TINTA};letter-spacing:4px">${fmt(v, dec)}${txt(o.sufijo || '')}</div>
      <div style="display:inline-block;margin-top:26px;padding:16px 40px 10px;background:#fff;border:7px solid ${TINTA};box-shadow:10px 10px 0 ${TINTA};font:400 64px/1.05 Bangers,sans-serif;letter-spacing:3px;color:${TINTA};max-width:900px">${txt((o.etiqueta || '').toUpperCase())}</div></div>`;
    if (o.fuente) s += nota(o.fuente);
    return s;
  },
  barra(o, p, t, d) {
    const k = ease(clamp(p / 0.6, 0, 1)), max = o.max || o.valor * 1.15, H = 760, y0 = 1180;
    const hv = H * o.valor / max * k, hl = H * o.limite / max, pasa = o.valor * k > o.limite;
    let s = `<svg width="${PV.w}" height="${PV.h}" style="position:absolute;inset:0">${fondoColor(o.color || '#e9e6f7', 'fb', t)}
      <rect x="390" y="${y0 - H}" width="300" height="${H}" rx="26" fill="#fff" stroke="${TINTA}" stroke-width="9"/>
      <rect x="400" y="${y0 - hv}" width="280" height="${hv}" rx="18" fill="${pasa ? '#e23d3d' : '#7fd6b5'}"/>
      <path d="M330,${y0 - hl} L750,${y0 - hl}" stroke="${TINTA}" stroke-width="10" stroke-dasharray="26 16"/>
      <text x="760" y="${y0 - hl + 16}" font-family="Bangers" font-size="54" fill="${TINTA}">${txt(o.limite + ' ' + (o.unidad || ''))}</text>
      <text x="320" y="${y0 - hv + 20}" text-anchor="end" font-family="Bangers" font-size="74" fill="${pasa ? '#e23d3d' : TINTA}" stroke="${TINTA}" stroke-width="2">${fmt(o.valor * k, 0)} ${txt(o.unidad || '')}</text>`;
    if (pasa) s += `<g transform="translate(540 ${y0 - hv - 70}) rotate(${Math.sin(t * 12) * 6})"><text text-anchor="middle" font-family="Bangers" font-size="88" fill="#fff" stroke="${TINTA}" stroke-width="5">¡TE PASAS!</text></g>`;
    s += `</svg>`;
    if (o.titulo) s += rotuloGrande(o.titulo, 250, p, '#fff', 84);
    if (o.fuente) s += nota(o.fuente);
    return s;
  },
  tarjetas(o, p, t, d) { // cortes rápidos de palabras
    const n = o.textos.length, i = Math.min(n - 1, Math.floor(p * n)), pi = p * n - i;
    const colores = o.colores || ['#ff8fab', '#ffd166', '#7fd6b5', '#bfe3ff'];
    let s = `<svg width="${PV.w}" height="${PV.h}" style="position:absolute;inset:0">${fondoColor(colores[i % colores.length], 'ft' + i, t)}`;
    if (o.icono === 'silencio') s += `<g transform="translate(540 1000) scale(${1 + pi * 0.1})"><circle r="190" fill="#fff" stroke="${TINTA}" stroke-width="10"/><path d="M-70,-40 h50 l60,-60 v200 l-60,-60 h-50 z" fill="${TINTA}"/><path d="M90,-60 L170,40 M170,-60 L90,40" stroke="#e23d3d" stroke-width="18" stroke-linecap="round"/></g>`;
    s += `</svg>`;
    s += rotuloGrande(o.textos[i], 560, pi, '#fff', 150);
    return s;
  },
  medidor(o, p, t, d) { // glucosa en ayunas con sus zonas (ADA)
    const k = ease(clamp(p / 0.75, 0, 1)), v = lerp(o.de, o.a, k);
    const ang = (x) => -180 + clamp((x - 60) / (150 - 60), 0, 1) * 180;
    const arco = (a0, a1, col) => { const r = 330, p0 = [Math.cos(a0 * Math.PI / 180) * r, Math.sin(a0 * Math.PI / 180) * r], p1 = [Math.cos(a1 * Math.PI / 180) * r, Math.sin(a1 * Math.PI / 180) * r]; return `<path d="M${p0[0]},${p0[1]} A${r},${r} 0 0 1 ${p1[0]},${p1[1]}" fill="none" stroke="${col}" stroke-width="90"/>`; };
    const a = ang(v) * Math.PI / 180;
    let s = `<svg width="${PV.w}" height="${PV.h}" style="position:absolute;inset:0">${fondoColor(o.color || '#fff0dc', 'fm', t)}
      <g transform="translate(540 980)">${arco(-180, ang(100), '#7fd6b5')}${arco(ang(100), ang(126), '#ffd166')}${arco(ang(126), 0, '#ff6b6b')}
      <path d="M-380,0 A380,380 0 0 1 380,0" fill="none" stroke="${TINTA}" stroke-width="8"/><path d="M-280,0 A280,280 0 0 1 280,0" fill="none" stroke="${TINTA}" stroke-width="8"/>
      <text x="-300" y="80" text-anchor="middle" font-family="Bangers" font-size="46" fill="${TINTA}">NORMAL</text><text x="0" y="-410" text-anchor="middle" font-family="Bangers" font-size="46" fill="${TINTA}">PREDIABETES 100-125</text><text x="300" y="80" text-anchor="middle" font-family="Bangers" font-size="46" fill="${TINTA}">DIABETES</text>
      <path d="M0,0 L${Math.cos(a) * 300},${Math.sin(a) * 300}" stroke="${TINTA}" stroke-width="18" stroke-linecap="round"/><circle r="36" fill="${TINTA}"/>
      <text x="0" y="200" text-anchor="middle" font-family="Bangers" font-size="150" fill="#fff" stroke="${TINTA}" stroke-width="6">${Math.round(v)} MG/DL</text></g></svg>`;
    if (o.titulo) s += rotuloGrande(o.titulo, 250, p, '#fff', 80);
    if (o.fuente) s += nota(o.fuente);
    return s;
  },
  antesdespues(o, p, t, d) {
    const k = ease((p - 0.15) / 0.5);
    let s = `<svg width="${PV.w}" height="${PV.h}" style="position:absolute;inset:0">${fondoColor('#ffe4e0', 'fa', t)}
      <rect x="${540 * k}" y="0" width="${PV.w}" height="${PV.h}" fill="#e8f7ef" opacity="${k > 0 ? 1 : 0}"/>
      <path d="M${lerp(1080, 540, k)},380 L${lerp(1080, 540, k)},1300" stroke="${TINTA}" stroke-width="10"/>
      <g transform="translate(${lerp(540, 280, k)} 1000) scale(${lerp(1.5, 1.05, k)})">${higadoSolo(1, o.animoAntes || 'agobiado', t)}</g>`;
    if (k > 0.05) s += `<g transform="translate(800 1000) scale(${1.05 * k})">${higadoSolo(o.grasaDespues ?? 0.15, 'feliz', t)}</g>`;
    s += `</svg>`;
    s += `<div style="position:absolute;top:470px;left:${lerp(540, 270, k)}px;transform:translateX(-50%) rotate(-3deg);padding:10px 28px 4px;background:#fff;border:6px solid ${TINTA};font:400 58px/1 Bangers,sans-serif;letter-spacing:2px">${txt(o.antes || 'ANTES')}</div>`;
    if (k > 0.3) s += `<div style="position:absolute;top:470px;left:810px;transform:translateX(-50%) rotate(3deg);padding:10px 28px 4px;background:#7fd6b5;border:6px solid ${TINTA};font:400 58px/1 Bangers,sans-serif;letter-spacing:2px;opacity:${ease((k - 0.3) / 0.3)}">${txt(o.despues || 'DESPUÉS')}</div>`;
    if (o.titulo) s += rotuloGrande(o.titulo, 250, p, '#fff', 88);
    if (o.fuente) s += nota(o.fuente);
    return s;
  },
  gesto(o, p, t, d) {
    const k = ease((p - 0.2) / 0.35);
    let s = `<svg width="${PV.w}" height="${PV.h}" style="position:absolute;inset:0">${fondoColor('#7fd6b5', 'fg', t)}`;
    if (o.icono === 'movil') s += `<g transform="translate(540 900) rotate(${Math.sin(t * 2) * 3})">${movil(t, 1.25, ease(p / 0.8))}</g>`;
    else if (o.icono === 'etiqueta') s += `<g transform="translate(500 920) rotate(${Math.sin(t * 2) * 2 - 2})">${etiquetaNutri(t, p)}</g>`;
    else if (o.icono === 'plato') s += `<g transform="translate(540 900)">${plato(t, p)}</g>`;
    else if (o.icono === 'cafe') s += `<g transform="translate(500 960)">${taza(t, p)}</g>`;
    else if (o.icono === 'analitica') s += `<g transform="translate(520 950) rotate(${Math.sin(t * 2) * 2 - 2})">${analitica(t, p)}</g>`;
    else {
      s += `<g transform="translate(${lerp(540, 300, k)} 900) scale(${lerp(1.1, 0.8, k)}) rotate(${-k * 12})" opacity="${1 - k * 0.6}">${lata(1, t, 1, o.lata || 'REFRESCO')}</g>`;
      if (k > 0) s += `<path d="M420,900 L600,900 M560,860 L610,900 L560,940" fill="none" stroke="${TINTA}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" opacity="${k}"/>`;
      if (k > 0) s += `<g transform="translate(790 920) scale(${1.15 * k})">${vaso(t, 1)}</g>`;
    }
    s += `</svg>`;
    s += `<div style="position:absolute;left:50%;top:250px;transform:translate(-50%,-50%) rotate(-2deg);padding:16px 44px 8px;background:${TINTA};color:#ffe066;font:400 84px/1 Bangers,sans-serif;letter-spacing:4px;white-space:nowrap">TU GESTO DE HOY</div>`;
    if (o.titulo) s += `<div style="position:absolute;left:50%;top:400px;width:960px;transform:translateX(-50%);text-align:center;font:400 76px/1.05 Bangers,sans-serif;letter-spacing:2px;color:#fff;-webkit-text-stroke:4px ${TINTA};text-shadow:7px 7px 0 ${TINTA};opacity:${ease(p / 0.15)}">${txt(o.titulo.toUpperCase())}</div>`;
    return s;
  },
  mandar(o, p, t, d) {
    const k = ease(p / 0.3), x = lerp(-150, 540, k) + (p > 0.6 ? (p - 0.6) * 1800 : 0), y = lerp(1250, 900, k) - (p > 0.6 ? (p - 0.6) * 900 : 0);
    let s = `<svg width="${PV.w}" height="${PV.h}" style="position:absolute;inset:0">${fondoColor('#ffd166', 'fz', t)}`;
    for (let i = 0; i < 6; i++) s += `<path d="M${x - 140 - i * 60},${y + 30 + i * 30} l-60,${20 + i * 6}" stroke="${TINTA}" stroke-width="8" stroke-linecap="round" stroke-dasharray="10 18" opacity="${k * 0.6}"/>`;
    s += avion(x, y, 1.3, -10) + '</svg>';
    s += `<div style="position:absolute;left:50%;top:300px;width:980px;transform:translate(-50%,-50%) rotate(-2deg) scale(${0.7 + 0.3 * k});text-align:center;font:400 104px/1 Bangers,sans-serif;letter-spacing:3px;color:#fff;-webkit-text-stroke:5px ${TINTA};text-shadow:9px 9px 0 ${TINTA}">MÁNDASELO A…</div>`;
    s += `<div style="position:absolute;left:50%;top:520px;width:920px;transform:translateX(-50%) rotate(1deg);text-align:center;padding:20px 30px 14px;background:#fff;border:7px solid ${TINTA};box-shadow:10px 10px 0 ${TINTA};font:400 72px/1.05 Bangers,sans-serif;letter-spacing:2px;opacity:${ease((p - 0.1) / 0.2)}">${txt((o.quien || '').toUpperCase())}</div>`;
    s += `<div style="position:absolute;left:0;right:0;top:1180px;text-align:center;font:400 64px/1 Bangers,sans-serif;letter-spacing:4px;color:${TINTA};opacity:${ease((p - 0.3) / 0.2)}">${txt((o.pie || 'Sigue a @pautaposible').toUpperCase())}</div>`;
    return s;
  },
};

// ---------- Subtítulos grandes palabra a palabra ----------
function subtitulos(t) {
  const l = lineaActual(t);
  if (!l || t > l.fin + 0.2) return '';
  const ws = l.text.split(' '), pesos = ws.map((w) => w.length + 2), tot = pesos.reduce((a, b) => a + b, 0);
  const dur = Math.max(0.3, l.fin - l.ini);
  let acc = 0; const ini = ws.map((w, i) => { const v = l.ini + acc / tot * dur; acc += pesos[i]; return v; });
  let i = ini.findIndex((v) => v > t); i = i < 0 ? ws.length - 1 : Math.max(0, i - 1);
  // Bloques de hasta 4 palabras
  const b0 = Math.floor(i / 4) * 4, bloque = ws.slice(b0, b0 + 4);
  const color = { narrador: '#ffe066', higado: '#ff9d8f', pancreas: '#ffc58a', glucosa: '#bfe3ff', insulina: '#ffe066', musculo: '#ff8a8a', grasa: '#fff3a0' }[l.who] || '#ffe066';
  const quien = l.who !== 'narrador' ? `<div style="display:inline-block;margin-bottom:12px;padding:6px 22px 2px;background:${color};border:5px solid ${TINTA};font:400 44px/1 Bangers,sans-serif;letter-spacing:2px;color:${TINTA}">${NOMBRE[l.who].toUpperCase()}</div><br>` : '';
  const html = bloque.map((w, j) => {
    const idx = b0 + j, act = idx === i, vis = idx <= i;
    return `<span style="display:inline-block;margin:0 14px;opacity:${vis ? 1 : 0.0};color:${act ? color : '#fff'};transform:scale(${act ? 1.08 : 1})">${txt(w.toUpperCase())}</span>`;
  }).join('');
  return `<div style="position:absolute;left:40px;right:40px;top:1360px;text-align:center">${quien}<div style="font:400 96px/1.08 Bangers,sans-serif;letter-spacing:2px;-webkit-text-stroke:6px ${TINTA};paint-order:stroke fill;text-shadow:7px 7px 0 ${TINTA}">${html}</div></div>`;
}

// ---------- Montaje ----------
function prepararPlanos(cfg) {
  PLANOS = [];
  const ls = cfg.escenas.flatMap((e) => e.lineas);
  ls.forEach((l, n) => {
    const lista = Array.isArray(l.plano) ? l.plano : [l.plano || { tipo: 'organos', estado: cfg.escenas.find((e) => e.lineas.includes(l)).id }];
    const ini = n ? l.ini - 0.12 : 0, fin = n < ls.length - 1 ? ls[n + 1].ini - 0.12 : cfg.dur;
    const pesos = lista.map((o) => o.peso || 1), tot = pesos.reduce((a, b) => a + b, 0);
    let a = ini;
    lista.forEach((o, j) => { const b = a + (fin - ini) * pesos[j] / tot; PLANOS.push({ o, ini: a, fin: b }); a = b; });
  });
  return PLANOS.map((p) => +p.ini.toFixed(3));
}

window.setupPelicula = (cfg) => {
  C = cfg;
  for (const el of [document.documentElement, document.body]) { el.style.width = PV.w + 'px'; el.style.height = PV.h + 'px'; }
  const st = document.createElement('style'); st.textContent = cfg.fuentes; document.head.appendChild(st);
  return { dur: cfg.dur, cortes: prepararPlanos(cfg) };
};

window.render = (t) => {
  const pl = PLANOS.find((p) => t < p.fin) || PLANOS[PLANOS.length - 1];
  const d = pl.fin - pl.ini, p = clamp((t - pl.ini) / d, 0, 1), l = lineaActual(t);
  const fn = PLANO[pl.o.tipo] || PLANO.organos;
  INICIO = pl.ini === 0 && t < 0.5;
  // Corte con golpe de cámara: entra un poco más grande y se asienta
  const golpe = 1 + 0.06 * (1 - ease((t - pl.ini) / 0.25));
  let html = `<div style="position:absolute;inset:0;transform:scale(${golpe});transform-origin:50% 45%">${fn(pl.o, p, t, d, l)}</div>`;
  const flash = 1 - ease((t - pl.ini) / 0.1);
  if (pl.ini > 0 && flash > 0) html += `<div style="position:absolute;inset:0;background:#fff;opacity:${flash * 0.7}"></div>`;
  html += subtitulos(t);
  html += `<div style="position:absolute;left:0;right:0;top:60px;text-align:center;font:400 38px/1 Bangers,sans-serif;letter-spacing:4px;color:${TINTA};opacity:.75">@PAUTAPOSIBLE</div>`;
  document.getElementById('escena').innerHTML = html;
};
