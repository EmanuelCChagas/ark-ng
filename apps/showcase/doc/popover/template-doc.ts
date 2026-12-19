import { Component } from '@angular/core';
import { PopoverModule } from 'ark-ng/popover';
import { ButtonModule } from 'ark-ng/button';
import { AppCode } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';

@Component({
    selector: 'template-doc',
    standalone: true,
    imports: [PopoverModule, ButtonModule, AppCode, AppDocSectionText],
    template: `
        <app-docsectiontext>
            <p>Content of the OverlayPanel is defined by <i>content</i> template.</p>
        </app-docsectiontext>
        <div class="card flex justify-center">
            <ark-popover #op>
                <ng-template #content>
                    <h4>Custom Content</h4>
                </ng-template>
            </ark-popover>
            <ark-button (click)="op.toggle($event)" icon="pi pi-image" label="Show"></ark-button>
        </div>
        <app-code></app-code>
    `
})
export class TemplateDoc {}
