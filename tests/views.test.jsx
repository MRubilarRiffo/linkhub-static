import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ProfileView } from '../src/components/ProfileView/ProfileView.jsx';
import { DirectoryView } from '../src/components/DirectoryView/DirectoryView.jsx';
import { NotFoundView } from '../src/components/NotFoundView/NotFoundView.jsx';
import { LinkCard } from '../src/components/LinkCard/LinkCard.jsx';

const site = {
    siteName: 'LinkHub',
    siteUrl: 'https://linkhub.example.com',
    defaultTheme: 'dark',
    defaultAccentColor: '#D61F69',
};

const sampleProfile = {
    slug: 'luna-velvet',
    displayName: 'Luna Velvet',
    handle: '@lunavelvet',
    bio: 'Modelo digital editorial.',
    avatar: '/avatars/luna-velvet.webp',
    verified: true,
    active: true,
    theme: 'dark',
    accentColor: '#D61F69',
    socials: [
        {
            platform: 'instagram',
            label: 'Instagram de Luna Velvet',
            url: 'https://instagram.com/lunavelvet',
        },
    ],
    links: [
        {
            id: 'vip',
            title: 'Contenido VIP',
            subtitle: 'Acceso directo',
            url: 'https://fanvue.com/lunavelvet',
            icon: 'star',
            featured: true,
            badge: 'Nuevo',
        },
        {
            id: 'mail',
            title: 'Contacto',
            url: 'mailto:hola@example.com',
            icon: 'mail',
            featured: false,
        },
    ],
};

describe('ProfileView', () => {
    it('renders single h1, verified indicator, bio, socials, and safe external links', () => {
        render(<ProfileView profile={sampleProfile} site={site} />);

        expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Luna Velvet');
        expect(screen.getByLabelText('Perfil verificado')).toBeInTheDocument();
        expect(screen.getByText('Modelo digital editorial.')).toBeInTheDocument();

        const socialLink = screen.getByRole('link', { name: 'Instagram de Luna Velvet' });
        expect(socialLink).toHaveAttribute('href', 'https://instagram.com/lunavelvet');
        expect(socialLink).toHaveAttribute('rel', 'noopener noreferrer');

        const vipLink = screen.getByRole('link', { name: /Contenido VIP/i });
        expect(vipLink).toHaveAttribute('href', 'https://fanvue.com/lunavelvet');
        expect(vipLink).toHaveAttribute('target', '_blank');
        expect(vipLink).toHaveAttribute('rel', 'noopener noreferrer');

        const mailLink = screen.getByRole('link', { name: /Contacto/i });
        expect(mailLink).toHaveAttribute('href', 'mailto:hola@example.com');
        expect(mailLink).not.toHaveAttribute('target');
    });

    it('marks the profile avatar as LCP priority without lazy loading', () => {
        render(<ProfileView profile={sampleProfile} site={site} />);
        const avatar = screen.getByRole('img', { name: /Luna Velvet/i });
        expect(avatar).toHaveAttribute('fetchpriority', 'high');
        expect(avatar).not.toHaveAttribute('loading', 'lazy');
        expect(avatar).toHaveAttribute('width');
        expect(avatar).toHaveAttribute('height');
    });

    it('renders distinct icon paths for every supported social platform without falling back to web', () => {
        const platforms = [
            'instagram',
            'facebook',
            'tiktok',
            'x',
            'threads',
            'telegram',
            'youtube',
            'fanvue',
            'onlyfans',
            'mail',
        ];

        const profileWithAllSocials = {
            ...sampleProfile,
            socials: [
                ...platforms.map((platform) => ({
                    platform,
                    label: `Social ${platform}`,
                    url:
                        platform === 'mail'
                            ? 'mailto:hola@example.com'
                            : `https://${platform}.example.com`,
                })),
                {
                    platform: 'web',
                    label: 'Social web',
                    url: 'https://lunavelvet.example.com',
                },
            ],
        };

        render(<ProfileView profile={profileWithAllSocials} site={site} />);

        const webSvg = screen
            .getByRole('link', { name: 'Social web' })
            .querySelector('svg')?.innerHTML;
        expect(webSvg).toBeTruthy();

        for (const platform of platforms) {
            const link = screen.getByRole('link', { name: `Social ${platform}` });
            const iconSvg = link.querySelector('svg')?.innerHTML;
            expect(iconSvg).toBeTruthy();
            expect(iconSvg).not.toBe(webSvg);
        }
    });
});

