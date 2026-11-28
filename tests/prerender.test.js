import { afterEach, describe, expect, it } from 'vitest';
import { mkdtemp, readFile, rm, access } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { prerenderSite } from '../scripts/prerender.mjs';

const templateHtml = `<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <!--app-head-->
  </head>
  <body>
    <div id="root"><!--app-html--></div>
  </body>
</html>`;

const site = {
    siteName: 'LinkHub',
    siteUrl: 'https://linkhub.example.com',
    defaultDescription: 'Directorio oficial.',
    defaultTheme: 'dark',
    defaultAccentColor: '#D61F69',
};

const profiles = [
    {
        slug: 'luna-velvet',
        displayName: 'Luna Velvet',
        handle: '@lunavelvet',
        bio: 'Bio de Luna.',
        avatar: '/avatars/luna-velvet.webp',
        verified: true,
        active: true,
        theme: 'dark',
        accentColor: '#D61F69',
        seo: {
            title: 'Luna Velvet SEO',
            description: 'Descripción OG de Luna',
            ogImage: '/avatars/luna-velvet.webp',
        },
        socials: [],
        links: [{ id: 'vip', title: 'VIP', url: 'https://fanvue.com/lunavelvet', featured: true }],
    },
    {
        slug: 'hidden-profile',
        displayName: 'Hidden',
        handle: '@hidden',
        bio: 'Oculto.',
        avatar: '/avatars/hidden.webp',
        verified: false,
        active: false,
        socials: [],
        links: [],
    },
];

describe('prerenderSite', () => {
    const tempDirs = [];

    afterEach(async () => {
        for (const dir of tempDirs.splice(0)) {
            await rm(dir, { recursive: true, force: true });
        }
    });

    it('generates index.html, active <slug>/index.html, and 404.html with unique head tags', async () => {
        const distDir = await mkdtemp(join(tmpdir(), 'linkhub-dist-'));
        tempDirs.push(distDir);

        await prerenderSite({
            distDir,
            templateHtml,
            renderApp: async (pathname) => `<main data-path="${pathname}">ok</main>`,
            profiles,
            site,
        });

        const rootHtml = await readFile(join(distDir, 'index.html'), 'utf8');
        expect(rootHtml).toContain('<title>LinkHub</title>');
        expect(rootHtml).toContain('<meta property="og:title" content="LinkHub" />');
        expect(rootHtml).toContain('<main data-path="/">ok</main>');

        const lunaHtml = await readFile(join(distDir, 'luna-velvet', 'index.html'), 'utf8');
        expect(lunaHtml).toContain('data-theme="dark"');
        expect(lunaHtml).toContain('<title>Luna Velvet SEO</title>');
        expect(lunaHtml).toContain('<meta property="og:title" content="Luna Velvet SEO" />');
        expect(lunaHtml).toContain(
            '<meta property="og:description" content="Descripción OG de Luna" />',
        );
        expect(lunaHtml).toContain(
            '<meta property="og:image" content="https://linkhub.example.com/avatars/luna-velvet.webp" />',
        );
        expect(lunaHtml).toContain(
            '<meta property="og:url" content="https://linkhub.example.com/luna-velvet" />',
        );
        expect(lunaHtml).toContain('<meta name="color-scheme" content="dark" />');

        await expect(access(join(distDir, 'hidden-profile', 'index.html'))).rejects.toThrow();

        const notFoundHtml = await readFile(join(distDir, '404.html'), 'utf8');
        expect(notFoundHtml).toContain('<meta name="robots" content="noindex" />');
        expect(notFoundHtml).toContain('<main data-path="/404">ok</main>');
    });

    it('rejects when profiles fail schema validation', async () => {
        const distDir = await mkdtemp(join(tmpdir(), 'linkhub-dist-'));
        tempDirs.push(distDir);

        await expect(
            prerenderSite({
                distDir,
                templateHtml,
                renderApp: async () => '<div></div>',
                profiles: [{ ...profiles[0], slug: 'INVALID SLUG' }],
                site,
            }),
        ).rejects.toThrow(/slug/i);
    });
});
