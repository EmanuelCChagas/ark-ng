import { Component } from '@angular/core';
import { AppCode } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';
import { TagModule } from 'ark-ng/tag';

@Component({
    selector: 'severity-doc',
    standalone: true,
    imports: [AppCode, AppDocSectionText, TagModule],
    template: `
        <app-docsectiontext>
            <p>Severity defines the color of the tag, possible values are <i>success</i>, <i>info</i>, <i>warn</i> and <i>danger</i> in addition to the default theme color.</p>
        </app-docsectiontext>
        <div class="card flex justify-center gap-2">
            <ark-tag value="Primary" />
            <ark-tag severity="secondary" value="Secondary" />
            <ark-tag severity="success" value="Success" />
            <ark-tag severity="info" value="Info" />
            <ark-tag severity="warn" value="Warn" />
            <ark-tag severity="danger" value="Danger" />
            <ark-tag severity="contrast" value="Contrast" />
        </div>
        <app-code></app-code>
    `
})
export class SeverityDoc {}
