import { Component } from '@angular/core';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';
import { AppCode } from '@/components/doc/app.code';
import { StepperModule } from 'ark-ng/stepper';

@Component({
    selector: 'stepsonly',
    standalone: true,
    imports: [AppDocSectionText, AppCode, StepperModule],
    template: `
        <app-docsectiontext>
            <p>Use Stepper with a <i>StepList</i> only for custom requirements where a progress indicator is needed.</p>
        </app-docsectiontext>
        <div class="card flex justify-center">
            <ark-stepper [value]="1" class="basis-[50rem]">
                <ark-step-list>
                    <ark-step [value]="1">Design</ark-step>
                    <ark-step [value]="2">Development</ark-step>
                    <ark-step [value]="3">QA</ark-step>
                </ark-step-list>
            </ark-stepper>
        </div>
        <app-code></app-code>
    `
})
export class StepsOnlyDoc {}
