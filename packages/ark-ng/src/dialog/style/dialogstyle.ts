import { Injectable } from '@angular/core';
import { style } from './dialog.css';
import { BaseStyle } from 'ark-ng/base';

/* Position */
const inlineStyles = {
    mask: ({ instance }) => ({
        position: 'fixed',
        height: '100%',
        width: '100%',
        left: 0,
        top: 0,
        display: 'flex',
        justifyContent:
            instance.position === 'left' || instance.position === 'topleft' || instance.position === 'bottomleft'
                ? 'flex-start'
                : instance.position === 'right' || instance.position === 'topright' || instance.position === 'bottomright'
                  ? 'flex-end'
                  : 'center',
        alignItems:
            instance.position === 'top' || instance.position === 'topleft' || instance.position === 'topright'
                ? 'flex-start'
                : instance.position === 'bottom' || instance.position === 'bottomleft' || instance.position === 'bottomright'
                  ? 'flex-end'
                  : 'center',
        pointerEvents: instance.modal ? 'auto' : 'none'
    }),
    root: {
        display: 'flex',
        flexDirection: 'column',
        pointerEvents: 'auto'
    }
};

const classes = {
    mask: ({ instance }) => {
        const positions = ['left', 'right', 'top', 'topleft', 'topright', 'bottom', 'bottomleft', 'bottomright'];
        const pos = positions.find((item) => item === instance.position);

        return ['ark-dialog-mask', { 'ark-overlay-mask': instance.modal }, pos ? `ark-dialog-${pos}` : ''];
    },
    root: ({ instance }) => [
        'ark-dialog ark-component',
        {
            'ark-dialog-maximized': instance.maximizable && instance.maximized
        }
    ],
    header: 'ark-dialog-header',
    title: 'ark-dialog-title',
    resizeHandle: 'ark-resizable-handle',
    headerActions: 'ark-dialog-header-actions',
    pcMaximizeButton: 'ark-dialog-maximize-button',
    pcCloseButton: 'ark-dialog-close-button',
    content: () => ['ark-dialog-content'],
    footer: 'ark-dialog-footer'
};

@Injectable()
export class DialogStyle extends BaseStyle {
    name = 'dialog';

    style = style;

    classes = classes;

    inlineStyles = inlineStyles;
}

/**
 *
 * Dialog is a container to display content in an overlay window.
 *
 * [Live Demo](https://www.primeng.org/dialog)
 *
 * @module dialogstyle
 *
 */
export enum DialogClasses {
    /**
     * Class name of the mask element
     */
    mask = 'ark-dialog-mask',
    /**
     * Class name of the root element
     */
    root = 'ark-dialog',
    /**
     * Class name of the header element
     */
    header = 'ark-dialog-header',
    /**
     * Class name of the title element
     */
    title = 'ark-dialog-title',
    /**
     * Class name of the header actions element
     */
    headerActions = 'ark-dialog-header-actions',
    /**
     * Class name of the maximize button element
     */
    pcMaximizeButton = 'ark-dialog-maximize-button',
    /**
     * Class name of the close button element
     */
    pcCloseButton = 'ark-dialog-close-button',
    /**
     * Class name of the content element
     */
    content = 'ark-dialog-content',
    /**
     * Class name of the footer element
     */
    footer = 'ark-dialog-footer'
}

export interface DialogStyle extends BaseStyle {}
