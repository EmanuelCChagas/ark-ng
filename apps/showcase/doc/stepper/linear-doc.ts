import { Component } from '@angular/core';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';
import { AppCode } from '@/components/doc/app.code';
import { StepperModule } from 'ark-ng/stepper';
import { ButtonModule } from 'ark-ng/button';

@Component({
    selector: 'linear-doc',
    standalone: true,
    imports: [AppDocSectionText, AppCode, StepperModule, ButtonModule],
    template: `
        <app-docsectiontext>
            <p>When <i>linear</i> property is set to true, current step must be completed in order to move to the next step.</p>
        </app-docsectiontext>
        <div class="card flex justify-center">
            <ark-stepper [value]="1" class="basis-[50rem]" [linear]="true">
                <ark-step-list>
                    <ark-step [value]="1">Header I</ark-step>
                    <ark-step [value]="2">Header II</ark-step>
                    <ark-step [value]="3">Header II</ark-step>
                </ark-step-list>
                <ark-step-panels>
                    <ark-step-panel [value]="1">
                        <ng-template #content let-activateCallback="activateCallback">
                            <div class="flex flex-col h-48">
                                <div class="border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium">Content I</div>
                            </div>
                            <div class="flex pt-6 justify-end">
                                <ark-button label="Next" icon="pi pi-arrow-right" iconPos="right" (onClick)="activateCallback(2)" />
                            </div>
                        </ng-template>
                    </ark-step-panel>

                    <ark-step-panel [value]="2">
                        <ng-template #content let-activateCallback="activateCallback">
                            <div class="flex flex-col h-48">
                                <div class="border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium">Content II</div>
                            </div>
                            <div class="flex pt-6 justify-between">
                                <ark-button label="Back" severity="secondary" icon="pi pi-arrow-left" (onClick)="activateCallback(1)" />
                                <ark-button label="Next" icon="pi pi-arrow-right" iconPos="right" (onClick)="activateCallback(3)" />
                            </div>
                        </ng-template>
                    </ark-step-panel>

                    <ark-step-panel [value]="3">
                        <ng-template #content let-activateCallback="activateCallback">
                            <div class="flex flex-col h-48">
                                <div class="border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium">Content III</div>
                            </div>
                            <div class="flex pt-6 justify-start">
                                <ark-button label="Back" icon="pi pi-arrow-left" iconPos="right" (onClick)="activateCallback(2)" />
                            </div>
                        </ng-template>
                    </ark-step-panel>
                </ark-step-panels>
            </ark-stepper>
        </div>
        <app-code></app-code>
    `
})
export class LinearDoc {}
