import { Injectable } from '@angular/core';
import { style } from './splitter.css';
import { BaseStyle } from 'ark-ng/base';

const classes = {
    root: ({ instance }) => ['ark-splitter ark-component', 'ark-splitter-' + instance.layout],
    panel: ({ instance }) => ['ark-splitterpanel', { 'ark-splitterpanel-nested': instance.nestedState() }],
    gutter: 'ark-splitter-gutter',
    gutterHandle: 'ark-splitter-gutter-handle'
};

const inlineStyles = {
    root: ({ instance }) => [{ display: 'flex', 'flex-wrap': 'nowrap' }, instance.layout === 'vertical' ? { 'flex-direction': 'column' } : '']
};

@Injectable()
export class SplitterStyle extends BaseStyle {
    name = 'splitter';

    style = style;

    classes = classes;

    inlineStyles = inlineStyles;
}

/**
 *
 * Splitter is utilized to separate and resize panels.
 *
 * [Live Demo](https://www.primeng.org/splitter/)
 *
 * @module splitterstyle
 *
 */
export enum SplitterClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-splitter',
    /**
     * Class name of the gutter element
     */
    gutter = 'ark-splitter-gutter',
    /**
     * Class name of the gutter handle element
     */
    gutterHandle = 'ark-splitter-gutter-handle'
}

export interface SplitterStyle extends BaseStyle {}
