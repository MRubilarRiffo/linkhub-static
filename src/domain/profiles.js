const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const ALLOWED_PROTOCOLS = new Set(['https:', 'mailto:']);

function assertSafeUrl(rawUrl, context) {
    if (typeof rawUrl !== 'string' || rawUrl.trim() === '') {
        throw new Error(`URL inválida o vacía en ${context}.`);
    }

    let parsed;
    try {
        parsed = new URL(rawUrl);
    } catch {
        throw new Error(`URL malformada "${rawUrl}" en ${context}.`);
    }

    if (!ALLOWED_PROTOCOLS.has(parsed.protocol)) {
        throw new Error(
            `URL con protocolo no permitido "${parsed.protocol}" en ${context}; solo se permite https:// o mailto:.`,
        );
    }
}

function assertNonEmptyString(value, fieldName, context) {
    if (typeof value !== 'string' || value.trim() === '') {
        throw new Error(`Campo obligatorio "${fieldName}" ausente en ${context}.`);
    }
}

function validateAvatarPath(avatar, context) {
    assertNonEmptyString(avatar, 'avatar', context);
    if (!avatar.startsWith('/')) {
        throw new Error(
            `El campo "avatar" debe ser una ruta absoluta desde raíz ("/...") en ${context}.`,
        );
    }
    if (!avatar.toLowerCase().endsWith('.webp')) {
        throw new Error(`El campo "avatar" debe usar formato .webp en ${context}.`);
    }
}

function validateSocials(socials, context) {
    if (socials === undefined) return;
    if (!Array.isArray(socials)) {
        throw new Error(`"socials" debe ser un arreglo en ${context}.`);
    }
    for (const [index, social] of socials.entries()) {
        const itemContext = `${context}.socials[${index}]`;
        assertNonEmptyString(social?.platform, 'platform', itemContext);
        assertNonEmptyString(social?.label, 'label', itemContext);
        assertSafeUrl(social?.url, itemContext);
    }
}

function validateLinks(links, context) {
    if (links === undefined) return;
    if (!Array.isArray(links)) {
        throw new Error(`"links" debe ser un arreglo en ${context}.`);
    }
    for (const [index, link] of links.entries()) {
        const itemContext = `${context}.links[${index}]`;
        assertNonEmptyString(link?.id, 'id', itemContext);
        assertNonEmptyString(link?.title, 'title', itemContext);
        assertSafeUrl(link?.url, itemContext);
        if (link?.ageRestricted !== undefined && typeof link.ageRestricted !== 'boolean') {
            throw new Error(`El campo "ageRestricted" debe ser booleano en ${itemContext}.`);
        }
    }
}

/**
 * Validates the full profiles JSON array and returns it if every invariant holds.
 */
export function validateProfiles(rawProfiles) {
    if (!Array.isArray(rawProfiles)) {
        throw new Error('profiles.json debe exportar un arreglo (array) de perfiles.');
    }

    const seenSlugs = new Set();

    for (const [index, profile] of rawProfiles.entries()) {
        const context = `profiles[${index}]`;
        if (!profile || typeof profile !== 'object') {
            throw new Error(`Cada entrada en ${context} debe ser un objeto válido.`);
        }

        assertNonEmptyString(profile.slug, 'slug', context);
        if (!SLUG_PATTERN.test(profile.slug)) {
            throw new Error(
                `Slug inválido "${profile.slug}" en ${context}; usa minúsculas, números y guiones.`,
            );
        }
        if (seenSlugs.has(profile.slug)) {
            throw new Error(`Slug duplicado "${profile.slug}" en ${context}.`);
        }
        seenSlugs.add(profile.slug);

        assertNonEmptyString(profile.displayName, 'displayName', context);
        assertNonEmptyString(profile.handle, 'handle', context);
        validateAvatarPath(profile.avatar, context);
        validateSocials(profile.socials, context);
        validateLinks(profile.links, context);
    }

    return rawProfiles;
}

/**
 * Returns only profiles enabled for public rendering and static pre-rendering.
 */
export function getActiveProfiles(profiles) {
    return profiles.filter((profile) => profile.active !== false);
}

/**
 * Finds an active profile by exact slug, or returns null when inactive or missing.
 */
export function findProfileBySlug(profiles, slug) {
    if (!slug) return null;
    return getActiveProfiles(profiles).find((profile) => profile.slug === slug) ?? null;
}

/**
 * Normalizes a URL pathname to "" (root), "<slug>" (single segment), or null (nested/invalid).
 */
export function normalizePathname(pathname) {
    if (typeof pathname !== 'string') return null;
    const trimmed = pathname.replace(/^\/+|\/+$/g, '');
    if (trimmed === '') return '';
    if (trimmed.includes('/')) return null;
    return trimmed;
}

function toAbsoluteUrl(siteUrl, pathOrUrl) {
    if (typeof pathOrUrl !== 'string' || pathOrUrl.trim() === '') return null;
    if (pathOrUrl.startsWith('https://')) return pathOrUrl;
    const baseUrl = (siteUrl ?? '').replace(/\/+$/, '');
    if (!baseUrl) return pathOrUrl;
    const cleanPath = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
    return `${baseUrl}${cleanPath}`;
}

/**
 * Builds title, description, canonical URL, and OpenGraph metadata for a profile page.
 */
export function buildProfileMeta(profile, site) {
    const siteName = site?.siteName ?? 'Nuvlo';
    const seo = profile.seo ?? {};
    const title = seo.title ?? `${profile.displayName} (${profile.handle}) | ${siteName}`;
    const description = seo.description ?? profile.bio ?? site?.defaultDescription ?? '';
    const canonicalUrl = toAbsoluteUrl(site?.siteUrl, `/${profile.slug}`);
    const ogImage = toAbsoluteUrl(site?.siteUrl, seo.ogImage ?? profile.avatar);

    return {
        title,
        description,
        canonicalUrl,
        ogImage,
        ogType: 'profile',
    };
}

/**
 * Builds metadata for the public directory page ("/").
 */
export function buildDirectoryMeta(site) {
    const siteName = site?.siteName ?? 'Nuvlo';
    return {
        title: siteName,
        description: site?.defaultDescription ?? '',
        canonicalUrl: toAbsoluteUrl(site?.siteUrl, '/'),
        ogImage: null,
        ogType: 'website',
    };
}

/**
 * Builds metadata for the static 404 page.
 */
export function buildNotFoundMeta(site) {
    const siteName = site?.siteName ?? 'Nuvlo';
    return {
        title: `Perfil no encontrado | ${siteName}`,
        description: 'El perfil solicitado no existe o ya no está disponible.',
        canonicalUrl: null,
        ogImage: null,
        ogType: 'website',
        robots: 'noindex',
    };
}
