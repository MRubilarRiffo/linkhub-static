# Reglas de Arquitectura y Código Limpio

1. **Dominio `profiles` consistente**:
    - Nombrar módulos, funciones, props y pruebas usando `profile` / `profiles`. No usar `model` ni nombres genéricos (`data`, `item`, `helper`, `util`).
2. **Fuente única en JSON**:
    - Toda la información de perfiles reside en `src/data/profiles.json` y la configuración global en `src/data/site.json`.
    - No duplicar listas de perfiles ni metadatos en otros archivos.
3. **Pureza en `src/domain/`**:
    - `src/domain/profiles.js` y `src/domain/theme.js` deben ser funciones puras y deterministas sin acceso a `window`, `document` ni `fs`.
4. **Validación estricta de seguridad**:
    - Todo enlace externo (`links[].url`, `socials[].url`) debe validar protocolo permitido (`https:` o `mailto:`). Rechazar `javascript:`, `data:` o URLs malformadas.
    - Todo `slug` debe cumplir formato URL-safe en minúsculas (`^[a-z0-9]+(?:-[a-z0-9]+)*$`) y ser único.
    - Todo `avatar` local debe apuntar a un recurso `.webp`.
5. **Cero código residual**:
    - No dejar imports sin usar, funciones muertas, archivos temporales ni directorios intermedios (`dist-ssr/` debe eliminarse tras `prerender.mjs`).
6. **Trabajo guiado por tests (TDD)**:
    - Escribir primero el test que falla en el _seam_ público acordado, implementar lo mínimo necesario para pasarlo y refactorizar manteniendo los tests en verde.
