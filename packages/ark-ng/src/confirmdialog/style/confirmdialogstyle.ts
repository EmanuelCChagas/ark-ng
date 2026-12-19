import { Injectable } from '@angular/core';
import { style } from './confirmdialog.css';
import { BaseStyle } from 'ark-ng/base';

const classes = {
    root: 'ark-confirmdialog',
    icon: 'ark-confirmdialog-icon',
    message: 'ark-confirmdialog-message',
    pcRejectButton: 'ark-confirmdialog-reject-button',
    pcAcceptButton: 'ark-confirmdialog-accept-button'
};

@Injectable()
export class ConfirmDialogStyle extends BaseStyle {
    name = 'confirmdialog';

    style = style;

    classes = classes;
}

/**
 *
 * ConfirmDialog uses a Dialog UI with confirmDialog method or <ConfirmDialog> tag.
 *
 * [Live Demo](https://www.primeng.org/confirmdialog)
 *
 * @module confirmdialogstyle
 *
 */
export enum ConfirmDialogClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-confirmdialog',
    /**
     * Class name of the icon element
     */
    icon = 'ark-confirmdialog-icon',
    /**
     * Class name of the message element
     */
    message = 'ark-confirmdialog-message',
    /**
     * Class name of the reject button element
     */
    pcRejectButton = 'ark-confirmdialog-reject-button',
    /**
     * Class name of the accept button element
     */
    pcAcceptButton = 'ark-confirmdialog-accept-button'
}

export interface ConfirmDialogStyle extends BaseStyle {}
