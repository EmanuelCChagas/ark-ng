import { Injectable } from '@angular/core';
import { style } from './progressspinner.css';
import { BaseStyle } from 'ark-ng/base';

const classes = {
    root: () => ['ark-progressspinner'],
    spin: 'ark-progressspinner-spin',
    circle: 'ark-progressspinner-circle'
};

@Injectable()
export class ProgressSpinnerStyle extends BaseStyle {
    name = 'progressspinner';

    style = style;

    classes = classes;
}

/**
 *
 * ProgressSpinner is a process status indicator.
 *
 * [Live Demo](https://www.primeng.org/progressspinner)
 *
 * @module progressspinnerstyle
 *
 */
export enum ProgressSpinnerClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-progressspinner',
    /**
     * Class name of the spin element
     */
    spin = 'ark-progressspinner-spin',
    /**
     * Class name of the circle element
     */
    circle = 'ark-progressspinner-circle'
}

export interface ProgressSpinnerStyle extends BaseStyle {}
