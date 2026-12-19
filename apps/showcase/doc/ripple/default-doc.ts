import { Component } from '@angular/core';
import { RippleModule } from 'ark-ng/ripple';
import { AppCode } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';

@Component({
    selector: 'default-doc',
    standalone: true,
    imports: [RippleModule, AppCode, AppDocSectionText],
    template: `
        <app-docsectiontext>
            <p>Default Demo Content.</p>
        </app-docsectiontext>
        <div class="card flex flex-col items-center gap-4">
            <span
                >Ripple option at the
                <span class="mx-1 h-8 w-8 rounded-border inline-flex items-center justify-center bg-primary text-primary-contrast"><i class="pi pi-palette"></i></span>
                configurator needs to be turned on for the demo.</span
            >
            <div arkRipple class="ripple-box">Default</div>
        </div>
        <app-code></app-code>
    `,
    styles: [
        `
            :host {
                .ripple-box {
                    display: flex;
                    user-select: none;
                    justify-content: center;
                    align-items: center;
                    padding: 3rem;
                    font-weight: bold;
                    background: var(--ark-content-background);
                    border: 1px solid var(--ark-content-border-color);
                    border-radius: var(--ark-content-border-radius);
                }
            }
        `
    ]
})
export class DefaultDoc {}
