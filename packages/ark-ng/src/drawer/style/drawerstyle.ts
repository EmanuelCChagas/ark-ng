import { Injectable } from '@angular/core';
import { style as drawer_style } from './drawer.css';
import { BaseStyle } from 'ark-ng/base';

const style = /*css*/ `
${drawer_style}

/** For PrimeNG **/
.ark-drawer {
    position: fixed;
}

.ark-drawer-left {
    top: 0;
    left: 0;
    width: 20rem;
    height: 100%;
    border-inline-end-width: 1px;
}

.ark-drawer-right {
    top: 0;
    right: 0;
    width: 20rem;
    height: 100%;
    border-inline-start-width: 1px;
}

.ark-drawer-top {
    top: 0;
    left: 0;
    width: 100%;
    height: 10rem;
    border-block-end-width: 1px;
}

.ark-drawer-bottom {
    bottom: 0;
    left: 0;
    width: 100%;
    height: 10rem;
    border-block-start-width: 1px;
}

.ark-drawer-full {
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    -webkit-transition: none;
    transition: none;
}

/* Animations */
.ark-drawer-enter-left {
    animation: ark-animate-drawer-enter-left 0.5s cubic-bezier(0.32, 0.72, 0, 1);
}

.ark-drawer-leave-left {
    animation: ark-animate-drawer-leave-left 0.5s cubic-bezier(0.32, 0.72, 0, 1);
}

.ark-drawer-enter-right {
    animation: ark-animate-drawer-enter-right 0.5s cubic-bezier(0.32, 0.72, 0, 1);
}

.ark-drawer-leave-right {
    animation: ark-animate-drawer-leave-right 0.5s cubic-bezier(0.32, 0.72, 0, 1);
}

.ark-drawer-enter-top {
    animation: ark-animate-drawer-enter-top 0.5s cubic-bezier(0.32, 0.72, 0, 1);
}

.ark-drawer-leave-top {
    animation: ark-animate-drawer-leave-top 0.5s cubic-bezier(0.32, 0.72, 0, 1);
}

.ark-drawer-enter-bottom {
    animation: ark-animate-drawer-enter-bottom 0.5s cubic-bezier(0.32, 0.72, 0, 1);
}

.ark-drawer-leave-bottom {
    animation: ark-animate-drawer-leave-bottom 0.5s cubic-bezier(0.32, 0.72, 0, 1);
}

.ark-drawer-enter-full {
    animation: ark-animate-drawer-enter-full 0.5s cubic-bezier(0.32, 0.72, 0, 1);
}

.ark-drawer-leave-full {
    animation: ark-animate-drawer-leave-full 0.5s cubic-bezier(0.32, 0.72, 0, 1);
}
`;

const classes = {
    mask: ({ instance }) => ['ark-drawer-mask', { [`ark-overlay-mask ark-overlay-mask-enter-active`]: instance.modal }, { 'ark-drawer-full': instance.fullScreen() }],
    root: ({ instance }) => [
        'ark-drawer ark-component',
        {
            'ark-drawer-full': instance.fullScreen(),
            'ark-drawer-open': instance.visible
        },
        `ark-drawer-${instance.position()}`
    ],
    header: 'ark-drawer-header',
    title: 'ark-drawer-title',
    pcCloseButton: 'ark-drawer-close-button',
    content: 'ark-drawer-content',
    footer: 'ark-drawer-footer'
};

@Injectable()
export class DrawerStyle extends BaseStyle {
    name = 'drawer';

    style = style;

    classes = classes;
}

/**
 *
 * Drawer is a panel component displayed as an overlay at the edges of the screen.
 *
 * [Live Demo](https://www.primeng.org/drawer)
 *
 * @module drawerstyle
 *
 */
export enum DrawerClasses {
    /**
     * Class name of the mask element
     */
    mask = 'ark-drawer-mask',
    /**
     * Class name of the root element
     */
    root = 'ark-drawer',
    /**
     * Class name of the header element
     */
    header = 'ark-drawer-header',
    /**
     * Class name of the title element
     */
    title = 'ark-drawer-title',
    /**
     * Class name of the close button element
     */
    pcCloseButton = 'ark-drawer-close-button',
    /**
     * Class name of the content element
     */
    content = 'ark-drawer-content'
}

export interface DrawerStyle extends BaseStyle {}
