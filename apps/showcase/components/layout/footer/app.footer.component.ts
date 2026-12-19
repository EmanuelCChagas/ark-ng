import { Component } from '@angular/core';

@Component({
    selector: 'app-footer',
    standalone: true,
    template: `
        <div class="layout-footer">
            <div class="flex flex-wrap items-center justify-between gap-2 w-full">
                <span>
                    <strong>ArkNG {{ version }}</strong> — Independent MIT-licensed fork of PrimeNG v21.1.10, ported to Angular 22 with zero &#64;primeuix dependencies.
                </span>
                <a href="https://github.com/EmanuelCChagas/ark-ng" target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>
        </div>
    `
})
export class AppFooterComponent {
    version = 'v22.0.0';
}
