import { Injectable } from '@angular/core';
import { style } from './speeddial.css';
import { BaseStyle } from 'ark-ng/base';

/* Direction */
const inlineStyles = {
    root: ({ instance }) => ({
        alignItems: (instance.direction === 'up' || instance.direction === 'down') && 'center',
        justifyContent: (instance.direction === 'left' || instance.direction === 'right') && 'center',
        flexDirection: instance.direction === 'up' ? 'column-reverse' : instance.direction === 'down' ? 'column' : instance.direction === 'left' ? 'row-reverse' : instance.direction === 'right' ? 'row' : null
    }),
    list: ({ instance }) => ({
        flexDirection: instance.direction === 'up' ? 'column-reverse' : instance.direction === 'down' ? 'column' : instance.direction === 'left' ? 'row-reverse' : instance.direction === 'right' ? 'row' : null
    })
};

const classes = {
    root: ({ instance }) => [
        `ark-speeddial ark-component ark-speeddial-${instance.type}`,
        {
            [`ark-speeddial-direction-${instance.direction}`]: instance.type !== 'circle',
            'ark-speeddial-open': instance.visible,
            'ark-disabled': instance.disabled
        }
    ],
    pcButton: ({ instance }) => [
        'ark-button-icon-only ark-speeddial-button ark-button-rounded',
        {
            'ark-speeddial-rotate': instance.rotateAnimation && !instance.hideIcon
        }
    ],
    list: 'ark-speeddial-list',
    item: ({ instance, item, i }) => ['ark-speeddial-item', { 'ark-hidden': item.visible === false, 'ark-focus': instance.focusedOptionId == instance.id + '_' + i }],
    pcAction: 'ark-speeddial-action',
    actionIcon: 'ark-speeddial-action-icon',
    mask: 'ark-speeddial-mask ark-overlay-mask'
};

@Injectable()
export class SpeedDialStyle extends BaseStyle {
    name = 'speeddial';

    style = style;

    classes = classes;

    inlineStyles = inlineStyles;
}

/**
 *
 * When pressed, a floating action button can display multiple primary actions that can be performed on a page.
 *
 * [Live Demo](https://www.primeng.org/speeddial/)
 *
 * @module speeddialstyle
 *
 */
export enum SpeedDialClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-speeddial',
    /**
     * Class name of the button element
     */
    pcButton = 'ark-speeddial-button',
    /**
     * Class name of the list element
     */
    list = 'ark-speeddial-list',
    /**
     * Class name of the item element
     */
    item = 'ark-speeddial-item',
    /**
     * Class name of the action element
     */
    pcAction = 'ark-speeddial-action',
    /**
     * Class name of the action icon element
     */
    actionIcon = 'ark-speeddial-action-icon',
    /**
     * Class name of the mask element
     */
    mask = 'ark-speeddial-mask'
}

export interface SpeedDialStyle extends BaseStyle {}
