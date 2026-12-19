import { EnvironmentProviders, inject, InjectionToken, makeEnvironmentProviders, provideAppInitializer } from '@angular/core';
import { ArkNG } from './arkng';
import type { ArkNGConfigType } from './arkng.types';

export const ARK_NG_CONFIG = new InjectionToken<ArkNGConfigType>('ARK_NG_CONFIG');

export function provideArkNG(...features: ArkNGConfigType[]): EnvironmentProviders {
    const providers = features?.map((feature) => ({
        provide: ARK_NG_CONFIG,
        useValue: feature,
        multi: false
    }));

    const initializer = provideAppInitializer(() => {
        const arkNGConfig = inject(ArkNG);
        features?.forEach((feature) => arkNGConfig.setConfig(feature));
        return;
    });

    return makeEnvironmentProviders([...providers, initializer]);
}
