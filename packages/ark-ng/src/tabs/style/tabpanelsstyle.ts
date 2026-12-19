import { Injectable } from '@angular/core';
import { BaseStyle } from 'ark-ng/base';

const classes = {
    root: 'ark-tabpanels'
};

@Injectable()
export class TabPanelsStyle extends BaseStyle {
    name = 'tabpanels';

    classes = classes;
}

/**
 *
 * Tab is a helper component for Tabs component.
 *
 * [Live Demo](https://www.primeng.org/tabs/)
 *
 * @module tabpanelstyle
 *
 */

export enum TabPanelsClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-tabpanels'
}

export interface TabPanelsStyle extends BaseStyle {}
