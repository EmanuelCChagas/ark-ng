import { $dt, $t, definePreset as styledDefinePreset, palette, Theme, updatePreset as styledUpdatePreset, updatePrimaryPalette, updateSurfacePalette, usePreset as styledUsePreset } from 'ark-ng/styled';
import AuraPreset from './aura-preset';
import type { ArkThemeConfig, ThemeType } from './arkng.types';

/**
 * Default `ark-ng/styled` theme options for ArkNG (`--ark-*` CSS custom properties).
 */
export const DEFAULT_ARK_THEME_OPTIONS = {
    prefix: 'ark'
} as const;

if (Theme?.defaults?.options) {
    Theme.defaults.options.prefix = DEFAULT_ARK_THEME_OPTIONS.prefix;
}
if (Theme?.defaults?.variable) {
    Theme.defaults.variable.prefix = DEFAULT_ARK_THEME_OPTIONS.prefix;
}

/**
 * Built-in ArkNG visual design system (Aura-based design tokens).
 * Applied automatically by default with zero configuration.
 */
export const ArkTheme = AuraPreset;

/**
 * Merges a base preset (such as `ArkTheme`) with one or more partial design-token override objects.
 */
export const definePreset: <T extends Record<string, any> = Record<string, any>>(...presets: Record<string, any>[]) => T = styledDefinePreset as any;

/**
 * Merges design-token overrides into the currently active preset at runtime.
 */
export const updatePreset: <T extends Record<string, any> = Record<string, any>>(...presets: Record<string, any>[]) => T = styledUpdatePreset as any;

/**
 * Replaces the currently active preset at runtime.
 */
export const usePreset: <T extends Record<string, any> = Record<string, any>>(...presets: Record<string, any>[]) => T = styledUsePreset as any;

/**
 * Resolves a consumer's `theme` configuration into the internal `ark-ng/styled` theme shape,
 * defaulting to `ArkTheme` with `options.prefix = 'ark'` and merging inline `primitive`, `semantic`,
 * `components`, and `extend` token overrides onto the base preset via `definePreset`.
 */
export function resolveArkTheme(themeInput: ThemeType): any {
    if (themeInput === 'none' || themeInput === false) {
        return 'none';
    }

    if (themeInput === undefined || themeInput === true) {
        return {
            preset: ArkTheme,
            options: { ...DEFAULT_ARK_THEME_OPTIONS }
        };
    }

    if (typeof themeInput === 'object' && themeInput !== null) {
        const { preset, primitive, semantic, components, extend, options, ...rest } = themeInput as ArkThemeConfig & Record<string, any>;
        const basePreset = preset ?? ArkTheme;

        const overrides: Record<string, any> = {};
        if (primitive !== undefined) overrides['primitive'] = primitive;
        if (semantic !== undefined) overrides['semantic'] = semantic;
        if (components !== undefined) overrides['components'] = components;
        if (extend !== undefined) overrides['extend'] = extend;

        const mergedPreset = Object.keys(overrides).length > 0 ? definePreset(basePreset, overrides) : basePreset;
        const resolvedOptions = {
            ...DEFAULT_ARK_THEME_OPTIONS,
            ...(options ?? {})
        };

        return {
            ...rest,
            preset: mergedPreset,
            options: resolvedOptions
        };
    }

    return themeInput;
}

export { $dt, $t, palette, updatePrimaryPalette, updateSurfacePalette };
