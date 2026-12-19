import { AppCodeModule } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';
import { Component } from '@angular/core';
import { AccordionModule } from 'ark-ng/accordion';

@Component({
    selector: 'collapsibles-doc',
    standalone: true,
    imports: [AppDocSectionText, AccordionModule, AppCodeModule],
    template: `
        <app-docsectiontext>
            <p>
                Collapsible components have a content that is toggleable including Accordion, Panel, Fieldset, Stepper and PanelMenu. The enter and leave animations are defined with the <i>.ark-collapsible-enter-active</i> and
                <i>.ark-collapsible-leave-active</i>
                classes.
            </p>
            <div class="card">
                <ark-accordion value="0">
                    <ark-accordion-panel value="0">
                        <ark-accordion-header>Header I</ark-accordion-header>
                        <ark-accordion-content>
                            <p class="m-0">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
                                commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim
                                id est laborum.
                            </p>
                        </ark-accordion-content>
                    </ark-accordion-panel>

                    <ark-accordion-panel value="1">
                        <ark-accordion-header>Header II</ark-accordion-header>
                        <ark-accordion-content>
                            <p class="m-0">
                                Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
                                Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Consectetur, adipisci velit, sed quia non numquam eius modi.
                            </p>
                        </ark-accordion-content>
                    </ark-accordion-panel>

                    <ark-accordion-panel value="2">
                        <ark-accordion-header>Header III</ark-accordion-header>
                        <ark-accordion-content>
                            <p class="m-0">
                                Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
                                Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Consectetur, adipisci velit, sed quia non numquam eius modi.
                            </p>
                        </ark-accordion-content>
                    </ark-accordion-panel>
                </ark-accordion>
            </div>
            <app-code [code]="code" hideToggleCode hideStackBlitz></app-code>
        </app-docsectiontext>
    `,
    styles: [
        `
            :host::ng-deep {
                .ark-collapsible-enter-active {
                    animation: demo-collapsible-expand 500ms cubic-bezier(0.65, 0, 0.35, 1);
                }

                .ark-collapsible-leave-active {
                    animation: demo-collapsible-collapse 500ms cubic-bezier(0.65, 0, 0.35, 1);
                }
            }

            @keyframes demo-collapsible-expand {
                from {
                    opacity: 0;
                    grid-template-rows: 0fr;
                    transform: scale(0.93);
                }
                to {
                    opacity: 1;
                    grid-template-rows: 1fr;
                }
            }

            @keyframes demo-collapsible-collapse {
                from {
                    opacity: 1;
                    grid-template-rows: 1fr;
                }
                to {
                    opacity: 0;
                    grid-template-rows: 0fr;
                    transform: scale(0.93);
                }
            }
        `
    ]
})
export class CollapsiblesDoc {
    code = {
        typescript: `.ark-collapsible-enter-active {
    animation: demo-collapsible-expand 500ms cubic-bezier(0.65, 0, 0.35, 1);
}

.ark-collapsible-leave-active {
    animation: demo-collapsible-collapse 500ms cubic-bezier(0.65, 0, 0.35, 1);
}

@keyframes demo-collapsible-expand {
    from {
        opacity: 0;
        grid-template-rows: 0fr;
        transform: scale(0.93);
    }
    to {
        opacity: 1;
        grid-template-rows: 1fr;
    }
}

@keyframes demo-collapsible-collapse {
    from {
        opacity: 1;
        grid-template-rows: 1fr;
    }
    to {
        opacity: 0;
        grid-template-rows: 0fr;
        transform: scale(0.93);
    }
}`
    };
}
