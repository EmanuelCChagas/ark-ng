import { AppCode } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SelectModule } from 'ark-ng/select';

interface City {
    name: string;
    code: string;
}

@Component({
    selector: 'anchoredoverlays-doc',
    standalone: true,
    imports: [AppDocSectionText, SelectModule, FormsModule, AppCode],
    template: `
        <app-docsectiontext>
            <p>
                Anchored overlays are the components that have a floating ui positioned relatively to another element such as Select, Popover. The enter and leave animations are defined with the <i>.ark-anchored-overlay-enter-active</i> and
                <i>.ark-anchored-overlay-leave-active</i>
                classes.
            </p>
        </app-docsectiontext>
        <div class="card flex justify-center">
            <ark-select [options]="cities" [(ngModel)]="selectedCity" optionLabel="name" placeholder="Select a City" class="w-full md:w-56" />
        </div>

        <app-code [code]="code" hideToggleCode hideStackBlitz></app-code>
    `,
    styles: [
        `
            :host::ng-deep {
                .ark-anchored-overlay-enter-active {
                    animation: demo-overlay-in 300ms ease-out;
                }

                .ark-anchored-overlay-leave-active {
                    animation: demo-overlay-out 250ms ease-in;
                }
            }

            @keyframes demo-overlay-in {
                from {
                    opacity: 0;
                    transform: translateY(10%);
                }
            }

            @keyframes demo-overlay-out {
                to {
                    opacity: 0;
                    transform: translateY(10%);
                }
            }
        `
    ]
})
export class AnchoredOverlaysDoc {
    cities: City[];

    selectedCity: City | undefined;

    ngOnInit() {
        this.cities = [
            { name: 'New York', code: 'NY' },
            { name: 'Rome', code: 'RM' },
            { name: 'London', code: 'LDN' },
            { name: 'Istanbul', code: 'IST' },
            { name: 'Paris', code: 'PRS' }
        ];
    }

    code = {
        typescript: `.ark-anchored-overlay-enter-active {
    animation: demo-overlay-in 300ms ease-out;
}

.ark-anchored-overlay-leave-active {
    animation: demo-overlay-out 250ms ease-in;
}

@keyframes demo-overlay-in {
    from {
        opacity: 0;
        transform: translateY(10%);
    }
}

@keyframes demo-overlay-out {
    to {
        opacity: 0;
        transform: translateY(10%);
    }
}`
    };
}
