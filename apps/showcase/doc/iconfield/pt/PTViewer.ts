import { AppDocPtViewer, getPTOptions } from '@/components/doc/app.docptviewer';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IconFieldModule } from 'ark-ng/iconfield';
import { InputIconModule } from 'ark-ng/inputicon';
import { InputTextModule } from 'ark-ng/inputtext';

@Component({
    selector: 'iconfield-pt-viewer',
    standalone: true,
    imports: [CommonModule, FormsModule, AppDocPtViewer, IconFieldModule, InputIconModule, InputTextModule],
    template: `
        <app-docptviewer [docs]="docs">
            <ark-iconfield>
                <ark-inputicon class="pi pi-search" />
                <input arkInputText [(ngModel)]="value" placeholder="Search" />
            </ark-iconfield>
        </app-docptviewer>
    `
})
export class PTViewer {
    value: string | null = null;

    docs = [
        {
            data: getPTOptions('IconField'),
            key: 'IconField'
        },
        {
            data: getPTOptions('InputIcon'),
            key: 'InputIcon'
        }
    ];
}
