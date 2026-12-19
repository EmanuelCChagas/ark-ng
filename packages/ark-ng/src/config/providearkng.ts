import { EnvironmentProviders, inject, InjectionToken, makeEnvironmentProviders, provideAppInitializer } from '@angular/core';
import { ArkNG } from './arkng';
import type { ArkNGConfigType, ProvideArkNGArgs } from './arkng.types';
import { getRegisteredArkTheme } from './theme';

export const ARK_NG_CONFIG = new InjectionToken<ArkNGConfigType>('ARK_NG_CONFIG');

export function provideArkNG(...features: ProvideArkNGArgs): EnvironmentProviders {
    const configList = ((features as ArkNGConfigType[]) || []).filter(Boolean);

    const providers = configList.map((feature) => ({
        provide: ARK_NG_CONFIG,
        useValue: feature,
        multi: false
    }));

    const initializer = provideAppInitializer(() => {
        const arkNGConfig = inject(ArkNG);
        const hasExplicitTheme = configList.some((feature) => feature.theme !== undefined);

        if (!hasExplicitTheme) {
            const registeredTheme = getRegisteredArkTheme();
            if (!registeredTheme) {
                throw new Error("[ArkNG] No theme configured. Create a theme.ts file with registerArkTheme(...) from 'ark-ng/theme' and import it before bootstrap, pass { theme: myTheme }, or pass { theme: 'default' } to provideArkNG().");
            }

            configList.forEach((feature) => arkNGConfig.setConfig(feature));
            arkNGConfig.setThemeConfig({
                theme: registeredTheme,
                csp: arkNGConfig.csp()
            });
            return;
        }

        configList.forEach((feature) => arkNGConfig.setConfig(feature));
        return;
    });

    return makeEnvironmentProviders([...providers, initializer]);
}
