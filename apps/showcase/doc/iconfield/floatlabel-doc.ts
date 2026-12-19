import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { FloatLabelModule } from 'ark-ng/floatlabel';
import { IconFieldModule } from 'ark-ng/iconfield';
import { InputIconModule } from 'ark-ng/inputicon';
import { InputTextModule } from 'ark-ng/inputtext';
import { AppCodeModule } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';

@Component({
    selector: 'floatlabel-doc',
    standalone: true,
    imports: [AppDocSectionText, AppCodeModule, RouterModule, FormsModule, FloatLabelModule, IconFieldModule, InputIconModule, InputTextModule],
    template: `
        <app-docsectiontext>
            <p>FloatLabel visually integrates a label with its form element. Visit <a routerLink="/floatlabel">FloatLabel</a> documentation for more information.</p>
        </app-docsectiontext>
        <div class="card flex flex-wrap justify-center items-end gap-4">
            <ark-floatlabel>
                <ark-iconfield>
                    <ark-inputicon class="pi pi-search" />
                    <input arkInputText id="over_label" [(ngModel)]="value1" autocomplete="off" />
                </ark-iconfield>
                <label for="over_label">Over Label</label>
            </ark-floatlabel>

            <ark-floatlabel variant="in">
                <ark-iconfield>
                    <ark-inputicon class="pi pi-search" />
                    <input arkInputText id="in_label" [(ngModel)]="value2" autocomplete="off" />
                </ark-iconfield>
                <label for="in_label">In Label</label>
            </ark-floatlabel>

            <ark-floatlabel variant="on">
                <ark-iconfield>
                    <ark-inputicon class="pi pi-search" />
                    <input arkInputText id="on_label" [(ngModel)]="value3" autocomplete="off" />
                </ark-iconfield>
                <label for="on_label">On Label</label>
            </ark-floatlabel>
        </div>
        <app-code></app-code>
    `
})
export class FloatLabelDoc {
    value1: string | undefined;

    value2: string | undefined;

    value3: string | undefined;
}
