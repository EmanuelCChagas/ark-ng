import { Injectable } from '@angular/core';
import { style as multiselect_style } from './multiselect.css';
import { BaseStyle } from 'ark-ng/base';

const style = /*css*/ `
    ${multiselect_style}

    /* For PrimeNG */
   .ark-multiselect.ng-invalid.ng-dirty {
        border-color: dt('multiselect.invalid.border.color');
    }
    ark-multiSelect.ng-invalid.ng-dirty .ark-multiselect-label.ark-placeholder,
    ark-multi-select.ng-invalid.ng-dirty .ark-multiselect-label.ark-placeholder,
    ark-multiselect.ng-invalid.ng-dirty .ark-multiselect-label.ark-placeholder {
        color: dt('multiselect.invalid.placeholder.color');
    }
`;

const inlineStyles = {
    root: ({ instance }) => ({ position: instance.$appendTo() === 'self' ? 'relative' : undefined })
};

const classes = {
    root: ({ instance }) => [
        'ark-multiselect ark-component ark-inputwrapper',
        {
            'ark-multiselect ark-component ark-inputwrapper': true,
            'ark-multiselect-display-chip': instance.display === 'chip',
            'ark-disabled': instance.$disabled(),
            'ark-invalid': instance.$invalid(),
            'ark-variant-filled': instance.$variant() === 'filled',
            'ark-focus': instance.focused,
            'ark-inputwrapper-filled': instance.$filled(),
            'ark-inputwrapper-focus': instance.focused || instance.overlayVisible,
            'ark-multiselect-open': instance.overlayVisible,
            'ark-multiselect-fluid': instance.hasFluid,
            'ark-multiselect-sm ark-inputfield-sm': instance.size() === 'small',
            'ark-multiselect-lg ark-inputfield-lg': instance.size() === 'large'
        }
    ],
    labelContainer: 'ark-multiselect-label-container',
    label: ({ instance }) => ({
        'ark-multiselect-label': true,
        'ark-placeholder': instance.label() === instance.placeholder(),
        'ark-multiselect-label-empty': !instance.placeholder() && !instance.defaultLabel && (!instance.modelValue() || instance.modelValue().length === 0)
    }),
    chipItem: 'ark-multiselect-chip-item',
    pcChip: 'ark-multiselect-chip',
    chipIcon: 'ark-multiselect-chip-icon',
    dropdown: 'ark-multiselect-dropdown',
    loadingIcon: 'ark-multiselect-loading-icon',
    dropdownIcon: 'ark-multiselect-dropdown-icon',
    overlay: 'ark-multiselect-overlay ark-component-overlay ark-component',
    header: 'ark-multiselect-header',
    pcFilterContainer: 'ark-multiselect-filter-container',
    pcFilter: 'ark-multiselect-filter',
    listContainer: 'ark-multiselect-list-container',
    list: 'ark-multiselect-list',
    optionGroup: 'ark-multiselect-option-group',
    option: ({ instance }) => ({
        'ark-multiselect-option': true,
        'ark-multiselect-option-selected': instance.selected && instance.highlightOnSelect,
        'ark-disabled': instance.disabled,
        'ark-focus': instance.focused
    }),
    emptyMessage: 'ark-multiselect-empty-message',
    clearIcon: 'ark-multiselect-clear-icon'
};

@Injectable()
export class MultiSelectStyle extends BaseStyle {
    name = 'multiselect';

    style = style;

    classes = classes;

    inlineStyles = inlineStyles;
}

/**
 *
 * MultiSelect is used to select multiple items from a collection.
 *
 * [Live Demo](https://www.primeng.org/multiselect/)
 *
 * @module multiselectstyle
 *
 */
export enum MultiSelectClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-multiselect',
    /**
     * Class name of the label container element
     */
    labelContainer = 'ark-multiselect-label-container',
    /**
     * Class name of the label element
     */
    label = 'ark-multiselect-label',
    /**
     * Class name of the chip item element
     */
    chipItem = 'ark-multiselect-chip-item',
    /**
     * Class name of the chip element
     */
    pcChip = 'ark-multiselect-chip',
    /**
     * Class name of the chip icon element
     */
    chipIcon = 'ark-multiselect-chip-icon',
    /**
     * Class name of the dropdown element
     */
    dropdown = 'ark-multiselect-dropdown',
    /**
     * Class name of the loading icon element
     */
    loadingIcon = 'ark-multiselect-loading-icon',
    /**
     * Class name of the dropdown icon element
     */
    dropdownIcon = 'ark-multiselect-dropdown-icon',
    /**
     * Class name of the overlay element
     */
    overlay = 'ark-multiselect-overlay',
    /**
     * Class name of the header element
     */
    header = 'ark-multiselect-header',
    /**
     * Class name of the filter container element
     */
    pcFilterContainer = 'ark-multiselect-filter-container',
    /**
     * Class name of the filter element
     */
    pcFilter = 'ark-multiselect-filter',
    /**
     * Class name of the list container element
     */
    listContainer = 'ark-multiselect-list-container',
    /**
     * Class name of the list element
     */
    list = 'ark-multiselect-list',
    /**
     * Class name of the option group element
     */
    optionGroup = 'ark-multiselect-option-group',
    /**
     * Class name of the option element
     */
    option = 'ark-multiselect-option',
    /**
     * Class name of the empty message element
     */
    emptyMessage = 'ark-multiselect-empty-message',
    /**
     * Class name of the clear icon
     */
    clearIcon = 'ark-autocomplete-clear-icon'
}

export interface MultiSelectStyle extends BaseStyle {}
