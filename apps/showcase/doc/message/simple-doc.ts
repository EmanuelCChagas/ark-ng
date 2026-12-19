import { Component } from '@angular/core';
import { MessageModule } from 'ark-ng/message';
import { AppCodeModule } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';

@Component({
    selector: 'simple-doc',
    standalone: true,
    imports: [MessageModule, AppCodeModule, AppDocSectionText],
    template: `
        <app-docsectiontext>
            <p>Configure the <i>variant</i> value as <i>simple</i> for messages without borders and backgrounds.</p>
        </app-docsectiontext>
        <div class="card flex flex-wrap gap-4 justify-center">
            <ark-message severity="success" variant="simple">Success Message</ark-message>
            <ark-message severity="info" variant="simple">Info Message</ark-message>
            <ark-message severity="warn" variant="simple">Warn Message</ark-message>
            <ark-message severity="error" variant="simple">Error Message</ark-message>
            <ark-message severity="secondary" variant="simple">Secondary Message</ark-message>
            <ark-message severity="contrast" variant="simple">Contrast Message</ark-message>
        </div>
        <app-code></app-code>
    `
})
export class SimpleDoc {}
