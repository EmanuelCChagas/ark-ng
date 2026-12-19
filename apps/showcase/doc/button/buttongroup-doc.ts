import { Component } from '@angular/core';
import { AppCode } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';
import { ButtonGroupModule } from 'ark-ng/buttongroup';
import { ButtonModule } from 'ark-ng/button';

@Component({
    selector: 'buttongroup-doc',
    standalone: true,
    imports: [AppCode, AppDocSectionText, ButtonGroupModule, ButtonModule],
    template: `
        <app-docsectiontext>
            <p>Multiple buttons are grouped when wrapped inside an element with <i>ButtonGroup</i> component.</p>
        </app-docsectiontext>
        <div class="card flex justify-center">
            <ark-buttongroup>
                <ark-button label="Save" icon="pi pi-check" />
                <ark-button label="Delete" icon="pi pi-trash" />
                <ark-button label="Cancel" icon="pi pi-times" />
            </ark-buttongroup>
        </div>
        <app-code></app-code>
    `
})
export class ButtonGroupDoc {}
