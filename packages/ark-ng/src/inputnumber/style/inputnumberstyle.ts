import { Injectable } from '@angular/core';
import { style as inputnumber_style } from './inputnumber.css';
import { BaseStyle } from 'ark-ng/base';

const style = /*css*/ `
    ${inputnumber_style}

    /* For PrimeNG */
    ark-inputNumber.ng-invalid.ng-dirty > .ark-inputtext,
    ark-input-number.ng-invalid.ng-dirty > .ark-inputtext,
    ark-inputnumber.ng-invalid.ng-dirty > .ark-inputtext {
        border-color: dt('inputtext.invalid.border.color');
    }

    ark-inputNumber.ng-invalid.ng-dirty > .ark-inputtext:enabled:focus,
    ark-input-number.ng-invalid.ng-dirty > .ark-inputtext:enabled:focus,
    ark-inputnumber.ng-invalid.ng-dirty > .ark-inputtext:enabled:focus {
        border-color: dt('inputtext.focus.border.color');
    }

    ark-inputNumber.ng-invalid.ng-dirty > .ark-inputtext::placeholder,
    ark-input-number.ng-invalid.ng-dirty > .ark-inputtext::placeholder,
    ark-inputnumber.ng-invalid.ng-dirty > .ark-inputtext::placeholder {
        color: dt('inputtext.invalid.placeholder.color');
    }
`;

const classes = {
    root: ({ instance }) => [
        'ark-inputnumber ark-component ark-inputwrapper',
        {
            'ark-inputwrapper-filled': instance.$filled() || instance.allowEmpty === false,
            'ark-inputwrapper-focus': instance.focused,
            'ark-inputnumber-stacked': instance.showButtons && instance.buttonLayout === 'stacked',
            'ark-inputnumber-horizontal': instance.showButtons && instance.buttonLayout === 'horizontal',
            'ark-inputnumber-vertical': instance.showButtons && instance.buttonLayout === 'vertical',
            'ark-inputnumber-fluid': instance.hasFluid,
            'ark-invalid': instance.$invalid()
        }
    ],
    pcInputText: 'ark-inputnumber-input',
    buttonGroup: 'ark-inputnumber-button-group',
    incrementButton: ({ instance }) => [
        'ark-inputnumber-button ark-inputnumber-increment-button',
        {
            'ark-disabled': instance.showButtons && instance.max() != null && instance.maxlength()
        }
    ],
    decrementButton: ({ instance }) => [
        'ark-inputnumber-button ark-inputnumber-decrement-button',
        {
            'ark-disabled': instance.showButtons && instance.min() != null && instance.minlength()
        }
    ],
    clearIcon: 'ark-inputnumber-clear-icon'
};

@Injectable()
export class InputNumberStyle extends BaseStyle {
    name = 'inputnumber';

    style = style;

    classes = classes;
}

/**
 *
 * InputNumber is an input component to provide numerical input.
 *
 * [Live Demo](https://www.primeng.org/inputnumber/)
 *
 * @module inputnumberstyle
 *
 */

export enum InputNumberClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-inputnumber',
    /**
     * Class name of the input element
     */
    pcInputText = 'ark-inputnumber-input',
    /**
     * Class name of the button group element
     */
    buttonGroup = 'ark-inputnumber-button-group',
    /**
     * Class name of the increment button element
     */
    incrementButton = 'ark-inputnumber-increment-button',
    /**
     * Class name of the decrement button element
     */
    decrementButton = 'ark-inputnumber-decrement-button',
    /**
     * Class name of the clear icon
     */
    clearIcon = 'ark-autocomplete-clear-icon'
}

export interface InputNumberStyle extends BaseStyle {}
