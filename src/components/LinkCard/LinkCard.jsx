import { PlatformIcon } from '../icons/PlatformIcon.jsx';
import styles from './LinkCard.module.css';

/**
 * Full-width mobile-first link card supporting default, featured, and ageRestricted variants.
 */
export function LinkCard({ link }) {
    const isExternal = link.url.startsWith('https://');
    const isRestricted = link.ageRestricted === true;
    const showRestrictedBadge =
        isRestricted && link.badge?.trim().toLowerCase() !== 'vip';
    const cardClass = [
        styles.card,
        link.featured && styles.featured,
        isRestricted && styles.restricted,
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <a
            href={link.url}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
            className={cardClass}
        >
            <span className={styles.iconBox} aria-hidden="true">
                <PlatformIcon name={link.icon ?? 'web'} size={20} />
            </span>

            <span className={styles.content}>
                <span className={styles.titleRow}>
                    <span className={styles.title}>{link.title}</span>
                    {link.badge ? <span className={styles.badge}>{link.badge}</span> : null}
                    {showRestrictedBadge ? (
                        <span className={styles.restrictedBadge}>VIP</span>
                    ) : null}
                </span>
                {link.subtitle ? <span className={styles.subtitle}>{link.subtitle}</span> : null}
            </span>

            <span className={styles.trailing} aria-hidden="true">
                <PlatformIcon name={isRestricted ? 'lock' : 'chevron'} size={18} />
            </span>
        </a>
    );
}
