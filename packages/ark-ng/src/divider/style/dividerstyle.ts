import { Injectable } from '@angular/core';
import { style } from './divider.css';
import { BaseStyle } from 'ark-ng/base';

/* Position */
const inlineStyles = {
    root: ({ instance }) => ({
        justifyContent: instance.layout === 'horizontal' ? (instance.align === 'center' || instance.align == null ? 'center' : instance.align === 'left' ? 'flex-start' : instance.align === 'right' ? 'flex-end' : null) : null,
        alignItems: instance.layout === 'vertical' ? (instance.align === 'center' || instance.align == null ? 'center' : instance.align === 'top' ? 'flex-start' : instance.align === 'bottom' ? 'flex-end' : null) : null
    })
};

const classes = {
    root: ({ instance }) => [
        'ark-divider ark-component',
        'ark-divider-' + instance.layout,
        'ark-divider-' + instance.type,
        { 'ark-divider-left': instance.layout === 'horizontal' && (!instance.align || instance.align === 'left') },
        { 'ark-divider-center': instance.layout === 'horizontal' && instance.align === 'center' },
        { 'ark-divider-right': instance.layout === 'horizontal' && instance.align === 'right' },
        { 'ark-divider-top': instance.layout === 'vertical' && instance.align === 'top' },
        { 'ark-divider-center': instance.layout === 'vertical' && (!instance.align || instance.align === 'center') },
        { 'ark-divider-bottom': instance.layout === 'vertical' && instance.align === 'bottom' }
    ],
    content: 'ark-divider-content'
};

@Injectable()
export class DividerStyle extends BaseStyle {
    name = 'divider';

    style = style;

    classes = classes;

    inlineStyles = inlineStyles;
}

/**
 *
 * Divider is used to separate contents.
 *
 * [Live Demo](https://primeng.org/divider)
 *
 * @module dividerstyle
 *
 */
export enum DividerClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-divider',
    /**
     * Class name of the content element
     */
    content = 'ark-divider-content'
}

export interface DividerStyle extends BaseStyle {}
