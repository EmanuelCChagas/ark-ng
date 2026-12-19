import { Injectable } from '@angular/core';
import { style } from './contextmenu.css';
import { BaseStyle } from 'ark-ng/base';

const inlineStyles = {
    root: { position: 'absolute' }
};

const classes = {
    root: () => ['ark-contextmenu ark-component'],
    rootList: 'ark-contextmenu-root-list',
    item: ({ instance, processedItem }) => [
        'ark-contextmenu-item',
        {
            'ark-contextmenu-item-active': instance.isItemActive(processedItem),
            'ark-focus': instance.isItemFocused(processedItem),
            'ark-disabled': instance.isItemDisabled(processedItem),
            'ark-contextmenu-mobile': instance.queryMatches
        }
    ],
    itemContent: 'ark-contextmenu-item-content',
    itemLink: 'ark-contextmenu-item-link',
    itemIcon: 'ark-contextmenu-item-icon',
    itemLabel: 'ark-contextmenu-item-label',
    submenuIcon: 'ark-contextmenu-submenu-icon',
    submenu: 'ark-contextmenu-submenu',
    separator: 'ark-contextmenu-separator'
};

@Injectable()
export class ContextMenuStyle extends BaseStyle {
    name = 'contextmenu';

    style = style;

    classes = classes;

    inlineStyles = inlineStyles;
}

/**
 *
 * ContextMenu displays an overlay menu on right click of its target. Note that components like DataTable has special integration with ContextMenu.
 * Refer to documentation of the individual documentation of the with context menu support.
 *
 * [Live Demo](https://www.primeng.org/contextmenu/)
 *
 * @module contextmenustyle
 *
 */
export enum ContextMenuClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-contextmenu',
    /**
     * Class name of the root list element
     */
    rootList = 'ark-contextmenu-root-list',
    /**
     * Class name of the item element
     */
    item = 'ark-contextmenu-item',
    /**
     * Class name of the item content element
     */
    itemContent = 'ark-contextmenu-item-content',
    /**
     * Class name of the item link element
     */
    itemLink = 'ark-contextmenu-item-link',
    /**
     * Class name of the item icon element
     */
    itemIcon = 'ark-contextmenu-item-icon',
    /**
     * Class name of the item label element
     */
    itemLabel = 'ark-contextmenu-item-label',
    /**
     * Class name of the submenu icon element
     */
    submenuIcon = 'ark-contextmenu-submenu-icon',
    /**
     * Class name of the submenu element
     */
    submenu = 'ark-contextmenu-submenu',
    /**
     * Class name of the separator element
     */
    separator = 'ark-contextmenu-separator'
}

export interface ContextMenuStyle extends BaseStyle {}
