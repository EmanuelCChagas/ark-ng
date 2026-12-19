import { Injectable } from '@angular/core';
import { style as accordion_style } from './accordion.css';
import { BaseStyle } from 'ark-ng/base';

const style = /*css*/ `
${accordion_style}

/* For PrimeNG */
.ark-accordionheader-toggle-icon.icon-start {
    order: -1;
}

.ark-accordionheader:has(.ark-accordionheader-toggle-icon.icon-start) {
    justify-content: flex-start;
    gap: dt('accordion.header.padding');
}

.ark-accordionheader.ark-ripple {
    overflow: hidden;
    position: relative;
}

.ark-accordioncontent .ark-motion {
    display: grid;
    grid-template-rows: 1fr;
}
`;

const classes = {
    root: 'ark-accordion ark-component',
    panel: ({ instance }) => [
        'ark-accordionpanel',
        {
            'ark-accordionpanel-active': instance.active(),
            'ark-disabled': instance.disabled()
        }
    ],
    header: 'ark-accordionheader',
    toggleicon: 'ark-accordionheader-toggle-icon',
    contentContainer: 'ark-accordioncontent',
    contentWrapper: 'ark-accordioncontent-wrapper',
    content: 'ark-accordioncontent-content'
};

@Injectable()
export class AccordionStyle extends BaseStyle {
    name = 'accordion';

    style = style;

    classes = classes;
}

/**
 *
 * Accordion groups a collection of contents in tabs.
 *
 * [Live Demo](https://www.primeng.org/accordion/)
 *
 * @module accordionstyle
 *
 */
export enum AccordionClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-accordion',
    /**
     * Class name of the content wrapper
     */
    contentwrapper = 'ark-accordioncontent',
    /**
     * Class name of the content
     */
    content = 'ark-accordioncontent-content',
    /**
     * Class name of the header
     */
    header = 'ark-accordionheader',
    /**
     * Class name of the toggle icon
     */
    toggleicon = 'ark-accordionheader-toggle-icon',
    /**
     * Class name of the panel
     */
    panel = 'ark-accordionpanel'
}

export interface AccordionStyle extends BaseStyle {}
