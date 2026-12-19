import { Injectable } from '@angular/core';
import { style as cascadeselect_style } from './cascadeselect.css';
import { BaseStyle } from 'ark-ng/base';

const style = /*css*/ `
    ${cascadeselect_style}

    /* For PrimeNG */
    .ark-cascadeselect.ng-invalid.ng-dirty:not(.ng-untouched):not(.ng-pristine) {
        border-color: dt('cascadeselect.invalid.border.color');
    }

    .ark-cascadeselect.ng-invalid.ng-dirty:not(.ng-untouched):not(.ng-pristine) .ark-cascadeselect-label.ark-placeholder {
        color: dt('cascadeselect.invalid.placeholder.color');
    }
`;
const inlineStyles = {
    root: ({ instance }) => ({ position: instance.$appendTo() === 'self' ? 'relative' : undefined })
};

const classes = {
    root: ({ instance }) => [
        'ark-cascadeselect ark-component ark-inputwrapper',
        {
            'ark-cascadeselect ark-component ark-inputwrapper': true,
            'ark-cascadeselect-clearable': instance.showClear && !instance.$disabled(),
            'ark-cascadeselect-mobile': instance.queryMatches(),
            'ark-disabled': instance.$disabled(),
            'ark-invalid': instance.$invalid(),
            'ark-focus': instance.focused,
            'ark-inputwrapper-filled': instance.modelValue(),
            'ark-variant-filled': instance.$variant() === 'filled',
            'ark-inputwrapper-focus': instance.focused || instance.overlayVisible,
            'ark-cascadeselect-open': instance.overlayVisible,
            'ark-cascadeselect-fluid': instance.hasFluid,
            'ark-cascadeselect-sm ark-inputfield-sm': instance.size() === 'small',
            'ark-cascadeselect-lg ark-inputfield-lg': instance.size() === 'large'
        }
    ],
    label: ({ instance }) => [
        'ark-cascadeselect-label',
        {
            'ark-placeholder': instance.label() === instance.placeholder,
            'ark-cascadeselect-label-empty': !instance.value && (instance.label() === 'ark-emptylabel' || instance.label().length === 0)
        }
    ],
    clearIcon: 'ark-cascadeselect-clear-icon',
    dropdown: 'ark-cascadeselect-dropdown',
    loadingIcon: 'ark-cascadeselect-loading-icon',
    dropdownIcon: 'ark-cascadeselect-dropdown-icon',
    overlay: ({ instance }) => [
        'ark-cascadeselect-overlay ark-component-overlay ark-component',
        {
            'ark-cascadeselect-mobile-active': instance.queryMatches()
        }
    ],
    listContainer: 'ark-cascadeselect-list-container',
    list: 'ark-cascadeselect-list',
    option: ({ instance, processedOption }) => [
        'ark-cascadeselect-option',
        {
            'ark-cascadeselect-option-group': instance.isOptionGroup(processedOption),
            'ark-cascadeselect-option-active': instance.isOptionActive(processedOption),
            'ark-cascadeselect-option-selected': instance.isOptionSelected(processedOption),
            'ark-focus': instance.isOptionFocused(processedOption),
            'ark-disabled': instance.isOptionDisabled(processedOption)
        }
    ],
    optionContent: 'ark-cascadeselect-option-content',
    optionText: 'ark-cascadeselect-option-text',
    groupIcon: 'ark-cascadeselect-group-icon',
    optionList: 'ark-cascadeselect-list ark-cascadeselect-overlay ark-cascadeselect-option-list'
};

@Injectable()
export class CascadeSelectStyle extends BaseStyle {
    name = 'cascadeselect';

    style = style;

    classes = classes;

    inlineStyles = inlineStyles;
}

/**
 *
 * CascadeSelect is a form component to select a value from a nested structure of options.
 *
 * [Live Demo](https://www.primeng.org/cascadeselect/)
 *
 * @module cascadeselectstyle
 *
 */
export enum CascadeSelectClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-cascadeselect',
    /**
     * Class name of the label element
     */
    label = 'ark-cascadeselect-label',
    /**
     * Class name of the dropdown element
     */
    dropdown = 'ark-cascadeselect-dropdown',
    /**
     * Class name of the loading icon element
     */
    loadingIcon = 'ark-cascadeselect-loading-icon',
    /**
     * Class name of the dropdown icon element
     */
    clearIcon = 'ark-cascadeselect-clear-icon',
    /**
     * Class name of the dropdown icon element
     */
    dropdownIcon = 'ark-cascadeselect-dropdown-icon',
    /**
     * Class name of the overlay element
     */
    overlay = 'ark-cascadeselect-overlay',
    /**
     * Class name of the list container element
     */
    listContainer = 'ark-cascadeselect-list-container',
    /**
     * Class name of the list element
     */
    list = 'ark-cascadeselect-list',
    /**
     * Class name of the item element
     */
    item = 'ark-cascadeselect-item',
    /**
     * Class name of the item content element
     */
    itemContent = 'ark-cascadeselect-item-content',
    /**
     * Class name of the item text element
     */
    itemText = 'ark-cascadeselect-item-text',
    /**
     * Class name of the group icon element
     */
    groupIcon = 'ark-cascadeselect-group-icon',
    /**
     * Class name of the item list element
     */
    itemList = 'ark-cascadeselect-item-list'
}

export interface CascadeSelectStyle extends BaseStyle {}
