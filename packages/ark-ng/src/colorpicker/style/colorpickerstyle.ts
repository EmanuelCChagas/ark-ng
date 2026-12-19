import { Injectable } from '@angular/core';
import { style } from './colorpicker.css';
import { BaseStyle } from 'ark-ng/base';

const classes = {
    root: ({ instance }) => ['ark-colorpicker ark-component', { 'ark-colorpicker-overlay': !instance.inline, 'ark-colorpicker-dragging': instance.colorDragging || instance.hueDragging }],
    preview: ({ instance }) => ['ark-colorpicker-preview', { 'ark-disabled': instance.$disabled() }],
    panel: ({ instance }) => [
        'ark-colorpicker-panel',
        {
            'ark-colorpicker-panel-inline': instance.inline,
            'ark-disabled': instance.$disabled()
        }
    ],
    content: 'ark-colorpicker-content',
    colorSelector: 'ark-colorpicker-color-selector',
    colorBackground: 'ark-colorpicker-color-background',
    colorHandle: 'ark-colorpicker-color-handle',
    hue: 'ark-colorpicker-hue',
    hueHandle: 'ark-colorpicker-hue-handle'
};

@Injectable()
export class ColorPickerStyle extends BaseStyle {
    name = 'colorpicker';

    style = style;

    classes = classes;
}

/**
 *
 * ColorPicker groups a collection of contents in tabs.
 *
 * [Live Demo](https://www.primeng.org/colorpicker/)
 *
 * @module colorpickerstyle
 *
 */
export enum ColorPickerClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-colorpicker',
    /**
     * Class name of the preview element
     */
    preview = 'ark-colorpicker-preview',
    /**
     * Class name of the panel element
     */
    panel = 'ark-colorpicker-panel',
    /**
     * Class name of the color selector element
     */
    colorSelector = 'ark-colorpicker-color-selector',
    /**
     * Class name of the color background element
     */
    colorBackground = 'ark-colorpicker-color-background',
    /**
     * Class name of the color handle element
     */
    colorHandle = 'ark-colorpicker-color-handle',
    /**
     * Class name of the hue element
     */
    hue = 'ark-colorpicker-hue',
    /**
     * Class name of the hue handle element
     */
    hueHandle = 'ark-colorpicker-hue-handle'
}

export interface ColorPickerStyle extends BaseStyle {}
