import { Injectable } from '@angular/core';
import { style } from './avatar.css';
import { BaseStyle } from 'ark-ng/base';

const classes = {
    root: ({ instance }) => [
        'ark-avatar ark-component',
        {
            'ark-avatar-image': instance.image != null,
            'ark-avatar-circle': instance.shape === 'circle',
            'ark-avatar-lg': instance.size === 'large',
            'ark-avatar-xl': instance.size === 'xlarge'
        }
    ],
    label: 'ark-avatar-label',
    icon: 'ark-avatar-icon'
};

@Injectable()
export class AvatarStyle extends BaseStyle {
    name = 'avatar';

    style = style;

    classes = classes;
}

/**
 *
 * Avatar represents people using icons, labels and images.
 *
 * - [Live Demo](https://primeng.org/avatar)
 *
 * @module avatarstyle
 *
 */
export enum AvatarClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-avatar',
    /**
     * Class name of the label element
     */
    label = 'ark-avatar-label',
    /**
     * Class name of the icon element
     */
    icon = 'ark-avatar-icon',
    /**
     * Container element in image mode
     */
    image = 'ark-avatar-image',
    /**
     * Container element with a circle shape
     */
    circle = 'ark-avatar-circle',
    /**
     *  Container element with a large size
     */
    large = 'ark-avatar-lg',
    /**
     *  Container element with an xlarge size
     */
    xlarge = 'ark-avatar-xl'
}

export interface AvatarStyle extends BaseStyle {}
