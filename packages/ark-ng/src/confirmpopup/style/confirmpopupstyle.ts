import { Injectable } from '@angular/core';
import { style } from './confirmpopup.css';
import { BaseStyle } from 'ark-ng/base';

const classes = {
    root: () => ['ark-confirmpopup ark-component'],
    content: 'ark-confirmpopup-content',
    icon: ({ instance }) => ['ark-confirmpopup-icon', instance.confirmation?.icon],
    message: 'ark-confirmpopup-message',
    footer: 'ark-confirmpopup-footer',
    pcRejectButton: 'ark-confirmpopup-reject-button',
    pcAcceptButton: 'ark-confirmpopup-accept-button'
};

@Injectable()
export class ConfirmPopupStyle extends BaseStyle {
    name = 'confirmpopup';

    style = style;

    classes = classes;
}

/**
 *
 * ConfirmPopup displays a confirmation overlay displayed relatively to its target.
 *
 * [Live Demo](https://www.primeng.org/confirmpopup)
 *
 * @module confirmpopupstyle
 *
 */
export enum ConfirmPopupClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-confirmpopup',
    /**
     * Class name of the content element
     */
    content = 'ark-confirmpopup-content',
    /**
     * Class name of the icon element
     */
    icon = 'ark-confirmpopup-icon',
    /**
     * Class name of the message element
     */
    message = 'ark-confirmpopup-message',
    /**
     * Class name of the footer element
     */
    footer = 'ark-confirmpopup-footer',
    /**
     * Class name of the reject button element
     */
    pcRejectButton = 'ark-confirmpopup-reject-button',
    /**
     * Class name of the accept button element
     */
    pcAcceptButton = 'ark-confirmpopup-accept-button'
}

export interface ConfirmPopupStyle extends BaseStyle {}
