import { resolveProfileTheme } from '../../domain/theme.js';
import { Avatar } from '../Avatar/Avatar.jsx';
import { VerifiedBadge } from '../VerifiedBadge/VerifiedBadge.jsx';
import { PlatformIcon } from '../icons/PlatformIcon.jsx';
import styles from './DirectoryView.module.css';

/**
 * Root directory view (/) listing active profiles.
 */
export function DirectoryView({ profiles, site }) {
    const { themeMode, accentColor, accentInk } = resolveProfileTheme(null, site);

    return (
        <div
            className={styles.page}
            data-theme={themeMode}
            style={{
                '--profile-accent': accentColor,
                '--profile-accent-ink': accentInk,
            }}
        >
            <div className={styles.shell}>
                <header className={styles.header}>
                    <h1 className={styles.title}>{site?.siteName ?? 'LinkHub'}</h1>
                    {site?.defaultDescription ? (
                        <p className={styles.description}>{site.defaultDescription}</p>
                    ) : null}
                </header>

                <main className={styles.main}>
                    {profiles.length > 0 ? (
                        <ul className={styles.grid}>
                            {profiles.map((profile) => {
                                const profileTheme = resolveProfileTheme(profile, site);
                                return (
                                    <li key={profile.slug}>
                                        <a
                                            href={`/${profile.slug}`}
                                            className={styles.card}
                                            style={{ '--profile-accent': profileTheme.accentColor }}
                                        >
                                            <Avatar
                                                src={profile.avatar}
                                                alt={`Avatar de ${profile.displayName}`}
                                                size={64}
                                            />
                                            <span className={styles.cardBody}>
                                                <span className={styles.cardNameRow}>
                                                    <span className={styles.cardName}>
                                                        {profile.displayName}
                                                    </span>
                                                    {profile.verified ? <VerifiedBadge /> : null}
                                                </span>
                                                <span className={styles.cardHandle}>
                                                    {profile.handle}
                                                </span>
                                                {profile.bio ? (
                                                    <span className={styles.cardBio}>
                                                        {profile.bio}
                                                    </span>
                                                ) : null}
                                            </span>
                                            <span className={styles.chevron} aria-hidden="true">
                                                <PlatformIcon name="chevron" size={18} />
                                            </span>
                                        </a>
                                    </li>
                                );
                            })}
                        </ul>
                    ) : (
                        <p className={styles.empty}>No hay perfiles activos publicados todavía.</p>
                    )}
                </main>
            </div>
        </div>
    );
}
