import { Injectable } from '@angular/core';
import { style as toggleswitch_style } from './toggleswitch.css';
import { BaseStyle } from 'ark-ng/base';

const style = /*css*/ `
    ${toggleswitch_style}

    ark-toggleswitch.ng-invalid.ng-dirty > .ark-toggleswitch-slider {
        border-color: dt('toggleswitch.invalid.border.color');
    }
`;

const inlineStyles = {
    root: { position: 'relative' }
};

const classes = {
    root: ({ instance }) => [
        'ark-toggleswitch ark-component',
        {
            'ark-toggleswitch ark-component': true,
            'ark-toggleswitch-checked': instance.checked(),
            'ark-disabled': instance.$disabled(),
            'ark-invalid': instance.$invalid()
        }
    ],

    input: 'ark-toggleswitch-input',
    slider: 'ark-toggleswitch-slider',
    handle: 'ark-toggleswitch-handle'
};

@Injectable()
export class ToggleSwitchStyle extends BaseStyle {
    name = 'toggleswitch';

    style = style;

    classes = classes;

    inlineStyles = inlineStyles;
}

/**
 *
 * ToggleSwitch is used to select a boolean value.
 *
 * [Live Demo](https://www.primeng.org/toggleswitch/)
 *
 * @module toggleswitchstyle
 *
 */
export enum ToggleSwitchClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-toggleswitch',
    /**
     * Class name of the input element
     */
    input = 'ark-toggleswitch-input',
    /**
     * Class name of the slider element
     */
    slider = 'ark-toggleswitch-slider'
}

export interface ToggleSwitchStyle extends BaseStyle {}
