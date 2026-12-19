import { AppDocPtViewer, getPTOptions } from '@/components/doc/app.docptviewer';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ButtonModule } from 'ark-ng/button';
import { StepperModule } from 'ark-ng/stepper';

@Component({
    selector: 'stepper-pt-viewer',
    standalone: true,
    imports: [CommonModule, AppDocPtViewer, StepperModule, ButtonModule],
    template: `
        <app-docptviewer [docs]="docs">
            <ark-stepper [value]="1" class="basis-[50rem]">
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
        </app-docptviewer>
    `
})
export class PTViewer {
    docs = [
        {
            data: getPTOptions('Stepper'),
            key: 'Stepper'
        },
        {
            data: getPTOptions('StepperSeparator'),
            key: 'StepperSeparator'
        },
        {
            data: getPTOptions('StepList'),
            key: 'StepList'
        },
        {
            data: getPTOptions('Step'),
            key: 'Step'
        },
        {
            data: getPTOptions('StepPanels'),
            key: 'StepPanels'
        },
        {
            data: getPTOptions('StepPanel'),
            key: 'StepPanel'
        }
    ];
}
