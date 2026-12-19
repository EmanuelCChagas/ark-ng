import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IftaLabelModule } from 'ark-ng/iftalabel';
import { InputTextModule } from 'ark-ng/inputtext';
import { AppCodeModule } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';

@Component({
    selector: 'basic-doc',
    standalone: true,
    imports: [AppDocSectionText, AppCodeModule, FormsModule, IftaLabelModule, InputTextModule],
    template: `
        <app-docsectiontext>
            <p>IftaLabel is used by wrapping the input and its label.</p>
        </app-docsectiontext>
        <div class="card flex justify-center">
            <ark-iftalabel>
                <input arkInputText id="username" [(ngModel)]="value" autocomplete="off" />
                <label for="username">Username</label>
            </ark-iftalabel>
        </div>
        <app-code></app-code>
    `
})
export class BasicDoc {
    value: string | undefined;
}
