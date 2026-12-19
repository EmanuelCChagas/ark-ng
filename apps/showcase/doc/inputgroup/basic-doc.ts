import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputGroupModule } from 'ark-ng/inputgroup';
import { InputGroupAddonModule } from 'ark-ng/inputgroupaddon';
import { InputTextModule } from 'ark-ng/inputtext';
import { InputNumberModule } from 'ark-ng/inputnumber';
import { SelectModule } from 'ark-ng/select';
import { AppCodeModule } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';

interface City {
    name: string;
    code: string;
}
@Component({
    selector: 'basic-doc',
    standalone: true,
    imports: [AppDocSectionText, AppCodeModule, FormsModule, InputGroupModule, InputGroupAddonModule, InputTextModule, InputNumberModule, SelectModule],
    template: `
        <app-docsectiontext>
            <p>A group is created by wrapping the input and add-ons with the <i>ark-inputgroup</i> component. Each add-on element is defined as a child of <i>ark-inputgroup-addon</i> component.</p>
        </app-docsectiontext>
        <div class="card grid grid-cols-1 md:grid-cols-2 gap-4">
            <ark-inputgroup>
                <ark-inputgroup-addon>
                    <i class="pi pi-user"></i>
                </ark-inputgroup-addon>
                <input arkInputText [(ngModel)]="text1" placeholder="Username" />
            </ark-inputgroup>

            <ark-inputgroup>
                <ark-inputgroup-addon>$</ark-inputgroup-addon>
                <ark-inputnumber [(ngModel)]="number" placeholder="Price" />
                <ark-inputgroup-addon>.00</ark-inputgroup-addon>
            </ark-inputgroup>

            <ark-inputgroup>
                <ark-inputgroup-addon>www</ark-inputgroup-addon>
                <input arkInputText [(ngModel)]="text2" placeholder="Website" />
            </ark-inputgroup>

            <ark-inputgroup>
                <ark-inputgroup-addon>
                    <i class="pi pi-map"></i>
                </ark-inputgroup-addon>
                <ark-select [(ngModel)]="selectedCity" [options]="cities" optionLabel="name" placeholder="City" />
            </ark-inputgroup>
        </div>
        <app-code></app-code>
    `
})
export class BasicDoc {
    text1: string | undefined;

    text2: string | undefined;

    number: string | undefined;

    selectedCity: City | undefined;

    cities: City[] = [
        { name: 'New York', code: 'NY' },
        { name: 'Rome', code: 'RM' },
        { name: 'London', code: 'LDN' },
        { name: 'Istanbul', code: 'IST' },
        { name: 'Paris', code: 'PRS' }
    ];
}
