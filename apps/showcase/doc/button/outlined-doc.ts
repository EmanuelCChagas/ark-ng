import { Component } from '@angular/core';
import { AppCode } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';
import { ButtonModule } from 'ark-ng/button';

@Component({
    selector: 'outlined-doc',
    standalone: true,
    imports: [AppCode, AppDocSectionText, ButtonModule],
    template: `
        <app-docsectiontext>
            <p>Outlined buttons display a border without a background initially.</p>
        </app-docsectiontext>
        <div class="card flex flex-wrap gap-4 justify-center">
            <ark-button label="Primary" variant="outlined" />
            <ark-button label="Secondary" variant="outlined" severity="secondary" />
            <ark-button label="Success" variant="outlined" severity="success" />
            <ark-button label="Info" variant="outlined" severity="info" />
            <ark-button label="Warn" variant="outlined" severity="warn" />
            <ark-button label="Help" variant="outlined" severity="help" />
            <ark-button label="Danger" variant="outlined" severity="danger" />
            <ark-button label="Contrast" variant="outlined" severity="contrast" />
        </div>
        <app-code></app-code>
    `
})
export class OutlinedDoc {}
