import { Injectable } from '@angular/core';
import { style as password_style } from './password.css';
import { BaseStyle } from 'ark-ng/base';

const style = /*css*/ `
${password_style}

/* For PrimeNG */
.ark-password-overlay {
    min-width: 100%;
}

ark-password.ng-invalid.ng-dirty .ark-inputtext {
    border-color: dt('inputtext.invalid.border.color');
}

ark-password.ng-invalid.ng-dirty .ark-inputtext:enabled:focus {
    border-color: dt('inputtext.focus.border.color');
}

ark-password.ng-invalid.ng-dirty .ark-inputtext::placeholder {
    color: dt('inputtext.invalid.placeholder.color');
}

.ark-password-fluid-directive {
    width: 100%;
}

/* Animations */
.ark-password-enter {
    animation: ark-animate-password-enter 300ms cubic-bezier(.19,1,.22,1);
}

.ark-password-leave {
    animation: ark-animate-password-leave 300ms cubic-bezier(.19,1,.22,1);
}

@keyframes ark-animate-password-enter {
    from {
        opacity: 0;
        transform: scale(0.93);
    }
}

@keyframes ark-animate-password-leave {
    to {
        opacity: 0;
        transform: scale(0.93);
    }
}
`;

const inlineStyles = {
    root: ({ instance }) => ({ position: instance.$appendTo() === 'self' ? 'relative' : undefined }),
    overlay: { position: 'absolute' }
};

const classes = {
    root: ({ instance }) => [
        'ark-password ark-component ark-inputwrapper',
        {
            'ark-inputwrapper-filled': instance.$filled(),
            'ark-variant-filled': instance.$variant() === 'filled',
            'ark-inputwrapper-focus': instance.focused,
            'ark-password-fluid': instance.hasFluid
        }
    ],
    rootDirective: ({ instance }) => [
        'ark-password ark-inputtext ark-component ark-inputwrapper',
        {
            'ark-inputwrapper-filled': instance.$filled(),
            'ark-variant-filled': instance.$variant() === 'filled',
            'ark-password-fluid-directive': instance.hasFluid
        }
    ],
    pcInputText: 'ark-password-input',
    maskIcon: 'ark-password-toggle-mask-icon ark-password-mask-icon',
    unmaskIcon: 'ark-password-toggle-mask-icon ark-password-unmask-icon',
    overlay: 'ark-password-overlay ark-component',
    content: 'ark-password-content',
    meter: 'ark-password-meter',
    meterLabel: ({ instance }) => `ark-password-meter-label ${instance.meter ? 'ark-password-meter-' + instance.meter.strength : ''}`,
    meterText: 'ark-password-meter-text',
    clearIcon: 'ark-password-clear-icon'
};

@Injectable()
export class PasswordStyle extends BaseStyle {
    name = 'password';

    style = style;

    classes = classes;

    inlineStyles = inlineStyles;
}

/**
 *
 * Password displays strength indicator for password fields.
 *
 * [Live Demo](https://www.primeng.org/password/)
 *
 * @module passwordstyle
 *
 */

export enum PasswordClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-password',
    /**
     * Class name of the pt input element
     */
    pcInputText = 'ark-password-input',
    /**
     * Class name of the mask icon element
     */
    maskIcon = 'ark-password-mask-icon',
    /**
     * Class name of the unmask icon element
     */
    unmaskIcon = 'ark-password-unmask-icon',
    /**
     * Class name of the overlay element
     */
    overlay = 'ark-password-overlay',
    /**
     * Class name of the meter element
     */
    meter = 'ark-password-meter',
    /**
     * Class name of the meter label element
     */
    meterLabel = 'ark-password-meter-label',
    /**
     * Class name of the meter text element
     */
    meterText = 'ark-password-meter-text',
    /**
     * Class name of the clear icon
     */
    clearIcon = 'ark-password-clear-icon'
}

export interface PasswordStyle extends BaseStyle {}
