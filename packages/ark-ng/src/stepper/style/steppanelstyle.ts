import { Injectable } from '@angular/core';
import { BaseStyle } from 'ark-ng/base';

const classes = {
    root: ({ instance }) => [
        'ark-steppanel',
        {
            'ark-steppanel-active': instance.isVertical() && instance.active()
        }
    ],
    contentWrapper: 'ark-steppanel-content-wrapper',
    content: 'ark-steppanel-content'
};

@Injectable()
export class StepPanelStyle extends BaseStyle {
    name = 'steppanel';

    classes = classes;
}

/**
 *
 * StepPanel is a helper component for Stepper component.
 *
 * [Live Demo](https://www.primeng.org/stepper/)
 *
 * @module steppanelstyle
 *
 */
export enum StepPanelClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-steppanel',

    /**
     * Class name of the content wrapper element
     */
    contentWrapper = 'ark-steppanel-content-wrapper',

    /**
     * Class name of the content element
     */
    content = 'ark-steppanel-content'
}

export interface StepPanelStyle extends BaseStyle {}
