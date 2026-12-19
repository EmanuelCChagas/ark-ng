import { Component } from '@angular/core';
import { AppCode } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';
import { ButtonModule } from 'ark-ng/button';
import { RouterModule } from '@angular/router';

@Component({
    selector: 'link-doc',
    standalone: true,
    imports: [AppCode, AppDocSectionText, ButtonModule, RouterModule],
    template: `
        <app-docsectiontext>
            <p>A button can be rendered as a link when <i>link</i> property is present, while the <i>arkButton</i> directive can be applied on an anchor element to style the link as a button.</p>
        </app-docsectiontext>
        <div class="card flex justify-center gap-4">
            <ark-button label="Link" link />
            <a href="https://angular.dev/" arkButton target="_blank" rel="noopener noreferrer">
                <span arkButtonLabel>Angular Website</span>
            </a>
            <a routerLink="/" arkButton>
                <span arkButtonLabel>Router Link</span>
            </a>
        </div>
        <app-code></app-code>
    `
})
export class LinkDoc {}
