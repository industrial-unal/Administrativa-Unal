# Ingeniería Administrativa · UNAL Medellín

Web estudiantil hecha con Astro.

Para publicarla en GitHub Pages: en el repositorio, Settings → Pages → Source → **GitHub Actions**. Cada cambio en `main` la compila y publica.

```bash
npm install
npm run dev      # para editar
npm run build    # genera dist/
npm test         # pruebas (necesita Chrome o Edge y el build hecho)
```

## Dónde se edita cada cosa (base para un panel)

| Qué | Archivo |
| --- | --- |
| Contactos, representación, grupo, enlaces y datos del programa | `src/data/sitio.js` |
| Fotos y sus créditos | `src/data/fotos.js` + `public/img/fotos/` |
| Malla | `src/data/malla/*.json` |
| Convenios y auxilios | `src/data/convenios/*.json` |
| Información y trámites | `src/data/info.json` |
| Rutas intercampus | `src/data/intercampus.json` |
| Textos de la portada, frentes, perfil, razones y galería | todavía dentro de `src/components/` |

La portada es un tablero en HTML y CSS (`src/components/Portada.astro`, `src/styles/portada.css`): las barras salen de `src/data/malla/plan.json`. Con «reducir movimiento» no se anima.

## Marca

`node tools/logos.mjs` genera los SVG y `npm run marca` los íconos y la tarjeta social. Los colores están en `src/styles/tokens.css`.

## Pendiente antes de publicar

- Pedir permiso de las fotos a ANEIAP UNALMED, al semillero PREXIA y a la Facultad (folleto), y de sus logos a cada grupo. Las de Wikimedia Commons ya van con autor y licencia en el pie.
- El logo se redibujó en verde a partir de la imagen de Santiago: si existe el archivo original, reemplazarlo.
- Confirmar con el delegado que quiere publicar su correo e Instagram.
- Confirmar el dominio: el proyecto asume `administrativa-unal.vercel.app` (`astro.config.mjs`).
