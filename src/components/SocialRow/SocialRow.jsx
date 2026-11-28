import { PlatformIcon } from '../icons/PlatformIcon.jsx';
import styles from './SocialRow.module.css';

/**
 * Horizontal row of compact circular social links with 44x44px touch targets.
 */
export function SocialRow({ socials }) {
    if (!Array.isArray(socials) || socials.length === 0) {
        return null;
    }

    return (
        <nav aria-label="Redes sociales" className={styles.nav}>
            <ul className={styles.list}>
                {socials.map((social) => {
                    const isExternal = social.url.startsWith('https://');
                    return (
                        <li key={`${social.platform}-${social.url}`}>
                            <a
                                href={social.url}
                                aria-label={social.label}
                                target={isExternal ? '_blank' : undefined}
                                rel={isExternal ? 'noopener noreferrer' : undefined}
                                className={styles.link}
                            >
                                <PlatformIcon name={social.platform} size={20} />
                            </a>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}
