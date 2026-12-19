import { AppCode } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';
import { Component } from '@angular/core';
import { ButtonModule } from 'ark-ng/button';
import { DialogModule } from 'ark-ng/dialog';
import { InputTextModule } from 'ark-ng/inputtext';

@Component({
    selector: 'dialog-doc',
    standalone: true,
    imports: [AppDocSectionText, ButtonModule, DialogModule, InputTextModule, AppCode],
    template: `
        <app-docsectiontext>
            <p>Overlays such as Dialog and Drawer are positioned relative to the viewport and have their own animations.</p>
            <div class="card flex justify-center">
                <ark-button (click)="showDialog()" label="Show" />
                <ark-dialog header="Edit Profile" [modal]="true" [(visible)]="visible" [style]="{ width: '25rem' }" styleClass="demo-dialog">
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
            <app-code [code]="code" hideToggleCode hideStackBlitz></app-code>
        </app-docsectiontext>
    `,
    styles: [
        `
            :host::ng-deep {
                .demo-dialog.ark-dialog-enter-active {
                    animation: demo-dialog-in 500ms ease-out;
                }

                .demo-dialog.ark-dialog-leave-active {
                    animation: demo-dialog-out 300ms ease-in;
                }
            }

            @keyframes demo-dialog-in {
                from {
                    opacity: 0;
                    transform: translateY(-10%) scale(1.1);
                    filter: blur(10px);
                }
            }

            @keyframes demo-dialog-out {
                to {
                    opacity: 0;
                    transform: translateY(200%) rotate(-90deg);
                }
            }
        `
    ]
})
export class DialogDoc {
    visible: boolean = false;

    showDialog() {
        this.visible = true;
    }

    code = {
        typescript: `.ark-dialog-enter-active {
    animation: demo-dialog-in 500ms ease-out;
}
    
.ark-dialog-leave-active {
    animation: demo-dialog-out 300ms ease-in;
}

@keyframes demo-dialog-in {
    from {
        opacity: 0;
        transform: translateY(-10%) scale(1.1);
        filter: blur(10px);
    }
}

@keyframes demo-dialog-out {
    to {
        opacity: 0;
        transform: translateY(200%) rotate(-90deg);
    }
}`
    };
}
