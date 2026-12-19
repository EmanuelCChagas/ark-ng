import { Component } from '@angular/core';
import { AppCode } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';
import { InputTextModule } from 'ark-ng/inputtext';
import { TooltipModule } from 'ark-ng/tooltip';

@Component({
    selector: 'position-doc',
    standalone: true,
    imports: [AppCode, AppDocSectionText, InputTextModule, TooltipModule],
    template: `
        <app-docsectiontext>
            <p>Position of the tooltip is specified using <i>tooltipPosition</i> attribute. Valid values are <i>top</i>, <i>bottom</i>, <i>right</i> and <i>left</i>. Default position of the tooltip is <i>right</i>.</p>
        </app-docsectiontext>
        <div class="card flex flex-wrap justify-center gap-2">
            <input type="text" arkInputText arkTooltip="Enter your username" tooltipPosition="right" placeholder="Right" />
            <input type="text" arkInputText arkTooltip="Enter your username" tooltipPosition="top" placeholder="Top" />
            <input type="text" arkInputText arkTooltip="Enter your username" tooltipPosition="bottom" placeholder="Bottom" />
            <input type="text" arkInputText arkTooltip="Enter your username" tooltipPosition="left" placeholder="Left" />
        </div>
        <app-code></app-code>
    `
})
export class PositionDoc {}
