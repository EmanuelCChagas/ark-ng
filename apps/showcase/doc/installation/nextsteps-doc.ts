import { Component } from '@angular/core';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';
import { RouterModule } from '@angular/router';

@Component({
    selector: 'nextsteps-doc',
    standalone: true,
    imports: [AppDocSectionText, RouterModule],
    template: `
        <app-docsectiontext>
            <p>Once ArkNG is up and running in your Angular 22 application, explore the following guides to customize theming, Tailwind integration, and AI tooling:</p>
            <ul class="leading-relaxed">
                <li><a [routerLink]="'/configuration'" class="doc-link">Global configuration</a></li>
                <li><a [routerLink]="'/theming/styled'" class="doc-link">Design tokens &amp; styled mode</a></li>
                <li><a [routerLink]="'/tailwind'" class="doc-link">Built-in Tailwind CSS plugin</a></li>
                <li><a [routerLink]="'/mcp'" class="doc-link">ArkNG MCP server for AI assistants</a></li>
                <li><a href="https://github.com/EmanuelCChagas/ark-ng" target="_blank" rel="noopener noreferrer" class="doc-link">Source code &amp; issues on GitHub</a></li>
            </ul>
        </app-docsectiontext>
    `
})
export class NextStepsDoc {}
