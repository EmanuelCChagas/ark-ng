import { Directive, ViewContainerRef } from '@angular/core';

@Directive({
    selector: '[arkDynamicDialogContent]',
    standalone: true
})
export class DynamicDialogContent {
    constructor(public viewContainerRef: ViewContainerRef) {}
}
