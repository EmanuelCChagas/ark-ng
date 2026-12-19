import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputGroupModule } from 'ark-ng/inputgroup';
import { InputGroupAddonModule } from 'ark-ng/inputgroupaddon';
import { InputTextModule } from 'ark-ng/inputtext';
import { CheckboxModule } from 'ark-ng/checkbox';
import { RadioButtonModule } from 'ark-ng/radiobutton';
import { AppCodeModule } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';

@Component({
    selector: 'checkbox-doc',
    standalone: true,
    imports: [AppDocSectionText, AppCodeModule, FormsModule, InputGroupModule, InputGroupAddonModule, InputTextModule, CheckboxModule, RadioButtonModule],
    template: `
        <app-docsectiontext>
            <p>Checkbox and RadioButton components can be combined with an input element under the same group.</p>
        </app-docsectiontext>
        <div class="card flex flex-col md:flex-row gap-4">
            <ark-inputgroup>
                <input type="text" arkInputText placeholder="Price" />
                <ark-inputgroup-addon><ark-radiobutton [(ngModel)]="radioValue1" name="rb1" value="rb1" /></ark-inputgroup-addon>
            </ark-inputgroup>

            <ark-inputgroup>
                <ark-inputgroup-addon><ark-checkbox [(ngModel)]="checked1" [binary]="true" /></ark-inputgroup-addon>
                <input type="text" arkInputText placeholder="Username" />
            </ark-inputgroup>

            <ark-inputgroup>
                <ark-inputgroup-addon><ark-checkbox [(ngModel)]="checked2" [binary]="true" /></ark-inputgroup-addon>
                <input type="text" arkInputText placeholder="Website" />
                <ark-inputgroup-addon><ark-radiobutton name="rb2" value="rb2" [(ngModel)]="category" /></ark-inputgroup-addon>
            </ark-inputgroup>
        </div>
        <app-code></app-code>
    `
})
export class CheckboxDoc {
    radioValue1: boolean = false;

    checked1: boolean = false;

    checked2: boolean = false;

    category: string | undefined;
}
