import { Avatar } from '../Avatar/Avatar.jsx';
import { VerifiedBadge } from '../VerifiedBadge/VerifiedBadge.jsx';
import styles from './ProfileHeader.module.css';

/**
 * Profile hero header featuring the LCP avatar, name, handle, and bio.
 */
export function ProfileHeader({ profile }) {
    return (
        <header className={styles.header}>
            <Avatar
                src={profile.avatar}
                alt={`Avatar de ${profile.displayName}`}
                size={104}
                priority={true}
            />

            <h1 className={styles.nameRow}>
                <span>{profile.displayName}</span>
                {profile.verified ? <VerifiedBadge /> : null}
            </h1>

            <p className={styles.handle}>{profile.handle}</p>

            {profile.bio ? <p className={styles.bio}>{profile.bio}</p> : null}
        </header>
    );
}
