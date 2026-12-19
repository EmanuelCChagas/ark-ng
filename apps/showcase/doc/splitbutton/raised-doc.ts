import { Component } from '@angular/core';
import { MenuItem, MessageService } from 'ark-ng/api';
import { AppCode } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';
import { SplitButtonModule } from 'ark-ng/splitbutton';
import { ToastModule } from 'ark-ng/toast';
import { RouterModule } from '@angular/router';

@Component({
    selector: 'raised-doc',
    standalone: true,
    imports: [AppCode, AppDocSectionText, SplitButtonModule, ToastModule, RouterModule],
    template: `
        <app-docsectiontext>
            <p>Raised buttons display a shadow to indicate elevation.</p>
        </app-docsectiontext>
        <div class="card flex justify-center flex-wrap gap-4">
            <ark-toast />
            <ark-splitbutton label="Primary" [model]="items" (onClick)="save('info')" raised />
            <ark-splitbutton label="Secondary" [model]="items" (onClick)="save('info')" raised severity="secondary" />
            <ark-splitbutton label="Success" [model]="items" (onClick)="save('info')" raised severity="success" />
            <ark-splitbutton label="Info" [model]="items" (onClick)="save('info')" raised severity="info" />
            <ark-splitbutton label="Warning" [model]="items" (onClick)="save('info')" raised severity="warn" />
            <ark-splitbutton label="Help" [model]="items" (onClick)="save('info')" raised severity="help" />
            <ark-splitbutton label="Danger" [model]="items" (onClick)="save('info')" raised severity="danger" />
            <ark-splitbutton label="Contrast" (onClick)="save('info')" [model]="items" severity="contrast" />
        </div>
        <app-code></app-code>
    `,
    providers: [MessageService]
})
export class RaisedDoc {
    items: MenuItem[];

    constructor(private messageService: MessageService) {
        this.items = [
            {
                label: 'Update',
                command: () => {
                    this.update();
                }
            },
            {
                label: 'Delete',
                command: () => {
                    this.delete();
                }
            },
            { label: 'Angular.dev', url: 'https://angular.dev' },
            { separator: true },
            { label: 'Upload', routerLink: ['/fileupload'] }
        ];
    }

    save(severity: string) {
        this.messageService.add({ severity: severity, summary: 'Success', detail: 'Data Saved' });
    }

    update() {
        this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Data Updated' });
    }

    delete() {
        this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Data Deleted' });
    }
}
