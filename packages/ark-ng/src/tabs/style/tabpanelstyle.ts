import { Injectable } from '@angular/core';
import { BaseStyle } from 'ark-ng/base';

const classes = {
    root: ({ instance }) => [
        'ark-tabpanel',
        {
            'ark-tabpanel-active': instance.active()
        }
    ]
};

@Injectable()
export class TabPanelStyle extends BaseStyle {
    name = 'tabpanel';

    classes = classes;
}

/**
 *
 * Tab is a helper component for Tabs component.
 *
 * [Live Demo](https://www.primeng.org/tabs/)
 *
 * @module tabstyle
 *
 */

export enum TabPanelClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-tabpanel'
}

export interface TabPanelStyle extends BaseStyle {}
