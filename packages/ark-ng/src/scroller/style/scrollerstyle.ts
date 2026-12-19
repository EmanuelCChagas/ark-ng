import { Injectable } from '@angular/core';
import { BaseStyle } from 'ark-ng/base';

const css = /*css*/ `
.ark-virtualscroller {
    position: relative;
    overflow: auto;
    contain: strict;
    transform: translateZ(0);
    will-change: scroll-position;
    outline: 0 none;
}

.ark-virtualscroller-content {
    position: absolute;
    top: 0;
    left: 0;
    min-height: 100%;
    min-width: 100%;
    will-change: transform;
}

.ark-virtualscroller-spacer {
    position: absolute;
    top: 0;
    left: 0;
    height: 1px;
    width: 1px;
    transform-origin: 0 0;
    pointer-events: none;
}

.ark-virtualscroller-loader {
    position: sticky;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: dt('virtualscroller.loader.mask.background');
    color: dt('virtualscroller.loader.mask.color');
}

.ark-virtualscroller-loader-mask {
    display: flex;
    align-items: center;
    justify-content: center;
}

.ark-virtualscroller-loading-icon {
    font-size: dt('virtualscroller.loader.icon.size');
    width: dt('virtualscroller.loader.icon.size');
    height: dt('virtualscroller.loader.icon.size');
}

.ark-virtualscroller-horizontal > .ark-virtualscroller-content {
    display: flex;
}

.ark-virtualscroller-inline .ark-virtualscroller-content {
    position: static;
}
`;

const classes = {
    root: ({ instance }) => [
        'ark-virtualscroller',
        {
            'ark-virtualscroller-inline': instance.inline,
            'ark-virtualscroller-both ark-both-scroll': instance.both,
            'ark-virtualscroller-horizontal ark-horizontal-scroll': instance.horizontal
        }
    ],
    content: 'ark-virtualscroller-content',
    spacer: 'ark-virtualscroller-spacer',
    loader: ({ instance }) => [
        'ark-virtualscroller-loader',
        {
            'ark-virtualscroller-loader-mask': !instance.loaderTemplate
        }
    ],
    loadingIcon: 'ark-virtualscroller-loading-icon'
};

@Injectable()
export class ScrollerStyle extends BaseStyle {
    name = 'virtualscroller';

    css = css;

    classes = classes;
}

/**
 *
 * VirtualScroller is a performant approach to handle huge data efficiently.
 *
 * [Live Demo](https://www.primeng.org/scroller/)
 *
 * @module scrollerstyle
 *
 */
export enum ScrollerClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-virtualscroller',
    /**
     * Class name of the content element
     */
    content = 'ark-virtualscroller-content',
    /**
     * Class name of the spacer element
     */
    spacer = 'ark-virtualscroller-spacer',
    /**
     * Class name of the loader element
     */
    loader = 'ark-virtualscroller-loader',
    /**
     * Class name of the loading icon element
     */
    loadingIcon = 'ark-virtualscroller-loading-icon'
}

export interface ScrollerStyle extends BaseStyle {}
