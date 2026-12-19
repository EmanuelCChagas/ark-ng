import { AppCode } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';
import { Code } from '@/domain/code';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
    selector: 'theme-doc',
    standalone: true,
    imports: [RouterModule, AppDocSectionText, AppCode],
    template: `
        <app-docsectiontext>
            <p>
                ArkNG requires an explicit theme source at compile time: register your project's <i>src/theme.ts</i> via <i>ark-ng/theme</i>, pass a custom file created with <i>defineArkTheme(...)</i>, or opt into the built-in style with
                <i>theme: 'default'</i>. See the <a routerLink="/theming">theming</a> documentation for details.
            </p>
        </app-docsectiontext>
        <app-code [code]="code" [hideToggleCode]="true"></app-code>
    `
})
export class ThemeDoc {
    code: Code = {
        typescript: `// src/theme.ts
import { registerArkTheme } from 'ark-ng/theme';

export default registerArkTheme({
    options: {
        prefix: 'ark',
        darkModeSelector: 'system',
        cssLayer: false
    }
});

// src/app/app.config.ts
import '../theme';
import { ApplicationConfig } from '@angular/core';
import { provideArkNG } from 'ark-ng/config';

export const appConfig: ApplicationConfig = {
    providers: [
        provideArkNG({
            ripple: true
        })
    ]
};`
    };
}
