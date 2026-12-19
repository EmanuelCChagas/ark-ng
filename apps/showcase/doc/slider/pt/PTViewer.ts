import { CommonModule } from '@angular/common';
import { AppDocPtViewer } from '@/components/doc/app.docptviewer';
import { getPTOptions } from '@/components/doc/app.docptviewer';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SliderModule } from 'ark-ng/slider';

@Component({
    selector: 'slider-pt-viewer',
    standalone: true,
    imports: [CommonModule, AppDocPtViewer, SliderModule, FormsModule],
    template: `
        <app-docptviewer [docs]="docs">
            <ark-slider [(ngModel)]="value" class="w-56"></ark-slider>
        </app-docptviewer>
    `
})
export class PTViewer {
    value!: number;

    docs = [{ data: getPTOptions('Slider'), key: 'Slider' }];
}
