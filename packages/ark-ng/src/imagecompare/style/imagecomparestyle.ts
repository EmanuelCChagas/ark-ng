import { Injectable } from '@angular/core';
import { style } from './imagecompare.css';
import { BaseStyle } from 'ark-ng/base';

const classes = {
    root: 'ark-imagecompare',
    slider: 'ark-imagecompare-slider'
};

@Injectable()
export class ImageCompareStyle extends BaseStyle {
    name = 'imagecompare';

    style = style;

    classes = classes;
}

/**
 *
 * ImageCompare compares two images side by side with a slider.
 *
 * [Live Demo](https://www.primeng.org/imagecompare/)
 *
 * @module imagecomparestyle
 *
 */
export enum ImageCompareClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-imagecompare',
    /**
     * Class name of the slider element
     */
    slider = 'ark-imagecompare-slider'
}
export interface ImageCompareStyle extends BaseStyle {}
