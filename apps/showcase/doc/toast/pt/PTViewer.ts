import { AppDocPtViewer, getPTOptions } from '@/components/doc/app.docptviewer';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
    selector: 'toast-pt-viewer',
    standalone: true,
    imports: [CommonModule, AppDocPtViewer],
    template: `
        <app-docptviewer [docs]="docs">
            <div class="ark-toast ark-component" data-arkc-name="toast" data-arkc-section="root">
                <div>
                    <div class="ark-toast-message ark-toast-message-info" data-arkc-section="message">
                        <div class="ark-toast-message-content" data-arkc-section="messagecontent">
                            <i class="pi pi-info-circle ark-toast-message-icon" data-arkc-section="messageicon"></i>
                            <div class="ark-toast-message-text" data-arkc-section="messagetext">
                                <span class="ark-toast-summary" data-arkc-section="summary">Message Summary</span>
                                <div class="ark-toast-detail" data-arkc-section="detail">Message Detail</div>
                            </div>
                            <div data-arkc-section="buttoncontainer">
                                <button class="ark-toast-close-button" type="button" data-arkc-section="closebutton">
                                    <i class="pi pi-times ark-toast-close-icon" data-arkc-section="closeicon"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </app-docptviewer>
    `
})
export class PTViewer {
    docs = [
        {
            data: getPTOptions('Toast'),
            key: 'Toast'
        }
    ];
}
