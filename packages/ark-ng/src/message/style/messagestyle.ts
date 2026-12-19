import { Injectable } from '@angular/core';
import { style } from './message.css';
import { BaseStyle } from 'ark-ng/base';

const classes = {
    root: ({ instance }) => ['ark-message ark-component ark-message-' + instance.severity, instance.variant && 'ark-message-' + instance.variant, { 'ark-message-sm': instance.size === 'small', 'ark-message-lg': instance.size === 'large' }],
    contentWrapper: 'ark-message-content-wrapper',
    content: 'ark-message-content',
    icon: 'ark-message-icon',
    text: 'ark-message-text',
    closeButton: 'ark-message-close-button',
    closeIcon: 'ark-message-close-icon'
};

@Injectable()
export class MessageStyle extends BaseStyle {
    name = 'message';

    style = style;

    classes = classes;
}

/**
 *
 * Message groups a collection of contents in tabs.
 *
 * [Live Demo](https://www.primeng.org/message/)
 *
 * @module messagestyle
 *
 */

export enum MessageClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-message',
    /**
     * Class name of the content element
     */
    content = 'ark-message-content',
    /**
     * Class name of the icon element
     */
    icon = 'ark-message-icon',
    /**
     * Class name of the text element
     */
    text = 'ark-message-text',
    /**
     * Class name of the close button element
     */
    closeButton = 'ark-message-close-button',
    /**
     * Class name of the close icon element
     */
    closeIcon = 'ark-message-close-icon'
}

export interface MessageStyle extends BaseStyle {}
