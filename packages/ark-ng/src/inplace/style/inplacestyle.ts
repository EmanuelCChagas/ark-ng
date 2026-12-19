import { Injectable } from '@angular/core';
import { style } from './inplace.css';
import { BaseStyle } from 'ark-ng/base';

const classes = {
    root: () => ['ark-inplace ark-component'],
    display: ({ instance }) => ['ark-inplace-display', { 'ark-disabled': instance.disabled }],
    content: 'ark-inplace-content'
};

@Injectable()
export class InplaceStyle extends BaseStyle {
    name = 'inplace';

    style = style;

    classes = classes;
}

/**
 *
 * Inplace provides an easy to do editing and display at the same time where clicking the output displays the actual content.
 *
 * [Live Demo](https://www.primeng.org/inplace)
 *
 * @module inplacestyle
 *
 */
export enum InplaceClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-inplace',
    /**
     * Class name of the display element
     */
    display = 'ark-inplace-display',
    /**
     * Class name of the content element
     */
    content = 'ark-inplace-content'
}

export interface InplaceStyle extends BaseStyle {}
