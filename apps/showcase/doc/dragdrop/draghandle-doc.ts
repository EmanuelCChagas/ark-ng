import { AppCode } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';
import { Component } from '@angular/core';
import { DragDropModule } from 'ark-ng/dragdrop';
import { PanelModule } from 'ark-ng/panel';

@Component({
    selector: 'draghandle-doc',
    standalone: true,
    imports: [DragDropModule, PanelModule, AppCode, AppDocSectionText],
    template: `
        <app-docsectiontext>
            <p><i>dragHandle</i> is used to restrict dragging unless mousedown occurs on the specified element. Panel below can only be dragged using its header.</p>
        </app-docsectiontext>
        <div class="card">
            <div arkDraggable dragHandle=".ark-panel-header" class="w-60">
                <ark-panel header="Drag Header"> Content </ark-panel>
            </div>
        </div>
        <app-code [extFiles]="['Product']"></app-code>
    `
})
export class DragHandleDoc {}
