import {
    $dt,
    $t,
    ArkTheme,
    clearRegisteredArkTheme,
    DEFAULT_ARK_THEME_OPTIONS,
    defineArkTheme,
    definePreset,
    getRegisteredArkTheme,
    isArkThemeDefinition,
    palette,
    setRegisteredArkTheme,
    updatePreset,
    updatePrimaryPalette,
    updateSurfacePalette,
    usePreset
} from 'ark-ng/config';
import type { ArkThemeConfig, ArkThemeDefinition } from 'ark-ng/config';

/**
 * Defines and registers the consuming project's global ArkNG theme from its `theme.ts` file.
 * Importing `ark-ng/theme` also augments `ark-ng/config` at compile time so `provideArkNG()`
 * and `provideArkNG({ ripple: true })` automatically use this theme without passing `theme:`.
 */
export function registerArkTheme(config: ArkThemeConfig = {}): ArkThemeDefinition {
    const theme = defineArkTheme(config);
    setRegisteredArkTheme(theme);
    return theme;
}

export default registerArkTheme;

export { $dt, $t, ArkTheme, clearRegisteredArkTheme, DEFAULT_ARK_THEME_OPTIONS, defineArkTheme, definePreset, getRegisteredArkTheme, isArkThemeDefinition, palette, updatePreset, updatePrimaryPalette, updateSurfacePalette, usePreset };
export type { ArkThemeConfig, ArkThemeDefinition };
