import { Injectable } from '@angular/core';
import { style } from './picklist.css';
import { BaseStyle } from 'ark-ng/base';

const classes = {
    root: () => ['ark-picklist ark-component'],
    sourceControls: 'ark-picklist-controls ark-picklist-source-controls',
    sourceListContainer: 'ark-picklist-list-container ark-picklist-source-list-container',
    transferControls: 'ark-picklist-controls ark-picklist-transfer-controls',
    targetListContainer: 'ark-picklist-list-container ark-picklist-target-list-container',
    targetControls: 'ark-picklist-controls ark-picklist-target-controls'
};

@Injectable()
export class PickListStyle extends BaseStyle {
    name = 'picklist';

    style = style;

    classes = classes;
}

/**
 *
 * PickList is used to reorder items between different lists.
 *
 * [Live Demo](https://www.primeng.org/picklist)
 *
 * @module pickliststyle
 *
 */

export enum PickListClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-picklist',
    /**
     * Class name of the source controls element
     */
    sourceControls = 'ark-picklist-source-controls',
    /**
     * Class name of the source list container element
     */
    sourceListContainer = 'ark-picklist-source-list-container',
    /**
     * Class name of the transfer controls element
     */
    transferControls = 'ark-picklist-transfer-controls',
    /**
     * Class name of the target list container element
     */
    targetListContainer = 'ark-picklist-target-list-container',
    /**
     * Class name of the target controls element
     */
    targetControls = 'ark-picklist-target-controls'
}

export interface PickListStyle extends BaseStyle {}
