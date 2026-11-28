import { resolveProfileTheme } from '../../domain/theme.js';
import { ProfileHeader } from '../ProfileHeader/ProfileHeader.jsx';
import { SocialRow } from '../SocialRow/SocialRow.jsx';
import { LinkCard } from '../LinkCard/LinkCard.jsx';
import { ShareButton } from '../ShareButton/ShareButton.jsx';
import styles from './ProfileView.module.css';

/**
 * Mobile-first profile page view for /<slug>.
 */
export function ProfileView({ profile, site }) {
    const { themeMode, accentColor, accentInk } = resolveProfileTheme(profile, site);
    const links = Array.isArray(profile.links) ? profile.links : [];

    return (
        <div
            className={styles.page}
            data-theme={themeMode}
            style={{
                '--profile-accent': accentColor,
                '--profile-accent-ink': accentInk,
            }}
        >
            <div className={styles.spotlight} aria-hidden="true" />

            <div className={styles.shell}>
                <div className={styles.topBar}>
                    <ShareButton
                        title={profile.displayName}
                        text={profile.bio || `${profile.displayName} (${profile.handle})`}
                    />
                </div>

                <main className={styles.main}>
                    <ProfileHeader profile={profile} />
                    <SocialRow socials={profile.socials} />

                    {links.length > 0 ? (
                        <section aria-label="Enlaces principales" className={styles.linksSection}>
                            <ul className={styles.linksList}>
                                {links.map((link) => (
                                    <li key={link.id}>
                                        <LinkCard link={link} />
                                    </li>
                                ))}
                            </ul>
                        </section>
                    ) : null}
                </main>

                <footer className={styles.footer}>
                    <a href="/" className={styles.brandLink}>
                        {site?.siteName ?? 'LinkHub'}
                    </a>
                </footer>
            </div>
        </div>
    );
}
