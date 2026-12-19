import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { InputGroupModule } from 'ark-ng/inputgroup';
import { InputGroupAddonModule } from 'ark-ng/inputgroupaddon';
import { InputTextModule } from 'ark-ng/inputtext';
import { FloatLabelModule } from 'ark-ng/floatlabel';
import { AppCodeModule } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';

@Component({
    selector: 'floatlabel-doc',
    standalone: true,
    imports: [AppDocSectionText, AppCodeModule, FormsModule, RouterModule, InputGroupModule, InputGroupAddonModule, InputTextModule, FloatLabelModule],
    template: `
        <app-docsectiontext>
            <p>
                FloatLabel visually integrates a label with its form element. Visit
                <a routerLink="/floatlabel">FloatLabel</a> documentation for more information.
            </p>
        </app-docsectiontext>
        <div class="card flex flex-col md:items-end md:flex-row gap-4">
            <ark-inputgroup>
                <ark-inputgroup-addon>
                    <i class="pi pi-user"></i>
                </ark-inputgroup-addon>
                <ark-floatlabel>
                    <input arkInputText id="over_label" [(ngModel)]="value1" />
                    <label for="over_label">Over Label</label>
                </ark-floatlabel>
            </ark-inputgroup>

            <ark-inputgroup>
                <ark-inputgroup-addon>$</ark-inputgroup-addon>
                <ark-floatlabel variant="in">
                    <input arkInputText id="in_label" [(ngModel)]="value2" />
                    <label for="in_label">In Label</label>
                </ark-floatlabel>
                <ark-inputgroup-addon>.00</ark-inputgroup-addon>
            </ark-inputgroup>

            <ark-inputgroup>
                <ark-inputgroup-addon>www</ark-inputgroup-addon>
                <ark-floatlabel variant="on">
                    <input arkInputText id="on_label" [(ngModel)]="value3" />
                    <label for="on_label">On Label</label>
                </ark-floatlabel>
            </ark-inputgroup>
        </div>
        <app-code></app-code>
    `
})
export class FloatLabelDoc {
    value1: string | undefined;

    value2: string | undefined;

    value3: string | undefined;
}
