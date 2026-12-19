import { Injectable } from '@angular/core';
import { style as inputgroup_style } from './inputgroup.css';
import { BaseStyle } from 'ark-ng/base';

const style = /*css*/ `
    ${inputgroup_style}

    /*For PrimeNG*/

    .ark-inputgroup > .ark-component,
    .ark-inputgroup > .ark-inputwrapper > .ark-component,
    .ark-inputgroup:first-child > ark-button > .ark-button,
    .ark-inputgroup > .ark-floatlabel > .ark-component,
    .ark-inputgroup > .ark-floatlabel > .ark-inputwrapper > .ark-component,
    .ark-inputgroup > .ark-iftalabel > .ark-component,
    .ark-inputgroup > .ark-iftalabel > .ark-inputwrapper > .ark-component {
        border-radius: 0;
        margin: 0;
    }

    .ark-inputgroup ark-button:first-child,
    .ark-inputgroup ark-button:last-child {
        display: inline-flex;
    }

    .ark-inputgroup:has(> ark-button:first-child) .ark-button {
        border-start-start-radius: dt('inputgroup.addon.border.radius');
        border-end-start-radius: dt('inputgroup.addon.border.radius');
    }

    .ark-inputgroup:has(> ark-button:last-child) .ark-button {
        border-start-end-radius: dt('inputgroup.addon.border.radius');
        border-end-end-radius: dt('inputgroup.addon.border.radius');
    }

    .ark-inputgroup > ark-inputmask > .ark-inputtext {
        width: 100%;
    }
`;

const classes = {
    root: ({ instance }) => [
        'ark-inputgroup',
        {
            'ark-inputgroup-fluid': instance.fluid
        }
    ]
};

@Injectable()
export class InputGroupStyle extends BaseStyle {
    name = 'inputgroup';

    style = style;

    classes = classes;
}

/**
 *
 * InputGroup displays text, icon, buttons and other content can be grouped next to an input.
 *
 * [Live Demo](https://www.primeng.org/inputgroup/)
 *
 * @module inputgroupstyle
 *
 */

export enum InputGroupClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-inputgroup'
}

export interface InputGroupStyle extends BaseStyle {}
