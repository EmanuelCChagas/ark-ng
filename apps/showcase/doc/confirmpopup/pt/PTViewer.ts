import { AppDocPtViewer, getPTOptions } from '@/components/doc/app.docptviewer';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ConfirmationService } from 'ark-ng/api';
import { ButtonModule } from 'ark-ng/button';
import { ConfirmPopupModule } from 'ark-ng/confirmpopup';

@Component({
    selector: 'confirmpopup-pt-viewer',
    standalone: true,
    imports: [CommonModule, AppDocPtViewer, ConfirmPopupModule, ButtonModule],
    providers: [ConfirmationService],
    template: `
        <app-docptviewer [docs]="docs">
            <ark-confirmpopup />
            <ark-button (onClick)="confirm($event)" label="Open Popup" outlined></ark-button>
        </app-docptviewer>
    `
})
export class PTViewer {
    constructor(private confirmationService: ConfirmationService) {}

    confirm(event: Event) {
        this.confirmationService.confirm({
            target: event.currentTarget as EventTarget,
            message: 'Are you sure you want to proceed?',
            icon: 'pi pi-exclamation-triangle',
            rejectButtonProps: {
                label: 'Cancel',
                severity: 'secondary',
                outlined: true
            },

            acceptButtonProps: {
                label: 'Save'
            }
        });
    }

    docs = [
        {
            data: getPTOptions('ConfirmPopup'),
            key: 'ConfirmPopup'
        }
    ];
}
