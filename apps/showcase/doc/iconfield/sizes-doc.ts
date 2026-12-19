import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IconFieldModule } from 'ark-ng/iconfield';
import { InputIconModule } from 'ark-ng/inputicon';
import { InputTextModule } from 'ark-ng/inputtext';
import { AppCodeModule } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';

@Component({
    selector: 'sizes-doc',
    standalone: true,
    imports: [AppDocSectionText, AppCodeModule, FormsModule, IconFieldModule, InputIconModule, InputTextModule],
    template: `
        <app-docsectiontext>
            <p>IconField is compatible with the arkSize setting of the input field.</p>
        </app-docsectiontext>
        <div class="card flex flex-col items-center gap-4">
            <ark-iconfield>
                <ark-inputicon class="pi pi-search" />
                <input arkInputText [(ngModel)]="value1" placeholder="Small" arkSize="small" />
            </ark-iconfield>

            <ark-iconfield>
                <input arkInputText [(ngModel)]="value2" placeholder="Normal" />
                <ark-inputicon class="pi pi-user" />
            </ark-iconfield>

            <ark-iconfield>
                <ark-inputicon class="pi pi-lock" />
                <input arkInputText [(ngModel)]="value3" placeholder="Large" arkSize="large" />
                <ark-inputicon class="pi pi-spin pi-spinner" />
            </ark-iconfield>
        </div>
        <app-code></app-code>
    `
})
export class SizesDoc {
    value1 = null;

    value2 = null;

    value3 = null;
}
