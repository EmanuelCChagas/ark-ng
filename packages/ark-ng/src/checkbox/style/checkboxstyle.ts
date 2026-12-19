import { Injectable } from '@angular/core';
import { style as checkbox_style } from './checkbox.css';
import { BaseStyle } from 'ark-ng/base';

const style = /*css*/ `
    ${checkbox_style}

    /* For PrimeNG */
    ark-checkBox.ng-invalid.ng-dirty .ark-checkbox-box,
    ark-check-box.ng-invalid.ng-dirty .ark-checkbox-box,
    ark-checkbox.ng-invalid.ng-dirty .ark-checkbox-box {
        border-color: dt('checkbox.invalid.border.color');
    }
`;

const classes = {
    root: ({ instance }) => [
        'ark-checkbox ark-component',
        {
            'ark-checkbox-checked ark-highlight': instance.checked,
            'ark-disabled': instance.$disabled(),
            'ark-invalid': instance.$invalid(),
            'ark-variant-filled': instance.$variant() === 'filled',
            'ark-checkbox-sm ark-inputfield-sm': instance.size() === 'small',
            'ark-checkbox-lg ark-inputfield-lg': instance.size() === 'large'
        }
    ],
    box: 'ark-checkbox-box',
    input: 'ark-checkbox-input',
    icon: 'ark-checkbox-icon'
};

@Injectable()
export class CheckboxStyle extends BaseStyle {
    name = 'checkbox';

    style = style;

    classes = classes;
}

/**
 *
 * Checkbox is an extension to standard checkbox element with theming.
 *
 * [Live Demo](https://www.primeng.org/checkbox/)
 *
 * @module checkboxstyle
 *
 */
export enum CheckboxClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-checkbox',
    /**
     * Class name of the box element
     */
    box = 'ark-checkbox-box',
    /**
     * Class name of the input element
     */
    input = 'ark-checkbox-input',
    /**
     * Class name of the icon element
     */
    icon = 'ark-checkbox-icon'
}

export interface CheckboxStyle extends BaseStyle {}
