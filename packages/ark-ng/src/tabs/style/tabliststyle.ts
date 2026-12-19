import { Injectable } from '@angular/core';
import { BaseStyle } from 'ark-ng/base';

const classes = {
    root: 'ark-tablist',
    content: 'ark-tablist-content ark-tablist-viewport',
    tabList: 'ark-tablist-tab-list',
    activeBar: 'ark-tablist-active-bar',
    prevButton: 'ark-tablist-prev-button ark-tablist-nav-button',
    nextButton: 'ark-tablist-next-button ark-tablist-nav-button'
};

@Injectable()
export class TabListStyle extends BaseStyle {
    name = 'tablist';

    classes = classes;
}

/**
 *
 * Tabs facilitates seamless switching between different views.
 *
 * [Live Demo](https://www.primeng.org/tabs/)
 *
 * @module tabliststyle
 *
 */

export enum TabListClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-tablist',
    /**
     * Class name of the content element
     */
    content = 'ark-tablist-content',
    /**
     * Class name of the tabs element
     */
    tabList = 'ark-tablist-tab-list',
    /**
     * Class name of the activebar element
     */
    activeBar = 'ark-tablist-active-bar',
    /**
     * Class name of the previous button element
     */
    prevButton = 'ark-tablist-prev-button',
    /**
     * Class name of the next button element
     */
    nextButton = 'ark-tablist-next-button'
}

export interface TabListStyle extends BaseStyle {}
