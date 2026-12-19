import { Component } from '@angular/core';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';
import { AppCode } from '@/components/doc/app.code';
import { StepperModule } from 'ark-ng/stepper';
import { ButtonModule } from 'ark-ng/button';

@Component({
    selector: 'vertical-doc',
    standalone: true,
    imports: [AppDocSectionText, AppCode, StepperModule, ButtonModule],
    template: `
        <app-docsectiontext>
            <p>Vertical layout requires <i>StepItem</i> as a wrapper of <i>Step</i> and <i>StepPanel</i> components.</p>
        </app-docsectiontext>
        <div class="card">
            <ark-stepper [value]="1">
                <ark-step-item [value]="1">
                    <ark-step>Header I</ark-step>
                    <ark-step-panel>
                        <ng-template #content let-activateCallback="activateCallback">
                            <div class="flex flex-col h-48">
                                <div class="border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium">Content I</div>
                            </div>
                            <div class="py-6">
                                <ark-button label="Next" (onClick)="activateCallback(2)" />
                            </div>
                        </ng-template>
                    </ark-step-panel>
                </ark-step-item>

                <ark-step-item [value]="2">
                    <ark-step>Header II</ark-step>
                    <ark-step-panel>
                        <ng-template #content let-activateCallback="activateCallback">
                            <div class="flex flex-col h-48">
                                <div class="border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium">Content II</div>
                            </div>
                            <div class="flex py-6 gap-2">
                                <ark-button label="Back" severity="secondary" (onClick)="activateCallback(1)" />
                                <ark-button label="Next" (onClick)="activateCallback(3)" />
                            </div>
                        </ng-template>
                    </ark-step-panel>
                </ark-step-item>

                <ark-step-item [value]="3">
                    <ark-step>Header III</ark-step>
                    <ark-step-panel>
                        <ng-template #content let-activateCallback="activateCallback">
                            <div class="flex flex-col h-48">
                                <div class="border-2 border-dashed border-surface-200 dark:border-surface-700 rounded bg-surface-50 dark:bg-surface-950 flex-auto flex justify-center items-center font-medium">Content III</div>
                            </div>
                            <div class="py-6">
                                <ark-button label="Back" severity="secondary" (onClick)="activateCallback(2)" />
                            </div>
                        </ng-template>
                    </ark-step-panel>
                </ark-step-item>
            </ark-stepper>
        </div>
        <app-code></app-code>
    `
})
export class VerticalDoc {}
