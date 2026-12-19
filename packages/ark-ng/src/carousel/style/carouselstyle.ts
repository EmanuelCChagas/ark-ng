import { Injectable } from '@angular/core';
import { style } from './carousel.css';
import { BaseStyle } from 'ark-ng/base';

const classes = {
    root: ({ instance }) => [
        'ark-carousel ark-component',
        {
            'ark-carousel-vertical': instance.isVertical(),
            'ark-carousel-horizontal': !instance.isVertical()
        }
    ],
    header: 'ark-carousel-header',
    contentContainer: 'ark-carousel-content-container',
    content: 'ark-carousel-content',
    pcPrevButton: ({ instance }) => [
        'ark-carousel-prev-button',
        {
            'ark-disabled': instance.isBackwardNavDisabled()
        }
    ],
    viewport: 'ark-carousel-viewport',
    itemList: 'ark-carousel-item-list',
    itemClone: ({ instance, index }) => [
        'ark-carousel-item ark-carousel-item-clone',
        {
            'ark-carousel-item-active': instance.totalShiftedItems * -1 === instance.value.length,
            'ark-carousel-item-start': 0 === index,
            'ark-carousel-item-end': instance.clonedItemsForStarting.length - 1 === index
        }
    ],
    item: ({ instance, index }) => [
        'ark-carousel-item',
        {
            'ark-carousel-item-active': instance.firstIndex() <= index && instance.lastIndex() >= index,
            'ark-carousel-item-start': instance.firstIndex() === index,
            'ark-carousel-item-end': instance.lastIndex() === index
        }
    ],
    pcNextButton: ({ instance }) => [
        'ark-carousel-next-button',
        {
            'ark-disabled': instance.isForwardNavDisabled()
        }
    ],
    indicatorList: ({ instance }) => ['ark-carousel-indicator-list', instance.indicatorsContentClass],
    indicator: ({ instance, index }) => [
        'ark-carousel-indicator',
        {
            'ark-carousel-indicator-active': instance._page === index
        }
    ],
    indicatorButton: ({ instance }) => ['ark-carousel-indicator-button', instance.indicatorStyleClass],
    footer: 'ark-carousel-footer'
};

@Injectable()
export class CarouselStyle extends BaseStyle {
    name = 'carousel';

    style = style;

    classes = classes;
}

/**
 *
 * Carousel is a content slider featuring various customization options.
 *
 * [Live Demo](https://www.primeng.org/carousel/)
 *
 * @module carouselstyle
 *
 */
export enum CarouselClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-carousel',
    /**
     * Class name of the header element
     */
    header = 'ark-carousel-header',
    /**
     * Class name of the content container element
     */
    contentContainer = 'ark-carousel-content-container',
    /**
     * Class name of the content element
     */
    content = 'ark-carousel-content',
    /**
     * Class name of the previous button element
     */
    pcPrevButton = 'ark-carousel-prev-button',
    /**
     * Class name of the viewport element
     */
    viewport = 'ark-carousel-viewport',
    /**
     * Class name of the item list element
     */
    itemList = 'ark-carousel-item-list',
    /**
     * Class name of the item clone element
     */
    itemClone = 'ark-carousel-item-clone',
    /**
     * Class name of the item element
     */
    item = 'ark-carousel-item',
    /**
     * Class name of the next button element
     */
    pcNextButton = 'ark-carousel-next-button',
    /**
     * Class name of the indicator list element
     */
    indicatorList = 'ark-carousel-indicator-list',
    /**
     * Class name of the indicator element
     */
    indicator = 'ark-carousel-indicator',
    /**
     * Class name of the indicator button element
     */
    indicatorButton = 'ark-carousel-indicator-button',
    /**
     * Class name of the footer element
     */
    footer = 'ark-carousel-footer'
}

export interface CarouselStyle extends BaseStyle {}
