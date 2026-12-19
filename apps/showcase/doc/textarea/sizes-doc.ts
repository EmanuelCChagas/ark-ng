import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AppCode } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';
import { TextareaModule } from 'ark-ng/textarea';

@Component({
    selector: 'sizes-doc',
    standalone: true,
    imports: [FormsModule, AppCode, AppDocSectionText, TextareaModule],
    template: `
        <app-docsectiontext>
            <p>Textarea provides <i>small</i> and <i>large</i> sizes as alternatives to the base.</p>
        </app-docsectiontext>
        <div class="card flex flex-col items-center gap-4">
            <textarea arkTextarea [(ngModel)]="value1" arkSize="small" placeholder="Small" rows="3"></textarea>
            <textarea arkTextarea [(ngModel)]="value2" placeholder="Normal" rows="3"></textarea>
            <textarea arkTextarea [(ngModel)]="value3" arkSize="large" placeholder="Large" rows="3"></textarea>
        </div>
        <app-code></app-code>
    `
})
export class SizesDoc {
    value1!: string;

    value2!: string;

    value3!: string;
}
