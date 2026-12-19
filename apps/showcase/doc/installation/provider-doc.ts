import { Code } from '@/domain/code';
import { Component } from '@angular/core';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';
import { AppCode } from '@/components/doc/app.code';

@Component({
    selector: 'provider-doc',
    standalone: true,
    imports: [AppDocSectionText, AppCode],
    template: `
        <app-docsectiontext>
            <p>
                Add <i>provideArkNG</i> to the list of providers in your <i>app.config.ts</i>. Every ArkNG project must either register a dedicated <i>src/theme.ts</i> file, pass a custom theme created with <i>defineArkTheme(...)</i>, or explicitly
                pass <i>theme: 'default'</i> — omitting both fails compilation.
            </p>
            <app-code [code]="code" [hideToggleCode]="true"></app-code>
        </app-docsectiontext>
    `
})
export class ProviderDoc {
    code: Code = {
        typescript: `import { ApplicationConfig } from '@angular/core';
import { provideArkNG } from 'ark-ng/config';

export const appConfig: ApplicationConfig = {
    providers: [
        provideArkNG({
            theme: 'default'
        })
    ]
};`
    };
}
