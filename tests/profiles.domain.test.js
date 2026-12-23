import { describe, expect, it } from 'vitest';
import {
    validateProfiles,
    getActiveProfiles,
    findProfileBySlug,
    normalizePathname,
    buildProfileMeta,
    buildDirectoryMeta,
    buildNotFoundMeta,
} from '../src/domain/profiles.js';

const validProfile = {
    slug: 'luna-velvet',
    displayName: 'Luna Velvet',
    handle: '@lunavelvet',
    bio: 'Modelo digital editorial.',
    avatar: '/avatars/luna-velvet.webp',
    verified: true,
    active: true,
    theme: 'dark',
    accentColor: '#D61F69',
    seo: {
        title: 'Luna Velvet | LinkHub',
        description: 'Enlaces oficiales de Luna Velvet.',
        ogImage: '/avatars/luna-velvet.webp',
    },
    socials: [
        { platform: 'instagram', label: 'Instagram', url: 'https://instagram.com/lunavelvet' },
    ],
    links: [{ id: 'vip', title: 'Club VIP', url: 'https://fanvue.com/lunavelvet', featured: true }],
};

const site = {
    siteName: 'LinkHub',
    siteUrl: 'https://linkhub.example.com/',
    defaultDescription: 'Explora perfiles oficiales.',
    defaultTheme: 'dark',
    defaultAccentColor: '#D61F69',
};

describe('validateProfiles', () => {
    it('accepts valid profiles array', () => {
        const result = validateProfiles([validProfile]);
        expect(result).toHaveLength(1);
        expect(result[0].slug).toBe('luna-velvet');
    });

    it('throws when input is not an array', () => {
        expect(() => validateProfiles({})).toThrow(/array/i);
    });

    it('throws on invalid or duplicate slug', () => {
        expect(() => validateProfiles([{ ...validProfile, slug: 'Luna_Velvet!' }])).toThrow(
            /slug/i,
        );

        expect(() => validateProfiles([validProfile, { ...validProfile }])).toThrow(/duplicad/i);
    });

    it('throws when avatar is missing, not webp, or not root-relative', () => {
        expect(() => validateProfiles([{ ...validProfile, avatar: '/avatars/luna.png' }])).toThrow(
            /webp/i,
        );

        expect(() => validateProfiles([{ ...validProfile, avatar: 'avatars/luna.webp' }])).toThrow(
            /avatar/i,
        );
    });

    it('throws on unsafe link or social URLs', () => {
        expect(() =>
            validateProfiles([
                {
                    ...validProfile,
                    links: [{ id: 'bad', title: 'Bad', url: 'javascript:alert(1)' }],
                },
            ]),
        ).toThrow(/url/i);

        expect(() =>
            validateProfiles([
                {
                    ...validProfile,
                    socials: [{ platform: 'web', label: 'Web', url: 'http://insecure.test' }],
                },
            ]),
        ).toThrow(/url/i);
    });

    it('allows mailto: URLs in links and socials', () => {
        const result = validateProfiles([
            {
                ...validProfile,
                links: [{ id: 'contact', title: 'Email', url: 'mailto:hola@example.com' }],
            },
        ]);
        expect(result[0].links[0].url).toBe('mailto:hola@example.com');
    });

    it('accepts boolean or omitted ageRestricted on links', () => {
        const result = validateProfiles([
            {
                ...validProfile,
                links: [
                    { id: 'vip', title: 'VIP', url: 'https://fanvue.com/luna', ageRestricted: true },
                    { id: 'sf', title: 'Safe', url: 'https://example.com', ageRestricted: false },
                    { id: 'def', title: 'Default', url: 'https://example.com/def' },
                ],
            },
        ]);
        expect(result[0].links.map((l) => l.ageRestricted)).toEqual([true, false, undefined]);
    });

    it('throws when ageRestricted is not a boolean', () => {
        for (const invalidValue of ['yes', 1, null]) {
            expect(() =>
                validateProfiles([
                    {
                        ...validProfile,
                        links: [
                            {
                                id: 'bad',
                                title: 'Bad',
                                url: 'https://example.com',
                                ageRestricted: invalidValue,
                            },
                        ],
                    },
                ]),
            ).toThrow(/ageRestricted/i);
        }
    });
});

describe('getActiveProfiles & findProfileBySlug', () => {
    const inactiveProfile = { ...validProfile, slug: 'hidden-one', active: false };

    it('filters out inactive profiles', () => {
        const active = getActiveProfiles([validProfile, inactiveProfile]);
        expect(active.map((p) => p.slug)).toEqual(['luna-velvet']);
    });

    it('finds active profile by slug and returns null for inactive or missing', () => {
        const list = [validProfile, inactiveProfile];
        expect(findProfileBySlug(list, 'luna-velvet')?.displayName).toBe('Luna Velvet');
        expect(findProfileBySlug(list, 'hidden-one')).toBeNull();
        expect(findProfileBySlug(list, 'missing')).toBeNull();
    });
});

describe('normalizePathname', () => {
    it('returns empty string for root and single slug for profile path', () => {
        expect(normalizePathname('/')).toBe('');
        expect(normalizePathname('')).toBe('');
        expect(normalizePathname('/luna-velvet')).toBe('luna-velvet');
        expect(normalizePathname('/luna-velvet/')).toBe('luna-velvet');
    });

    it('returns null for nested paths', () => {
        expect(normalizePathname('/luna-velvet/extra')).toBeNull();
    });
});

describe('SEO metadata builders', () => {
    it('builds profile metadata with absolute URLs and seo overrides', () => {
        const meta = buildProfileMeta(validProfile, site);
        expect(meta).toEqual({
            title: 'Luna Velvet | LinkHub',
            description: 'Enlaces oficiales de Luna Velvet.',
            canonicalUrl: 'https://linkhub.example.com/luna-velvet',
            ogImage: 'https://linkhub.example.com/avatars/luna-velvet.webp',
            ogType: 'profile',
        });
    });

    it('builds fallback profile metadata when seo object is omitted', () => {
        const { seo: _omit, ...withoutSeo } = validProfile;
        const meta = buildProfileMeta(withoutSeo, site);
        expect(meta.title).toBe('Luna Velvet (@lunavelvet) | LinkHub');
        expect(meta.description).toBe('Modelo digital editorial.');
        expect(meta.ogImage).toBe('https://linkhub.example.com/avatars/luna-velvet.webp');
    });

    it('builds directory and 404 metadata', () => {
        expect(buildDirectoryMeta(site)).toEqual({
            title: 'LinkHub',
            description: 'Explora perfiles oficiales.',
            canonicalUrl: 'https://linkhub.example.com/',
            ogImage: null,
            ogType: 'website',
        });

        expect(buildNotFoundMeta(site)).toEqual({
            title: 'Perfil no encontrado | LinkHub',
            description: 'El perfil solicitado no existe o ya no está disponible.',
            canonicalUrl: null,
            ogImage: null,
            ogType: 'website',
            robots: 'noindex',
        });
    });
});
