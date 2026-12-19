import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AppCode } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';
import { AutoFocusModule } from 'ark-ng/autofocus';
import { ButtonModule } from 'ark-ng/button';
import { CheckboxModule } from 'ark-ng/checkbox';
import { FocusTrapModule } from 'ark-ng/focustrap';
import { IconFieldModule } from 'ark-ng/iconfield';
import { InputIconModule } from 'ark-ng/inputicon';
import { InputTextModule } from 'ark-ng/inputtext';

@Component({
    selector: 'basic-doc',
    standalone: true,
    imports: [FormsModule, AppCode, AppDocSectionText, AutoFocusModule, ButtonModule, CheckboxModule, FocusTrapModule, IconFieldModule, InputIconModule, InputTextModule],
    template: `
        <app-docsectiontext>
            <p>FocusTrap is applied to a container element with the <i>arkFocusTrap</i> directive.</p>
        </app-docsectiontext>
        <div class="card flex justify-center">
            <div arkFocusTrap class="w-full sm:w-80 flex flex-col gap-6">
                <ark-iconfield>
                    <ark-inputicon>
                        <i class="pi pi-user"></i>
                    </ark-inputicon>
                    <input type="text" arkInputText id="input" [(ngModel)]="name" type="text" placeholder="Name" [arkAutoFocus]="true" [fluid]="true" />
                </ark-iconfield>

                <ark-iconfield>
                    <ark-inputicon>
                        <i class="pi pi-envelope"> </i>
                    </ark-inputicon>
                    <input type="text" arkInputText id="email" [(ngModel)]="email" type="email" placeholder="Email" [fluid]="true" />
                </ark-iconfield>

                <div class="flex items-center gap-2">
                    <ark-checkbox id="accept" [(ngModel)]="accept" name="accept" value="Accept" />
                    <label for="accept">I agree to the terms and conditions.</label>
                </div>

                <ark-button type="submit" label="Submit" class="mt-2" styleClass="w-full" />
            </div>
        </div>
        <app-code></app-code>
    `
})
export class BasicDoc {
    name: string = '';

    email: string = '';

    accept: boolean = false;
}
