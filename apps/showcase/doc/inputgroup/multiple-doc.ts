import { Component } from '@angular/core';
import { InputGroupModule } from 'ark-ng/inputgroup';
import { InputGroupAddonModule } from 'ark-ng/inputgroupaddon';
import { InputTextModule } from 'ark-ng/inputtext';
import { AppCodeModule } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';

@Component({
    selector: 'multiple-doc',
    standalone: true,
    imports: [AppDocSectionText, AppCodeModule, InputGroupModule, InputGroupAddonModule, InputTextModule],
    template: `
        <app-docsectiontext>
            <p>Multiple add-ons can be placed inside the same group.</p>
        </app-docsectiontext>
        <div class="card flex justify-center">
            <ark-inputgroup class="w-full md:!w-[30rem]">
                <ark-inputgroup-addon>
                    <i class="pi pi-clock"></i>
                </ark-inputgroup-addon>
                <ark-inputgroup-addon>
                    <i class="pi pi-star-fill"></i>
                </ark-inputgroup-addon>
                <input type="text" arkInputText placeholder="Price" />
                <ark-inputgroup-addon>$</ark-inputgroup-addon>
                <ark-inputgroup-addon>.00</ark-inputgroup-addon>
            </ark-inputgroup>
        </div>
        <app-code></app-code>
    `
})
export class MultipleDoc {}
