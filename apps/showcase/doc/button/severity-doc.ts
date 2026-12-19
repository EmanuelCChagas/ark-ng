import { Component } from '@angular/core';
import { AppCode } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';
import { ButtonModule } from 'ark-ng/button';

@Component({
    selector: 'severity-doc',
    standalone: true,
    imports: [AppCode, AppDocSectionText, ButtonModule],
    template: `
        <app-docsectiontext>
            <p>Severity defines the type of button.</p>
        </app-docsectiontext>
        <div class="card flex flex-wrap gap-4 justify-center">
            <ark-button label="Primary" />
            <ark-button label="Secondary" severity="secondary" />
            <ark-button label="Success" severity="success" />
            <ark-button label="Info" severity="info" />
            <ark-button label="Warn" severity="warn" />
            <ark-button label="Help" severity="help" />
            <ark-button label="Danger" severity="danger" />
            <ark-button label="Contrast" severity="contrast" />
        </div>
        <app-code></app-code>
    `
})
export class SeverityDoc {}
