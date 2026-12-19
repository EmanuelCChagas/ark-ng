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
                Define brand colors, surfaces, dark mode, and component tokens inside a dedicated <code>src/theme.ts</code> file using <code>registerArkTheme</code> from <code>ark-ng/theme</code>. Import <code>src/theme.ts</code> once so
                <code>provideArkNG()</code> picks it up automatically, pass a custom theme file via <code>defineArkTheme(...)</code>, or pass <code>theme: 'default'</code> to use ArkNG's built-in style without a theme file.
            </p>
        </app-docsectiontext>
        <app-code [code]="code" [hideToggleCode]="true"></app-code>
    `
})
export class ThemeDoc {
    code: Code = {
        typescript: `// src/theme.ts
import { palette, registerArkTheme } from 'ark-ng/theme';

export default registerArkTheme({
    semantic: {
        primary: palette('#2563eb')
    },
    options: {
        darkModeSelector: '.ark-dark'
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
