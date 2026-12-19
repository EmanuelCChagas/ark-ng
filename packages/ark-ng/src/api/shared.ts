import { CommonModule } from '@angular/common';
import { Component, Directive, Input, NgModule, TemplateRef } from '@angular/core';

@Component({
    selector: 'ark-header',
    template: '<ng-content></ng-content>',
    standalone: false
})
export class Header {}

@Component({
    selector: 'ark-footer',
    template: '<ng-content></ng-content>',
    standalone: false
})
export class Footer {}

@Directive({
    selector: '[arkTemplate]',
    standalone: true
})
export class ArkTemplate {
    @Input() type: string | undefined;

    @Input('arkTemplate') name: string | undefined;

    constructor(public template: TemplateRef<any>) {}

    getType(): string {
        return this.name!;
    }
}

@NgModule({
    imports: [CommonModule, ArkTemplate],
    exports: [Header, Footer, ArkTemplate],
    declarations: [Header, Footer]
})
export class SharedModule {}
