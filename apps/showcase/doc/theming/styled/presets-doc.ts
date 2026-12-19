import { Component } from '@angular/core';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';

@Component({
    selector: 'presets-doc',
    standalone: true,
    imports: [AppDocSectionText],
    template: `
        <app-docsectiontext>
            <p>
                Aura is the built-in theme preset for ArkNG, demonstrating design-agnostic theming with design tokens. Visit the
                <a href="https://github.com/EmanuelCChagas/ark-ng/tree/main/packages/themes/src/presets/aura" target="_blank" rel="noopener noreferrer">source code</a> to learn more about the structure of the preset. You may use it out of the box
                with modifications or utilize it as a reference in case you need to build your own presets from scratch.
            </p>
        </app-docsectiontext>
    `
})
export class PresetsDoc {}
