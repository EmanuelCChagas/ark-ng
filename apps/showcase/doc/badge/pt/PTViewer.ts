import { AppDocPtViewer, getPTOptions } from '@/components/doc/app.docptviewer';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { BadgeModule } from 'ark-ng/badge';
import { OverlayBadgeModule } from 'ark-ng/overlaybadge';

@Component({
    selector: 'badge-pt-viewer',
    standalone: true,
    imports: [CommonModule, AppDocPtViewer, BadgeModule, OverlayBadgeModule],
    template: `
        <app-docptviewer [docs]="docs">
            <div class="flex flex-wrap gap-8">
                <ark-badge value="2"></ark-badge>
                <ark-overlaybadge value="3">
                    <i class="pi pi-bell" style="font-size: 2rem"></i>
                </ark-overlaybadge>
            </div>
        </app-docptviewer>
    `
})
export class PTViewer {
    docs = [
        {
            data: getPTOptions('Badge'),
            key: 'Badge'
        },
        {
            data: getPTOptions('OverlayBadge'),
            key: 'OverlayBadge'
        }
    ];
}
