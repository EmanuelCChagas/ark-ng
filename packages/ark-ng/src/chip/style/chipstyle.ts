import { Injectable } from '@angular/core';
import { style } from './chip.css';
import { BaseStyle } from 'ark-ng/base';

const inlineStyles = {
    root: ({ instance }) => ({
        display: !instance.visible && 'none'
    })
};

const classes = {
    root: ({ instance }) => [
        'ark-chip ark-component',
        {
            'ark-disabled': instance.disabled
        }
    ],
    image: 'ark-chip-image',
    icon: 'ark-chip-icon',
    label: 'ark-chip-label',
    removeIcon: 'ark-chip-remove-icon'
};

@Injectable()
export class ChipStyle extends BaseStyle {
    name = 'chip';

    style = style;

    classes = classes;

    inlineStyles = inlineStyles;
}

/**
 *
 * Chip represents people using icons, labels and images.
 *
 * [Live Demo](https://www.primeng.org/chip)
 *
 * @module chipstyle
 *
 */
export enum ChipClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-chip',
    /**
     * Class name of the image element
     */
    image = 'ark-chip-image',
    /**
     * Class name of the icon element
     */
    icon = 'ark-chip-icon',
    /**
     * Class name of the label element
     */
    label = 'ark-chip-label',
    /**
     * Class name of the remove icon element
     */
    removeIcon = 'ark-chip-remove-icon'
}

export interface ChipStyle extends BaseStyle {}
