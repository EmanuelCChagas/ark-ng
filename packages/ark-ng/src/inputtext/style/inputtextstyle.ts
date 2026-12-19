import { Injectable } from '@angular/core';
import { style as inputtext_style } from './inputtext.css';
import { BaseStyle } from 'ark-ng/base';

const style = /*css*/ `
    ${inputtext_style}

    /* For PrimeNG */
   .ark-inputtext.ng-invalid.ng-dirty {
        border-color: dt('inputtext.invalid.border.color');
    }

    .ark-inputtext.ng-invalid.ng-dirty::placeholder {
        color: dt('inputtext.invalid.placeholder.color');
    }
`;

const classes = {
    root: ({ instance }) => [
        'ark-inputtext ark-component',
        {
            'ark-filled': instance.$filled(),
            'ark-inputtext-sm': instance.arkSize === 'small',
            'ark-inputtext-lg': instance.arkSize === 'large',
            'ark-invalid': instance.$invalid(),
            'ark-variant-filled': instance.$variant() === 'filled',
            'ark-inputtext-fluid': instance.hasFluid
        }
    ]
};

@Injectable()
export class InputTextStyle extends BaseStyle {
    name = 'inputtext';

    style = style;

    classes = classes;
}

/**
 *
 * InputText renders a text field to enter data.
 *
 * [Live Demo](https://www.primeng.org/inputtext/)
 *
 * @module inputtextstyle
 *
 */
export enum InputTextClasses {
    /**
     * The class of root element
     */
    root = 'ark-inputtext'
}

export interface InputTextStyle extends BaseStyle {}
