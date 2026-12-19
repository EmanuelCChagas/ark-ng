import { Component } from '@angular/core';
import { BadgeModule } from 'ark-ng/badge';
import { AppCode } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';

@Component({
    selector: 'size-doc',
    standalone: true,
    imports: [BadgeModule, AppCode, AppDocSectionText],
    template: `
        <app-docsectiontext>
            <p>Badge sizes are adjusted with the <i>badgeSize</i> property that accepts <i>small</i>, <i>large</i> and <i>xlarge</i> as the possible alternatives to the default size. Currently sizes only apply to component mode.</p>
        </app-docsectiontext>
        <div class="card flex justify-center gap-1 items-end">
            <ark-badge value="8" badgeSize="xlarge" severity="success" />
            <ark-badge value="6" badgeSize="large" severity="warn" />
            <ark-badge value="4" severity="info" />
            <ark-badge value="2" badgeSize="small" />
        </div>
        <app-code></app-code>
    `
})
export class SizeDoc {}
