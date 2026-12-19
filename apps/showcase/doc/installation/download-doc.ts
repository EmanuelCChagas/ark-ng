import { Code } from '@/domain/code';
import { Component } from '@angular/core';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';
import { AppCode } from '@/components/doc/app.code';

@Component({
    selector: 'download-doc',
    standalone: true,
    imports: [AppDocSectionText, AppCode],
    template: `
        <app-docsectiontext>
            <p>ArkNG is available for download on the <a href="https://www.npmjs.com/package/ark-ng">npm registry</a>. Its default visual style is built in, so no separate themes package is needed.</p>
        </app-docsectiontext>
        <app-code [code]="code" [hideToggleCode]="true"></app-code>
    `
})
export class DownloadDoc {
    code: Code = {
        command: `# Using npm
npm install ark-ng primeicons

# Using yarn
yarn add ark-ng primeicons

# Using pnpm
pnpm add ark-ng primeicons`
    };
}
