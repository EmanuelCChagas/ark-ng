import { Injectable } from '@angular/core';
import { style } from './dataview.css';
import { BaseStyle } from 'ark-ng/base';

const classes = {
    root: ({ instance }) => [
        'ark-dataview ark-component',
        {
            'ark-dataview-list': instance.layout === 'list',
            'ark-dataview-grid': instance.layout === 'grid'
        }
    ],
    header: 'ark-dataview-header',
    loading: 'ark-dataview-loading',
    loadingOverlay: 'ark-dataview-loading-overlay ark-overlay-mask',
    loadingIcon: 'ark-dataview-loading-icon',
    pcPaginator: ({ position }) => 'ark-dataview-paginator-' + position,
    content: 'ark-dataview-content',
    emptyMessage: 'ark-dataview-empty-message',
    footer: 'ark-dataview-footer'
};

@Injectable()
export class DataViewStyle extends BaseStyle {
    name = 'dataview';

    style = style;

    classes = classes;
}

/**
 *
 * DataView displays data in grid or list layout with pagination and sorting features.
 *
 * [Live Demo](https://www.primeng.org/dataview/)
 *
 * @module dataviewstyle
 *
 */
export enum DataViewClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-dataview',
    /**
     * Class name of the header element
     */
    header = 'ark-dataview-header',
    /**
     * Class name of the loading element
     */
    loading = 'ark-dataview-loading',
    /**
     * Class name of the loading overlay element
     */
    loadingOverlay = 'ark-dataview-loading-overlay',
    /**
     * Class name of the loading icon element
     */
    loadingIcon = 'ark-dataview-loading-icon',
    /**
     * Class name of the paginator element
     */
    pcPaginator = 'ark-dataview-paginator-[position]',
    /**
     * Class name of the content element
     */
    content = 'ark-dataview-content',
    /**
     * Class name of the empty message element
     */
    emptyMessage = 'ark-dataview-empty-message',
    /**
     * Class name of the footer element
     */
    footer = 'ark-dataview-footer'
}

export interface DataViewStyle extends BaseStyle {}
