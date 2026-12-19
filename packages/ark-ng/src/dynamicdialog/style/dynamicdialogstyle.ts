import { Injectable } from '@angular/core';
import { DialogStyle } from 'ark-ng/dialog';

@Injectable()
export class DynamicDialogStyle extends DialogStyle {
    name = 'dialog';
}

/**
 *
 * DynamicDialog is a container to display content in an overlay window.
 *
 * [Live Demo](https://www.primeng.org/dynamicdialog)
 *
 * @module dynamicdialogstyle
 *
 */
export enum DynamicDialogClasses {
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

export interface DynamicDialogStyle {}
