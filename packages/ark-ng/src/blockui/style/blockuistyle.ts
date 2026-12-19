import { Injectable } from '@angular/core';
import { style } from './blockui.css';
import { BaseStyle } from 'ark-ng/base';

const classes = {
    root: ({ instance }) => [
        'ark-blockui ark-blockui-mask',
        {
            'ark-blockui-mask-document': !instance.target
        }
    ]
};

@Injectable()
export class BlockUiStyle extends BaseStyle {
    name = 'blockui';

    style = style;

    classes = classes;
}

/**
 *
 * BlockUI represents people using icons, labels and images.
 *
 * [Live Demo](https://www.primeng.org/blockui)
 *
 * @module blockuistyle
 *
 */
export enum BlockUIClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-blockui'
}

export interface BlockUIStyle extends BaseStyle {}
