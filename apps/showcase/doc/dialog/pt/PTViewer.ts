import { AppDocPtViewer, getPTOptions } from '@/components/doc/app.docptviewer';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'ark-ng/button';
import { DialogModule } from 'ark-ng/dialog';
import { InputTextModule } from 'ark-ng/inputtext';

@Component({
    selector: 'dialog-pt-viewer',
    standalone: true,
    imports: [CommonModule, AppDocPtViewer, DialogModule, ButtonModule, InputTextModule, FormsModule],
    template: `
        <app-docptviewer [docs]="docs">
            <ark-dialog [(visible)]="visible" header="Edit Profile" [maximizable]="true" maskStyleClass="!relative" [draggable]="false" class="!my-auto w-full">
                <span class="text-surface-500 dark:text-surface-400 block mb-8">Update your information.</span>
                <div class="flex items-center gap-4 mb-4">
                    <label for="username" class="font-semibold w-24">Username</label>
                    <input arkInputText id="username" class="flex-auto" autocomplete="off" />
                </div>
                <div class="flex items-center gap-4 mb-8">
                    <label for="email" class="font-semibold w-24">Email</label>
                    <input arkInputText id="email" class="flex-auto" autocomplete="off" />
                </div>
                <ng-template #footer>
                    <div class="flex justify-end gap-2">
                        <ark-button type="button" label="Cancel" severity="secondary"></ark-button>
                        <ark-button type="button" label="Save"></ark-button>
                    </div>
                </ng-template>
            </ark-dialog>
        </app-docptviewer>
    `
})
export class PTViewer {
    visible: boolean = true;

    docs = [
        {
            data: getPTOptions('Dialog'),
            key: 'Dialog'
        }
    ];
}
