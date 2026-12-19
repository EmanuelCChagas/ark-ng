import { Code } from '@/domain/code';
import { Component } from '@angular/core';

@Component({
    selector: 'theme-doc',
    template: `
        <app-docsectiontext>
            <p>ArkNG applies its built-in <i>ArkTheme</i> automatically. Customize design tokens directly inside <i>provideArkNG</i>.</p>
            <app-code [code]="code" [hideToggleCode]="true"></app-code>
        </app-docsectiontext>
    `
})
export class ThemeDoc {
    code: Code = {
        typescript: `import { ApplicationConfig } from '@angular/core';
import { provideArkNG, palette } from 'ark-ng/config';

export const appConfig: ApplicationConfig = {
    providers: [
        provideArkNG({
            theme: {
                semantic: {
                    primary: palette('#2563eb')
                }
            }
        })
    ]
};`
    };
}
