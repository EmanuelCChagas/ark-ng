import { Injectable } from '@angular/core';
import { style as badge_style } from './badge.css';
import { isEmpty, isNotEmpty } from 'ark-ng/utils';
import { BaseStyle } from 'ark-ng/base';

const style = /*css*/ `
    ${badge_style}

    /* For PrimeNG (directive)*/
    .ark-overlay-badge {
        position: relative;
    }

    .ark-overlay-badge > .ark-badge {
        position: absolute;
        top: 0;
        inset-inline-end: 0;
        transform: translate(50%, -50%);
        transform-origin: 100% 0;
        margin: 0;
    }
`;

const classes = {
    root: ({ instance }) => {
        const value = typeof instance.value === 'function' ? instance.value() : instance.value;
        const size = typeof instance.size === 'function' ? instance.size() : instance.size;
        const badgeSize = typeof instance.badgeSize === 'function' ? instance.badgeSize() : instance.badgeSize;
        const severity = typeof instance.severity === 'function' ? instance.severity() : instance.severity;

        return [
            'ark-badge ark-component',
            {
                'ark-badge-circle': isNotEmpty(value) && String(value).length === 1,
                'ark-badge-dot': isEmpty(value),
                'ark-badge-sm': size === 'small' || badgeSize === 'small',
                'ark-badge-lg': size === 'large' || badgeSize === 'large',
                'ark-badge-xl': size === 'xlarge' || badgeSize === 'xlarge',
                'ark-badge-info': severity === 'info',
                'ark-badge-success': severity === 'success',
                'ark-badge-warn': severity === 'warn',
                'ark-badge-danger': severity === 'danger',
                'ark-badge-secondary': severity === 'secondary',
                'ark-badge-contrast': severity === 'contrast'
            }
        ];
    }
};

@Injectable()
export class BadgeStyle extends BaseStyle {
    name = 'badge';

    style = style;

    classes = classes;
}

/**
 *
 * Badge represents people using icons, labels and images.
 *
 * [Live Demo](https://www.primeng.org/badge)
 *
 * @module badgestyle
 *
 */
export enum BadgeClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-badge'
}

export interface BadgeStyle extends BaseStyle {}
