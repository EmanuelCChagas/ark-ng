import { Injectable } from '@angular/core';
import { BaseStyle } from 'ark-ng/base';

const classes = {
    root: ({ instance }) => [
        'ark-step',
        {
            'ark-step-active': instance.active(),
            'ark-disabled': instance.isStepDisabled()
        }
    ],
    header: 'ark-step-header',
    number: 'ark-step-number',
    title: 'ark-step-title'
};

@Injectable()
export class StepStyle extends BaseStyle {
    name = 'step';

    classes = classes;
}

/**
 *
 * Stepper is a component that streamlines a wizard-like workflow, organizing content into coherent steps and visually guiding users through a numbered progression in a multi-step process.
 *
 * [Live Demo](https://www.primeng.org/stepper/)
 *
 * @module stepstyle
 *
 */
export enum StepClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-step',
    /**
     * Class name of the header element
     */
    header = 'ark-step-header',
    /**
     * Class name of the number element
     */
    number = 'ark-step-number',
    /**
     * Class name of the title element
     */
    title = 'ark-step-title'
}

export interface StepStyle extends BaseStyle {}
