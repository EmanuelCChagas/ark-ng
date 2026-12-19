import { Component } from '@angular/core';
import { MessageModule } from 'ark-ng/message';
import { AppCodeModule } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';

@Component({
    selector: 'outlined-doc',
    standalone: true,
    imports: [MessageModule, AppCodeModule, AppDocSectionText],
    template: `
        <app-docsectiontext>
            <p>Configure the <i>variant</i> value as <i>outlined</i> for messages with borders and no background.</p>
        </app-docsectiontext>
        <div class="card flex flex-wrap gap-4 justify-center">
            <ark-message severity="success" variant="outlined">Success Message</ark-message>
            <ark-message severity="info" variant="outlined">Info Message</ark-message>
            <ark-message severity="warn" variant="outlined">Warn Message</ark-message>
            <ark-message severity="error" variant="outlined">Error Message</ark-message>
            <ark-message severity="secondary" variant="outlined">Secondary Message</ark-message>
            <ark-message severity="contrast" variant="outlined">Contrast Message</ark-message>
        </div>
        <app-code></app-code>
    `
})
export class OutlinedDoc {}
