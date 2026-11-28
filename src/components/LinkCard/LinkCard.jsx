import { PlatformIcon } from '../icons/PlatformIcon.jsx';
import styles from './LinkCard.module.css';

/**
 * Full-width mobile-first link card supporting default and featured variants.
 */
export function LinkCard({ link }) {
    const isExternal = link.url.startsWith('https://');
    const cardClass = link.featured ? `${styles.card} ${styles.featured}` : styles.card;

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
                </span>
                {link.subtitle ? <span className={styles.subtitle}>{link.subtitle}</span> : null}
            </span>

            <span className={styles.trailing} aria-hidden="true">
                <PlatformIcon name="chevron" size={18} />
            </span>
        </a>
    );
}
