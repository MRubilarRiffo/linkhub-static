# AGENTS.md — LinkHub Static

Guía operativa del repositorio `linkhub-static`: aplicación web **100% estática** tipo _link-in-bio_ multi-perfil orientada a tráfico móvil desde navegadores internos de redes sociales.

## Arquitectura y Dominio

- **Lenguaje de dominio**: usar siempre `profiles` / `profile` (nunca `models` ni términos genéricos).
- **Fuente única de verdad**: `src/data/profiles.json` y `src/data/site.json`. Agregar un perfil requiere solo añadir un objeto válido al JSON y su avatar `.webp` en `public/avatars/`.
- **Separación de capas**:
    - `src/domain/`: lógica pura sin dependencias de React, DOM o sistema de archivos (`profiles.js`, `theme.js`).
    - `src/components/`: componentes React 19 presentacionales con CSS Modules (`*.module.css`) e iconos SVG inline curados en `src/components/icons/`.
    - `scripts/prerender.mjs`: generación estática post-build de `dist/index.html`, `dist/<slug>/index.html` y `dist/404.html`.

## Stack y Reglas Técnicas

- **React 19**: usar exclusivamente APIs vigentes (`ref` como prop nativo, `<title>`/`<meta>`/`<link>` en componentes, `hydrateRoot` en cliente, `prerenderToNodeStream` de `react-dom/static` en build). Prohibido usar `forwardRef` o `renderToString`.
- **Estilos**: CSS Modules estrictos (`*.module.css`) + tokens en `src/styles/tokens.css`. Prohibido añadir Tailwind, librerías de componentes o fuentes externas.
- **Iconos**: SVGs inline curados en `src/components/icons/PlatformIcon.jsx`. Prohibido instalar paquetes de iconos.
- **Cero código residual**: sin archivos sin usar, sin código de plantilla, sin analíticas de terceros ni dependencias innecesarias.

## Entorno Windows y Comandos

En este entorno PowerShell bloquea `npm.ps1` / `npx.ps1`. Ejecutar siempre con extensión `.cmd`:

- Desarrollo: `npm.cmd run dev`
- Tests (Vitest): `npm.cmd test`
- Build estático completo: `npm.cmd run build`

## Seams de Testing (TDD)

1. `src/domain/profiles.js`: validación de esquema, filtrado de perfiles activos, búsqueda por slug y construcción de metadatos SEO/OG.
2. `src/domain/theme.js`: resolución de tema (`dark` | `light` | `auto`), fallback de color de acento y cálculo de contraste WCAG AA.
3. Vistas (`ProfileView`, `DirectoryView`, `NotFoundView`): jerarquía semántica, enlaces seguros, prioridad LCP del avatar y retorno a `/`.
4. `ShareButton`: `navigator.share`, manejo silencioso de `AbortError`, fallback a portapapeles y estado `aria-live`.
5. `scripts/prerender.mjs`: generación de HTML estático por ruta activa con metadatos `<head>` únicos y limpieza de `dist-ssr/`.

## Reglas Detalladas

Consultar `.agents/rules/architecture.md`, `.agents/rules/react19-static.md`, `.agents/rules/design-system.md` y `DESIGN.md`.
