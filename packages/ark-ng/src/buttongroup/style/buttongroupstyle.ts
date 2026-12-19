import { Injectable } from '@angular/core';
import { style as buttongroup_style } from './buttongroup.css';
import { BaseStyle } from 'ark-ng/base';

const style = /*css*/ `
    ${buttongroup_style}

    /* For PrimeNG */
    .ark-buttongroup ark-button:focus .ark-button {
        position: relative;
        z-index: 1;
    }

    .ark-buttongroup ark-button:not(:last-child) .ark-button,
    .ark-buttongroup ark-button:not(:last-child) .ark-button:hover {
        border-right: 0 none;
    }

    .ark-buttongroup ark-button:not(:first-of-type):not(:last-of-type) .ark-button {
        border-radius: 0;
    }

    .ark-buttongroup ark-button:first-of-type:not(:only-of-type) .ark-button {
        border-start-end-radius: 0;
        border-end-end-radius: 0;
    }

    .ark-buttongroup ark-button:last-of-type:not(:only-of-type) .ark-button {
        border-start-start-radius: 0;
        border-end-start-radius: 0;
    }
`;

const classes = {
    root: 'ark-buttongroup ark-component'
};

@Injectable()
export class ButtonGroupStyle extends BaseStyle {
    name = 'buttongroup';

    style = style;

    classes = classes;
}

/**
 *
 * A set of Buttons can be displayed together using the ButtonGroup component.
 *
 * [Live Demo](https://www.primeng.org/button/)
 *
 * @module buttongroupstyle
 *
 */
export enum ButtonGroupClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-buttongroup'
}

export interface ButtonGroupStyle extends BaseStyle {}
