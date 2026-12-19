import { Component } from '@angular/core';
import { AppCode } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';
import { ButtonModule } from 'ark-ng/button';

@Component({
    selector: 'directive-doc',
    standalone: true,
    imports: [AppCode, AppDocSectionText, ButtonModule],
    template: `
        <app-docsectiontext>
            <p>Button can also be used as directive using <i>arkButton</i> along with <i>arkButtonLabel</i> and <i>arkButtonIcon</i> helper directives.</p>
        </app-docsectiontext>
        <div class="card flex justify-center">
            <button arkButton>
                <i class="pi pi-check" arkButtonIcon></i>
                <span arkButtonLabel>Save</span>
            </button>
        </div>
        <app-code></app-code>
    `
})
export class DirectiveDoc {}
