import { Injectable } from '@angular/core';
import { style } from './image.css';
import { BaseStyle } from 'ark-ng/base';

const classes = {
    root: ({ instance }) => [
        'ark-image ark-component',
        {
            'ark-image-preview': instance.preview
        }
    ],
    previewMask: 'ark-image-preview-mask',
    previewIcon: 'ark-image-preview-icon',
    mask: 'ark-image-mask ark-overlay-mask',
    toolbar: 'ark-image-toolbar',
    rotateRightButton: 'ark-image-action ark-image-rotate-right-button',
    rotateLeftButton: 'ark-image-action ark-image-rotate-left-button',
    zoomOutButton: ({ instance }) => [
        'ark-image-action ark-image-zoom-out-button',
        {
            'ark-disabled': instance.isZoomOutDisabled
        }
    ],
    zoomInButton: ({ instance }) => [
        'ark-image-action ark-image-zoom-in-button',
        {
            'ark-disabled': instance.isZoomInDisabled
        }
    ],
    closeButton: 'ark-image-action ark-image-close-button',
    original: 'ark-image-original'
};

@Injectable()
export class ImageStyle extends BaseStyle {
    name = 'image';

    style = style;

    classes = classes;
}

/**
 *
 * Displays an image with preview and tranformation options. For multiple image, see Galleria.
 *
 * [Live Demo](https://www.primeng.org/image/)
 *
 * @module imagestyle
 *
 */
export enum ImageClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-image',
    /**
     * Class name of the preview mask element
     */
    previewMask = 'ark-image-preview-mask',
    /**
     * Class name of the preview icon element
     */
    previewIcon = 'ark-image-preview-icon',
    /**
     * Class name of the mask element
     */
    mask = 'ark-image-mask',
    /**
     * Class name of the toolbar element
     */
    toolbar = 'ark-image-toolbar',
    /**
     * Class name of the rotate right button element
     */
    rotateRightButton = 'ark-image-rotate-right-button',
    /**
     * Class name of the rotate left button element
     */
    rotateLeftButton = 'ark-image-rotate-left-button',
    /**
     * Class name of the zoom out button element
     */
    zoomOutButton = 'ark-image-zoom-out-button',
    /**
     * Class name of the zoom in button element
     */
    zoomInButton = 'ark-image-zoom-in-button',
    /**
     * Class name of the close button element
     */
    closeButton = 'ark-image-close-button',
    /**
     * Class name of the original element
     */
    original = 'ark-image-original'
}

export interface ImageStyle extends BaseStyle {}
