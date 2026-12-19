import { Component } from '@angular/core';
import { MessageService } from 'ark-ng/api';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';
import { AppCode } from '@/components/doc/app.code';
import { ToastModule } from 'ark-ng/toast';
import { ButtonModule } from 'ark-ng/button';
import { Ripple } from 'ark-ng/ripple';

@Component({
    selector: 'severity-doc',
    standalone: true,
    imports: [AppDocSectionText, AppCode, ToastModule, ButtonModule, Ripple],
    template: `
        <app-docsectiontext>
            <p>
                The <i>severity</i> option specifies the type of the message. There are four types of messages: <i>success</i>, <i>info</i>, <i>warn</i> and <i>error</i>. The severity of the message is used to display the icon and the color of the
                toast.
            </p>
        </app-docsectiontext>
        <div class="card flex justify-center gap-2">
            <ark-toast />
            <ark-button type="button" arkRipple (click)="showSuccess()" label="Success" severity="success" />
            <ark-button type="button" arkRipple (click)="showInfo()" label="Info" severity="info" />
            <ark-button type="button" arkRipple (click)="showWarn()" label="Warn" severity="warn" />
            <ark-button type="button" arkRipple (click)="showError()" label="Error" severity="danger" />
            <ark-button type="button" arkRipple (click)="showSecondary()" label="Secondary" severity="secondary" />
            <ark-button type="button" arkRipple (click)="showContrast()" label="Contrast" severity="contrast" />
        </div>
        <app-code></app-code>
    `,
    providers: [MessageService]
})
export class SeverityDoc {
    constructor(private messageService: MessageService) {}

    showSuccess() {
        this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Message Content' });
    }

    showInfo() {
        this.messageService.add({ severity: 'info', summary: 'Info', detail: 'Message Content' });
    }

    showWarn() {
        this.messageService.add({ severity: 'warn', summary: 'Warn', detail: 'Message Content' });
    }

    showError() {
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Message Content' });
    }

    showContrast() {
        this.messageService.add({ severity: 'contrast', summary: 'Contrast', detail: 'Message Content' });
    }

    showSecondary() {
        this.messageService.add({ severity: 'secondary', summary: 'Secondary', detail: 'Message Content' });
    }
}
