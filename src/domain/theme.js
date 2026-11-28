const HEX_COLOR_PATTERN = /^#[0-9a-fA-F]{6}$/;
const THEME_TO_COLOR_SCHEME = {
    dark: 'dark',
    light: 'light',
    auto: 'light dark',
};
const DEFAULT_ACCENT_COLOR = '#D61F69';
const LIGHT_INK = '#FFFFFF';
const DARK_INK = '#14121A';

function isValidHexColor(value) {
    return typeof value === 'string' && HEX_COLOR_PATTERN.test(value);
}

function hexToRgb(hex) {
    const clean = hex.slice(1);
    return [
        parseInt(clean.slice(0, 2), 16),
        parseInt(clean.slice(2, 4), 16),
        parseInt(clean.slice(4, 6), 16),
    ];
}

function channelToLinear(channel) {
    const normalized = channel / 255;
    return normalized <= 0.03928 ? normalized / 12.92 : Math.pow((normalized + 0.055) / 1.055, 2.4);
}

function getRelativeLuminance(hex) {
    const [r, g, b] = hexToRgb(hex).map(channelToLinear);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * Calculates the WCAG 2.1 contrast ratio between two #RRGGBB hex colors.
 */
export function getContrastRatio(hexA, hexB) {
    const lumA = getRelativeLuminance(hexA);
    const lumB = getRelativeLuminance(hexB);
    const lighter = Math.max(lumA, lumB);
    const darker = Math.min(lumA, lumB);
    return (lighter + 0.05) / (darker + 0.05);
}

function resolveAccessibleInk(accentColor) {
    const whiteContrast = getContrastRatio(accentColor, LIGHT_INK);
    const darkContrast = getContrastRatio(accentColor, DARK_INK);
    return whiteContrast >= darkContrast ? LIGHT_INK : DARK_INK;
}

function resolveThemeMode(requestedTheme, fallbackTheme) {
    if (requestedTheme && Object.hasOwn(THEME_TO_COLOR_SCHEME, requestedTheme)) {
        return requestedTheme;
    }
    if (fallbackTheme && Object.hasOwn(THEME_TO_COLOR_SCHEME, fallbackTheme)) {
        return fallbackTheme;
    }
    return 'dark';
}

/**
 * Resolves effective theme mode, color-scheme meta value, accent color, and accessible ink.
 */
export function resolveProfileTheme(profile, site) {
    const themeMode = resolveThemeMode(profile?.theme, site?.defaultTheme);
    const fallbackAccent = isValidHexColor(site?.defaultAccentColor)
        ? site.defaultAccentColor.toUpperCase()
        : DEFAULT_ACCENT_COLOR;
    const accentColor = isValidHexColor(profile?.accentColor)
        ? profile.accentColor.toUpperCase()
        : fallbackAccent;

    return {
        themeMode,
        colorSchemeMeta: THEME_TO_COLOR_SCHEME[themeMode],
        accentColor,
        accentInk: resolveAccessibleInk(accentColor),
    };
}
