import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CheckboxModule } from 'ark-ng/checkbox';
import { AppCode } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';

@Component({
    selector: 'label-doc',
    standalone: true,
    imports: [FormsModule, CheckboxModule, AppCode, AppDocSectionText],
    template: `
        <app-docsectiontext>
            <p>The label attribute provides a label text for the checkbox. This label is also clickable and toggles the checked state.</p>
        </app-docsectiontext>
        <div class="card flex justify-center gap-4">
            <ark-checkbox name="groupname" value="val1" label="Value 1" [(ngModel)]="selectedValues"></ark-checkbox>
            <ark-checkbox name="groupname" value="val2" label="Value 2" [(ngModel)]="selectedValues"></ark-checkbox>
        </div>
        <app-code></app-code>
    `
})
export class LabelDoc {
    selectedValues: string[] = [];
}
