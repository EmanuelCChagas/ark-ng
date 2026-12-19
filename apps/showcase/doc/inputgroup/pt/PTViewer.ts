import { AppDocPtViewer, getPTOptions } from '@/components/doc/app.docptviewer';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputGroupModule } from 'ark-ng/inputgroup';
import { InputGroupAddonModule } from 'ark-ng/inputgroupaddon';
import { InputTextModule } from 'ark-ng/inputtext';

@Component({
    selector: 'inputgroup-pt-viewer',
    standalone: true,
    imports: [CommonModule, AppDocPtViewer, InputGroupModule, InputGroupAddonModule, InputTextModule, FormsModule],
    template: `
        <app-docptviewer [docs]="docs">
            <ark-inputgroup>
                <ark-inputgroup-addon>
                    <i class="pi pi-user"></i>
                </ark-inputgroup-addon>
                <input arkInputText [(ngModel)]="value" placeholder="Username" />
            </ark-inputgroup>
        </app-docptviewer>
    `
})
export class PTViewer {
    value: number | null = null;

    docs = [
        {
            data: getPTOptions('InputGroup'),
            key: 'InputGroup'
        },
        {
            data: getPTOptions('InputGroupAddon'),
            key: 'InputGroupAddon'
        }
    ];
}
