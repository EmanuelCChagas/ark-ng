import { Injectable } from '@angular/core';
import { style as radiobutton_style } from './radiobutton.css';
import { BaseStyle } from 'ark-ng/base';

const style = /*css*/ `
    ${radiobutton_style}

    /* For PrimeNG */
    ark-radioButton.ng-invalid.ng-dirty .ark-radiobutton-box,
    ark-radio-button.ng-invalid.ng-dirty .ark-radiobutton-box,
    ark-radiobutton.ng-invalid.ng-dirty .ark-radiobutton-box {
        border-color: dt('radiobutton.invalid.border.color');
    }
`;

const classes = {
    root: ({ instance }) => [
        'ark-radiobutton ark-component',
        {
            'ark-radiobutton-checked': instance.checked,
            'ark-disabled': instance.$disabled(),
            'ark-invalid': instance.$invalid(),
            'ark-variant-filled': instance.$variant() === 'filled',
            'ark-radiobutton-sm ark-inputfield-sm': instance.size() === 'small',
            'ark-radiobutton-lg ark-inputfield-lg': instance.size() === 'large'
        }
    ],
    box: 'ark-radiobutton-box',
    input: 'ark-radiobutton-input',
    icon: 'ark-radiobutton-icon'
};

@Injectable()
export class RadioButtonStyle extends BaseStyle {
    name = 'radiobutton';

    style = style;

    classes = classes;
}

/**
 *
 * RadioButton is an extension to standard radio button element with theming.
 *
 * [Live Demo](https://www.primeng.org/radiobutton/)
 *
 * @module radiobuttonstyle
 *
 */
export enum RadioButtonClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-radiobutton',
    /**
     * Class name of the box element
     */
    box = 'ark-radiobutton-box',
    /**
     * Class name of the input element
     */
    input = 'ark-radiobutton-input',
    /**
     * Class name of the icon element
     */
    icon = 'ark-radiobutton-icon'
}

export interface RadioButtonStyle extends BaseStyle {}
