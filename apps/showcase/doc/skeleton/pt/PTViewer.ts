import { AppDocPtViewer, getPTOptions } from '@/components/doc/app.docptviewer';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { SkeletonModule } from 'ark-ng/skeleton';

@Component({
    selector: 'skeleton-pt-viewer',
    standalone: true,
    imports: [CommonModule, AppDocPtViewer, SkeletonModule],
    template: `
        <app-docptviewer [docs]="docs">
            <div class="w-full">
                <ark-skeleton styleClass="mb-2"></ark-skeleton>
                <ark-skeleton width="10rem" styleClass="mb-2"></ark-skeleton>
                <ark-skeleton width="5rem" styleClass="mb-2"></ark-skeleton>
                <ark-skeleton height="2rem" styleClass="mb-2"></ark-skeleton>
                <ark-skeleton width="10rem" height="4rem"></ark-skeleton>
            </div>
        </app-docptviewer>
    `
})
export class PTViewer {
    docs = [
        {
            data: getPTOptions('Skeleton'),
            key: 'Skeleton'
        }
    ];
}
