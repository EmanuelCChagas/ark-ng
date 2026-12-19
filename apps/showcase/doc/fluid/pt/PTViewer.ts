import { AppDocPtViewer, getPTOptions } from '@/components/doc/app.docptviewer';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FluidModule } from 'ark-ng/fluid';
import { InputTextModule } from 'ark-ng/inputtext';

@Component({
    selector: 'fluid-pt-viewer',
    standalone: true,
    imports: [CommonModule, AppDocPtViewer, FluidModule, InputTextModule],
    template: `
        <app-docptviewer [docs]="docs">
            <ark-fluid>
                <input type="text" arkInputText />
            </ark-fluid>
        </app-docptviewer>
    `
})
export class PTViewer {
    docs = [
        {
            data: getPTOptions('Fluid'),
            key: 'Fluid'
        }
    ];
}
