import { Injectable } from '@angular/core';
import { style } from './tooltip.css';
import { BaseStyle } from 'ark-ng/base';

const classes = {
    root: 'ark-tooltip ark-component',
    arrow: 'ark-tooltip-arrow',
    text: 'ark-tooltip-text'
};

@Injectable()
export class TooltipStyle extends BaseStyle {
    name = 'tooltip';

    style = style;

    classes = classes;
}

/**
 *
 * Tooltip directive provides advisory information for a component.
 *
 * [Live Demo](https://www.primeng.org/tooltip)
 *
 * @module tooltipstyle
 *
 */
export enum TooltipClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-tooltip',
    /**
     * Class name of the arrow element
     */
    arrow = 'ark-tooltip-arrow',
    /**
     * Class name of the text element
     */
    text = 'ark-tooltip-text'
}

export interface TooltipStyle extends BaseStyle {}
