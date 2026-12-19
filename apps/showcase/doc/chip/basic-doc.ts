import { Component } from '@angular/core';
import { AppCode } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';
import { ChipModule } from 'ark-ng/chip';

@Component({
    selector: 'basic-doc',
    standalone: true,
    imports: [AppCode, AppDocSectionText, ChipModule],
    template: `
        <app-docsectiontext>
            <p>
                A basic chip with a text is created with the <i>label</i> property. In addition when <i>removable</i> is added, a delete icon is displayed to remove a chip, the optional <i>onRemove</i> event is available to get notified when a chip
                is hidden.
            </p>
        </app-docsectiontext>
        <div class="card flex items-center gap-2 flex-wrap">
            <ark-chip label="Action" />
            <ark-chip label="Comedy" />
            <ark-chip label="Mystery" />
            <ark-chip label="Thriller" [removable]="true" />
        </div>
        <app-code></app-code>
    `
})
export class BasicDoc {}
