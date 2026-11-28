# Reglas del Sistema de Diseño y Web Moderna

1. **Estilos en CSS Modules**:
    - Todos los componentes usan exclusivamente `*.module.css` consumiendo variables de `src/styles/tokens.css`.
    - No introducir frameworks CSS ni estilos inline salvo variables dinámicas por perfil (`--profile-accent`, `--profile-accent-ink`).
2. **Tematización y Prevención de FOUC**:
    - Declarar `<meta name="color-scheme">` en `<head>` y `color-scheme` en `:root` / `[data-theme]` en CSS.
    - Usar `@media (prefers-color-scheme)` como fallback antes de mejoras con `light-dark()`.
3. **Contraste y Accesibilidad (WCAG 2.1 AA)**:
    - Todo texto legible debe alcanzar contraste >= 4.5:1 sobre su superficie.
    - `--profile-accent-ink` (`#FFFFFF` o `#14121A`) se calcula automáticamente por luminancia relativa WCAG en `src/domain/theme.js`.
    - Todo control interactivo (`ShareButton`, `SocialRow`, `LinkCard`) debe tener área táctil mínima de `44px x 44px` y `:focus-visible` visible (`outline: 2px solid var(--profile-accent)`).
4. **Prioridad de Imágenes (LCP)**:
    - El avatar principal en `ProfileView` lleva `fetchpriority="high"`, `width`, `height` explícitos y nunca `loading="lazy"`.
    - Las tarjetas de perfil en `DirectoryView` usan avatares con dimensiones explícitas (`64x64`).
5. **Movimiento seguro**:
    - Mantener estado estático por defecto y habilitar transformaciones espaciales únicamente dentro de `@media (prefers-reduced-motion: no-preference)`.
    - Nunca aplicar `animation-duration: 0.01ms` de forma global.
6. **Iconografía**:
    - Usar exclusivamente los SVGs inline curados en `src/components/icons/PlatformIcon.jsx`.
