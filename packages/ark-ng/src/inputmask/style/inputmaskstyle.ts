import { Injectable } from '@angular/core';
import { BaseStyle } from 'ark-ng/base';

const style = /*css*/ `
    /* For PrimeNG */
    ark-inputmask {
        position: relative;
    }

    .ark-inputmask-clear-icon {
        position: absolute;
        top: 50%;
        margin-top: -0.5rem;
        cursor: pointer;
        inset-inline-end: dt('form.field.padding.x');
        color: dt('form.field.icon.color');
    }

    ark-inputMask:has(.ark-inputtext-fluid),
    ark-input-mask:has(.ark-inputtext-fluid),
    ark-inputmask:has(.ark-inputtext-fluid) {
        width: 100%;
    }

    ark-inputMask.ng-invalid.ng-dirty > .ark-inputtext,
    ark-input-mask.ng-invalid.ng-dirty > .ark-inputtext,
    ark-inputmask.ng-invalid.ng-dirty > .ark-inputtext {
        border-color: dt('inputtext.invalid.border.color');
    }

    ark-inputMask.ng-invalid.ng-dirty > .ark-inputtext:enabled:focus,
    ark-input-mask.ng-invalid.ng-dirty > .ark-inputtext:enabled:focus,
    ark-inputmask.ng-invalid.ng-dirty > .ark-inputtext:enabled:focus {
        border-color: dt('inputtext.focus.border.color');
    }

    ark-inputMask.ng-invalid.ng-dirty > .ark-inputtext::placeholder,
    ark-input-mask.ng-invalid.ng-dirty > .ark-inputtext::placeholder,
    ark-inputmask.ng-invalid.ng-dirty > .ark-inputtext::placeholder {
        color: dt('inputtext.invalid.placeholder.color');
    }
`;

const classes = {
    root: ({ instance }) => [
        'ark-inputmask ark-component ark-inputwrapper',
        {
            'ark-variant-filled': instance.$variant() === 'filled'
        }
    ],
    clearIcon: 'ark-inputmask-clear-icon'
};

@Injectable()
export class InputMaskStyle extends BaseStyle {
    name = 'inputmask';

    style = style;

    classes = classes;
}

/**
 *
 * InputMask component is used to enter input in a certain format such as numeric, date, currency, email and phone.
 *
 * [Live Demo](https://www.primeng.org/inputmask/)
 *
 * @module inputmaskstyle
 *
 */

export enum InputMaskClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-inputmask',
    /**
     * Class name of the clear icon element
     */
    clearIcon = 'ark-inputmask-clear-icon'
}

export interface InputMaskStyle extends BaseStyle {}
