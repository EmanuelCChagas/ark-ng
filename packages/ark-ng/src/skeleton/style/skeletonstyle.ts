import { Injectable } from '@angular/core';
import { style } from './skeleton.css';
import { BaseStyle } from 'ark-ng/base';

const inlineStyles = {
    root: { position: 'relative' }
};

const classes = {
    root: ({ instance }) => [
        'ark-skeleton ark-component',
        {
            'ark-skeleton-circle': instance.shape === 'circle',
            'ark-skeleton-animation-none': instance.animation === 'none'
        }
    ]
};

@Injectable()
export class SkeletonStyle extends BaseStyle {
    name = 'skeleton';

    style = style;

    classes = classes;

    inlineStyles = inlineStyles;
}

/**
 *
 * Skeleton is a placeholder to display instead of the actual content.
 *
 * [Live Demo](https://www.primeng.org/skeleton/)
 *
 * @module skeletonstyle
 *
 */
export enum SkeletonClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-skeleton'
}

export interface SkeletonStyle extends BaseStyle {}
