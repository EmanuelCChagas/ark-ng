import { Injectable } from '@angular/core';
import { style } from './scrolltop.css';
import { BaseStyle } from 'ark-ng/base';

const classes = {
    root: ({ instance }) => ['ark-scrolltop', { 'ark-scrolltop-sticky': instance.target !== 'window' }],
    icon: 'ark-scrolltop-icon'
};

@Injectable()
export class ScrollTopStyle extends BaseStyle {
    name = 'scrolltop';

    style = style;

    classes = classes;
}

/**
 *
 * ScrollTop gets displayed after a certain scroll position and used to navigates to the top of the page quickly.
 *
 * [Live Demo](https://www.primeng.org/scrolltop/)
 *
 * @module scrolltopstyle
 *
 */
export enum ScrollTopClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-scrolltop',
    /**
     * Class name of the icon element
     */
    icon = 'ark-scrolltop-icon'
}

export interface ScrollTopStyle extends BaseStyle {}
