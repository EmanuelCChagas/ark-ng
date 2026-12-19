import { Component } from '@angular/core';
import { AppCode } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';
import { ButtonModule } from 'ark-ng/button';

@Component({
    selector: 'raised-doc',
    standalone: true,
    imports: [AppCode, AppDocSectionText, ButtonModule],
    template: `
        <app-docsectiontext>
            <p>Raised buttons display a shadow to indicate elevation.</p>
        </app-docsectiontext>
        <div class="card flex flex-wrap gap-4 justify-center">
            <ark-button label="Primary" [raised]="true" />
            <ark-button label="Secondary" [raised]="true" severity="secondary" />
            <ark-button label="Success" [raised]="true" severity="success" />
            <ark-button label="Info" [raised]="true" severity="info" />
            <ark-button label="Warn" [raised]="true" severity="warn" />
            <ark-button label="Help" [raised]="true" severity="help" />
            <ark-button label="Danger" [raised]="true" severity="danger" />
            <ark-button label="Contrast" [raised]="true" severity="contrast" />
        </div>
        <app-code></app-code>
    `
})
export class RaisedDoc {}
