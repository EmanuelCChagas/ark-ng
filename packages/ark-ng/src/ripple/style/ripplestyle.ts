import { Injectable } from '@angular/core';
import { style as ripple_style } from './ripple.css';
import { BaseStyle } from 'ark-ng/base';

const style = /*css*/ `
    ${ripple_style}

    /* For PrimeNG */
    .ark-ripple {
        overflow: hidden;
        position: relative;
    }

    .ark-ripple-disabled .ark-ink {
        display: none !important;
    }

    @keyframes ripple {
        100% {
            opacity: 0;
            transform: scale(2.5);
        }
    }
`;

const classes = {
    root: 'ark-ink'
};

@Injectable()
export class RippleStyle extends BaseStyle {
    name = 'ripple';

    style = style;

    classes = classes;
}

/**
 *
 * Ripple directive adds ripple effect to the host element.
 *
 * [Live Demo](https://www.primeng.org/ripple)
 *
 * @module ripplestyle
 *
 */

export enum RippleClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-ink'
}

export interface RippleStyle extends BaseStyle {}
