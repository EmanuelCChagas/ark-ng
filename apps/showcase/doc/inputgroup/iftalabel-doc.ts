import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { InputGroupModule } from 'ark-ng/inputgroup';
import { InputGroupAddonModule } from 'ark-ng/inputgroupaddon';
import { InputNumberModule } from 'ark-ng/inputnumber';
import { IftaLabelModule } from 'ark-ng/iftalabel';
import { AppCodeModule } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';

@Component({
    selector: 'iftalabel-doc',
    standalone: true,
    imports: [AppDocSectionText, AppCodeModule, FormsModule, RouterModule, InputGroupModule, InputGroupAddonModule, InputNumberModule, IftaLabelModule],
    template: `
        <app-docsectiontext>
            <p>IftaLabel is used to create infield top aligned labels. Visit <a routerLink="/iftalabel">IftaLabel</a> documentation for more information.</p>
        </app-docsectiontext>
        <div class="card flex justify-center">
            <ark-inputgroup class="md:!w-80">
                <ark-inputgroup-addon>
                    <i class="pi pi-shopping-cart"></i>
                </ark-inputgroup-addon>
                <ark-iftalabel>
                    <ark-inputnumber [(ngModel)]="value" inputId="price" mode="currency" currency="USD" locale="en-US" />
                    <label for="price">Price</label>
                </ark-iftalabel>
            </ark-inputgroup>
        </div>
        <app-code></app-code>
    `
})
export class IftaLabelDoc {
    value: number = 10;
}
