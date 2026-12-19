import { Component, OnInit } from '@angular/core';
import { MenuItem } from 'ark-ng/api';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';
import { AppCode } from '@/components/doc/app.code';
import { ToolbarModule } from 'ark-ng/toolbar';
import { ButtonModule } from 'ark-ng/button';
import { SplitButtonModule } from 'ark-ng/splitbutton';
import { InputTextModule } from 'ark-ng/inputtext';
import { IconFieldModule } from 'ark-ng/iconfield';
import { InputIconModule } from 'ark-ng/inputicon';

@Component({
    selector: 'basic-doc',
    standalone: true,
    imports: [AppDocSectionText, AppCode, ToolbarModule, ButtonModule, SplitButtonModule, InputTextModule, IconFieldModule, InputIconModule],
    template: `
        <app-docsectiontext>
            <p>
                Toolbar is a grouping component for buttons and other content. Its content can be placed inside the
                <i>start</i>, <i>center</i> and <i>end</i> sections.
            </p>
        </app-docsectiontext>
        <div class="card">
            <ark-toolbar>
                <ng-template #start>
                    <ark-button icon="pi pi-plus" class="mr-2" text severity="secondary" />
                    <ark-button icon="pi pi-print" class="mr-2" text severity="secondary" />
                    <ark-button icon="pi pi-upload" text severity="secondary" />
                </ng-template>
                <ng-template #center>
                    <ark-iconfield iconPosition="left">
                        <ark-inputicon class="pi pi-search" />
                        <input type="text" arkInputText placeholder="Search" />
                    </ark-iconfield>
                </ng-template>
                <ng-template #end>
                    <ark-splitbutton label="Save" [model]="items" />
                </ng-template>
            </ark-toolbar>
        </div>
        <app-code></app-code>
    `
})
export class BasicDoc implements OnInit {
    items: MenuItem[] | undefined;

    ngOnInit() {
        this.items = [
            {
                label: 'Update',
                icon: 'pi pi-refresh'
            },
            {
                label: 'Delete',
                icon: 'pi pi-times'
            }
        ];
    }
}
