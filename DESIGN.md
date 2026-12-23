# Sistema de Diseño — LinkHub Static v1.0 (Editorial Spotlight Mobile-First)

Especificación técnica oficial del sistema de diseño para `linkhub-static`. Optimizado para navegadores internos móviles (Instagram, TikTok, X, Threads), carga instantánea sin fuentes externas y tematización configurable por perfil.

---

## 1. Metadata y Gobernanza

- **Versión del Sistema**: `1.0.0`
- **Estado**: `Oficial / Producción`
- **Ámbito**: Aplicación estática multi-perfil (`/` directorio, `/<slug>` perfil, `404.html`).
- **Stack Tecnológico**: React 19, Vite, CSS Modules estrictos (`*.module.css`), SVGs inline curados (cero librerías CSS o de iconos externas).
- **Filosofía**: _Editorial Spotlight_. Base neutra profunda (oscuro por defecto para consumo móvil nocturno, con soporte claro y automático configurable por perfil), foco visual único en el retrato del perfil y su CTA principal, con halo ambiental sutil derivado del `accentColor` de cada perfil.

---

## 2. Fundaciones y Tokens de Diseño (`src/styles/tokens.css`)

### 2.1 Colores, Superficies y Tematización

Cada perfil define `theme` (`"dark" | "light" | "auto"`) y `accentColor` (hex). El sistema aplica `color-scheme` en `<meta name="color-scheme">` y en `:root` / `[data-theme]` para evitar destellos blancos en carga inicial (FOUC) y usa `@media (prefers-color-scheme)` como fallback de `light-dark()`.

#### Paleta Oscura (Default)

| Token              | Valor                       | Uso                                         | Contraste WCAG                |
| :----------------- | :-------------------------- | :------------------------------------------ | :---------------------------- |
| `--bg-canvas`      | `#0E0D12`                   | Fondo de viewport                           | —                             |
| `--surface-1`      | `#17151E`                   | Tarjetas de enlace y tarjetas de directorio | —                             |
| `--surface-2`      | `#211E2B`                   | Estado hover/active en tarjetas             | —                             |
| `--border-subtle`  | `rgba(255, 255, 255, 0.09)` | Bordes hairline de tarjetas y avatar        | —                             |
| `--border-strong`  | `rgba(255, 255, 255, 0.18)` | Borde en hover y foco secundario            | —                             |
| `--text-primary`   | `#F5F3F7`                   | Nombre del perfil, títulos de enlace        | 16.0:1 vs `--surface-1` (AAA) |
| `--text-secondary` | `#B3ADC0`                   | Bio, subtítulos de enlace                   | 8.1:1 vs `--surface-1` (AAA)  |
| `--text-muted`     | `#8C859B`                   | Handle (`@usuario`), pie de marca           | 5.0:1 vs `--surface-1` (AA)   |

#### Paleta Clara

| Token              | Valor                    | Uso                             | Contraste WCAG                |
| :----------------- | :----------------------- | :------------------------------ | :---------------------------- |
| `--bg-canvas`      | `#F7F5F2`                | Fondo de viewport               | —                             |
| `--surface-1`      | `#FFFFFF`                | Tarjetas de enlace y directorio | —                             |
| `--surface-2`      | `#EFECE7`                | Estado hover/active             | —                             |
| `--border-subtle`  | `rgba(20, 18, 26, 0.09)` | Bordes hairline                 | —                             |
| `--border-strong`  | `rgba(20, 18, 26, 0.20)` | Borde en hover                  | —                             |
| `--text-primary`   | `#14121A`                | Títulos y nombre                | 18.1:1 vs `--surface-1` (AAA) |
| `--text-secondary` | `#524D5E`                | Bio y subtítulos                | 8.0:1 vs `--surface-1` (AAA)  |
| `--text-muted`     | `#6E687B`                | Handle y footer                 | 5.3:1 vs `--surface-1` (AA)   |

#### Acento Configurable por Perfil

- `--profile-accent`: Color hex del perfil (default `#D61F69`, Rose Velvet).
- `--profile-accent-ink`: Calculado en dominio (`#FFFFFF` o `#14121A`) garantizando contraste >= 4.5:1 (AA) sobre `--profile-accent`.
- `--profile-spotlight`: Halo radial superior sutil derivado de `--profile-accent` al 16% de opacidad (`color-mix(in srgb, var(--profile-accent) 16%, transparent)`).

---

### 2.2 Escala Tipográfica

