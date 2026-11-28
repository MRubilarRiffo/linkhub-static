import { useEffect, useRef, useState } from 'react';
import { PlatformIcon } from '../icons/PlatformIcon.jsx';
import styles from './ShareButton.module.css';

/**
 * Shares the current profile using the Web Share API with clipboard fallback.
 */
export function ShareButton({ title, text, url }) {
    const [copied, setCopied] = useState(false);
    const timerRef = useRef(null);

    useEffect(() => {
        return () => {
            if (timerRef.current !== null) {
                clearTimeout(timerRef.current);
            }
        };
    }, []);

    function announceCopied() {
        setCopied(true);
        if (timerRef.current !== null) {
            clearTimeout(timerRef.current);
        }
        timerRef.current = setTimeout(() => {
            setCopied(false);
            timerRef.current = null;
        }, 2200);
    }

    async function handleShare() {
        const shareUrl = url ?? (typeof window !== 'undefined' ? window.location.href : '');

        if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
            try {
                await navigator.share({ title, text, url: shareUrl });
                return;
            } catch (error) {
                if (error?.name === 'AbortError') {
                    return;
                }
            }
        }

        if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
            try {
                await navigator.clipboard.writeText(shareUrl);
                announceCopied();
            } catch {
                // Clipboard permission denied in restricted WebView context.
            }
        }
    }

    return (
        <div className={styles.wrapper}>
            {copied ? (
                <span role="status" aria-live="polite" className={styles.feedback}>
                    Enlace copiado
                </span>
            ) : null}

            <button
                type="button"
                onClick={handleShare}
                aria-label="Compartir perfil"
                className={styles.button}
            >
                <PlatformIcon name={copied ? 'check' : 'share'} size={18} />
            </button>
        </div>
    );
}
