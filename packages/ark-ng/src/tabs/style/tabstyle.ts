import { Injectable } from '@angular/core';
import { BaseStyle } from 'ark-ng/base';

const classes = {
    root: ({ instance }) => [
        'ark-tab',
        {
            'ark-tab-active': instance.active(),
            'ark-disabled': instance.disabled()
        }
    ]
};

@Injectable()
export class TabStyle extends BaseStyle {
    name = 'tab';

    classes = classes;
}

/**
 *
 * Tabs facilitates seamless switching between different views.
 *
 * [Live Demo](https://www.primeng.org/tabs/)
 *
 * @module tabsstyle
 *
 */

export enum TabClasses {
    /**
     * Class name of the tab list element
     */
    tab = 'ark-tab'
}

export interface TabStyle extends BaseStyle {}
