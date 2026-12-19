import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { InputMaskModule } from 'ark-ng/inputmask';
import { InputText } from 'ark-ng/inputtext';
import { IftaLabelModule } from 'ark-ng/iftalabel';
import { AppCodeModule } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';

@Component({
    selector: 'iftalabel-doc',
    standalone: true,
    imports: [FormsModule, RouterModule, InputMaskModule, InputText, IftaLabelModule, AppCodeModule, AppDocSectionText],
    template: `
        <app-docsectiontext>
            <p>IftaLabel is used to create infield top aligned labels. Visit <a routerLink="/iftalabel">IftaLabel</a> documentation for more information.</p>
        </app-docsectiontext>
        <div class="card flex justify-center">
            <ark-iftalabel>
                <input arkInputText id="ssn" [(ngModel)]="value" arkInputMask="999-99-9999" autocomplete="off" />
                <label for="ssn">SSN</label>
            </ark-iftalabel>
        </div>
        <app-code></app-code>
    `
})
export class IftaLabelDoc {
    value: string | undefined;
}
