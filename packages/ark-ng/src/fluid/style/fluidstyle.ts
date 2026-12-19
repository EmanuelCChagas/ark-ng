import { Injectable } from '@angular/core';
import { BaseStyle } from 'ark-ng/base';

const classes = {
    root: 'ark-fluid'
};

@Injectable()
export class FluidStyle extends BaseStyle {
    name = 'fluid';

    classes = classes;
}

/**
 *
 * Fluid is a layout component to make descendant components span full width of their container.
 *
 * [Live Demo](https://www.primeng.org/fluid/)
 *
 * @module fluidstyle
 *
 */
export enum FluidClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-fluid'
}

export interface FluidStyle extends BaseStyle {}
