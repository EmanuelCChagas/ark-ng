import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';

@Component({
    selector: 'base-doc',
    standalone: true,
    imports: [CommonModule, AppDocSectionText],
    template: `<app-docsectiontext>
        <p>
            In the new theme section, the built-in <i>Aura</i> theme is available to use as the base for creating custom themes.
        </p>
    </app-docsectiontext>`
})
export class BaseDoc {}
