import { Injectable } from '@angular/core';
import { style as autocomplete_style } from './autocomplete.css';
import { BaseStyle } from 'ark-ng/base';

const style = /*css*/ `
${autocomplete_style}

/* For PrimeNG */
ark-autoComplete.ng-invalid.ng-dirty .ark-autocomplete-input,
ark-autoComplete.ng-invalid.ng-dirty .ark-autocomplete-input-multiple,
ark-auto-complete.ng-invalid.ng-dirty .ark-autocomplete-input,
ark-auto-complete.ng-invalid.ng-dirty .ark-autocomplete-input-multiple ark-autocomplete.ng-invalid.ng-dirty .ark-autocomplete-input,
ark-autocomplete.ng-invalid.ng-dirty .ark-autocomplete-input-multiple {
    border-color: dt('autocomplete.invalid.border.color');
}

ark-autoComplete.ng-invalid.ng-dirty .ark-autocomplete-input:enabled:focus,
ark-autoComplete.ng-invalid.ng-dirty:not(.ark-disabled).ark-focus .ark-autocomplete-input-multiple,
ark-auto-complete.ng-invalid.ng-dirty .ark-autocomplete-input:enabled:focus,
ark-auto-complete.ng-invalid.ng-dirty:not(.ark-disabled).ark-focus .ark-autocomplete-input-multiple,
ark-autocomplete.ng-invalid.ng-dirty .ark-autocomplete-input:enabled:focus,
ark-autocomplete.ng-invalid.ng-dirty:not(.ark-disabled).ark-focus .ark-autocomplete-input-multiple {
    border-color: dt('autocomplete.focus.border.color');
}

ark-autoComplete.ng-invalid.ng-dirty .ark-autocomplete-input-chip input::placeholder,
ark-auto-complete.ng-invalid.ng-dirty .ark-autocomplete-input-chip input::placeholder,
ark-autocomplete.ng-invalid.ng-dirty .ark-autocomplete-input-chip input::placeholder {
    color: dt('autocomplete.invalid.placeholder.color');
}

ark-autoComplete.ng-invalid.ng-dirty .ark-autocomplete-input::placeholder,
ark-auto-complete.ng-invalid.ng-dirty .ark-autocomplete-input::placeholder,
ark-autocomplete.ng-invalid.ng-dirty .ark-autocomplete-input::placeholder {
    color: dt('autocomplete.invalid.placeholder.color');
}
`;

const inlineStyles = {
    root: { position: 'relative' }
};

const classes = {
    root: ({ instance }) => [
        'ark-autocomplete ark-component ark-inputwrapper',
        {
            'ark-invalid': instance.$invalid(),
            'ark-focus': instance.focused,
            'ark-inputwrapper-filled': instance.$filled(),
            'ark-inputwrapper-focus': (instance.focused && !instance.$disabled()) || instance.autofocus || instance.overlayVisible,
            'ark-autocomplete-open': instance.overlayVisible,
            'ark-autocomplete-clearable': instance.showClear && !instance.$disabled(),
            'ark-autocomplete-fluid': instance.hasFluid
        }
    ],
    pcInputText: 'ark-autocomplete-input',
    inputMultiple: ({ instance }) => [
        'ark-autocomplete-input-multiple',
        {
            'ark-disabled': instance.$disabled(),
            'ark-variant-filled': instance.$variant() === 'filled'
        }
    ],
    chipItem: ({ instance, i }) => [
        'ark-autocomplete-chip-item',
        {
            'ark-focus': instance.focusedMultipleOptionIndex() === i
        }
    ],
    pcChip: 'ark-autocomplete-chip',
    chipIcon: 'ark-autocomplete-chip-icon',
    inputChip: 'ark-autocomplete-input-chip',
    loader: 'ark-autocomplete-loader',
    dropdown: 'ark-autocomplete-dropdown',
    overlay: ({ instance }) => ['ark-autocomplete-overlay ark-component-overlay ark-component', { 'ark-input-filled': instance.$variant() === 'filled', 'ark-ripple-disabled': instance.config.ripple() === false }],
    listContainer: 'ark-autocomplete-list-container',
    list: 'ark-autocomplete-list',
    optionGroup: 'ark-autocomplete-option-group',
    option: ({ instance, option, i, scrollerOptions }) => ({
        'ark-autocomplete-option': true,
        'ark-autocomplete-option-selected': instance.isSelected(option),
        'ark-focus': instance.focusedOptionIndex() === instance.getOptionIndex(i, scrollerOptions),
        'ark-disabled': instance.isOptionDisabled(option)
    }),
    emptyMessage: 'ark-autocomplete-empty-message',
    clearIcon: 'ark-autocomplete-clear-icon'
};

@Injectable()
export class AutoCompleteStyle extends BaseStyle {
    name = 'autocomplete';

    style = style;

    classes = classes;

    inlineStyles = inlineStyles;
}

/**
 *
 * AutoComplete is an input component that provides real-time suggestions while being typed.
 *
 * [Live Demo](https://www.primeng.org/autocomplete/)
 *
 * @module autocompletestyle
 *
 */
export enum AutoCompleteClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-autocomplete',
    /**
     * Class name of the input element
     */
    pcInputText = 'ark-autocomplete-input',
    /**
     * Class name of the input multiple element
     */
    inputMultiple = 'ark-autocomplete-input-multiple',
    /**
     * Class name of the chip item element
     */
    chipItem = 'ark-autocomplete-chip-item',
    /**
     * Class name of the chip element
     */
    pcChip = 'ark-autocomplete-chip',
    /**
     * Class name of the chip icon element
     */
    chipIcon = 'ark-autocomplete-chip-icon',
    /**
     * Class name of the input chip element
     */
    inputChip = 'ark-autocomplete-input-chip',
    /**
     * Class name of the loader element
     */
    loader = 'ark-autocomplete-loader',
    /**
     * Class name of the dropdown element
     */
    dropdown = 'ark-autocomplete-dropdown',
    /**
     * Class name of the panel element
     */
    panel = 'ark-autocomplete-overlay',
    /**
     * Class name of the list element
     */
    list = 'ark-autocomplete-list',
    /**
     * Class name of the option group element
     */
    optionGroup = 'ark-autocomplete-option-group',
    /**
     * Class name of the option element
     */
    option = 'ark-autocomplete-option',
    /**
     * Class name of the empty message element
     */
    emptyMessage = 'ark-autocomplete-empty-message',
    /**
     * Class name of the clear icon
     */
    clearIcon = 'ark-autocomplete-clear-icon'
}

export interface AutoCompleteStyle extends BaseStyle {}
