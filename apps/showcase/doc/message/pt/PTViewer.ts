import { AppDocPtViewer, getPTOptions } from '@/components/doc/app.docptviewer';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MessageModule } from 'ark-ng/message';

@Component({
    selector: 'message-pt-viewer',
    standalone: true,
    imports: [CommonModule, AppDocPtViewer, MessageModule],
    template: `
        <app-docptviewer [docs]="docs">
            <ark-message [closable]="true" severity="info" icon="pi pi-send">Info Message</ark-message>
        </app-docptviewer>
    `
})
export class PTViewer {
    docs = [
        {
            data: getPTOptions('Message'),
            key: 'Message'
        }
    ];
}
