import { Injectable } from '@angular/core';
import { style } from './fieldset.css';
import { BaseStyle } from 'ark-ng/base';

const classes = {
    root: ({ instance }) => [
        'ark-fieldset ark-component',
        {
            'ark-fieldset-toggleable': instance.toggleable,
            'ark-fieldset-collapsed': instance.collapsed && instance.toggleable
        }
    ],
    legend: 'ark-fieldset-legend',
    legendLabel: 'ark-fieldset-legend-label',
    toggleButton: 'ark-fieldset-toggle-button',
    toggleIcon: 'ark-fieldset-toggle-icon',
    contentContainer: 'ark-fieldset-content-container',
    contentWrapper: 'ark-fieldset-content-wrapper',
    content: 'ark-fieldset-content'
};

@Injectable()
export class FieldsetStyle extends BaseStyle {
    name = 'fieldset';

    style = style;

    classes = classes;
}

/**
 *
 * Fieldset is a grouping component with the optional content toggle feature.
 *
 * [Live Demo](https://www.primeng.org/fieldset/)
 *
 * @module fieldsetstyle
 *
 */
export enum FieldsetClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-fieldset',
    /**
     * Class name of the legend element
     */
    legend = 'ark-fieldset-legend',
    /**
     * Class name of the legend label element
     */
    legendLabel = 'ark-fieldset-legend-label',
    /**
     * Class name of the toggle icon element
     */
    toggleIcon = 'ark-fieldset-toggle-icon',
    /**
     * Class name of the content container element
     */
    contentContainer = 'ark-fieldset-content-container',
    /**
     * Class name of the content wrapper element
     */
    contentWrapper = 'ark-fieldset-content-wrapper',
    /**
     * Class name of the content element
     */
    content = 'ark-fieldset-content'
}

export interface FieldsetStyle extends BaseStyle {}
