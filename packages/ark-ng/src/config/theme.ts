import { $dt, $t, definePreset as styledDefinePreset, palette, Theme, updatePreset as styledUpdatePreset, updatePrimaryPalette, updateSurfacePalette, usePreset as styledUsePreset } from 'ark-ng/styled';
import AuraPreset from './aura-preset';
import type { ArkThemeConfig, ArkThemeDefinition, ThemeType } from './arkng.types';

/**
 * Unique brand symbol identifying valid theme definitions created via
 * `defineArkTheme(...)` or `registerArkTheme(...)`.
 */
export const ARK_THEME_BRAND: unique symbol = Symbol.for('ark-ng.theme');

const ARK_REGISTERED_THEME_KEY = Symbol.for('ark-ng.registered-theme');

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
 */
export const ArkTheme = AuraPreset;

/**
 * Creates a branded ArkNG theme definition to be exported from a theme file
 * and passed explicitly to `provideArkNG({ theme })`.
 */
export function defineArkTheme(config: ArkThemeConfig = {}): ArkThemeDefinition {
    return Object.freeze({
        [ARK_THEME_BRAND]: true as const,
        config
    });
}

/**
 * Runtime type guard for branded `ArkThemeDefinition` instances created by
 * `defineArkTheme(...)` or `registerArkTheme(...)`.
 */
export function isArkThemeDefinition(value: unknown): value is ArkThemeDefinition {
    return typeof value === 'object' && value !== null && (value as any)[ARK_THEME_BRAND] === true;
}

/**
 * Stores the application-wide theme definition registered by the project's `theme.ts` file.
 */
export function setRegisteredArkTheme(theme: ArkThemeDefinition | undefined): void {
    (globalThis as any)[ARK_REGISTERED_THEME_KEY] = theme;
}

/**
 * Returns the application-wide theme definition registered by `registerArkTheme(...)`, if any.
 */
export function getRegisteredArkTheme(): ArkThemeDefinition | undefined {
    return (globalThis as any)[ARK_REGISTERED_THEME_KEY];
}

/**
 * Clears the globally registered theme definition (primarily for unit tests).
 */
export function clearRegisteredArkTheme(): void {
    delete (globalThis as any)[ARK_REGISTERED_THEME_KEY];
}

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
 * defaulting to `ArkTheme` with `options.prefix = 'ark'` and merging `primitive`, `semantic`,
 * `components`, and `extend` token overrides onto the base preset via `definePreset`.
 */
export function resolveArkTheme(themeInput: ThemeType | undefined): any {
    if (themeInput === 'none') {
        return 'none';
    }

    if (themeInput === 'default' || themeInput === undefined) {
        return {
            preset: ArkTheme,
            options: { ...DEFAULT_ARK_THEME_OPTIONS }
        };
    }

    if (isArkThemeDefinition(themeInput)) {
        const { preset, primitive, semantic, components, extend, options, ...rest } = (themeInput.config || {}) as ArkThemeConfig & Record<string, any>;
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

    throw new Error(
        "[ArkNG] Invalid 'theme' passed to provideArkNG(): raw inline theme objects are not allowed. Define your theme in a theme.ts file using registerArkTheme(...) from 'ark-ng/theme' or defineArkTheme(...) from 'ark-ng/config', or pass theme: 'default'."
    );
}

export { $dt, $t, palette, updatePrimaryPalette, updateSurfacePalette };
