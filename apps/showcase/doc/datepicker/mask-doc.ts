import { AppCode } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePickerModule } from 'ark-ng/datepicker';
import { InputMaskModule } from 'ark-ng/inputmask';

@Component({
    selector: 'mask-doc',
    standalone: true,
    imports: [FormsModule, DatePickerModule, InputMaskModule, AppCode, AppDocSectionText],
    template: `
        <app-docsectiontext>
            <p>DatePicker can be used with the <i>arkInputMask</i> directive to enforce a specific input format.</p>
        </app-docsectiontext>
        <div class="card flex justify-center">
            <ark-datepicker [(ngModel)]="date" dateFormat="dd/mm/yy" placeholder="dd/mm/yyyy" arkInputMask="99/99/9999" />
        </div>
        <app-code></app-code>
    `
})
export class MaskDoc {
    date: Date | undefined;
}
