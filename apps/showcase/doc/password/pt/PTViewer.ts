import { AppDocPtViewer, getPTOptions } from '@/components/doc/app.docptviewer';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PasswordModule } from 'ark-ng/password';

@Component({
    selector: 'password-pt-viewer',
    standalone: true,
    imports: [CommonModule, AppDocPtViewer, PasswordModule, FormsModule],
    template: `
        <app-docptviewer [docs]="docs">
            <ark-password [(ngModel)]="value" [toggleMask]="true"></ark-password>
        </app-docptviewer>
    `
})
export class PTViewer {
    value: string | null = null;

    docs = [
        {
            data: getPTOptions('Password'),
            key: 'Password'
        }
    ];
}
