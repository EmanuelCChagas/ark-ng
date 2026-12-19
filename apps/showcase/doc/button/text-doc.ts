import { Component } from '@angular/core';
import { AppCode } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';
import { ButtonModule } from 'ark-ng/button';

@Component({
    selector: 'text-doc',
    standalone: true,
    imports: [AppCode, AppDocSectionText, ButtonModule],
    template: `
        <app-docsectiontext>
            <p>Text buttons are displayed as textual elements.</p>
        </app-docsectiontext>
        <div class="card flex flex-wrap gap-4 justify-center">
            <ark-button label="Primary" variant="text" />
            <ark-button label="Secondary" variant="text" severity="secondary" />
            <ark-button label="Success" variant="text" severity="success" />
            <ark-button label="Info" variant="text" severity="info" />
            <ark-button label="Warn" variant="text" severity="warn" />
            <ark-button label="Help" variant="text" severity="help" />
            <ark-button label="Danger" variant="text" severity="danger" />
            <ark-button label="Plain" variant="text" />
        </div>
        <app-code></app-code>
    `
})
export class TextDoc {}
