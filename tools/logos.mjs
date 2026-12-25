// Los SVG de la marca: el logo de Ingeniería Administrativa redibujado en los verdes de la web. Uso: node tools/logos.mjs y luego npm run marca
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import opentype from 'opentype.js';

const ruta = (r) => fileURLToPath(new URL(r, new URL('..', import.meta.url)));
const NOCHE = '#08261d';
// Cada tono: cara clara (arriba → abajo), cara oscura y el triángulo de adentro
const SOBRE_CLARO = { clara: ['#2b9a73', '#146b50'], oscura: ['#0e3a2d', '#03140e'], punta: '#5cbd95' };
const SOBRE_OSCURO = { clara: ['#a9dcc5', '#5cbd95'], oscura: ['#2b9a73', '#146b50'], punta: '#e6f2ec' };

// La A, trazada sobre el logo (lienzo de 336 × 332): dos caras, un hueco y cuatro cortes en espiga a cada lado
const CORTES = 'M168 107 78 139M168 107 257 136M157 159 52 192M184 160 277 186M132 216 30 249M197 219 304 249M107 274 7 309M214 274 330 312';
const marca = (id, t) => {
  const degradado = (n, [a, b]) => `<linearGradient id="${id}${n}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  return `<defs>${degradado('c', t.clara)}${degradado('o', t.oscura)}`
    + `<mask id="${id}m" maskUnits="userSpaceOnUse" x="0" y="0" width="336" height="332"><rect width="336" height="332" fill="#fff"/><path d="${CORTES}" fill="none" stroke="#000" stroke-width="10"/></mask></defs>`
    + `<g mask="url(#${id}m)"><path fill="url(#${id}c)" d="M142 0H168V134L90 329H0Z"/><path fill="url(#${id}o)" d="M168 0H196L335 329H248L168 134Z"/></g>`
    + `<path fill="${t.punta}" d="M167 229 207 329H127Z"/>`;
};

const fuente = (peso) => {
  const b = readFileSync(ruta(`node_modules/@fontsource/montserrat/files/montserrat-latin-${peso}-normal.woff`));
  return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
};
const FUERTE = fuente(800), MEDIA = fuente(600);
// Texto convertido a trazos: el SVG no depende de ninguna letra instalada. aire: separación entre letras
const letras = (F, texto, x, y, cuerpo, color, aire = 0) => {
  let avance = x;
  const d = [...texto].map((l) => {
    const trazo = F.getPath(l, avance, y, cuerpo).toPathData(1);
    avance += F.getAdvanceWidth(l, cuerpo) + aire;
    return trazo;
  }).join('');
  return `<path fill="${color}" d="${d}"/>`;
};
const ancho = (F, texto, cuerpo, aire = 0) => F.getAdvanceWidth(texto, cuerpo) + aire * (texto.length - 1);
const svg = (caja, w, h, dentro) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${caja}" width="${w}" height="${h}">${dentro}</svg>\n`;
const poner = (x, y, lado, id, t) => `<g transform="translate(${x} ${y}) scale(${(lado / 336).toFixed(5)})">${marca(id, t)}</g>`;

const NOMBRE = 'Administrativa', ARRIBA = 'INGENIERÍA';
const horizontal = (tono, arriba, abajo) => {
  const w = Math.ceil(216 + ancho(FUERTE, NOMBRE, 84) + 6);
  return svg(`0 0 ${w} 196`, w * 3, 588,
    poner(0, 2, 194, 'h', tono) + letras(MEDIA, ARRIBA, 219, 74, 40, arriba, 16) + letras(FUERTE, NOMBRE, 216, 160, 84, abajo));
};
const centrado = (F, texto, y, cuerpo, color, aire = 0) => letras(F, texto, 512 - ancho(F, texto, cuerpo, aire) / 2, y, cuerpo, color, aire);
const apilado = svg('0 0 1024 1024', 1024, 1024,
  `<rect width="1024" height="1024" fill="#fff"/>${poner(302, 130, 420, 'p', SOBRE_CLARO)}`
  + centrado(MEDIA, ARRIBA, 690, 56, '#146b50', 22) + centrado(FUERTE, NOMBRE, 815, 108, NOCHE));
const simbolo = svg('0 0 1024 1024', 500, 500, poner(92, 97, 840, 's', SOBRE_CLARO));
const icono = svg('0 0 1024 1024', 1024, 1024, `<rect width="1024" height="1024" fill="#fff"/>${poner(172, 176, 680, 'i', SOBRE_CLARO)}`);

const escribir = (r, t) => writeFileSync(ruta(r), t);
escribir('public/img/marca/simbolo.svg', simbolo);
escribir('public/favicon.svg', svg('0 0 1024 1024', 64, 64, poner(40, 46, 944, 'f', SOBRE_CLARO)));
escribir('public/img/marca/horizontal.svg', horizontal(SOBRE_CLARO, '#146b50', NOCHE));
escribir('public/img/marca/negativo.svg', horizontal(SOBRE_OSCURO, '#a9dcc5', '#fff'));
escribir('public/img/marca/principal-sello.svg', apilado);
escribir('public/img/marca/icono-app.svg', icono);
console.log('marca lista');
