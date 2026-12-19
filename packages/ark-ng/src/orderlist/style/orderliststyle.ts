import { Injectable } from '@angular/core';
import { style } from './orderlist.css';
import { BaseStyle } from 'ark-ng/base';

const theme = /*css*/ `
    ${style}

    /* For PrimeNG */
    .ark-orderlist-controls-right .ark-orderlist-controls {
        order: 2;
    }
`;

const classes = {
    root: ({ instance }) => ['ark-orderlist ark-component', { 'ark-orderlist-controls-left': instance.controlsPosition === 'left', 'ark-orderlist-controls-right': instance.controlsPosition === 'right' }],
    controls: 'ark-orderlist-controls'
};

@Injectable()
export class OrderListStyle extends BaseStyle {
    name = 'orderlist';

    style = theme;

    classes = classes;
}

/**
 *
 * OrderList is used to maneged the order of a collection.
 *
 * [Live Demo](https://primeng.org/orderlist)
 *
 * @module orderliststyle
 *
 */

export enum OrderListClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-orderlist',
    /**
     * Class name of the controls element
     */
    controls = 'ark-orderlist-controls'
}

export interface OrderListStyle extends BaseStyle {}
