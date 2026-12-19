import { AppDocPtViewer, getPTOptions } from '@/components/doc/app.docptviewer';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { BlockUIModule } from 'ark-ng/blockui';
import { ButtonModule } from 'ark-ng/button';
import { PanelModule } from 'ark-ng/panel';

@Component({
    selector: 'blockui-pt-viewer',
    standalone: true,
    imports: [CommonModule, AppDocPtViewer, BlockUIModule, ButtonModule, PanelModule],
    template: `
        <app-docptviewer [docs]="docs">
            <div class="flex flex-col gap-4">
                <div class="flex gap-2">
                    <ark-button label="Block" (click)="blocked = true"></ark-button>
                    <ark-button label="Unblock" (click)="blocked = false"></ark-button>
                </div>
                <ark-blockui [target]="pnl" [blocked]="blocked"></ark-blockui>
                <ark-panel #pnl header="Header">
                    <p class="m-0">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
                        consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                    </p>
                </ark-panel>
            </div>
        </app-docptviewer>
    `
})
export class PTViewer {
    blocked: boolean = false;

    docs = [
        {
            data: getPTOptions('BlockUI'),
            key: 'BlockUI'
        }
    ];
}
