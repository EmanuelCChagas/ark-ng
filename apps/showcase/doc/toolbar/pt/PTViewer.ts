import { AppDocPtViewer, getPTOptions } from '@/components/doc/app.docptviewer';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ButtonModule } from 'ark-ng/button';
import { IconFieldModule } from 'ark-ng/iconfield';
import { InputIconModule } from 'ark-ng/inputicon';
import { InputTextModule } from 'ark-ng/inputtext';
import { ToolbarModule } from 'ark-ng/toolbar';

@Component({
    selector: 'toolbar-pt-viewer',
    standalone: true,
    imports: [CommonModule, AppDocPtViewer, ToolbarModule, ButtonModule, InputTextModule, IconFieldModule, InputIconModule],
    template: `
        <app-docptviewer [docs]="docs">
            <ark-toolbar class="w-full">
                <ng-template #start>
                    <ark-button icon="pi pi-plus" class="mr-2" text severity="secondary" />
                    <ark-button icon="pi pi-print" class="mr-2" text severity="secondary" />
                    <ark-button icon="pi pi-upload" text severity="secondary" />
                </ng-template>
                <ng-template #center>
                    <ark-iconfield iconPosition="left">
                        <ark-inputicon class="pi pi-search" />
                        <input type="text" arkInputText placeholder="Search" />
                    </ark-iconfield>
                </ng-template>
                <ng-template #end>
                    <ark-button label="Save" />
                </ng-template>
            </ark-toolbar>
        </app-docptviewer>
    `
})
export class PTViewer {
    docs = [
        {
            data: getPTOptions('Toolbar'),
            key: 'Toolbar'
        }
    ];
}
