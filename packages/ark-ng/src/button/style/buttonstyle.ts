import { Injectable } from '@angular/core';
import { style } from './button.css';
import { BaseStyle } from 'ark-ng/base';

const classes = {
    root: ({ instance }) => [
        'ark-button ark-component',
        {
            'ark-button-icon-only': instance.hasIcon && !instance.label && !instance.buttonProps?.label && !instance.badge,
            'ark-button-vertical': (instance.iconPos === 'top' || instance.iconPos === 'bottom') && instance.label,
            'ark-button-loading': instance.loading || instance.buttonProps?.loading,
            'ark-button-link': instance.link || instance.buttonProps?.link,
            [`ark-button-${instance.severity || instance.buttonProps?.severity}`]: instance.severity || instance.buttonProps?.severity,
            'ark-button-raised': instance.raised || instance.buttonProps?.raised,
            'ark-button-rounded': instance.rounded || instance.buttonProps?.rounded,
            'ark-button-text': instance.text || instance.variant === 'text' || instance.buttonProps?.text || instance.buttonProps?.variant === 'text',
            'ark-button-outlined': instance.outlined || instance.variant === 'outlined' || instance.buttonProps?.outlined || instance.buttonProps?.variant === 'outlined',
            'ark-button-sm': instance.size === 'small' || instance.buttonProps?.size === 'small',
            'ark-button-lg': instance.size === 'large' || instance.buttonProps?.size === 'large',
            'ark-button-plain': instance.plain || instance.buttonProps?.plain,
            'ark-button-fluid': instance.hasFluid
        }
    ],
    loadingIcon: 'ark-button-loading-icon',
    icon: ({ instance }) => [
        'ark-button-icon',
        {
            [`ark-button-icon-${instance.iconPos || instance.buttonProps?.iconPos}`]: instance.label || instance.buttonProps?.label,
            'ark-button-icon-left': ((instance.iconPos === 'left' || instance.buttonProps?.iconPos === 'left') && instance.label) || instance.buttonProps?.label,
            'ark-button-icon-right': ((instance.iconPos === 'right' || instance.buttonProps?.iconPos === 'right') && instance.label) || instance.buttonProps?.label,
            'ark-button-icon-top': ((instance.iconPos === 'top' || instance.buttonProps?.iconPos === 'top') && instance.label) || instance.buttonProps?.label,
            'ark-button-icon-bottom': ((instance.iconPos === 'bottom' || instance.buttonProps?.iconPos === 'bottom') && instance.label) || instance.buttonProps?.label
        },
        instance.icon,
        instance.buttonProps?.icon
    ],
    spinnerIcon: ({ instance }) => {
        return Object.entries(instance.cx('icon'))
            .filter(([, value]) => !!value)
            .reduce((acc, [key]) => acc + ` ${key}`, 'ark-button-loading-icon');
    },
    label: 'ark-button-label'
};

@Injectable()
export class ButtonStyle extends BaseStyle {
    name = 'button';

    style = style;

    classes = classes;
}

/**
 *
 * Button is an extension to standard button element with icons and theming.
 *
 * [Live Demo](https://www.primeng.org/button/)
 *
 * @module buttonstyle
 *
 */
export enum ButtonClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-button',
    /**
     * Class name of the loading icon element
     */
    loadingIcon = 'ark-button-loading-icon',
    /**
     * Class name of the icon element
     */
    icon = 'ark-button-icon',
    /**
     * Class name of the label element
     */
    label = 'ark-button-label'
}

export interface ButtonStyle extends BaseStyle {}
