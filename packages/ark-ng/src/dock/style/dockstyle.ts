import { Injectable } from '@angular/core';
import { style } from './dock.css';
import { BaseStyle } from 'ark-ng/base';

const classes = {
    root: ({ instance }) => [
        'ark-dock ark-component',
        `ark-dock-${instance.position}`,
        {
            'ark-dock-mobile': instance.queryMatches()
        }
    ],
    listContainer: 'ark-dock-list-container',
    list: 'ark-dock-list',
    item: ({ instance, item, id }) => [
        'ark-dock-item',
        {
            'ark-focus': instance.isItemActive(id),
            'ark-disabled': instance.disabled(item)
        }
    ],
    itemContent: 'ark-dock-item-content',
    itemLink: 'ark-dock-item-link',
    itemIcon: 'ark-dock-item-icon'
};

@Injectable()
export class DockStyle extends BaseStyle {
    name = 'dock';

    style = style;

    classes = classes;
}

/**
 *
 * Dock is a navigation component consisting of menuitems.
 *
 * [Live Demo](https://www.primeng.org/dock/)
 *
 * @module dockstyle
 *
 */
export enum DockClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-dock',
    /**
     * Class name of the list container element
     */
    listContainer = 'ark-dock-list-container',
    /**
     * Class name of the list element
     */
    list = 'ark-dock-list',
    /**
     * Class name of the item element
     */
    item = 'ark-dock-item',
    /**
     * Class name of the item content element
     */
    itemContent = 'ark-dock-item-content',
    /**
     * Class name of the item link element
     */
    itemLink = 'ark-dock-item-link',
    /**
     * Class name of the item icon element
     */
    itemIcon = 'ark-dock-item-icon'
}

export interface DockStyle extends BaseStyle {}
