import { AppDocPtViewer, getPTOptions } from '@/components/doc/app.docptviewer';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { OrganizationChartModule } from 'ark-ng/organizationchart';

@Component({
    selector: 'organizationchart-pt-viewer',
    standalone: true,
    imports: [CommonModule, AppDocPtViewer, OrganizationChartModule],
    template: `
        <app-docptviewer [docs]="docs">
            <ark-organizationchart [value]="data" [collapsible]="true">
                <ng-template let-node arkTemplate="default">
                    <span>{{ node.label }}</span>
                </ng-template>
            </ark-organizationchart>
        </app-docptviewer>
    `
})
export class PTViewer {
    data = [
        {
            label: 'Argentina',
            expanded: true,
            children: [
                {
                    label: 'Argentina',
                    expanded: true,
                    children: [
                        {
                            label: 'Argentina'
                        },
                        {
                            label: 'Croatia'
                        }
                    ]
                },
                {
                    label: 'France',
                    expanded: true,
                    children: [
                        {
                            label: 'France'
                        },
                        {
                            label: 'Morocco'
                        }
                    ]
                }
            ]
        }
    ];

    docs = [
        {
            data: getPTOptions('OrganizationChart'),
            key: 'OrganizationChart'
        }
    ];
}
