import { Injectable } from '@angular/core';
import { style } from './tag.css';
import { BaseStyle } from 'ark-ng/base';

const classes = {
    root: ({ instance }) => [
        'ark-tag ark-component',
        {
            'ark-tag-info': instance.severity === 'info',
            'ark-tag-success': instance.severity === 'success',
            'ark-tag-warn': instance.severity === 'warn',
            'ark-tag-danger': instance.severity === 'danger',
            'ark-tag-secondary': instance.severity === 'secondary',
            'ark-tag-contrast': instance.severity === 'contrast',
            'ark-tag-rounded': instance.rounded
        }
    ],
    icon: 'ark-tag-icon',
    label: 'ark-tag-label'
};

@Injectable()
export class TagStyle extends BaseStyle {
    name = 'tag';

    style = style;

    classes = classes;
}

/**
 *
 * Tag component is used to categorize content.
 *
 * [Live Demo](https://www.primeng.org/tag)
 *
 * @module tagstyle
 *
 */
export enum TagClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-tag',
    /**
     * Class name of the icon element
     */
    icon = 'ark-tag-icon',
    /**
     * Class name of the label element
     */
    label = 'ark-tag-label'
}

export interface TagStyle extends BaseStyle {}
