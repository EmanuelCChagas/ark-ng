import { Injectable } from '@angular/core';
import { style as panelmenu_style } from './panelmenu.css';
import { BaseStyle } from 'ark-ng/base';

const style = /*css*/ `
    ${panelmenu_style}
    /*For PrimeNG*/


    .ark-panelmenu-root-list,
    .ark-panelmenu-submenu,
    .ark-panelmenu-item-link {
        outline: 0 none;
    }
`;

const classes = {
    root: () => ['ark-panelmenu ark-component'],
    panel: 'ark-panelmenu-panel',
    header: ({ instance, item }) => [
        'ark-panelmenu-header',
        {
            'ark-panelmenu-header-active': instance.isItemActive(item) && !!item.items,
            'ark-disabled': instance.isItemDisabled(item)
        }
    ],
    headerContent: 'ark-panelmenu-header-content',
    headerLink: 'ark-panelmenu-header-link',
    headerIcon: 'ark-panelmenu-header-icon',
    headerLabel: 'ark-panelmenu-header-label',
    contentContainer: ({ instance, processedItem }) => ['ark-panelmenu-content-container', { 'ark-panelmenu-expanded': instance.isItemActive(processedItem) }],
    contentWrapper: 'ark-panelmenu-content-wrapper',
    content: 'ark-panelmenu-content',
    rootList: 'ark-panelmenu-root-list',
    item: ({ instance, processedItem }) => [
        'ark-panelmenu-item',
        {
            'ark-focus': instance.isItemFocused(processedItem) && !instance.isItemDisabled(processedItem),
            'ark-disabled': instance.isItemDisabled(processedItem)
        }
    ],
    itemContent: 'ark-panelmenu-item-content',
    itemLink: 'ark-panelmenu-item-link',
    itemIcon: 'ark-panelmenu-item-icon',
    itemLabel: 'ark-panelmenu-item-label',
    submenuIcon: 'ark-panelmenu-submenu-icon',
    submenu: 'ark-panelmenu-submenu',
    separator: 'ark-menuitem-separator',
    badge: 'ark-menuitem-badge'
};

@Injectable()
export class PanelMenuStyle extends BaseStyle {
    name = 'panelmenu';

    style = style;

    classes = classes;
}

/**
 *
 * PanelMenu is a hybrid of Accordion and Tree components.
 *
 * [Live Demo](https://www.primeng.org/panelmenu/)
 *
 * @module panelmenustyle
 *
 */
export enum PanelMenuClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-panelmenu',
    /**
     * Class name of the panel element
     */
    panel = 'ark-panelmenu-panel',
    /**
     * Class name of the header element
     */
    header = 'ark-panelmenu-header',
    /**
     * Class name of the header content element
     */
    headerContent = 'ark-panelmenu-header-content',
    /**
     * Class name of the header link element
     */
    headerLink = 'ark-panelmenu-header-link',
    /**
     * Class name of the header icon element
     */
    headerIcon = 'ark-panelmenu-header-icon',
    /**
     * Class name of the header label element
     */
    headerLabel = 'ark-panelmenu-header-label',
    /**
     * Class name of the content container element
     */
    contentContainer = 'ark-panelmenu-content-container',
    /**
     * Class name of the content element
     */
    content = 'ark-panelmenu-content',
    /**
     * Class name of the root list element
     */
    rootList = 'ark-panelmenu-root-list',
    /**
     * Class name of the item element
     */
    item = 'ark-panelmenu-item',
    /**
     * Class name of the item content element
     */
    itemContent = 'ark-panelmenu-item-content',
    /**
     * Class name of the item link element
     */
    itemLink = 'ark-panelmenu-item-link',
    /**
     * Class name of the item icon element
     */
    itemIcon = 'ark-panelmenu-item-icon',
    /**
     * Class name of the item label element
     */
    itemLabel = 'ark-panelmenu-item-label',
    /**
     * Class name of the submenu icon element
     */
    submenuIcon = 'ark-panelmenu-submenu-icon',
    /**
     * Class name of the submenu element
     */
    submenu = 'ark-panelmenu-submenu',
    separator = 'ark-menuitem-separator'
}

export interface PanelMenuStyle extends BaseStyle {}
