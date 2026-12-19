import { Injectable } from '@angular/core';
import { BaseStyle } from 'ark-ng/base';

const css = /*css*/ `
.ark-icon {
    display: inline-block;
    vertical-align: baseline;
    flex-shrink: 0;
}

.ark-icon-spin {
    -webkit-animation: ark-icon-spin 2s infinite linear;
    animation: ark-icon-spin 2s infinite linear;
}

@-webkit-keyframes ark-icon-spin {
    0% {
        -webkit-transform: rotate(0deg);
        transform: rotate(0deg);
    }
    100% {
        -webkit-transform: rotate(359deg);
        transform: rotate(359deg);
    }
}

@keyframes ark-icon-spin {
    0% {
        -webkit-transform: rotate(0deg);
        transform: rotate(0deg);
    }
    100% {
        -webkit-transform: rotate(359deg);
        transform: rotate(359deg);
    }
}
`;

@Injectable({
    providedIn: 'root'
})
export class BaseIconStyle extends BaseStyle {
    name = 'baseicon';

    css = css;
}
/**
 *
 * [Live Demo](https://www.primeng.org/)
 *
 * @module baseiconstyle
 *
 */

export enum BaseIconClasses {
    root = 'ark-icon'
}

export interface BaseIconStyle extends BaseStyle {}
