import { describe, expect, it } from 'vitest';
import { resolveProfileTheme } from '../src/domain/theme.js';

const site = {
    defaultTheme: 'dark',
    defaultAccentColor: '#D61F69',
};

describe('resolveProfileTheme', () => {
    it('resolves dark, light, and auto theme modes with matching color-scheme meta', () => {
        expect(resolveProfileTheme({ theme: 'dark', accentColor: '#D61F69' }, site)).toEqual({
            themeMode: 'dark',
            colorSchemeMeta: 'dark',
            accentColor: '#D61F69',
            accentInk: '#FFFFFF',
        });

        expect(resolveProfileTheme({ theme: 'light', accentColor: '#2563EB' }, site)).toEqual({
            themeMode: 'light',
            colorSchemeMeta: 'light',
            accentColor: '#2563EB',
            accentInk: '#FFFFFF',
        });

        expect(resolveProfileTheme({ theme: 'auto', accentColor: '#2563EB' }, site)).toEqual({
            themeMode: 'auto',
            colorSchemeMeta: 'light dark',
            accentColor: '#2563EB',
            accentInk: '#FFFFFF',
        });
    });

    it('picks dark ink (#14121A) on bright accent colors to satisfy WCAG AA contrast', () => {
        const resolved = resolveProfileTheme({ theme: 'dark', accentColor: '#FDE047' }, site);
        expect(resolved.accentColor).toBe('#FDE047');
        expect(resolved.accentInk).toBe('#14121A');
    });

    it('falls back to site defaults on unknown theme or malformed hex color', () => {
        const resolved = resolveProfileTheme({ theme: 'neon', accentColor: 'not-a-hex' }, site);
        expect(resolved).toEqual({
            themeMode: 'dark',
            colorSchemeMeta: 'dark',
            accentColor: '#D61F69',
            accentInk: '#FFFFFF',
        });
    });
});
