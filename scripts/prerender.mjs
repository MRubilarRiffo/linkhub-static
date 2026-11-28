import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import {
    buildDirectoryMeta,
    buildNotFoundMeta,
    buildProfileMeta,
    getActiveProfiles,
    validateProfiles,
} from '../src/domain/profiles.js';
import { resolveProfileTheme } from '../src/domain/theme.js';

function escapeHtml(value) {
    return String(value)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;');
}

/**
 * Builds static SEO, color-scheme, and OpenGraph head tags for a route.
 */
export function buildHeadTags(meta, colorSchemeMeta) {
    const tags = [
        `<title>${escapeHtml(meta.title)}</title>`,
        `<meta name="color-scheme" content="${escapeHtml(colorSchemeMeta)}" />`,
        `<meta name="description" content="${escapeHtml(meta.description)}" />`,
        `<meta property="og:title" content="${escapeHtml(meta.title)}" />`,
        `<meta property="og:description" content="${escapeHtml(meta.description)}" />`,
        `<meta property="og:type" content="${escapeHtml(meta.ogType)}" />`,
        `<meta name="twitter:card" content="${meta.ogImage ? 'summary_large_image' : 'summary'}" />`,
        `<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`,
        `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`,
    ];

    if (meta.canonicalUrl) {
        tags.push(`<link rel="canonical" href="${escapeHtml(meta.canonicalUrl)}" />`);
        tags.push(`<meta property="og:url" content="${escapeHtml(meta.canonicalUrl)}" />`);
    }

    if (meta.ogImage) {
        tags.push(`<meta property="og:image" content="${escapeHtml(meta.ogImage)}" />`);
        tags.push(`<meta name="twitter:image" content="${escapeHtml(meta.ogImage)}" />`);
    }

    if (meta.robots) {
        tags.push(`<meta name="robots" content="${escapeHtml(meta.robots)}" />`);
    }

    return tags.join('\n    ');
}

/**
 * Injects theme attribute, head tags, and prerendered HTML into the Vite HTML template.
 */
export function injectHtml(templateHtml, { headTags, appHtml, themeMode }) {
    return templateHtml
        .replace(/<html([^>]*)>/, `<html$1 data-theme="${escapeHtml(themeMode)}">`)
        .replace('<!--app-head-->', headTags)
        .replace('<!--app-html-->', appHtml);
}

async function writeRouteHtml(
    filePath,
    templateHtml,
    { meta, themeMode, colorSchemeMeta, appHtml },
) {
    await mkdir(dirname(filePath), { recursive: true });
    const headTags = buildHeadTags(meta, colorSchemeMeta);
    const html = injectHtml(templateHtml, { headTags, appHtml, themeMode });
    await writeFile(filePath, html, 'utf8');
}

/**
 * Generates static HTML pages for /, each active /<slug>, and 404.html.
 */
export async function prerenderSite({ distDir, templateHtml, renderApp, profiles, site }) {
    const validatedProfiles = validateProfiles(profiles);
    const activeProfiles = getActiveProfiles(validatedProfiles);
    const defaultTheme = resolveProfileTheme(null, site);

    const directoryHtml = await renderApp('/', { profiles: validatedProfiles, site });
    await writeRouteHtml(join(distDir, 'index.html'), templateHtml, {
        meta: buildDirectoryMeta(site),
        themeMode: defaultTheme.themeMode,
        colorSchemeMeta: defaultTheme.colorSchemeMeta,
        appHtml: directoryHtml,
    });

    for (const profile of activeProfiles) {
        const pathname = `/${profile.slug}`;
        const profileTheme = resolveProfileTheme(profile, site);
        const profileHtml = await renderApp(pathname, { profiles: validatedProfiles, site });

        await writeRouteHtml(join(distDir, profile.slug, 'index.html'), templateHtml, {
            meta: buildProfileMeta(profile, site),
            themeMode: profileTheme.themeMode,
            colorSchemeMeta: profileTheme.colorSchemeMeta,
            appHtml: profileHtml,
        });
    }

    const notFoundHtml = await renderApp('/404', { profiles: validatedProfiles, site });
    await writeRouteHtml(join(distDir, '404.html'), templateHtml, {
        meta: buildNotFoundMeta(site),
        themeMode: defaultTheme.themeMode,
        colorSchemeMeta: defaultTheme.colorSchemeMeta,
        appHtml: notFoundHtml,
    });
}

async function runCli() {
    const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
    const distDir = join(rootDir, 'dist');
    const ssrDir = join(rootDir, 'dist-ssr');

    const [templateHtml, profilesRaw, siteRaw] = await Promise.all([
        readFile(join(distDir, 'index.html'), 'utf8'),
        readFile(join(rootDir, 'src', 'data', 'profiles.json'), 'utf8'),
        readFile(join(rootDir, 'src', 'data', 'site.json'), 'utf8'),
    ]);

    const profiles = JSON.parse(profilesRaw);
    const site = JSON.parse(siteRaw);
    const { renderApp } = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href);

    try {
        await prerenderSite({
            distDir,
            templateHtml,
            renderApp,
            profiles,
            site,
        });
    } finally {
        await rm(ssrDir, { recursive: true, force: true });
    }
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
    await runCli();
}
