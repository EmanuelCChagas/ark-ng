import { Injectable } from '@angular/core';
import { style as listbox_style } from './listbox.css';
import { BaseStyle } from 'ark-ng/base';

const style = /*css*/ `
    ${listbox_style}

    /* For PrimeNG */
    .ark-listbox.ng-invalid.ng-dirty {
        border-color: dt('listbox.invalid.border.color');
    }

    .ark-listbox-header {
        display: flex;
        align-items: center;
    }

    .ark-listbox-header > .ark-iconfield {
        flex-grow: 1;
    }

    .ark-listbox-list-container {
        height: 100%;
    }

    /* CDK Drag & Drop styles */
    .ark-listbox-option.cdk-drag-preview {
        background: dt('listbox.background');
    }

    .ark-listbox-dragging .ark-listbox-option:not(.cdk-drag-preview) {
        pointer-events: none !important;
    }

    .ark-listbox-dragging .ark-listbox-option:not(.cdk-drag-preview):hover {
        background: inherit !important;
        color: inherit !important;
    }

    .cdk-drag-placeholder {
        pointer-events: none;
    }
`;

const classes = {
    root: ({ instance }) => [
        'ark-listbox ark-component',
        {
            'ark-listbox-striped': instance.striped,
            'ark-disabled': instance.$disabled(),
            'ark-invalid': instance.invalid(),
            'ark-listbox-fluid': instance.fluid(),
            'ark-listbox-dragging': instance.isDragging()
        }
    ],
    header: 'ark-listbox-header',
    pcFilter: 'ark-listbox-filter',
    listContainer: 'ark-listbox-list-container',
    list: 'ark-listbox-list',
    optionGroup: 'ark-listbox-option-group',
    option: ({ instance, option, i, scrollerOptions }) => [
        'ark-listbox-option',
        {
            'ark-listbox-option-selected': instance.isSelected(option) && instance.highlightOnSelect,
            'ark-focus': instance.focusedOptionIndex() === instance.getOptionIndex(i, scrollerOptions),
            'ark-disabled': instance.isOptionDisabled(option)
        }
    ],
    optionCheckIcon: 'ark-listbox-option-check-icon',
    optionBlankIcon: 'ark-listbox-option-blank-icon',
    emptyMessage: 'ark-listbox-empty-message'
};

@Injectable()
export class ListBoxStyle extends BaseStyle {
    name = 'listbox';

    style = style;

    classes = classes;
}

/**
 *
 * ListBox is used to select one or more values from a list of items.
 *
 * [Live Demo](https://www.primeng.org/listbox/)
 *
 * @module listboxstyle
 *
 */
export enum ListboxClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-listbox',
    /**
     * Class name of the header element
     */
    header = 'ark-listbox-header',
    /**
     * Class name of the filter element
     */
    pcFilter = 'ark-listbox-filter',
    /**
     * Class name of the list container element
     */
    listContainer = 'ark-listbox-list-container',
    /**
     * Class name of the list element
     */
    list = 'ark-listbox-list',
    /**
     * Class name of the option group element
     */
    optionGroup = 'ark-listbox-option-group',
    /**
     * Class name of the option element
     */
    option = 'ark-listbox-option',
    /**
     * Class name of the option check icon element
     */
    optionCheckIcon = 'ark-listbox-option-check-icon',
    /**
     * Class name of the option blank icon element
     */
    optionBlankIcon = 'ark-listbox-option-blank-icon',
    /**
     * Class name of the empty message element
     */
    emptyMessage = 'ark-listbox-empty-message'
}

export interface ListboxStyle extends BaseStyle {}
