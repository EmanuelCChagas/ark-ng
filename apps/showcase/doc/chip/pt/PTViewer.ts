import { AppDocPtViewer, getPTOptions } from '@/components/doc/app.docptviewer';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ChipModule } from 'ark-ng/chip';

@Component({
    selector: 'chip-pt-viewer',
    standalone: true,
    imports: [CommonModule, AppDocPtViewer, ChipModule],
    template: `
        <app-docptviewer [docs]="docs">
            <div class="flex flex-wrap gap-4">
                <ark-chip label="Action"></ark-chip>
                <ark-chip label="Comedy"></ark-chip>
                <ark-chip label="Mystery"></ark-chip>
                <ark-chip label="Thriller" [removable]="true"></ark-chip>
            </div>
        </app-docptviewer>
    `
})
export class PTViewer {
    docs = [
        {
            data: getPTOptions('Chip'),
            key: 'Chip'
        }
    ];
}
