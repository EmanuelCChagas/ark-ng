import { Component } from '@angular/core';
import { InplaceModule } from 'ark-ng/inplace';
import { InputTextModule } from 'ark-ng/inputtext';
import { AutoFocusModule } from 'ark-ng/autofocus';
import { ButtonModule } from 'ark-ng/button';
import { AppCodeModule } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';

@Component({
    selector: 'input-doc',
    standalone: true,
    imports: [AppDocSectionText, AppCodeModule, InplaceModule, InputTextModule, AutoFocusModule, ButtonModule],
    template: `
        <app-docsectiontext>
            <p>The <i>closeCallback</i> switches the state back to display mode when called from an event.</p>
        </app-docsectiontext>
        <div class="card">
            <ark-inplace>
                <ng-template #display>
                    <span>Click to Edit</span>
                </ng-template>
                <ng-template #content let-closeCallback="closeCallback">
                    <span class="inline-flex gap-2">
                        <input type="text" arkInputText [arkAutoFocus]="true" />
                        <button type="button" arkButton (click)="closeCallback($event)" text severity="danger">
                            <i class="pi pi-times" arkButtonIcon></i>
                        </button>
                    </span>
                </ng-template>
            </ark-inplace>
        </div>
        <app-code></app-code>
    `
})
export class InputDoc {}
