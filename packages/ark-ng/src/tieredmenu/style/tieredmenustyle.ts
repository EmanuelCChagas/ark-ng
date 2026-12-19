import { Injectable } from '@angular/core';
import { style } from './tieredmenu.css';
import { BaseStyle } from 'ark-ng/base';

const inlineStyles = {
    submenu: ({ instance, processedItem }) => ({ display: instance.isItemActive(processedItem) ? 'flex' : 'none' })
};

const classes = {
    root: ({ instance }) => [
        'ark-tieredmenu ark-component',
        {
            'ark-tieredmenu-overlay': instance.popup,
            'ark-tieredmenu-mobile': instance.queryMatches()
        }
    ],
    start: 'ark-tieredmenu-start',
    rootList: 'ark-tieredmenu-root-list',
    item: ({ instance, processedItem }) => [
        'ark-tieredmenu-item',
        {
            'ark-tieredmenu-item-active': instance.isItemActive(processedItem),
            'ark-focus': instance.isItemFocused(processedItem),
            'ark-disabled': instance.isItemDisabled(processedItem)
        }
    ],
    itemContent: 'ark-tieredmenu-item-content',
    itemLink: 'ark-tieredmenu-item-link',
    itemIcon: 'ark-tieredmenu-item-icon',
    itemLabel: 'ark-tieredmenu-item-label',
    itemBadge: 'ark-menuitem-badge',
    submenuIcon: 'ark-tieredmenu-submenu-icon',
    submenu: 'ark-tieredmenu-submenu',
    separator: 'ark-tieredmenu-separator',
    end: 'ark-tieredmenu-end'
};

@Injectable()
export class TieredMenuStyle extends BaseStyle {
    name = 'tieredmenu';

    style = style;

    classes = classes;

    inlineStyles = inlineStyles;
}

/**
 *
 * TieredMenu displays submenus in nested overlays.
 *
 * [Live Demo](https://www.primeng.org/menu/)
 *
 * @module tieredmenustyle
 *
 */
export enum TieredMenuClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-tieredmenu',
    /**
     * Class name of the start element
     */
    start = 'ark-tieredmenu-start',
    /**
     * Class name of the root list element
     */
    rootList = 'ark-tieredmenu-root-list',
    /**
     * Class name of the item element
     */
    item = 'ark-tieredmenu-item',
    /**
     * Class name of the item content element
     */
    itemContent = 'ark-tieredmenu-item-content',
    /**
     * Class name of the item link element
     */
    itemLink = 'ark-tieredmenu-item-link',
    /**
     * Class name of the item icon element
     */
    itemIcon = 'ark-tieredmenu-item-icon',
    /**
     * Class name of the item label element
     */
    itemLabel = 'ark-tieredmenu-item-label',
    /**
     * Class name of the submenu icon element
     */
    submenuIcon = 'ark-tieredmenu-submenu-icon',
    /**
     * Class name of the submenu element
     */
    submenu = 'ark-tieredmenu-submenu',
    /**
     * Class name of the separator element
     */
    separator = 'ark-tieredmenu-separator',
    /**
     * Class name of the end element
     */
    end = 'ark-tieredmenu-end'
}

export interface TieredMenuStyle extends BaseStyle {}