Familia única de sistema para **0 ms de bloqueo de fuente** y **CLS = 0** en WebViews móviles:
`ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`

| Rol                      | Token        | Tamaño             | Line Height | Peso  | Tracking   | Uso                                          |
| :----------------------- | :----------- | :----------------- | :---------- | :---- | :--------- | :------------------------------------------- |
| **Display Name**         | `--text-xl`  | `1.5rem (24px)`    | `1.2`       | `700` | `-0.025em` | Nombre del perfil (`h1`)                     |
| **Section / Card Title** | `--text-md`  | `1rem (16px)`      | `1.3`       | `600` | `-0.01em`  | Título de `LinkCard` y tarjeta de directorio |
| **Body / Bio**           | `--text-sm`  | `0.9375rem (15px)` | `1.5`       | `400` | `0`        | Bio del perfil (máx. 60ch)                   |
| **Meta / Subtitle**      | `--text-xs`  | `0.8125rem (13px)` | `1.35`      | `400` | `0`        | Handle, subtítulo de enlace, footer          |
| **Badge**                | `--text-2xs` | `0.75rem (12px)`   | `1.0`       | `600` | `0.01em`   | Etiqueta corta en enlace (`Nuevo`, `VIP`)    |

---

### 2.3 Espaciado y Contenedor

Escala base 4px: `--space-1` (`4px`), `--space-2` (`8px`), `--space-3` (`12px`), `--space-4` (`16px`), `--space-5` (`20px`), `--space-6` (`24px`), `--space-8` (`32px`), `--space-10` (`40px`).

- **Columna de perfil**: `max-width: 440px`, centrada, padding horizontal `max(16px, env(safe-area-inset-left))`.
- **Columna de directorio (`/`)**: `max-width: 720px`, 1 columna en móvil, 2 columnas desde `640px`.

---

### 2.4 Elevaciones, Radios y Movimiento

- **Elevaciones**:
    - `--shadow-card`: `0 1px 2px rgba(0, 0, 0, 0.14)` (oscuro) / `0 2px 8px rgba(20, 18, 26, 0.05)` (claro).
    - `--shadow-featured`: `0 10px 28px -8px color-mix(in srgb, var(--profile-accent) 45%, transparent)`.
- **Radios**:
    - `--radius-sm`: `10px` (badges, iconos secundarios)
    - `--radius-md`: `16px` (tarjetas de enlace y directorio)
    - `--radius-full`: `9999px` (avatar circular, botón compartir, pills)
- **Movimiento**:
    - Solo propiedades de compositor (`transform`, `opacity`) + transiciones de color (`160ms cubic-bezier(0.2, 0, 0, 1)`).
    - Estado estático por defecto: desplazamientos (`transform: translateY(-1px)`, `scale(0.985)`) activados únicamente dentro de `@media (prefers-reduced-motion: no-preference)`. Nunca usar `animation-duration: 0.01ms` global.

---

## 3. Catálogo de Componentes Base

1. **`Avatar`**: Imagen `.webp` circular `104px × 104px` (perfil) o `64px × 64px` (directorio), `width`/`height` explícitos, `object-fit: cover`, anillo hairline `2px`. En perfil: `fetchpriority="high"` y sin `loading="lazy"`.
2. **`VerifiedBadge`**: SVG inline de verificación en `--profile-accent` con `aria-label="Perfil verificado"`.
3. **`ShareButton`**: Botón circular `44px × 44px` en esquina superior derecha. Usa `navigator.share` si existe; si no, copia la URL actual al portapapeles y anuncia `"Enlace copiado"` en región `aria-live="polite"` (`role="status"`).
4. **`SocialRow`**: Lista `<ul>` horizontal centrada de enlaces circulares `44px × 44px` con SVGs inline de redes (`instagram`, `facebook`, `tiktok`, `x`, `threads`, `telegram`, `youtube`, `fanvue`, `onlyfans`, `web`, `mail`) y `aria-label` descriptivo.
5. **`LinkCard`**: Enlace `<a>` de ancho completo (`min-height: 58px`), variantes `default` (superficie `--surface-1` + borde hairline) y `featured` (fondo `--profile-accent`, texto `--profile-accent-ink`, sombra de acento). Soporta `icon`, `title`, `subtitle` opcional y `badge` opcional. La variante opcional `ageRestricted: true` (compatible con `featured`) añade borde y superficie sutilmente teñidos con `--profile-accent` en tarjetas no destacadas (conservando intacto el fondo sólido de `featured`), pill `VIP` (evitando duplicarla si `badge` ya es `VIP` sin distinguir mayúsculas), icono final `lock` en lugar de `chevron` y un destello diagonal sutil activado solo bajo `prefers-reduced-motion: no-preference`. Siempre `target="_blank" rel="noopener noreferrer"` para URLs externas.
6. **`ProfileHeader`**: Agrupa `Avatar`, `h1` (`displayName` + `VerifiedBadge` opcional), `handle` y `bio`.
7. **`ProfileView` / `DirectoryView` / `NotFoundView`**: Vistas de página completas con `<main>`, landmark semántico y footer discreto con el nombre configurable de marca.

