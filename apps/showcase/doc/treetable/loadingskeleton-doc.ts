import { DeferredDemo } from '@/components/demo/deferreddemo';
import { AppCode } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';
import { NodeService } from '@/service/nodeservice';
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TreeNode } from 'ark-ng/api';
import { SkeletonModule } from 'ark-ng/skeleton';
import { TreeTableModule } from 'ark-ng/treetable';

@Component({
    selector: 'loadingskeleton-doc',
    standalone: true,
    imports: [TreeTableModule, AppDocSectionText, AppCode, DeferredDemo, SkeletonModule],
    template: ` <app-docsectiontext>
            <p>Skeleton component can be used as a placeholder during the loading process.</p>
        </app-docsectiontext>
        <ark-deferred-demo (load)="loadDemoData()">
            <div class="card">
                <ark-treetable [value]="files()" [scrollable]="true" [tableStyle]="{ 'min-width': '50rem' }">
                    <ng-template #header>
                        <tr>
                            <th>Name</th>
                            <th>Size</th>
                            <th>Type</th>
                        </tr>
                    </ng-template>
                    <ng-template #body>
                        <tr>
                            <td><ark-skeleton /></td>
                            <td><ark-skeleton /></td>
                            <td><ark-skeleton /></td>
                        </tr>
                    </ng-template>
                </ark-treetable>
            </div>
        </ark-deferred-demo>
        <app-code></app-code>`,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoadingSkeletonDoc {
    files = signal<TreeNode[]>([]);

    constructor(private nodeService: NodeService) {}

    loadDemoData() {
        this.nodeService.getFilesystem().then((files) => this.files.set(files));
    }
}
