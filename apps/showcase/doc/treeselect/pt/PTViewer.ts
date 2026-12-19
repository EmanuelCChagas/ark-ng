import { AppDocPtViewer, getPTOptions } from '@/components/doc/app.docptviewer';
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TreeNode } from 'ark-ng/api';
import { TreeSelectModule } from 'ark-ng/treeselect';
import { NodeService } from '@/service/nodeservice';

@Component({
    selector: 'treeselect-pt-viewer',
    standalone: true,
    imports: [CommonModule, AppDocPtViewer, TreeSelectModule, FormsModule],
    providers: [NodeService],
    template: `
        <app-docptviewer [docs]="docs">
            <ark-treeselect [(ngModel)]="selectedNodes" [options]="nodes" selectionMode="checkbox" [filter]="true" [showClear]="true" placeholder="Select Item" class="md:w-80 w-full"> </ark-treeselect>
        </app-docptviewer>
    `
})
export class PTViewer implements OnInit {
    selectedNodes: TreeNode | null = null;

    nodes: TreeNode[] | undefined;

    docs = [{ data: getPTOptions('TreeSelect'), key: 'TreeSelect' }];

    constructor(private nodeService: NodeService) {}

    ngOnInit() {
        this.nodeService.getFiles().then((files) => (this.nodes = files));
    }
}
