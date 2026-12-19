import { Injectable } from '@angular/core';
import { style } from './progressbar.css';
import { BaseStyle } from 'ark-ng/base';

const classes = {
    root: ({ instance }) => [
        'ark-progressbar ark-component',
        {
            'ark-progressbar-determinate': instance.mode == 'determinate',
            'ark-progressbar-indeterminate': instance.mode == 'indeterminate'
        }
    ],
    value: 'ark-progressbar-value',
    label: 'ark-progressbar-label'
};

@Injectable()
export class ProgressBarStyle extends BaseStyle {
    name = 'progressbar';

    style = style;

    classes = classes;
}

/**
 *
 * ProgressBar is a process status indicator.
 *
 * [Live Demo](https://www.primeng.org/progressbar)
 *
 * @module progressbarstyle
 *
 */
export enum ProgressBarClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-progressbar',
    /**
     * Class name of the value element
     */
    value = 'ark-progressbar-value',
    /**
     * Class name of the label element
     */
    label = 'ark-progressbar-label'
}

export interface ProgressBarStyle extends BaseStyle {}
