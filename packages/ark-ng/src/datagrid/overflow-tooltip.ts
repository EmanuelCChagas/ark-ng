import { Directive, ElementRef, HostListener, inject, Input } from '@angular/core';
import { Tooltip } from 'ark-ng/tooltip';

/**
 * Displays an ArkNG tooltip only when the host element's text content visually overflows
 * its rendered box (`scrollWidth > clientWidth`).
 */
@Directive({
    selector: '[arkOverflowTooltip]',
    standalone: true,
    hostDirectives: [
        {
            directive: Tooltip,
            inputs: ['tooltipPosition']
        }
    ]
})
export class ArkOverflowTooltip {
    private readonly el = inject(ElementRef<HTMLElement>);
    private readonly tooltip = inject(Tooltip);

    @Input('arkOverflowTooltip') text: string | null | undefined;
    @Input() arkOverflowTooltipEnabled: boolean = true;

    constructor() {
        this.tooltip.setOption({ disabled: true, tooltipLabel: '' });
    }

    @HostListener('mouseenter')
    @HostListener('focusin')
    onMeasureOverflow(): void {
        const node = this.el.nativeElement;
        const overflowing = node.scrollWidth > node.clientWidth + 1;
        const active = this.arkOverflowTooltipEnabled && overflowing && Boolean(this.text);
        this.tooltip.setOption({
            disabled: !active,
            tooltipLabel: active ? String(this.text) : ''
        });
    }
}
