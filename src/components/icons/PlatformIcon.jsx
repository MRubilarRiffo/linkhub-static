const ICON_PATHS = {
    instagram: (
        <>
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </>
    ),
    facebook: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
    tiktok: <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />,
    x: <path d="M4 4l16 16M20 4L4 20" />,
    threads: (
        <>
            <path d="M19 12a7 7 0 1 0-2.5 5.4" />
            <path d="M15.5 11.5c0-2-1.3-3-3.3-3-1.8 0-3 1.1-3 2.7 0 1.6 1.2 2.6 3 2.6 1.5 0 2.8-.7 3.3-2.3v1.8c0 1.2.7 2 1.8 2 1.2 0 1.7-1.1 1.7-3.3" />
        </>
    ),
    telegram: <path d="M21 5L2 12.5l7 2.2M21 5l-2.5 14L9 14.7M21 5l-12 9.7v4.3l3.3-3.2" />,
    youtube: (
        <>
            <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
            <polygon points="10,9.5 15.5,12 10,14.5" fill="currentColor" stroke="none" />
        </>
    ),
    fanvue: (
        <path d="M12 20.5s-7.5-4.7-7.5-10.2A4.3 4.3 0 0 1 12 7.5a4.3 4.3 0 0 1 7.5 2.8c0 5.5-7.5 10.2-7.5 10.2z" />
    ),
    onlyfans: (
        <>
            <circle cx="12" cy="12" r="8.5" />
            <circle cx="12" cy="12" r="3.2" />
        </>
    ),
    web: (
        <>
            <circle cx="12" cy="12" r="9" />
            <path d="M3.6 9h16.8M3.6 15h16.8M12 3a13.5 13.5 0 0 1 0 18M12 3a13.5 13.5 0 0 0 0 18" />
        </>
    ),
    mail: (
        <>
            <rect x="3" y="5" width="18" height="14" rx="2.5" />
            <path d="M4 7l8 6 8-6" />
        </>
    ),
    star: (
        <polygon points="12,3.5 14.7,9 20.8,9.8 16.3,14 17.5,20 12,17 6.5,20 7.7,14 3.2,9.8 9.3,9" />
    ),
    play: (
        <>
            <circle cx="12" cy="12" r="9" />
            <polygon points="10,8.5 16,12 10,15.5" fill="currentColor" stroke="none" />
        </>
    ),
    share: (
        <>
            <path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7" />
            <path d="M12 15V4M8 8l4-4 4 4" />
        </>
    ),
    check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
    verified: (
        <path
            d="M12 2.5l2.4 1.8 3-.2 1.2 2.8 2.6 1.5-.6 3 1.4 2.7-2 2.2.2 3-2.9.9-1.8 2.4-2.8-1-2.8 1-1.8-2.4-2.9-.9.2-3-2-2.2 1.4-2.7-.6-3 2.6-1.5 1.2-2.8 3 .2L12 2.5zm-1.2 12.4l5.2-5.2-1.4-1.4-3.8 3.8-1.8-1.8-1.4 1.4 3.2 3.2z"
            fill="currentColor"
            stroke="none"
        />
    ),
    chevron: <path d="M9 6l6 6-6 6" />,
    lock: (
        <>
            <rect x="5" y="11" width="14" height="10" rx="2" />
            <path d="M8 11V7a4 4 0 0 1 8 0v4" />
        </>
    ),
};

/**
 * Renders a curated inline SVG icon by platform or UI symbol name.
 */
export function PlatformIcon({ name, size = 20, className }) {
    const key = typeof name === 'string' ? name.toLowerCase() : 'web';
    const shape = ICON_PATHS[key] ?? ICON_PATHS.web;

    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className={className}
        >
            {shape}
        </svg>
    );
}
