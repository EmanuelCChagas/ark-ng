import { Component } from '@angular/core';
import { AppCode } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';
import { Fluid } from 'ark-ng/fluid';
import { InputTextModule } from 'ark-ng/inputtext';

@Component({
    selector: 'basic-doc',
    standalone: true,
    imports: [AppCode, AppDocSectionText, Fluid, InputTextModule],
    template: `
        <app-docsectiontext>
            <p>
                Components with the <i>fluid</i> option like <i>InputText</i> have the ability to span the full width of their component. Enabling the <i>fluid</i> for each component individually may be cumbersome so wrap the content with
                <i>Fluid</i> to instead for an easier alternative.
            </p>
            <p>Any component that has the <i>fluid</i> property can be nested inside the <i>Fluid</i> component. The <i>fluid</i> property of a child component has higher precedence than the fluid container as shown in the last sample.</p>
        </app-docsectiontext>
        <div class="card flex flex-col gap-6">
            <div>
                <label for="non-fluid" class="font-bold mb-2 block">Non-Fluid</label>
                <input type="text" arkInputText id="non-fluid" />
            </div>
            <div>
                <label for="fluid" class="font-bold mb-2 block">Fluid Prop</label>
                <input type="text" arkInputText id="fluid" fluid />
            </div>
            <ark-fluid>
                <span class="font-bold mb-2 block">Fluid Container</span>
                <div class="grid grid-cols-2 gap-4">
                    <div><input type="text" arkInputText /></div>
                    <div><input type="text" arkInputText /></div>
                    <div class="col-span-full"><input type="text" arkInputText /></div>
                    <div><input type="text" arkInputText [fluid]="false" placeholder="Non-Fluid" /></div>
                </div>
            </ark-fluid>
        </div>
        <app-code></app-code>
    `
})
export class BasicDoc {}
