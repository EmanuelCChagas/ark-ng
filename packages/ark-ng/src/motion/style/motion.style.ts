import { Injectable } from '@angular/core';
import { BaseStyle } from 'ark-ng/base';

const style = /*css*/ `
    .ark-motion {
        display: block;
    }
`;

const classes = {
    root: 'ark-motion'
};

@Injectable()
export class MotionStyle extends BaseStyle {
    name = 'motion';

    style = style;

    classes = classes;
}

/**
 *
 * Motion and MotionDirective provide an easy way to add motion effects to Angular applications.
 *
 * [Live Demo](https://www.primeng.org/motion)
 *
 * @module motionstyle
 *
 */
export enum MotionClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-motion'
}

export interface MotionStyle extends BaseStyle {}
