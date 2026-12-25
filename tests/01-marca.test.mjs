// MARCA: el logo propio de la web, sus colores, sus letras y los íconos de la app
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { RAIZ, contraste, hay, json, leer, tokens } from './apoyo.mjs';

test('marca: el logo va en SVG de solo trazos, en el verde de la web', () => {
  for (const ruta of ['public/img/marca/horizontal.svg', 'public/img/marca/negativo.svg', 'public/img/marca/principal-sello.svg', 'public/img/marca/simbolo.svg', 'public/img/marca/icono-app.svg', 'public/favicon.svg']) {
    const svg = leer(ruta);
    assert.doesNotMatch(svg, /<text|<image|font-family|<script/, `${ruta}: solo trazos`);
    for (const c of ['#146b50']) assert.ok(svg.includes(c), `${ruta}: ${c}`);
  }
});

test('marca: la paleta sale del logo', () => {
  const t = tokens();
  const MANUAL = { noche: '#08261d', marino: '#0e3a2d', verde: '#146b50', cielo: '#a9dcc5', ambar: '#e3a857', niebla: '#f6f7f4', carbon: '#3d4a45' };
  for (const [nombre, hex] of Object.entries(MANUAL)) assert.equal(t.get(nombre)?.toLowerCase(), hex, nombre);
});

test('marca: Montserrat para el nombre y Barlow para leer', () => {
  const t = tokens();
  assert.match(t.get('f-titulo') ?? '', /^'Montserrat'/);
  assert.match(t.get('f-texto') ?? '', /^'Barlow'/);
  assert.ok(!hay('src/fonts/civil-perfil.woff2'), 'la letra de Civil no viaja a Administrativa');
});

test('color: todo par de texto y fondo cumple WCAG AA', () => {
  const t = tokens();
  const PARES = [
    ['noche', 'niebla'], ['noche', 'blanco'], ['noche', 'ambar'], ['noche', 'cielo'], ['noche', 'verde-claro'], ['gris', 'niebla'], ['gris', 'blanco'], ['carbon', 'niebla'],
    ['blanco', 'noche'], ['blanco', 'marino'], ['blanco', 'verde'], ['verde', 'blanco'], ['verde', 'niebla'], ['marino', 'niebla'], ['marino', 'verde-claro'], ['cielo', 'noche'], ['ambar', 'noche'], ['ambar', 'marino'],
    ['exito', 'blanco'], ['peligro', 'blanco'],
  ];
  for (const [a, b] of PARES) {
    const c = contraste(t.get(a), t.get(b));
    assert.ok(c >= 4.5, `${a} sobre ${b}: ${c.toFixed(2)}`);
  }
});

test('íconos: tienen el tamaño que anuncian y el manifest los encuentra', async () => {
  const { default: sharp } = await import('sharp');
  for (const [ruta, ancho, alto] of [['public/apple-touch-icon.png', 180, 180], ['public/img/app/icono-192.png', 192, 192], ['public/img/app/icono-512.png', 512, 512], ['public/img/app/icono-maskable.png', 512, 512], ['public/img/og.jpg', 1200, 630]]) {
    const m = await sharp(join(RAIZ, ruta)).metadata();
    assert.deepEqual([m.width, m.height], [ancho, alto], ruta);
  }
  assert.ok(statSync(join(RAIZ, 'public/img/og.jpg')).size < 300_000);
  const manifiesto = json('public/manifest.webmanifest');
  assert.match(manifiesto.name, /Administrativa/);
  assert.equal(manifiesto.background_color.toLowerCase(), tokens().get('niebla').toLowerCase());
  assert.ok(manifiesto.icons.some((i) => i.purpose === 'maskable'));
  for (const i of manifiesto.icons) assert.ok(hay(`public${i.src}`), i.src);
});

test('barra: los íconos son la variación de Administrativa', () => {
  const barra = leer('src/components/Barra.astro');
  for (const icono of ['chart-column', 'target', 'layers', 'route', 'handshake', 'calculator', 'file-text']) {
    assert.ok(barra.includes(`'${icono}'`) && hay(`src/iconos/${icono}.svg`), icono);
  }
});
