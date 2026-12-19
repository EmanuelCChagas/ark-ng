import { NodeService } from '@/service/nodeservice';
import { Component, inject } from '@angular/core';
import { MessageService } from 'ark-ng/api';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TreeSelectModule } from 'ark-ng/treeselect';
import { ButtonModule } from 'ark-ng/button';
import { ToastModule } from 'ark-ng/toast';
import { MessageModule } from 'ark-ng/message';
import { AppCode } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';

@Component({
    selector: 'templatedrivenforms-doc',
    standalone: true,
    imports: [CommonModule, FormsModule, TreeSelectModule, ButtonModule, ToastModule, MessageModule, AppCode, AppDocSectionText],
    template: `
        <app-docsectiontext> </app-docsectiontext>
        <ark-toast />
        <div class="card flex justify-center">
            <form #exampleForm="ngForm" (ngSubmit)="onSubmit(exampleForm)" class="flex flex-col gap-4 w-full md:w-80">
                <div class="flex flex-col gap-1">
                    <ark-treeselect #node="ngModel" [(ngModel)]="selectedNodes" [invalid]="node.invalid && exampleForm.submitted" name="node" class="md:w-80 w-full" [options]="nodes" placeholder="Select Item" required />
                    @if (node.invalid && exampleForm.submitted) {
                        <ark-message severity="error" size="small" variant="simple">Selection is required.</ark-message>
                    }
                </div>
                <button arkButton severity="secondary" type="submit"><span arkButtonLabel>Submit</span></button>
            </form>
        </div>
        <app-code></app-code>
    `
})
export class TemplateDrivenFormsDoc {
    messageService = inject(MessageService);

    selectedNodes: any;

    nodes!: any[];

    constructor(private nodeService: NodeService) {
        this.nodeService.getFiles().then((files) => (this.nodes = files));
    }

    onSubmit(form: any) {
        if (form.valid) {
            this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Form Submitted', life: 3000 });
            form.resetForm();
        }
    }
}
