import { Injectable } from '@angular/core';
import { style } from './toolbar.css';
import { BaseStyle } from 'ark-ng/base';

const classes = {
    root: () => ['ark-toolbar ark-component'],
    start: 'ark-toolbar-start',
    center: 'ark-toolbar-center',
    end: 'ark-toolbar-end'
};

@Injectable()
export class ToolbarStyle extends BaseStyle {
    name = 'toolbar';

    style = style;

    classes = classes;
}

/**
 *
 * Toolbar is a grouping component for buttons and other content.
 *
 * [Live Demo](https://www.primeng.org/toolbar/)
 *
 * @module toolbarstyle
 *
 */
export enum ToolbarClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-toolbar',
    /**
     * Class name of the start element
     */
    start = 'ark-toolbar-start',
    /**
     * Class name of the center element
     */
    center = 'ark-toolbar-center',
    /**
     * Class name of the end element
     */
    end = 'ark-toolbar-end'
}

export interface ToolbarStyle extends BaseStyle {}
