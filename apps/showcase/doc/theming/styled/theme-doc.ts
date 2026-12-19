import { AppCode } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';
import { Code } from '@/domain/code';
import { Component } from '@angular/core';

@Component({
    selector: 'theme-doc',
    standalone: true,
    imports: [AppCode, AppDocSectionText],
    template: `
        <app-docsectiontext>
            <p>
                ArkNG applies its built-in visual system automatically when you register <code>provideArkNG()</code>. Pass <i>semantic</i>, <i>primitive</i>, <i>components</i>, or <i>options</i> under <i>theme</i> to override brand colors, surfaces,
                dark mode, or component tokens directly in <code>app.config.ts</code>.
            </p>
        </app-docsectiontext>
        <app-code [code]="code" [hideToggleCode]="true"></app-code>
    `
})
export class ThemeDoc {
    code: Code = {
        typescript: `import { ApplicationConfig } from '@angular/core';
import { palette, provideArkNG } from 'ark-ng/config';

export const appConfig: ApplicationConfig = {
    providers: [
        provideArkNG({
            theme: {
                semantic: {
                    primary: palette('#2563eb')
                },
                options: {
                    darkModeSelector: '.ark-dark'
                }
            }
        })
    ]
};`
    };
}
