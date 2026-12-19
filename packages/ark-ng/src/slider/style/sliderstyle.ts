import { Injectable } from '@angular/core';
import { style } from './slider.css';
import { BaseStyle } from 'ark-ng/base';

const inlineStyles = {
    handle: { position: 'absolute' },
    range: { position: 'absolute' }
};

const classes = {
    root: ({ instance }) => [
        'ark-slider ark-component',
        {
            'ark-disabled': instance.$disabled(),
            'ark-invalid': instance.invalid(),
            'ark-slider-horizontal': instance.orientation === 'horizontal',
            'ark-slider-vertical': instance.orientation === 'vertical',
            'ark-slider-animate': instance.animate
        }
    ],
    range: 'ark-slider-range',
    handle: 'ark-slider-handle'
};

@Injectable()
export class SliderStyle extends BaseStyle {
    name = 'slider';

    style = style;

    classes = classes;

    inlineStyles = inlineStyles;
}

/**
 *
 * Slider is a component to provide input with a drag handle.
 *
 * [Live Demo](https://www.primeng.org/slider/)
 *
 * @module sliderstyle
 *
 */
export enum SliderClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-slider',
    /**
     * Class name of the range element
     */
    range = 'ark-slider-range',
    /**
     * Class name of the handle element
     */
    handle = 'ark-slider-handle'
}

export interface SliderStyle extends BaseStyle {}
