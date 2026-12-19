import { Injectable } from '@angular/core';
import { style } from './inputotp.css';
import { BaseStyle } from 'ark-ng/base';

const classes = {
    root: 'ark-inputotp ark-component',
    pcInputText: 'ark-inputotp-input'
};

@Injectable()
export class InputOtpStyle extends BaseStyle {
    name = 'inputotp';

    style = style;

    classes = classes;
}

/**
 *
 * InputOtp is used to enter one time passwords.
 *
 * [Live Demo](https://www.primeng.org/inputotp/)
 *
 * @module inputotpstyle
 *
 */

export enum InputOtpClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-inputotp',
    /**
     * Class name of the input element
     */
    pcInputText = 'ark-inputotp-input'
}

export interface InputOtpStyle extends BaseStyle {}
