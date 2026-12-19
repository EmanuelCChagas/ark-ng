import { AppDocPtViewer, getPTOptions } from '@/components/doc/app.docptviewer';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IftaLabelModule } from 'ark-ng/iftalabel';
import { InputTextModule } from 'ark-ng/inputtext';

@Component({
    selector: 'iftalabel-pt-viewer',
    standalone: true,
    imports: [CommonModule, FormsModule, AppDocPtViewer, IftaLabelModule, InputTextModule],
    template: `
        <app-docptviewer [docs]="docs">
            <ark-iftalabel>
                <input type="text" arkInputText [(ngModel)]="value" />
                <label>Username</label>
            </ark-iftalabel>
        </app-docptviewer>
    `
})
export class PTViewer {
    value: string = '';
    docs = [{ data: getPTOptions('IftaLabel'), key: 'IftaLabel' }];
}
