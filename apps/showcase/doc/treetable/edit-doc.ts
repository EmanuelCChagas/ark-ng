import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TreeTableModule } from 'ark-ng/treetable';
import { InputTextModule } from 'ark-ng/inputtext';
import { AppCodeComponent } from '@/components/doc/app.code.component';
import { AppDocSectionTextComponent } from '@/components/doc/app.docsectiontext.component';
import { DeferredDemo } from '@/components/demo/deferreddemo';
import { NodeService } from '@/service/nodeservice';
import { TreeNode } from 'ark-ng/api';

interface Column {
    field: string;
    header: string;
}

@Component({
    selector: 'edit-doc',
    standalone: true,
    imports: [CommonModule, FormsModule, TreeTableModule, InputTextModule, AppCodeComponent, AppDocSectionTextComponent, DeferredDemo],
    template: `
        <app-docsectiontext>
            <p>Incell editing is enabled by defining input elements with <i>treeTableCellEditor</i>.</p>
        </app-docsectiontext>
        <div class="card">
            <ark-deferred-demo (load)="loadDemoData()">
                <ark-treetable [value]="files" [columns]="cols" [scrollable]="true" [tableStyle]="{ 'min-width': '50rem' }">
                    <ng-template arkTemplate="header" let-columns>
                        <tr>
                            <th *ngFor="let col of columns">
                                {{ col.header }}
                            </th>
                        </tr>
                    </ng-template>
                    <ng-template arkTemplate="body" let-rowNode let-rowData="rowData" let-columns="columns">
                        <tr [ttRow]="rowNode">
                            <td *ngFor="let col of columns; let i = index" ttEditableColumn [ttEditableColumnDisabled]="i == 0" [ngClass]="{ 'p-toggler-column': i === 0 }">
                                <ark-treeTableToggler [rowNode]="rowNode" *ngIf="i === 0" />
                                <ark-treetableCellEditor>
                                    <ng-template arkTemplate="input">
                                        <input arkInputText type="text" [(ngModel)]="rowData[col.field]" />
                                    </ng-template>
                                    <ng-template arkTemplate="output">{{ rowData[col.field] }}</ng-template>
                                </ark-treetableCellEditor>
                            </td>
                        </tr>
                    </ng-template>
                </ark-treetable>
            </ark-deferred-demo>
        </div>
        <app-code></app-code>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class EditDoc {
    files!: TreeNode[];

    cols!: Column[];

    constructor(private nodeService: NodeService) {}

    loadDemoData() {
        this.nodeService.getFilesystem().then((files) => (this.files = files));
        this.cols = [
            { field: 'name', header: 'Name' },
            { field: 'size', header: 'Size' },
            { field: 'type', header: 'Type' }
        ];
    }
}
