import { Component } from '@angular/core';
import { AppCode } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';
import { TagModule } from 'ark-ng/tag';

@Component({
    selector: 'pill-doc',
    standalone: true,
    imports: [AppCode, AppDocSectionText, TagModule],
    template: `
        <app-docsectiontext>
            <p>Enabling <i>rounded</i>, displays a tag as a pill.</p>
        </app-docsectiontext>
        <div class="card flex justify-center gap-2">
            <ark-tag value="Primary" [rounded]="true" />
            <ark-tag severity="secondary" value="Secondary" [rounded]="true" />
            <ark-tag severity="success" value="Success" [rounded]="true" />
            <ark-tag severity="info" value="Info" [rounded]="true" />
            <ark-tag severity="warn" value="Warn" [rounded]="true" />
            <ark-tag severity="danger" value="Danger" [rounded]="true" />
            <ark-tag severity="contrast" value="Contrast" [rounded]="true" />
        </div>
        <app-code></app-code>
    `
})
export class PillDoc {}