describe('DirectoryView', () => {
    it('lists active profiles with links pointing to /<slug>', () => {
        render(<DirectoryView profiles={[sampleProfile]} site={site} />);
        expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('LinkHub');

        const cardLink = screen.getByRole('link', { name: /Luna Velvet/i });
        expect(cardLink).toHaveAttribute('href', '/luna-velvet');
    });
});

describe('NotFoundView', () => {
    it('renders a clear 404 heading and a link back to /', () => {
        render(<NotFoundView site={site} />);
        expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();

        const homeLink = screen.getByRole('link', { name: /volver|inicio/i });
        expect(homeLink).toHaveAttribute('href', '/');
    });
});

describe('LinkCard ageRestricted variant', () => {
    const getTrailingSvg = (linkEl) => {
        const svgs = linkEl.querySelectorAll('svg');
        return svgs[svgs.length - 1]?.innerHTML;
    };

    it('renders a VIP badge and lock icon distinct from chevron for ageRestricted links', () => {
        const { rerender } = render(
            <LinkCard
                link={{
                    id: 'normal',
                    title: 'Galería abierta',
                    url: 'https://example.com/galeria',
                    icon: 'web',
                }}
            />,
        );
        const normalLink = screen.getByRole('link', { name: /Galería abierta/i });
        const chevronSvg = getTrailingSvg(normalLink);
        expect(chevronSvg).toBeTruthy();
        expect(screen.queryByText(/^VIP$/i)).not.toBeInTheDocument();

        rerender(
            <LinkCard
                link={{
                    id: 'restricted',
                    title: 'Acceso privado',
                    url: 'https://example.com/privado',
                    icon: 'star',
                    ageRestricted: true,
                }}
            />,
        );
        const restrictedLink = screen.getByRole('link', { name: /Acceso privado/i });
        const lockSvg = getTrailingSvg(restrictedLink);
        expect(lockSvg).toBeTruthy();
        expect(lockSvg).not.toBe(chevronSvg);
        expect(screen.getByText('VIP')).toBeInTheDocument();
        expect(restrictedLink).toHaveAttribute('target', '_blank');
        expect(restrictedLink).toHaveAttribute('rel', 'noopener noreferrer');
    });

    it('keeps custom badge alongside VIP and lock icon when featured and ageRestricted', () => {
        render(
            <LinkCard
                link={{
                    id: 'normal-ref',
                    title: 'Enlace base',
                    url: 'https://example.com/base',
                    icon: 'web',
                }}
            />,
        );
        const chevronSvg = getTrailingSvg(screen.getByRole('link', { name: /Enlace base/i }));

        render(
            <LinkCard
                link={{
                    id: 'featured-restricted',
                    title: 'Canal exclusivo',
                    url: 'https://example.com/canal',
                    icon: 'fanvue',
                    featured: true,
                    badge: 'Oficial',
                    ageRestricted: true,
                }}
            />,
        );

        const featuredLink = screen.getByRole('link', { name: /Canal exclusivo/i });
        expect(screen.getByText('Oficial')).toBeInTheDocument();
        expect(screen.getByText('VIP')).toBeInTheDocument();
        const lockSvg = getTrailingSvg(featuredLink);
        expect(lockSvg).toBeTruthy();
        expect(lockSvg).not.toBe(chevronSvg);
    });

    it('does not duplicate the VIP badge when custom badge is already VIP (case-insensitive)', () => {
        const { rerender } = render(
            <LinkCard
                link={{
                    id: 'dup-upper',
                    title: 'Sala privada',
                    url: 'https://example.com/sala',
                    badge: 'VIP',
                    ageRestricted: true,
                }}
            />,
        );
        expect(screen.getAllByText(/^vip$/i)).toHaveLength(1);

        rerender(
            <LinkCard
                link={{
                    id: 'dup-lower',
                    title: 'Sala privada',
                    url: 'https://example.com/sala',
                    badge: ' vip ',
                    ageRestricted: true,
                }}
            />,
        );
        expect(screen.getAllByText(/^vip$/i)).toHaveLength(1);
    });
});
