# Portafolio KuroDev

Portafolio personal de Andrés Licona (Full-Stack Web + Mobile). Desplegado en https://andreslicona.netlify.app/ (Netlify, SPA con redirect a `/index.html`).

## Stack
React 19 + TypeScript + Vite 7, Tailwind 4, react-router 7, motion, react-helmet-async, react-icons.

## Ramas (Git Flow)
`main` (producción) · `develop` (integración) · `feature/*`, `fix/*`, `chore/*`, `release/*`, `hotfix/*`. Push solo si el usuario lo pide.

## Verificación
`npx tsc -b` · `npm run lint` · `npm run build`

## Estructura de datos
Contenido en `src/app/shared/data/` (`projects.ts`, `skills.tsx`, `contact.tsx`, `education.ts`); el provider solo los expone. Un proyecto nuevo: añadir capturas WebP en `src/assets/img/projects/<Nombre>/`, una entrada en `projects.ts` (con `playStoreUrl` si está en Google Play) y, si aplica, `projectIds` en `skills.tsx`.

## Reglas
- Imágenes siempre en WebP (≤1600 px); la primera de `img[]` es la portada 16:10 de la tarjeta.
- SEO: meta OG estáticos en `index.html`; `SEOHelmet` añade canonical/OG por ruta. Si se agrega una ruta/proyecto, actualizar `public/sitemap.xml`.
- No leer completos: `dist/`, `node_modules/`, `package-lock.json`, `src/assets/`.
