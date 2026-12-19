import { Injectable } from '@angular/core';
import { style as treeselect_style } from './treeselect.css';
import { BaseStyle } from 'ark-ng/base';

const style = /*css*/ `
    ${treeselect_style}

    /* For PrimeNG */

    .ark-treeselect.ng-invalid.ng-dirty {
        border-color: dt('treeselect.invalid.border.color');
    }

    ark-treeselect.ng-invalid.ng-dirty.ark-focus {
        border-color: dt('treeselect.focus.border.color');
    }

    ark-treeselect.ng-invalid.ng-dirty .ark-treeselect-label.ark-placeholder {
        color: dt('treeselect.invalid.placeholder.color');
    }

    .ark-treeselect-clear-icon.ark-icon {
        flex-shrink: 0;
    }
`;

const inlineStyles = {
    root: ({ instance }) => ({ position: instance.$appendTo() === 'self' ? 'relative' : undefined, ...instance.containerStyle })
};

const classes = {
    root: ({ instance }) => [
        'ark-treeselect ark-component ark-inputwrapper',
        {
            'ark-treeselect-display-chip': instance.display === 'chip',
            'ark-disabled': instance.$disabled(),
            'ark-invalid': instance.$invalid(),
            'ark-focus': instance.focused,
            'ark-variant-filled': instance.$variant() === 'filled',
            'ark-inputwrapper-filled': !instance.emptyValue,
            'ark-inputwrapper-focus': instance.focused || instance.overlayVisible,
            'ark-treeselect-open': instance.overlayVisible,
            'ark-treeselect-clearable': instance.showClear,
            'ark-treeselect-fluid': instance.hasFluid,
            'ark-treeselect-sm ark-inputfield-sm': instance.size() === 'small',
            'ark-treeselect-lg ark-inputfield-lg': instance.size() === 'large'
        }
    ],
    labelContainer: 'ark-treeselect-label-container',
    label: ({ instance }) => [
        'ark-treeselect-label',
        {
            'ark-placeholder': instance.label === instance.placeholder,
            'ark-treeselect-label-empty': !instance.placeholder && instance.emptyValue
        }
    ],
    clearIcon: 'ark-treeselect-clear-icon',
    chip: 'ark-treeselect-chip-item',
    pcChip: 'ark-treeselect-chip',
    dropdown: 'ark-treeselect-dropdown',
    dropdownIcon: 'ark-treeselect-dropdown-icon',
    panel: 'ark-treeselect-overlay ark-component-overlay ark-component',
    treeContainer: 'ark-treeselect-tree-container',
    emptyMessage: 'ark-treeselect-empty-message'
};

@Injectable()
export class TreeSelectStyle extends BaseStyle {
    name = 'treeselect';

    style = style;

    classes = classes;

    inlineStyles = inlineStyles;
}

/**
 *
 * TreeSelect is a form component to choose from hierarchical data.
 *
 * [Live Demo](https://www.primeng.org/treeselect/)
 *
 * @module treeselectstyle
 *
 */
export enum TreeSelectClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-treeselect',
    /**
     * Class name of the label container element
     */
    labelContainer = 'ark-treeselect-label-container',
    /**
     * Class name of the label element
     */
    label = 'ark-treeselect-label',
    /**
     * Class name of the chip item element
     */
    chipItem = 'ark-treeselect-chip-item',
    /**
     * Class name of the clear icon element
     */
    clearIcon = 'ark-treeselect-clear-icon',
    /**
     * Class name of the chip element
     */
    pcChip = 'ark-treeselect-chip',
    /**
     * Class name of the dropdown element
     */
    dropdown = 'ark-treeselect-dropdown',
    /**
     * Class name of the dropdown icon element
     */
    dropdownIcon = 'ark-treeselect-dropdown-icon',
    /**
     * Class name of the panel element
     */
    panel = 'ark-treeselect-overlay',
    /**
     * Class name of the tree container element
     */
    treeContainer = 'ark-treeselect-tree-container',
    /**
     * Class name of the empty message element
     */
    emptyMessage = 'ark-treeselect-empty-message'
}

export interface TreeSelectStyle extends BaseStyle {}
