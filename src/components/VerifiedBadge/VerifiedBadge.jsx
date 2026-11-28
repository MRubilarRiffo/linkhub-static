import { PlatformIcon } from '../icons/PlatformIcon.jsx';
import styles from './VerifiedBadge.module.css';

/**
 * Accessible verification badge rendered in the profile's accent color.
 */
export function VerifiedBadge() {
    return (
        <span
            className={styles.badge}
            role="img"
            aria-label="Perfil verificado"
            title="Perfil verificado"
        >
            <PlatformIcon name="verified" size={18} />
        </span>
    );
}
