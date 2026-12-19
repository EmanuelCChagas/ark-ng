import { Injectable } from '@angular/core';
import { style as togglebutton_style } from './togglebutton.css';
import { BaseStyle } from 'ark-ng/base';

const style = /*css*/ `
    ${togglebutton_style}

    /* For PrimeNG (iconPos) */
    .ark-togglebutton-icon-right {
        order: 1;
    }

    .ark-togglebutton.ng-invalid.ng-dirty {
        border-color: dt('togglebutton.invalid.border.color');
    }
`;

const classes = {
    root: ({ instance }) => [
        'ark-togglebutton ark-component',
        {
            'ark-togglebutton-checked': instance.checked,
            'ark-invalid': instance.invalid(),
            'ark-disabled': instance.$disabled(),
            'ark-togglebutton-sm ark-inputfield-sm': instance.size === 'small',
            'ark-togglebutton-lg ark-inputfield-lg': instance.size === 'large',
            'ark-togglebutton-fluid': instance.fluid()
        }
    ],
    content: 'ark-togglebutton-content',
    icon: 'ark-togglebutton-icon',
    iconLeft: 'ark-togglebutton-icon-left',
    iconRight: 'ark-togglebutton-icon-right',
    label: 'ark-togglebutton-label'
};

@Injectable()
export class ToggleButtonStyle extends BaseStyle {
    name = 'togglebutton';

    style = style;

    classes = classes;
}

/**
 *
 * ToggleButton is used to select a boolean value using a button.
 *
 * [Live Demo](https://www.primeng.org/togglebutton/)
 *
 * @module togglebuttonstyle
 *
 */
export enum ToggleButtonClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-togglebutton',
    /**
     * Class name of the icon element
     */
    icon = 'ark-togglebutton-icon',
    /**
     * Class name of the left icon
     */
    iconLeft = 'ark-togglebutton-icon-left',
    /**
     * Class name of the right icon
     */
    iconRight = 'ark-togglebutton-icon-right',
    /**
     * Class name of the label element
     */
    label = 'ark-togglebutton-label'
}

export interface ToggleButtonStyle extends BaseStyle {}
