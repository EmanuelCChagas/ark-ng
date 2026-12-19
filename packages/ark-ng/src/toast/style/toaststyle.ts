import { Injectable } from '@angular/core';
import { style } from './toast.css';
import { BaseStyle } from 'ark-ng/base';

// Position
const inlineStyles = {
    root: ({ instance }) => {
        const { _position } = instance;

        return {
            position: 'fixed',
            top: _position === 'top-right' || _position === 'top-left' || _position === 'top-center' ? '20px' : _position === 'center' ? '50%' : null,
            right: (_position === 'top-right' || _position === 'bottom-right') && '20px',
            bottom: (_position === 'bottom-left' || _position === 'bottom-right' || _position === 'bottom-center') && '20px',
            left: _position === 'top-left' || _position === 'bottom-left' ? '20px' : _position === 'center' || _position === 'top-center' || _position === 'bottom-center' ? '50%' : null
        };
    }
};

const classes = {
    root: ({ instance }) => ['ark-toast ark-component', `ark-toast-${instance._position}`],

    message: ({ instance }) => ({
        'ark-toast-message': true,
        'ark-toast-message-info': instance.message.severity === 'info' || instance.message.severity === undefined,
        'ark-toast-message-warn': instance.message.severity === 'warn',
        'ark-toast-message-error': instance.message.severity === 'error',
        'ark-toast-message-success': instance.message.severity === 'success',
        'ark-toast-message-secondary': instance.message.severity === 'secondary',
        'ark-toast-message-contrast': instance.message.severity === 'contrast'
    }),
    messageContent: 'ark-toast-message-content',
    messageIcon: ({ instance }) => ({
        'ark-toast-message-icon': true,
        [`pi ${instance.message.icon}`]: !!instance.message.icon
    }),
    messageText: 'ark-toast-message-text',
    summary: 'ark-toast-summary',
    detail: 'ark-toast-detail',
    closeButton: 'ark-toast-close-button',
    closeIcon: ({ instance }) => ({
        'ark-toast-close-icon': true,
        [`pi ${instance.message.closeIcon}`]: !!instance.message.closeIcon
    })
};

@Injectable()
export class ToastStyle extends BaseStyle {
    name = 'toast';

    style = style;

    classes = classes;

    inlineStyles = inlineStyles;
}

/**
 *
 * Toast is used to display messages in an overlay.
 *
 * [Live Demo](https://www.primeng.org/toast/)
 *
 * @module toaststyle
 *
 */
export enum ToastClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-toast',
    /**
     * Class name of the message element
     */
    message = 'ark-toast-message',
    /**
     * Class name of the message content element
     */
    messageContent = 'ark-toast-message-content',
    /**
     * Class name of the message icon element
     */
    messageIcon = 'ark-toast-message-icon',
    /**
     * Class name of the message text element
     */
    messageText = 'ark-toast-message-text',
    /**
     * Class name of the summary element
     */
    summary = 'ark-toast-summary',
    /**
     * Class name of the detail element
     */
    detail = 'ark-toast-detail',
    /**
     * Class name of the close button element
     */
    closeButton = 'ark-toast-close-button',
    /**
     * Class name of the close icon element
     */
    closeIcon = 'ark-toast-close-icon'
}

export interface ToastStyle extends BaseStyle {}
