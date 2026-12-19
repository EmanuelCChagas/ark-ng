import { Injectable } from '@angular/core';
import { style as textarea_style } from './textarea.css';
import { BaseStyle } from 'ark-ng/base';

const style = /*css*/ `
    ${textarea_style}

    /* For PrimeNG */
    .ark-textarea.ng-invalid.ng-dirty {
        border-color: dt('textarea.invalid.border.color');
    }
    .ark-textarea.ng-invalid.ng-dirty::placeholder {
        color: dt('textarea.invalid.placeholder.color');
    }
`;

const classes = {
    root: ({ instance }) => [
        'ark-textarea ark-component',
        {
            'ark-filled': instance.$filled(),
            'ark-textarea-resizable ': instance.autoResize,
            'ark-variant-filled': instance.$variant() === 'filled',
            'ark-textarea-fluid': instance.hasFluid,
            'ark-inputfield-sm ark-textarea-sm': instance.arkSize === 'small',
            'ark-textarea-lg ark-inputfield-lg': instance.arkSize === 'large',
            'ark-invalid': instance.$invalid()
        }
    ]
};

@Injectable()
export class TextareaStyle extends BaseStyle {
    name = 'textarea';

    style = style;

    classes = classes;
}

/**
 *
 * Textarea is a multi-line text input element.
 *
 * [Live Demo](https://www.primeng.org/textarea/)
 *
 * @module textareastyle
 *
 */
export enum TextareaClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-textarea'
}

export interface TextareaStyle extends BaseStyle {}
