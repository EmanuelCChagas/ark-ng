import { Injectable } from '@angular/core';
import { style } from './knob.css';
import { BaseStyle } from 'ark-ng/base';

const classes = {
    root: ({ instance }) => ['ark-knob ark-component', { 'ark-disabled': instance.$disabled() }],
    range: 'ark-knob-range',
    value: 'ark-knob-value',
    text: 'ark-knob-text'
};

@Injectable()
export class KnobStyle extends BaseStyle {
    name = 'knob';

    style = style;

    classes = classes;
}

/**
 *
 * Knob is a form component to define number inputs with a dial.
 *
 * [Live Demo](https://www.primeng.org/knob/)
 *
 * @module knobstyle
 *
 */
export enum KnobClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-knob',
    /**
     * Class name of the range element
     */
    range = 'ark-knob-range',
    /**
     * Class name of the value element
     */
    value = 'ark-knob-value',
    /**
     * Class name of the text element
     */
    text = 'ark-knob-text'
}

export interface KnobStyle extends BaseStyle {}
