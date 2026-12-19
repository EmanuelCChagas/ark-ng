import { Component } from '@angular/core';
import { IconFieldModule } from 'ark-ng/iconfield';
import { InputIconModule } from 'ark-ng/inputicon';
import { InputTextModule } from 'ark-ng/inputtext';
import { AppCodeModule } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';

@Component({
    selector: 'basic-doc',
    standalone: true,
    imports: [AppDocSectionText, AppCodeModule, IconFieldModule, InputIconModule, InputTextModule],
    template: `
        <app-docsectiontext>
            <p>
                A group is created by wrapping the input and icon with the <i>IconField</i> component. Each icon is defined as a child of <i>InputIcon</i> component. In addition, position of the icon can be changed using <i>iconPosition</i> property
                that the default value is <i>right</i> and also <i>left</i> option is available.
            </p>
        </app-docsectiontext>
        <div class="card flex flex-wrap justify-center gap-4">
            <ark-iconfield>
                <ark-inputicon class="pi pi-search" />
                <input type="text" arkInputText placeholder="Search" />
            </ark-iconfield>
            <ark-iconfield>
                <input type="text" arkInputText />
                <ark-inputicon class="pi pi-spinner pi-spin" />
            </ark-iconfield>
        </div>
        <app-code></app-code>
    `
})
export class BasicDoc {}
