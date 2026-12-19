import { DeferredDemo } from '@/components/demo/deferreddemo';
import { AppCode } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';
import { NodeService } from '@/service/nodeservice';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component } from '@angular/core';
import { TreeNode } from 'ark-ng/api';
import { ButtonModule } from 'ark-ng/button';
import { DialogModule } from 'ark-ng/dialog';
import { TreeTableModule } from 'ark-ng/treetable';

@Component({
    selector: 'flexiblescroll-doc',
    standalone: true,
    imports: [TreeTableModule, ButtonModule, DialogModule, AppCode, AppDocSectionText, DeferredDemo],
    template: ` <app-docsectiontext>
            <p>
                Flex scroll feature makes the scrollable viewport section dynamic instead of a fixed value so that it can grow or shrink relative to the parent size of the table. Click the button below to display a maximizable Dialog where data
                viewport adjusts itself according to the size changes.
            </p>
        </app-docsectiontext>
        <div class="card flex justify-center">
            <ark-deferred-demo (load)="loadDemoData()">
                <ark-button label="Show" icon="pi pi-external-link" (onClick)="dialogVisible = true" />
                <ark-dialog [(visible)]="dialogVisible" header="Flex Scroll" [style]="{ width: '75vw' }" maximizable modal [contentStyle]="{ height: '300px' }">
                    <ng-template #content>
                        <ark-treetable [value]="files" [scrollable]="true" scrollHeight="flex" [tableStyle]="{ 'min-width': '50rem' }">
                            <ng-template #header>
                                <tr>
                                    <th>Name</th>
                                    <th>Size</th>
                                    <th>Type</th>
                                </tr>
                            </ng-template>
                            <ng-template #body let-rowNode let-rowData="rowData">
                                <tr [ttRow]="rowNode">
                                    <td>
                                        <div class="flex items-center gap-2">
                                            <ark-treetable-toggler [rowNode]="rowNode" />
                                            <span>{{ rowData.name }}</span>
                                        </div>
                                    </td>
                                    <td>{{ rowData.size }}</td>
                                    <td>{{ rowData.type }}</td>
                                </tr>
                            </ng-template>
                        </ark-treetable>
                    </ng-template>
                    <ng-template #footer>
                        <ark-button label="Ok" icon="pi pi-check" (onClick)="dialogVisible = false" />
                    </ng-template>
                </ark-dialog>
            </ark-deferred-demo>
        </div>
        <app-code></app-code>`,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ScrollFlexibleDoc {
    files!: TreeNode[];

    dialogVisible: boolean = false;

    constructor(
        private nodeService: NodeService,
        private cd: ChangeDetectorRef
    ) {}

    loadDemoData() {
        this.nodeService.getFilesystem().then((files) => {
            this.files = files;
            this.cd.markForCheck();
        });
    }
}
