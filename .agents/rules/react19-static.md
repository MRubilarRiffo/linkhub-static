# Reglas de React 19 y Pre-renderizado Estático

1. **APIs vigentes de React 19 únicamente**:
    - Pasar `ref` directamente como prop a componentes funcionales cuando sea necesario. Nunca usar `forwardRef`.
    - Renderizar metadatos del documento (`<title>`, `<meta>`, `<link>`) con el soporte nativo de React 19 en `App.jsx`.
    - En cliente (`src/entry-client.jsx`), usar `hydrateRoot` cuando `#root` contenga HTML pre-renderizado real y `createRoot` en modo desarrollo (`vite dev`).
    - En servidor/build (`src/entry-server.jsx`), usar `prerenderToNodeStream` de `react-dom/static`. Prohibido usar `renderToString` o `renderToStaticMarkup`.
2. **Contrato de Pre-renderizado Estático**:
    - `npm.cmd run build` debe producir:
        - `dist/index.html` (directorio `/` de perfiles activos)
        - `dist/<slug>/index.html` (una página HTML por cada perfil con `active: true`)
        - `dist/404.html` (página de error con retorno a `/`)
    - Cada HTML generado debe incluir en `<head>` sus etiquetas únicas `<title>`, `<meta name="description">`, `<meta property="og:title">`, `<meta property="og:description">`, `<meta property="og:image">`, `<meta property="og:url">`, `<meta name="color-scheme">` y `<link rel="canonical">` para scrapers de redes sociales sin JS.
3. **Cero dependencias de runtime externo**:
    - No inyectar fuentes remotas (Google Fonts) ni scripts de analítica o tracking.
