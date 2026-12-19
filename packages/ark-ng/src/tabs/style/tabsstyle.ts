import { Injectable } from '@angular/core';
import { style } from './tabs.css';
import { BaseStyle } from 'ark-ng/base';

const classes = {
    root: ({ instance }) => [
        'ark-tabs ark-component',
        {
            'ark-tabs-scrollable': instance.scrollable()
        }
    ]
};

@Injectable()
export class TabsStyle extends BaseStyle {
    name = 'tabs';

    style = style;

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

export enum TabsClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-tabs',
    /**
     * Class name of the wrapper element
     */
    list = 'ark-tablist',
    /**
     * Class name of the content element
     */
    content = 'ark-tablist-content',
    /**
     * Class name of the tab list element
     */
    tablist = 'ark-tablist-tab-list',
    /**
     * Class name of the tab list element
     */
    tab = 'ark-tab',
    /**
     * Class name of the inkbar element
     */
    inkbar = 'ark-tablist-active-bar',
    /**
     * Class name of the navigation buttons
     */
    button = 'ark-tablist-nav-button',
    /**
     * Class name of the tab panels wrapper
     */
    tabpanels = 'ark-tabpanels',
    /**
     * Class name of the tab panel element
     */
    tabpanel = 'ark-tabs-panel'
}

export interface TabsStyle extends BaseStyle {}
