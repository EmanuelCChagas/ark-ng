import { Component } from '@angular/core';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';
import { AppCode } from '@/components/doc/app.code';
import { SkeletonModule } from 'ark-ng/skeleton';

@Component({
    selector: 'card-doc',
    standalone: true,
    imports: [AppDocSectionText, AppCode, SkeletonModule],
    template: `
        <app-docsectiontext>
            <p>Sample Card implementation using different Skeleton components and Tailwind CSS utilities.</p>
        </app-docsectiontext>
        <div class="card">
            <div class="rounded border border-surface-200 dark:border-surface-700 p-6 bg-surface-0 dark:bg-surface-900">
                <div class="flex mb-4">
                    <ark-skeleton shape="circle" size="4rem" class="mr-2" />
                    <div>
                        <ark-skeleton width="10rem" class="mb-2" />
                        <ark-skeleton width="5rem" class="mb-2" />
                        <ark-skeleton height=".5rem" />
                    </div>
                </div>
                <ark-skeleton width="100%" height="150px" />
                <div class="flex justify-between mt-4">
                    <ark-skeleton width="4rem" height="2rem" />
                    <ark-skeleton width="4rem" height="2rem" />
                </div>
            </div>
        </div>
        <app-code></app-code>
    `
})
export class CardDoc {}
