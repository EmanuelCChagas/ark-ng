import { Injectable } from '@angular/core';
import { BaseStyle } from 'ark-ng/base';

const classes = {
    root: 'ark-inputgroupaddon'
};

@Injectable()
export class InputGroupAddonStyle extends BaseStyle {
    name = 'inputgroupaddon';

    classes = classes;
}
