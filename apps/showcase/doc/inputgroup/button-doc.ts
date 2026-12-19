import { Component } from '@angular/core';
import { MenuItem } from 'ark-ng/api';
import { InputGroupModule } from 'ark-ng/inputgroup';
import { InputGroupAddonModule } from 'ark-ng/inputgroupaddon';
import { InputTextModule } from 'ark-ng/inputtext';
import { ButtonModule } from 'ark-ng/button';
import { MenuModule } from 'ark-ng/menu';
import { AppCodeModule } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';

@Component({
    selector: 'button-doc',
    standalone: true,
    imports: [AppDocSectionText, AppCodeModule, InputGroupModule, InputGroupAddonModule, InputTextModule, ButtonModule, MenuModule],
    template: `
        <app-docsectiontext>
            <p>Buttons can be placed at either side of an input element.</p>
        </app-docsectiontext>
        <div class="card flex flex-col md:flex-row gap-4">
            <ark-inputgroup>
                <ark-button label="Search" />
                <input arkInputText placeholder="Keyword" />
            </ark-inputgroup>

            <ark-inputgroup>
                <input arkInputText placeholder="Keyword" />
                <ark-inputgroup-addon>
                    <ark-button icon="pi pi-search" severity="secondary" variant="text" (click)="menu.toggle($event)" />
                </ark-inputgroup-addon>
            </ark-inputgroup>
            <ark-menu #menu [model]="items" popup styleClass="!min-w-fit" />

            <ark-inputgroup>
                <ark-inputgroup-addon>
                    <ark-button icon="pi pi-check" severity="secondary" />
                </ark-inputgroup-addon>
                <input arkInputText placeholder="Vote" />
                <ark-inputgroup-addon>
                    <ark-button icon="pi pi-times" severity="secondary" />
                </ark-inputgroup-addon>
            </ark-inputgroup>
        </div>
        <app-code></app-code>
    `
})
export class ButtonDoc {
    items: MenuItem[] | undefined;

    ngOnInit() {
        this.items = [{ label: 'Web Search' }, { label: 'AI Assistant' }, { label: 'History' }];
    }
}
