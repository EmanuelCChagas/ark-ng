import { Component } from '@angular/core';
import { MessageModule } from 'ark-ng/message';
import { AppCodeModule } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';

@Component({
    selector: 'severity-doc',
    standalone: true,
    imports: [MessageModule, AppCodeModule, AppDocSectionText],
    template: `
        <app-docsectiontext>
            <p>The <i>severity</i> option specifies the type of the message.</p>
        </app-docsectiontext>
        <div class="card flex flex-wrap gap-4 justify-center">
            <ark-message severity="success">Success Message</ark-message>
            <ark-message severity="info">Info Message</ark-message>
            <ark-message severity="warn">Warn Message</ark-message>
            <ark-message severity="error">Error Message</ark-message>
            <ark-message severity="secondary">Secondary Message</ark-message>
            <ark-message severity="contrast">Contrast Message</ark-message>
        </div>
        <app-code></app-code>
    `
})
export class SeverityDoc {}