---

## 4. Layout Shell ASCII (Mobile-First 390px)

### Perfil (`/<slug>`)

```text
┌────────────────────────────────────┐
│  [halo radial --profile-spotlight] │
│                             ( ↗ )  │ <- ShareButton (44x44)
│             ╭────────╮             │
│             │ Avatar │             │ <- 104x104 .webp (LCP)
│             ╰────────╯             │
│         Luna Velvet [✓]            │ <- h1 (24px bold)
│            @lunavelvet             │ <- handle (--text-muted)
│   Modelo digital · Editorial y     │ <- bio (15px, max 2-3 líneas)
│        contenido exclusivo.        │
│                                    │
│     (IG)  (TT)  (X)  (TG)          │ <- SocialRow (44x44 c/u)
│                                    │
│  ┌──────────────────────────────┐  │
│  │ [★] Contenido VIP    [Nuevo] │  │ <- LinkCard featured (accent)
│  │     Acceso directo mensual   │  │
│  └──────────────────────────────┘  │
│  ┌──────────────────────────────┐  │
│  │ [▶] Sets exclusivos          │  │ <- LinkCard default (58px+)
│  └──────────────────────────────┘  │
│  ┌──────────────────────────────┐  │
│  │ [✉] Colaboraciones           │  │ <- LinkCard default
│  └──────────────────────────────┘  │
│                                    │
│              LinkHub               │ <- Footer discreto configurable
└────────────────────────────────────┘
```

### Directorio (`/`)

```text
┌────────────────────────────────────┐
│  LinkHub                           │ <- h1 marca configurable
│  Perfiles destacados               │
│                                    │
│  ┌──────────────────────────────┐  │
│  │ (Img)  Luna Velvet [✓]       │  │ <- Tarjeta enlace -> /luna-velvet
│  │        @lunavelvet           │  │
│  └──────────────────────────────┘  │
│  ┌──────────────────────────────┐  │
│  │ (Img)  Aria Nova [✓]         │  │ <- Tarjeta enlace -> /aria-nova
│  │        @arianova             │  │
│  └──────────────────────────────┘  │
└────────────────────────────────────┘
```

---

## 5. Accesibilidad (WCAG 2.1 AA)

- Contraste mínimo `4.5:1` en todo texto legible y en `--profile-accent-ink` sobre `--profile-accent`.
- Áreas táctiles mínimas de `44px × 44px` en `ShareButton`, `SocialRow` y >= `58px` de altura en `LinkCard`.
- `:focus-visible` con anillo de `2px solid var(--profile-accent)` y `outline-offset: 3px`.
- Landmarks HTML5 (`<main>`, `<header>`, `<nav>`, `<footer>`), un único `<h1>` por vista, `aria-live="polite"` para confirmación de copiado.
- Soporte completo de `prefers-reduced-motion` y `forced-colors` (bordes visibles en modo alto contraste).

---

## 6. Do's & Don'ts

### Hacer (Do's)

- Mantener 100% de los estilos en CSS Modules y tokens de `tokens.css`.
- Usar máximo **un** enlace `featured` por perfil para concentrar la conversión.
- Declarar `width`, `height` y `alt` descriptivo en toda imagen `.webp`.
- Validar todo enlace de `profiles.json` permitiendo únicamente `https://` o `mailto:`.

### No Hacer (Don'ts)

- No cargar Google Fonts ni scripts de terceros que degraden el LCP en WebViews móviles.
- No usar `ALL-CAPS` en etiquetas ni añadir flechas `→` decorativas al texto de los enlaces.
- No usar `loading="lazy"` en el avatar principal del perfil.
- No hardcodear colores fuera de `tokens.css` ni omitir el cálculo de contraste de `accentColor`.

---

## 7. Historial

- **v1.0.0**: Definición oficial del sistema de diseño _Editorial Spotlight_ mobile-first con tematización configurable por perfil (`dark` / `light` / `auto` + `accentColor`).
