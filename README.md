# LinkHub Static

Aplicación web **100% estática** (sin backend ni servidor en runtime) de tipo _link-in-bio_ multi-perfil, construida con **React 19**, **Vite** y **CSS Modules**. Diseñada con enfoque _mobile-first_ para tráfico desde navegadores internos de redes sociales (Instagram, TikTok, X, Threads).

---

## Características

- **Pre-renderizado estático por perfil**: el build genera `dist/index.html`, `dist/<slug>/index.html` y `dist/404.html` usando `prerenderToNodeStream` (`react-dom/static`) con etiquetas `<title>`, `<meta name="description">`, `color-scheme` y OpenGraph (`og:*`, `twitter:*`) únicas por perfil.
- **Fuente única en JSON**: toda la configuración de marca y perfiles vive en [`src/data/site.json`](src/data/site.json) y [`src/data/profiles.json`](src/data/profiles.json).
- **Tematización por perfil**: cada perfil define `theme` (`"dark" | "light" | "auto"`) y `accentColor`, calculando automáticamente el contraste WCAG AA (`>= 4.5:1`) para botones destacados.
- **Cero dependencias visuales externas**: sin librerías de UI, sin paquetes de iconos (SVGs inline curados) y sin fuentes remotas que bloqueen el renderizado inicial.

---

## Comandos

```bash
npm install
npm run dev
npm test
npm run build
```

> **Windows PowerShell**: si la política de ejecución bloquea `npm.ps1`, ejecuta `npm.cmd install`, `npm.cmd run dev`, `npm.cmd test` y `npm.cmd run build`.

---

## Cómo agregar un nuevo perfil

1. Guarda el avatar optimizado en `public/avatars/<slug>.webp` (formato `.webp`, recomendado `256x256` px).
2. Añade un objeto en [`src/data/profiles.json`](src/data/profiles.json):

```json
{
    "slug": "nuevo-perfil",
    "displayName": "Nuevo Perfil",
    "handle": "@nuevoperfil",
    "bio": "Descripción breve para el encabezado.",
    "avatar": "/avatars/nuevo-perfil.webp",
    "verified": true,
    "active": true,
    "theme": "dark",
    "accentColor": "#D61F69",
    "seo": {
        "title": "Nuevo Perfil (@nuevoperfil) | LinkHub",
        "description": "Enlaces oficiales de Nuevo Perfil.",
        "ogImage": "/avatars/nuevo-perfil.webp"
    },
    "socials": [
        {
            "platform": "instagram",
            "label": "Instagram de Nuevo Perfil",
            "url": "https://instagram.com/nuevoperfil"
        }
    ],
    "links": [
        {
            "id": "principal",
            "title": "Enlace Destacado",
            "subtitle": "Subtítulo opcional",
            "url": "https://ejemplo.com",
            "icon": "star",
            "featured": true,
            "badge": "Nuevo"
        }
    ]
}
```

3. Ejecuta `npm run build` para generar `dist/nuevo-perfil/index.html`.

### Iconos soportados

- **Redes (`socials[].platform`)**: `instagram`, `facebook`, `tiktok`, `x`, `threads`, `telegram`, `youtube`, `fanvue`, `onlyfans`, `web`, `mail`.
- **Enlaces (`links[].icon`)**: cualquiera de los anteriores más `star` y `play`.

---

## Configuración global (`src/data/site.json`)

| Campo                | Descripción                                                                       |
| :------------------- | :-------------------------------------------------------------------------------- |
| `siteName`           | Nombre visible en directorio `/` y pie de página de los perfiles.                 |
| `siteUrl`            | URL pública base (ej. `https://tudominio.com`) usada en `canonical` y `og:image`. |
| `defaultDescription` | Meta descripción por defecto del directorio `/`.                                  |
| `defaultTheme`       | Tema por defecto (`"dark"`, `"light"` o `"auto"`).                                |
| `defaultAccentColor` | Color hex de acento por defecto si el perfil no define uno válido.                |

---

## Despliegue en VPS propio

Sube únicamente el contenido de `dist/` después de ejecutar `npm run build`.

### Nginx

```nginx
server {
    listen 80;
    server_name tudominio.com;
    root /var/www/linkhub/dist;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }

    error_page 404 /404.html;
    location = /404.html {
        internal;
    }
}
```

### Caddy

```caddyfile
tudominio.com {
    root * /var/www/linkhub/dist
    file_server
    handle_errors {
        @404 expression {http.error.status_code} == 404
        rewrite @404 /404.html
        file_server
    }
}
```

---

## Documentación del Sistema de Diseño

Consulta [`DESIGN.md`](DESIGN.md) para tokens de color, escala tipográfica, reglas WCAG 2.1 AA y arquitectura de componentes.
