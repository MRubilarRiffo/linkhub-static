import {
    buildDirectoryMeta,
    buildNotFoundMeta,
    buildProfileMeta,
    findProfileBySlug,
    getActiveProfiles,
    normalizePathname,
    validateProfiles,
} from './domain/profiles.js';
import { resolveProfileTheme } from './domain/theme.js';
import { DirectoryView } from './components/DirectoryView/DirectoryView.jsx';
import { NotFoundView } from './components/NotFoundView/NotFoundView.jsx';
import { ProfileView } from './components/ProfileView/ProfileView.jsx';

/**
 * Resolves route view kind, profile, metadata, and theme for a static pathname.
 */
export function resolveRoute(pathname, rawProfiles, site) {
    const validated = validateProfiles(rawProfiles);
    const activeProfiles = getActiveProfiles(validated);
    const segment = normalizePathname(pathname);

    if (segment === '') {
        return {
            kind: 'directory',
            profiles: activeProfiles,
            meta: buildDirectoryMeta(site),
            theme: resolveProfileTheme(null, site),
        };
    }

    if (segment !== null && segment !== '404') {
        const profile = findProfileBySlug(activeProfiles, segment);
        if (profile) {
            return {
                kind: 'profile',
                profile,
                meta: buildProfileMeta(profile, site),
                theme: resolveProfileTheme(profile, site),
            };
        }
    }

    return {
        kind: 'not-found',
        meta: buildNotFoundMeta(site),
        theme: resolveProfileTheme(null, site),
    };
}

/**
 * Root application component rendered identically on client and during static prerender.
 */
export function App({ pathname, profiles, site }) {
    const route = resolveRoute(pathname, profiles, site);

    if (route.kind === 'directory') {
        return <DirectoryView profiles={route.profiles} site={site} />;
    }

    if (route.kind === 'profile') {
        return <ProfileView profile={route.profile} site={site} />;
    }

    return <NotFoundView site={site} />;
}
