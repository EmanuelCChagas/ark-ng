import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { InputMaskModule } from 'ark-ng/inputmask';
import { InputText } from 'ark-ng/inputtext';
import { FloatLabelModule } from 'ark-ng/floatlabel';
import { AppCodeModule } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';

@Component({
    selector: 'floatlabel-doc',
    standalone: true,
    imports: [FormsModule, RouterModule, InputMaskModule, InputText, FloatLabelModule, AppCodeModule, AppDocSectionText],
    template: `
        <app-docsectiontext>
            <p>FloatLabel visually integrates a label with its form element. Visit <a routerLink="/floatlabel">FloatLabel</a> documentation for more information.</p>
        </app-docsectiontext>
        <div class="card flex flex-wrap justify-center items-end gap-4">
            <ark-floatlabel>
                <input arkInputText id="over_label" [(ngModel)]="value1" arkInputMask="999-99-9999" />
                <label for="over_label">Over Label</label>
            </ark-floatlabel>

            <ark-floatlabel variant="in">
                <input arkInputText id="in_label" [(ngModel)]="value2" arkInputMask="999-99-9999" />
                <label for="in_label">In Label</label>
            </ark-floatlabel>

            <ark-floatlabel variant="on">
                <input arkInputText id="on_label" [(ngModel)]="value3" arkInputMask="999-99-9999" />
                <label for="on_label">On Label</label>
            </ark-floatlabel>
        </div>
        <app-code></app-code>
    `
})
export class FloatlabelDoc {
    value1: string | undefined;

    value2: string | undefined;

    value3: string | undefined;
}
