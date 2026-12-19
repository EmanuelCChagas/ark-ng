import { Injectable } from '@angular/core';
import { style } from './popover.css';
import { BaseStyle } from 'ark-ng/base';

const inlineStyles = {
    root: () => ({ position: 'absolute' })
};

const classes = {
    root: 'ark-popover ark-component',
    content: 'ark-popover-content'
};

@Injectable()
export class PopoverStyle extends BaseStyle {
    name = 'popover';

    style = style;

    classes = classes;

    inlineStyles = inlineStyles;
}
