import { Injectable } from '@angular/core';
import { style } from './breadcrumb.css';
import { BaseStyle } from 'ark-ng/base';

const classes = {
    root: () => ['ark-breadcrumb ark-component'],
    list: 'ark-breadcrumb-list',
    homeItem: 'ark-breadcrumb-home-item',
    separator: 'ark-breadcrumb-separator',
    item: ({ menuitem }) => ['ark-breadcrumb-item', { 'ark-disabled': menuitem.disabled }],
    itemLink: 'ark-breadcrumb-item-link',
    itemIcon: 'ark-breadcrumb-item-icon',
    itemLabel: 'ark-breadcrumb-item-label'
};

@Injectable()
export class BreadCrumbStyle extends BaseStyle {
    name = 'breadcrumb';

    style = style;

    classes = classes;
}

/**
 *
 * Breadcrumb provides contextual information about page hierarchy.
 *
 * [Live Demo](https://www.primeng.org/breadcrumb/)
 *
 * @module breadcrumbstyle
 *
 */
export enum BreadcrumbClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-breadcrumb',
    /**
     * Class name of the list element
     */
    list = 'ark-breadcrumb-list',
    /**
     * Class name of the home item element
     */
    homeItem = 'ark-breadcrumb-home-item',
    /**
     * Class name of the separator element
     */
    separator = 'ark-breadcrumb-separator',
    /**
     * Class name of the item element
     */
    item = 'ark-breadcrumb-item',
    /**
     * Class name of the item link element
     */
    itemLink = 'ark-breadcrumb-item-link',
    /**
     * Class name of the item icon element
     */
    itemIcon = 'ark-breadcrumb-item-icon',
    /**
     * Class name of the item label element
     */
    itemLabel = 'ark-breadcrumb-item-label'
}

export interface BreadcrumbStyle extends BaseStyle {}
