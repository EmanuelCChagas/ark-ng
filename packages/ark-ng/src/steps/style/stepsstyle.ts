import { Injectable } from '@angular/core';
import { style } from './steps.css';
import { BaseStyle } from 'ark-ng/base';

const classes = {
    root: ({ instance }) => ['ark-steps ark-component', { 'ark-readonly': instance.readonly }],
    list: 'ark-steps-list',
    item: ({ instance, item, index }) => [
        'ark-steps-item',
        {
            'ark-steps-item-active': instance.isActive(item, index),
            'ark-disabled': instance.isItemDisabled(item, index)
        }
    ],
    itemLink: 'ark-steps-item-link',
    itemNumber: 'ark-steps-item-number',
    itemLabel: 'ark-steps-item-label'
};
@Injectable()
export class StepsStyle extends BaseStyle {
    name = 'steps';

    style = style;

    classes = classes;
}

/**
 *
 * Steps components is an indicator for the steps in a wizard workflow. Example below uses nested routes with Steps.
 *
 * [Live Demo](https://www.primeng.org/steps/)
 *
 * @module stepsstyle
 *
 */
export enum StepsClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-steps',
    /**
     * Class name of the list element
     */
    list = 'ark-steps-list',
    /**
     * Class name of the item element
     */
    item = 'ark-steps-item',
    /**
     * Class name of the item link element
     */
    itemLink = 'ark-steps-item-link',
    /**
     * Class name of the item number element
     */
    itemNumber = 'ark-steps-item-number',
    /**
     * Class name of the item label element
     */
    itemLabel = 'ark-steps-item-label'
}

export interface StepsStyle extends BaseStyle {}
