import { Injectable } from '@angular/core';
import { style as rating_style } from './rating.css';
import { BaseStyle } from 'ark-ng/base';

const style = /*css*/ `
    ${rating_style}

    /* For PrimeNG */
    ark-rating.ng-invalid.ng-dirty > .ark-rating > .ark-rating-icon {
        stroke: dt('rating.invalid.icon.color');
    }
`;

const classes = {
    root: ({ instance }) => [
        'ark-rating',
        {
            'ark-readonly': instance.readonly,
            'ark-disabled': instance.$disabled()
        }
    ],
    option: ({ instance, star, value }) => [
        'ark-rating-option',

        {
            'ark-rating-option-active': star + 1 <= value,
            'ark-focus-visible': star + 1 === instance.focusedOptionIndex() && instance.isFocusVisibleItem
        }
    ],
    onIcon: ({ instance }) => ['ark-rating-icon ark-rating-on-icon', { 'ark-invalid': instance.invalid() }],
    offIcon: ({ instance }) => ['ark-rating-icon ark-rating-off-icon', { 'ark-invalid': instance.invalid() }]
};

@Injectable()
export class RatingStyle extends BaseStyle {
    name = 'rating';

    style = style;

    classes = classes;
}

/**
 *
 * Rating component is a star based selection input.
 *
 * [Live Demo](https://www.primeng.org/rating/)
 *
 * @module ratingstyle
 *
 */
export enum RatingClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-rating',
    /**
     * Class name of the option element
     */
    option = 'ark-rating-option',
    /**
     * Class name of the on icon element
     */
    onIcon = 'ark-rating-on-icon',
    /**
     * Class name of the off icon element
     */
    offIcon = 'ark-rating-off-icon'
}

export interface RatingStyle extends BaseStyle {}
