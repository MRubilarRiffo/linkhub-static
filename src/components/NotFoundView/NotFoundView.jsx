import { resolveProfileTheme } from '../../domain/theme.js';
import styles from './NotFoundView.module.css';

/**
 * Static 404 fallback page with a direct link back to /.
 */
export function NotFoundView({ site }) {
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
            <main className={styles.main}>
                <p className={styles.code}>404</p>
                <h1 className={styles.title}>Perfil no encontrado</h1>
                <p className={styles.description}>
                    El enlace que abriste no corresponde a ningún perfil activo.
                </p>
                <a href="/" className={styles.backLink}>
                    Volver al inicio
                </a>
            </main>
        </div>
    );
}
