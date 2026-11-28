import styles from './Avatar.module.css';

/**
 * Circular WebP avatar with explicit dimensions to prevent layout shift.
 */
export function Avatar({ src, alt, size = 104, priority = false }) {
    return (
        <div className={styles.frame} style={{ width: `${size}px`, height: `${size}px` }}>
            <img
                src={src}
                alt={alt}
                width={size}
                height={size}
                decoding="async"
                fetchPriority={priority ? 'high' : undefined}
                className={styles.image}
            />
        </div>
    );
}
