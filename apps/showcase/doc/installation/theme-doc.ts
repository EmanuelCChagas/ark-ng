import { Code } from '@/domain/code';
import { Component } from '@angular/core';

@Component({
    selector: 'theme-doc',
    template: `
        <app-docsectiontext>
            <p>
                Define your design-token overrides in a dedicated <i>src/theme.ts</i> file using <i>registerArkTheme</i> from <i>ark-ng/theme</i>, then import it once before calling <i>provideArkNG()</i>. Or pass a custom theme file via
                <i>defineArkTheme(...)</i> from <i>ark-ng/config</i>.
            </p>
            <app-code [code]="code" [hideToggleCode]="true"></app-code>
        </app-docsectiontext>
    `
})
export class ThemeDoc {
    code: Code = {
        typescript: `// src/theme.ts
import { registerArkTheme, palette } from 'ark-ng/theme';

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
