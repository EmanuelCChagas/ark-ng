import { Injectable } from '@angular/core';
import { style } from './megamenu.css';
import { BaseStyle } from 'ark-ng/base';

const inlineStyles = {
    rootList: ({ instance }) => ({ 'max-height': instance.scrollHeight, overflow: 'auto' })
};

const classes = {
    root: ({ instance }) => [
        'ark-megamenu ark-component',
        {
            'ark-megamenu-mobile': instance.queryMatches(),
            'ark-megamenu-mobile-active': instance.mobileActive,
            'ark-megamenu-horizontal': instance.orientation === 'horizontal',
            'ark-megamenu-vertical': instance.orientation === 'vertical'
        }
    ],
    start: 'ark-megamenu-start',
    button: 'ark-megamenu-button',
    rootList: 'ark-megamenu-root-list',
    submenuLabel: ({ instance, processedItem }) => [
        'ark-megamenu-submenu-label',
        {
            'ark-disabled': instance.isItemDisabled(processedItem)
        }
    ],
    item: ({ instance, processedItem }) => [
        'ark-megamenu-item',
        instance.getItemProp(processedItem, 'styleClass'),
        instance.getItemProp(processedItem, 'class'),
        {
            'ark-megamenu-item-active': instance.isItemActive(processedItem),
            'ark-focus': instance.isItemFocused(processedItem),
            'ark-disabled': instance.isItemDisabled(processedItem)
        }
    ],
    itemContent: 'ark-megamenu-item-content',
    itemLink: 'ark-megamenu-item-link',
    itemIcon: 'ark-megamenu-item-icon',
    itemLabel: 'ark-megamenu-item-label',
    submenuIcon: 'ark-megamenu-submenu-icon',
    overlay: 'ark-megamenu-overlay',
    grid: 'ark-megamenu-grid',
    column: ({ instance, processedItem }) => {
        let length = instance.isItemGroup(processedItem) ? processedItem.items.length : 0;
        let columnClass;

        if (instance.megaMenu.queryMatches()) columnClass = 'ark-megamenu-col-12';
        else {
            switch (length) {
                case 2:
                    columnClass = 'ark-megamenu-col-6';
                    break;

                case 3:
                    columnClass = 'ark-megamenu-col-4';
                    break;

                case 4:
                    columnClass = 'ark-megamenu-col-3';
                    break;

                case 6:
                    columnClass = 'ark-megamenu-col-2';
                    break;

                default:
                    columnClass = 'ark-megamenu-col-12';
                    break;
            }
        }

        return columnClass;
    },
    submenu: 'ark-megamenu-submenu',
    separator: 'ark-megamenu-separator',
    end: 'ark-megamenu-end'
};

@Injectable()
export class MegaMenuStyle extends BaseStyle {
    name = 'megamenu';

    style = style;

    classes = classes;

    inlineStyles = inlineStyles;
}

/**
 *
 * MegaMenu is navigation component that displays submenus together.
 *
 * [Live Demo](https://www.primeng.org/megamenu/)
 *
 * @module megamenustyle
 *
 */

export enum MegaMenuClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-megamenu',
    /**
     * Class name of the start element
     */
    start = 'ark-megamenu-start',
    /**
     * Class name of the button element
     */
    button = 'ark-megamenu-button',
    /**
     * Class name of the root list element
     */
    rootList = 'ark-megamenu-root-list',
    /**
     * Class name of the submenu item element
     */
    submenuItem = 'ark-megamenu-submenu-item',
    /**
     * Class name of the item element
     */
    item = 'ark-megamenu-item',
    /**
     * Class name of the item content element
     */
    itemContent = 'ark-megamenu-item-content',
    /**
     * Class name of the item link element
     */
    itemLink = 'ark-megamenu-item-link',
    /**
     * Class name of the item icon element
     */
    itemIcon = 'ark-megamenu-item-icon',
    /**
     * Class name of the item label element
     */
    itemLabel = 'ark-megamenu-item-label',
    /**
     * Class name of the submenu icon element
     */
    submenuIcon = 'ark-megamenu-submenu-icon',
    /**
     * Class name of the panel element
     */
    panel = 'ark-megamenu-panel',
    /**
     * Class name of the grid element
     */
    grid = 'ark-megamenu-grid',
    /**
     * Class name of the submenu element
     */
    submenu = 'ark-megamenu-submenu',
    /**
     * Class name of the submenu item label element
     */
    submenuItemLabel = 'ark-megamenu-submenu-item-label',
    /**
     * Class name of the separator element
     */
    separator = 'ark-megamenu-separator',
    /**
     * Class name of the end element
     */
    end = 'ark-megamenu-end'
}

export interface MegaMenuStyle extends BaseStyle {}
