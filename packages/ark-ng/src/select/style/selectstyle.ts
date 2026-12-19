import { Injectable } from '@angular/core';
import { style as select_style } from './select.css';
import { BaseStyle } from 'ark-ng/base';

const style = /*css*/ `
    ${select_style}

    /* For PrimeNG */
    .ark-select-label.ark-placeholder {
        color: dt('select.placeholder.color');
    }

    .ark-select.ng-invalid.ng-dirty {
        border-color: dt('select.invalid.border.color');
    }

    .ark-dropdown.ng-invalid.ng-dirty .ark-dropdown-label.ark-placeholder,
    .ark-select.ng-invalid.ng-dirty .ark-select-label.ark-placeholder {
        color: dt('select.invalid.placeholder.color');
    }
`;

const classes = {
    root: ({ instance }) => [
        'ark-select ark-component ark-inputwrapper',
        {
            'ark-disabled': instance.$disabled(),
            'ark-variant-filled': instance.$variant() === 'filled',
            'ark-focus': instance.focused,
            'ark-invalid': instance.$invalid(),
            'ark-inputwrapper-filled': instance.$filled(),
            'ark-inputwrapper-focus': instance.focused || instance.overlayVisible,
            'ark-select-open': instance.overlayVisible,
            'ark-select-fluid': instance.hasFluid,
            'ark-select-sm ark-inputfield-sm': instance.size() === 'small',
            'ark-select-lg ark-inputfield-lg': instance.size() === 'large'
        }
    ],
    label: ({ instance }) => [
        'ark-select-label',
        {
            'ark-placeholder': instance.placeholder() && instance.label() === instance.placeholder(),
            'ark-select-label-empty': !instance.editable && !instance.selectedItemTemplate && (instance.label() === undefined || instance.label() === null || instance.label() === 'ark-emptylabel' || instance.label().length === 0)
        }
    ],
    clearIcon: 'ark-select-clear-icon',
    dropdown: 'ark-select-dropdown',
    loadingIcon: 'ark-select-loading-icon',
    dropdownIcon: 'ark-select-dropdown-icon',
    overlay: 'ark-select-overlay ark-component-overlay ark-component',
    header: 'ark-select-header',
    pcFilter: 'ark-select-filter',
    listContainer: 'ark-select-list-container',
    list: 'ark-select-list',
    optionGroup: 'ark-select-option-group',
    optionGroupLabel: 'ark-select-option-group-label',
    option: ({ instance }) => [
        'ark-select-option',
        {
            'ark-select-option-selected': instance.selected && !instance.checkmark,
            'ark-disabled': instance.disabled,
            'ark-focus': instance.focused
        }
    ],
    optionLabel: 'ark-select-option-label',
    optionCheckIcon: 'ark-select-option-check-icon',
    optionBlankIcon: 'ark-select-option-blank-icon',
    emptyMessage: 'ark-select-empty-message'
};

@Injectable()
export class SelectStyle extends BaseStyle {
    name = 'select';

    style = style;

    classes = classes;
}

/**
 *
 * Select also known as Select, is used to choose an item from a collection of options.
 *
 * [Live Demo](https://www.primeng.org/select/)
 *
 * @module selectstyle
 *
 */
export enum SelectClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-select',
    /**
     * Class name of the label element
     */
    label = 'ark-select-label',
    /**
     * Class name of the clear icon element
     */
    clearIcon = 'ark-select-clear-icon',
    /**
     * Class name of the dropdown element
     */
    dropdown = 'ark-select-dropdown',
    /**
     * Class name of the loadingicon element
     */
    loadingIcon = 'ark-select-loading-icon',
    /**
     * Class name of the dropdown icon element
     */
    dropdownIcon = 'ark-select-dropdown-icon',
    /**
     * Class name of the overlay element
     */
    overlay = 'ark-select-overlay',
    /**
     * Class name of the header element
     */
    header = 'ark-select-header',
    /**
     * Class name of the filter element
     */
    pcFilter = 'ark-select-filter',
    /**
     * Class name of the list container element
     */
    listContainer = 'ark-select-list-container',
    /**
     * Class name of the list element
     */
    list = 'ark-select-list',
    /**
     * Class name of the option group element
     */
    optionGroup = 'ark-select-option-group',
    /**
     * Class name of the option group label element
     */
    optionGroupLabel = 'ark-select-option-group-label',
    /**
     * Class name of the option element
     */
    option = 'ark-select-option',
    /**
     * Class name of the option label element
     */
    optionLabel = 'ark-select-option-label',
    /**
     * Class name of the option check icon element
     */
    optionCheckIcon = 'ark-select-option-check-icon',
    /**
     * Class name of the option blank icon element
     */
    optionBlankIcon = 'ark-select-option-blank-icon',
    /**
     * Class name of the empty message element
     */
    emptyMessage = 'ark-select-empty-message'
}

export interface SelectStyle extends BaseStyle {}
