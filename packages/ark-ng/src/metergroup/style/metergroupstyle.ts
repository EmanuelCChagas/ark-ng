import { Injectable } from '@angular/core';
import { style } from './metergroup.css';
import { BaseStyle } from 'ark-ng/base';

const classes = {
    root: ({ instance }) => [
        'ark-metergroup ark-component',
        {
            'ark-metergroup-horizontal': instance.orientation === 'horizontal',
            'ark-metergroup-vertical': instance.orientation === 'vertical'
        }
    ],
    meters: 'ark-metergroup-meters',
    meter: 'ark-metergroup-meter',
    labelList: ({ instance }) => [
        'ark-metergroup-label-list',
        {
            'ark-metergroup-label-list-vertical': instance.labelOrientation === 'vertical',
            'ark-metergroup-label-list-horizontal': instance.labelOrientation === 'horizontal'
        }
    ],
    label: 'ark-metergroup-label',
    labelIcon: 'ark-metergroup-label-icon',
    labelMarker: 'ark-metergroup-label-marker',
    labelText: 'ark-metergroup-label-text'
};

@Injectable()
export class MeterGroupStyle extends BaseStyle {
    name = 'metergroup';

    style = style;

    classes = classes;
}

/**
 *
 * MeterGroup is a group of process status indicators.
 *
 * [Live Demo](https://www.primeng.org/metergroup)
 *
 * @module metergroupstyle
 *
 */
export enum MeterGroupClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-metergroup',
    /**
     * Class name of the meters element
     */
    meters = 'ark-metergroup-meters',
    /**
     * Class name of the meter element
     */
    meter = 'ark-metergroup-meter',
    /**
     * Class name of the label list element
     */
    labelList = 'ark-metergroup-label-list',
    /**
     * Class name of the label element
     */
    label = 'ark-metergroup-label',
    /**
     * Class name of the label icon element
     */
    labelIcon = 'ark-metergroup-label-icon',
    /**
     * Class name of the label marker element
     */
    labelMarker = 'ark-metergroup-label-marker',
    /**
     * Class name of the label text element
     */
    labelText = 'ark-metergroup-label-text'
}

export interface MeterGroupStyle extends BaseStyle {}
