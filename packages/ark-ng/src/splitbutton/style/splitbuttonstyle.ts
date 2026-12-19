import { Injectable } from '@angular/core';
import { style } from './splitbutton.css';
import { BaseStyle } from 'ark-ng/base';

const classes = {
    root: ({ instance }) => [
        'ark-splitbutton ark-component',
        {
            'ark-splitbutton-raised': instance.raised,
            'ark-splitbutton-rounded': instance.rounded,
            'ark-splitbutton-outlined': instance.outlined,
            'ark-splitbutton-text': instance.text,
            [`ark-splitbutton-${instance.size === 'small' ? 'sm' : 'lg'}`]: instance.size
        }
    ],
    pcButton: 'ark-splitbutton-button',
    pcDropdown: 'ark-splitbutton-dropdown ark-button-icon-only'
};

@Injectable()
export class SplitButtonStyle extends BaseStyle {
    name = 'splitbutton';

    style = style;

    classes = classes;
}

/**
 *
 * SplitButton groups a set of commands in an overlay with a default command.
 *
 * [Live Demo](https://www.primeng.org/splitbutton/)
 *
 * @module splitbuttonstyle
 *
 */
export enum SplitButtonClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-splitbutton',
    /**
     * Class name of the button element
     */
    pcButton = 'ark-splitbutton-button',
    /**
     * Class name of the dropdown element
     */
    pcDropdown = 'ark-splitbutton-dropdown'
}

export interface SplitButtonStyle extends BaseStyle {}
