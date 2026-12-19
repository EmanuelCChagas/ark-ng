import { Component } from '@angular/core';
import { BadgeModule } from 'ark-ng/badge';
import { AppCode } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';

@Component({
    selector: 'severity-doc',
    standalone: true,
    imports: [BadgeModule, AppCode, AppDocSectionText],
    template: `
        <app-docsectiontext>
            <p>Severity defines the color of the badge, possible values are <i>success</i>, <i>info</i>, <i>warn</i> and <i>danger</i></p>
        </app-docsectiontext>
        <div class="card flex justify-center gap-2">
            <ark-badge value="2" />
            <ark-badge value="6" severity="secondary" />
            <ark-badge value="8" severity="success" />
            <ark-badge value="4" severity="info" />
            <ark-badge value="9" severity="warn" />
            <ark-badge value="3" severity="danger" />
            <ark-badge value="5" severity="contrast" />
        </div>
        <app-code></app-code>
    `
})
export class SeverityDoc {}
