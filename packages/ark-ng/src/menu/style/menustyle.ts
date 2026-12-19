import { Injectable } from '@angular/core';
import { style } from './menu.css';
import { BaseStyle } from 'ark-ng/base';

const inlineStyles = {
    root: ({ instance }) => ({ position: instance.popup ? 'absolute' : 'relative' })
};

const classes = {
    root: ({ instance }) => [
        'ark-menu ark-component',
        {
            'ark-menu-overlay': instance.popup
        }
    ],
    start: 'ark-menu-start',
    list: 'ark-menu-list',
    submenuLabel: 'ark-menu-submenu-label',
    separator: 'ark-menu-separator',
    end: 'ark-menu-end',
    item: ({ instance, item, id }) => [
        'ark-menu-item',
        {
            'ark-focus': instance.focusedOptionId() && id === instance.focusedOptionId(),
            'ark-disabled': instance.disabled(item.disabled)
        },
        item.styleClass
    ],
    itemContent: 'ark-menu-item-content',
    itemLink: 'ark-menu-item-link',
    itemIcon: ({ item }) => ['ark-menu-item-icon', item.icon, item.iconClass],
    itemLabel: 'ark-menu-item-label'
};

@Injectable()
export class MenuStyle extends BaseStyle {
    name = 'menu';

    style = style;

    classes = classes;

    inlineStyles = inlineStyles;
}

/**
 *
 * Menu is a navigation / command component that supports dynamic and static positioning.
 *
 * [Live Demo](https://www.primeng.org/menu/)
 *
 * @module menustyle
 *
 */

export enum MenuClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-menu',
    /**
     * Class name of the start element
     */
    start = 'ark-menu-start',
    /**
     * Class name of the list element
     */
    list = 'ark-menu-list',
    /**
     * Class name of the submenu item element
     */
    submenuItem = 'ark-menu-submenu-item',
    /**
     * Class name of the separator element
     */
    separator = 'ark-menu-separator',
    /**
     * Class name of the end element
     */
    end = 'ark-menu-end',
    /**
     * Class name of the item element
     */
    item = 'ark-menu-item',
    /**
     * Class name of the item content element
     */
    itemContent = 'ark-menu-item-content',
    /**
     * Class name of the item link element
     */
    itemLink = 'ark-menu-item-link',
    /**
     * Class name of the item icon element
     */
    itemIcon = 'ark-menu-item-icon',
    /**
     * Class name of the item label element
     */
    itemLabel = 'ark-menu-item-label'
}

export interface MenuStyle extends BaseStyle {}
