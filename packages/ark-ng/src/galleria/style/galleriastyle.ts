import { Injectable } from '@angular/core';
import { style } from './galleria.css';
import { BaseStyle } from 'ark-ng/base';

const classes = {
    mask: 'ark-galleria-mask ark-overlay-mask',
    root: ({ instance }) => {
        const thumbnailsPosClass = instance.galleria.showThumbnails && instance.getPositionClass('ark-galleria-thumbnails', instance.galleria.thumbnailsPosition);
        const indicatorPosClass = instance.galleria.showIndicators && instance.getPositionClass('ark-galleria-indicators', instance.galleria.indicatorsPosition);

        return [
            'ark-galleria ark-component',
            {
                'ark-galleria-fullscreen': instance.galleria.fullScreen,
                'ark-galleria-inset-indicators': instance.galleria.showIndicatorsOnItem,
                'ark-galleria-hover-navigators': instance.galleria.showItemNavigatorsOnHover && !instance.galleria.fullScreen
            },
            thumbnailsPosClass,
            indicatorPosClass
        ];
    },
    closeButton: 'ark-galleria-close-button',
    closeIcon: 'ark-galleria-close-icon',
    header: 'ark-galleria-header',
    content: 'ark-galleria-content',
    footer: 'ark-galleria-footer',
    itemsContainer: 'ark-galleria-items-container',
    items: 'ark-galleria-items',
    prevButton: ({ instance }) => [
        'ark-galleria-prev-button ark-galleria-nav-button',
        {
            'ark-disabled': instance.isNavBackwardDisabled()
        }
    ],
    prevIcon: 'ark-galleria-prev-icon',
    item: 'ark-galleria-item',
    nextButton: ({ instance }) => [
        'ark-galleria-next-button ark-galleria-nav-button',
        {
            'ark-disabled': instance.isNavForwardDisabled()
        }
    ],
    nextIcon: 'ark-galleria-next-icon',
    caption: 'ark-galleria-caption',
    indicatorList: 'ark-galleria-indicator-list',
    indicator: ({ instance, index }) => [
        'ark-galleria-indicator',
        {
            'ark-galleria-indicator-active': instance.isIndicatorItemActive(index)
        }
    ],
    indicatorButton: 'ark-galleria-indicator-button',
    thumbnails: 'ark-galleria-thumbnails',
    thumbnailContent: 'ark-galleria-thumbnails-content',
    thumbnailPrevButton: ({ instance }) => [
        'ark-galleria-thumbnail-prev-button ark-galleria-thumbnail-nav-button',
        {
            'ark-disabled': instance.isNavBackwardDisabled()
        }
    ],
    thumbnailPrevIcon: 'ark-galleria-thumbnail-prev-icon',
    thumbnailsViewport: 'ark-galleria-thumbnails-viewport',
    thumbnailItems: 'ark-galleria-thumbnail-items',
    thumbnailItem: ({ instance, index, activeIndex }) => [
        'ark-galleria-thumbnail-item',
        {
            'ark-galleria-thumbnail-item-current': activeIndex === index,
            'ark-galleria-thumbnail-item-active': instance.isItemActive(index),
            'ark-galleria-thumbnail-item-start': instance.firstItemAciveIndex() === index,
            'ark-galleria-thumbnail-item-end': instance.lastItemActiveIndex() === index
        }
    ],
    thumbnail: 'ark-galleria-thumbnail',
    thumbnailNextButton: ({ instance }) => [
        'ark-galleria-thumbnail-next-button  ark-galleria-thumbnail-nav-button',
        {
            'ark-disabled': instance.isNavForwardDisabled()
        }
    ],
    thumbnailNextIcon: 'ark-galleria-thumbnail-next-icon'
};

@Injectable()
export class GalleriaStyle extends BaseStyle {
    name = 'galleria';

    style = style;

    classes = classes;
}

/**
 *
 * Galleria is an advanced content gallery component.
 *
 * [Live Demo](https://www.primeng.org/galleria/)
 *
 * @module galleriastyle
 *
 */
export enum GalleriaClasses {
    /**
     * Class name of the mask element
     */
    mask = 'ark-galleria-mask',
    /**
     * Class name of the root element
     */
    root = 'ark-galleria',
    /**
     * Class name of the close button element
     */
    closeButton = 'ark-galleria-close-button',
    /**
     * Class name of the close icon element
     */
    closeIcon = 'ark-galleria-close-icon',
    /**
     * Class name of the header element
     */
    header = 'ark-galleria-header',
    /**
     * Class name of the content element
     */
    content = 'ark-galleria-content',
    /**
     * Class name of the footer element
     */
    footer = 'ark-galleria-footer',
    /**
     * Class name of the items container element
     */
    itemsContainer = 'ark-galleria-items-container',
    /**
     * Class name of the items element
     */
    items = 'ark-galleria-items',
    /**
     * Class name of the previous item button element
     */
    prevButton = 'ark-galleria-prev-button',
    /**
     * Class name of the previous item icon element
     */
    prevIcon = 'ark-galleria-prev-icon',
    /**
     * Class name of the item element
     */
    item = 'ark-galleria-item',
    /**
     * Class name of the next item button element
     */
    nextButton = 'ark-galleria-next-button',
    /**
     * Class name of the next item icon element
     */
    nextIcon = 'ark-galleria-next-icon',
    /**
     * Class name of the caption element
     */
    caption = 'ark-galleria-caption',
    /**
     * Class name of the indicator list element
     */
    indicatorList = 'ark-galleria-indicator-list',
    /**
     * Class name of the indicator element
     */
    indicator = 'ark-galleria-indicator',
    /**
     * Class name of the indicator button element
     */
    indicatorButton = 'ark-galleria-indicator-button',
    /**
     * Class name of the thumbnails element
     */
    thumbnails = 'ark-galleria-thumbnails',
    /**
     * Class name of the thumbnail content element
     */
    thumbnailContent = 'ark-galleria-thumbnails-content',
    /**
     * Class name of the previous thumbnail button element
     */
    previousThumbnailButton = 'ark-galleria-thumbnail-prev-button',
    /**
     * Class name of the previous thumbnail icon element
     */
    previousThumbnailIcon = 'ark-galleria-thumbnail-prev-icon',
    /**
     * Class name of the thumbnails viewport element
     */
    thumbnailsViewport = 'ark-galleria-thumbnails-viewport',
    /**
     * Class name of the thumbnail items element
     */
    thumbnailItems = 'ark-galleria-thumbnail-items',
    /**
     * Class name of the thumbnail item element
     */
    thumbnailItem = 'ark-galleria-thumbnail-item',
    /**
     * Class name of the thumbnail element
     */
    thumbnail = 'ark-galleria-thumbnail',
    /**
     * Class name of the next thumbnail button element
     */
    nextThumbnailButton = 'ark-galleria-thumbnail-next-button',
    /**
     * Class name of the next thumbnail icon element
     */
    nextThumbnailIcon = 'ark-galleria-thumbnail-next-icon'
}

export interface GalleriaStyle extends BaseStyle {}
