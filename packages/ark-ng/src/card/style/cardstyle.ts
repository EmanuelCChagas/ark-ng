import { Injectable } from '@angular/core';
import { style as card_style } from './card.css';
import { BaseStyle } from 'ark-ng/base';

const style = /*css*/ `
    ${card_style}

    .ark-card {
        display: block;
    }
`;

const classes = {
    root: 'ark-card ark-component',
    header: 'ark-card-header',
    body: 'ark-card-body',
    caption: 'ark-card-caption',
    title: 'ark-card-title',
    subtitle: 'ark-card-subtitle',
    content: 'ark-card-content',
    footer: 'ark-card-footer'
};

@Injectable()
export class CardStyle extends BaseStyle {
    name = 'card';

    style = style;

    classes = classes;
}

/**
 *
 * Card is a flexible container component.
 *
 * [Live Demo](https://www.primeng.org/card/)
 *
 * @module cardstyle
 *
 */
export enum CardClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-card',
    /**
     * Class name of the header element
     */
    header = 'ark-card-header',
    /**
     * Class name of the body element
     */
    body = 'ark-card-body',
    /**
     * Class name of the caption element
     */
    caption = 'ark-card-caption',
    /**
     * Class name of the title element
     */
    title = 'ark-card-title',
    /**
     * Class name of the subtitle element
     */
    subtitle = 'ark-card-subtitle',
    /**
     * Class name of the content element
     */
    content = 'ark-card-content',
    /**
     * Class name of the footer element
     */
    footer = 'ark-card-footer'
}

export interface CardStyle extends BaseStyle {}
