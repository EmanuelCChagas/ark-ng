import { AppCode } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';
import { Component } from '@angular/core';
import { ButtonModule } from 'ark-ng/button';
import { DialogModule } from 'ark-ng/dialog';
import { InputTextModule } from 'ark-ng/inputtext';

@Component({
    selector: 'basic-doc',
    standalone: true,
    imports: [DialogModule, ButtonModule, InputTextModule, AppCode, AppDocSectionText],
    template: `
        <app-docsectiontext>
            <p>Dialog is used as a container and visibility is controlled with <i>visible</i> property.</p>
        </app-docsectiontext>

        <div class="card flex justify-center">
            <ark-button (click)="showDialog()" label="Show" />
            <ark-dialog header="Edit Profile" [modal]="true" [(visible)]="visible" [style]="{ width: '25rem' }">
                <span class="ark-text-secondary block mb-8">Update your information.</span>
                <div class="flex items-center gap-4 mb-4">
                    <label for="username" class="font-semibold w-24">Username</label>
                    <input arkInputText id="username" class="flex-auto" autocomplete="off" />
                </div>
                <div class="flex items-center gap-4 mb-8">
                    <label for="email" class="font-semibold w-24">Email</label>
                    <input arkInputText id="email" class="flex-auto" autocomplete="off" />
                </div>
                <div class="flex justify-end gap-2">
                    <ark-button label="Cancel" severity="secondary" (click)="visible = false" />
                    <ark-button label="Save" (click)="visible = false" />
                </div>
            </ark-dialog>
        </div>
        <app-code></app-code>
    `
})
export class BasicDoc {
    visible: boolean = false;

    showDialog() {
        this.visible = true;
    }
}
