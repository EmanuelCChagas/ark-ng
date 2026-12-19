import { Component } from '@angular/core';
import { AppCode } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';
import { ButtonModule } from 'ark-ng/button';
import { CardModule } from 'ark-ng/card';

@Component({
    selector: 'advanced-doc',
    standalone: true,
    imports: [AppCode, AppDocSectionText, ButtonModule, CardModule],
    template: `
        <app-docsectiontext>
            <p>Card content can be customized further with <i>subHeader</i>, <i>header</i> and <i>footer</i> properties.</p>
        </app-docsectiontext>
        <div class="mb-4 p-8 flex items-center justify-center">
            <ark-card [style]="{ width: '25rem', overflow: 'hidden' }">
                <ng-template #header>
                    <img alt="Card" class="w-full" src="https://primefaces.org/cdn/primeng/images/card-ng.jpg" />
                </ng-template>
                <ng-template #title> Advanced Card </ng-template>
                <ng-template #subtitle> Card subtitle </ng-template>
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Inventore sed consequuntur error repudiandae numquam deserunt quisquam repellat libero asperiores earum nam nobis, culpa ratione quam perferendis esse, cupiditate neque
                    quas!
                </p>
                <ng-template #footer>
                    <div class="flex gap-4 mt-1">
                        <ark-button label="Cancel" severity="secondary" class="w-full" [outlined]="true" styleClass="w-full" />
                        <ark-button label="Save" class="w-full" styleClass="w-full" />
                    </div>
                </ng-template>
            </ark-card>
        </div>
        <app-code></app-code>
    `
})
export class AdvancedDoc {}
