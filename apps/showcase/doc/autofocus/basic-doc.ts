import { Component } from '@angular/core';
import { AutoFocusModule } from 'ark-ng/autofocus';
import { InputTextModule } from 'ark-ng/inputtext';
import { AppCode } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';

@Component({
    selector: 'basic-doc',
    standalone: true,
    imports: [AutoFocusModule, InputTextModule, AppCode, AppDocSectionText],
    template: `
        <app-docsectiontext>
            <p>AutoFocus is applied to any focusable input element with the <i>arkAutoFocus</i> directive.</p>
        </app-docsectiontext>
        <div class="card flex justify-center">
            <input type="text" arkInputText [arkAutoFocus]="true" placeholder="Automatically focused" />
        </div>
        <app-code></app-code>
    `
})
export class BasicDoc {}
