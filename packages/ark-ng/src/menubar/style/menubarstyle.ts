import { Injectable } from '@angular/core';
import { style } from './menubar.css';
import { BaseStyle } from 'ark-ng/base';

const inlineStyles = {
    submenu: ({ instance, processedItem }) => ({ display: instance.isItemActive(processedItem) ? 'flex' : 'none' })
};

const classes = {
    root: ({ instance }) => [
        'ark-menubar ark-component',
        {
            'ark-menubar-mobile': instance.queryMatches(),
            'ark-menubar-mobile-active': instance.mobileActive
        }
    ],
    start: 'ark-menubar-start',
    button: 'ark-menubar-button',
    rootList: 'ark-menubar-root-list',
    item: ({ instance, processedItem }) => [
        'ark-menubar-item',
        {
            'ark-menubar-item-active': instance.isItemActive(processedItem),
            'ark-focus': instance.isItemFocused(processedItem),
            'ark-disabled': instance.isItemDisabled(processedItem)
        }
    ],
    itemContent: 'ark-menubar-item-content',
    itemLink: 'ark-menubar-item-link',
    itemIcon: 'ark-menubar-item-icon',
    itemLabel: 'ark-menubar-item-label',
    submenuIcon: 'ark-menubar-submenu-icon',
    submenu: 'ark-menubar-submenu',
    separator: 'ark-menubar-separator',
    end: 'ark-menubar-end'
};

@Injectable()
export class MenuBarStyle extends BaseStyle {
    name = 'menubar';

    style = style;

    classes = classes;

    inlineStyles = inlineStyles;
}

/**
 *
 * Menubar is a horizontal menu component.
 *
 * [Live Demo](https://www.primeng.org/menubar/)
 *
 * @module menubarstyle
 *
 */
export enum MenubarClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-menubar',
    /**
     * Class name of the start element
     */
    start = 'ark-menubar-start',
    /**
     * Class name of the button element
     */
    button = 'ark-menubar-button',
    /**
     * Class name of the root list element
     */
    rootList = 'ark-menubar-root-list',
    /**
     * Class name of the item element
     */
    item = 'ark-menubar-item',
    /**
     * Class name of the item content element
     */
    itemContent = 'ark-menubar-item-content',
    /**
     * Class name of the item link element
     */
    itemLink = 'ark-menubar-item-link',
    /**
     * Class name of the item icon element
     */
    itemIcon = 'ark-menubar-item-icon',
    /**
     * Class name of the item label element
     */
    itemLabel = 'ark-menubar-item-label',
    /**
     * Class name of the submenu icon element
     */
    submenuIcon = 'ark-menubar-submenu-icon',
    /**
     * Class name of the submenu element
     */
    submenu = 'ark-menubar-submenu',
    /**
     * Class name of the separator element
     */
    separator = 'ark-menubar-separator',
    /**
     * Class name of the end element
     */
    end = 'ark-menubar-end'
}

export interface MenubarStyle extends BaseStyle {}
