import { Component } from '@angular/core';
import { AppCode } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';
import { ButtonModule } from 'ark-ng/button';

@Component({
    selector: 'rounded-doc',
    standalone: true,
    imports: [AppCode, AppDocSectionText, ButtonModule],
    template: `
        <app-docsectiontext>
            <p>Rounded buttons have a circular border radius.</p>
        </app-docsectiontext>
        <div class="card flex flex-wrap gap-4 justify-center">
            <ark-button label="Primary" [rounded]="true" />
            <ark-button label="Secondary" [rounded]="true" severity="secondary" />
            <ark-button label="Success" [rounded]="true" severity="success" />
            <ark-button label="Info" [rounded]="true" severity="info" />
            <ark-button label="Warn" [rounded]="true" severity="warn" />
            <ark-button label="Help" [rounded]="true" severity="help" />
            <ark-button label="Danger" [rounded]="true" severity="danger" />
            <ark-button label="Contrast" [rounded]="true" severity="contrast" />
        </div>
        <app-code></app-code>
    `
})
export class RoundedDoc {}
