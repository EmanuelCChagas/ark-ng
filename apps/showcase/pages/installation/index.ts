import { DownloadDoc } from '@/doc/installation/download-doc';
import { ExamplesDoc } from '@/doc/installation/examples-doc';
import { NextStepsDoc } from '@/doc/installation/nextsteps-doc';
import { ProviderDoc } from '@/doc/installation/provider-doc';
import { VerifyDoc } from '@/doc/installation/verify-doc';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { AppDoc } from '@/components/doc/app.doc';

@Component({
    standalone: true,
    imports: [CommonModule, AppDoc],
    template: `<app-doc docTitle="Getting Started - ArkNG" header="Installation" description="Setting up ArkNG in an Angular 22 project." [docs]="docs" docType="page"></app-doc>`
})
export class InstallationDemo {
    docs = [
        {
            id: 'download',
            label: 'Download',
            component: DownloadDoc
        },
        {
            id: 'provider',
            label: 'Provider',
            component: ProviderDoc
        },
        {
            id: 'verify',
            label: 'Verify',
            component: VerifyDoc
        },
        {
            id: 'tailwind-migration',
            label: 'Tailwind & Migration CLI',
            component: ExamplesDoc
        },
        {
            id: 'nextsteps',
            label: 'Next Steps',
            component: NextStepsDoc
        }
    ];
}
