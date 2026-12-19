import { Injectable } from '@angular/core';
import { style as scrollpanel_style } from './scrollpanel.css';
import { BaseStyle } from 'ark-ng/base';

const style = /*css*/ `
    ${scrollpanel_style}

    .ark-scrollpanel {
        display: block;
    }
`;

const classes = {
    root: 'ark-scrollpanel ark-component',
    contentContainer: 'ark-scrollpanel-content-container',
    content: 'ark-scrollpanel-content',
    barX: 'ark-scrollpanel-bar ark-scrollpanel-bar-x',
    barY: 'ark-scrollpanel-bar ark-scrollpanel-bar-y'
};

@Injectable()
export class ScrollPanelStyle extends BaseStyle {
    name = 'scrollpanel';

    style = style;

    classes = classes;
}

/**
 *
 * ScrollPanel is a cross browser, lightweight and themable alternative to native browser scrollbar.
 *
 * [Live Demo](https://www.primeng.org/scrollpanel/)
 *
 * @module scrollpanelstyle
 *
 */
export enum ScrollPanelClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-scrollpanel',
    /**
     * Class name of the content container element
     */
    contentContainer = 'ark-scrollpanel-content-container',
    /**
     * Class name of the content element
     */
    content = 'ark-scrollpanel-content',
    /**
     * Class name of the bar x element
     */
    barX = 'ark-scrollpanel-bar-x',
    /**
     * Class name of the bar y element
     */
    barY = 'ark-scrollpanel-bar-y'
}

export interface ScrollPanelStyle extends BaseStyle {}
