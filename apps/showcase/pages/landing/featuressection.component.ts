import { AppConfigService } from '@/service/appconfigservice';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { AnimateOnScrollModule } from 'ark-ng/animateonscroll';

@Component({
    selector: 'features-section',
    standalone: true,
    imports: [CommonModule, AnimateOnScrollModule],
    template: `
        <section class="landing-features py-20">
            <div class="section-header">Why ArkNG</div>
            <p class="section-detail">Built to be more stable and predictable than PrimeNG—one fixed design system customizable via tokens, hardened core behavior, and zero external PrimeUIX dependencies.</p>
            <div class="mt-16 px-8 lg:px-20">
                <div class="features-container">
                    <div class="grid grid-cols-12 gap-4">
                        <div class="col-span-12 md:col-span-6 xl:col-span-3 flex justify-center">
                            <div class="box p-6 w-full animate-duration-500" arkAnimateOnScroll enterClass="animate-fadein">
                                <div class="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                                    <i class="pi pi-verified text-2xl"></i>
                                </div>
                                <div class="font-semibold mb-3 text-lg">Hardened Core Stability</div>
                                <p class="m-0 text-surface-500 dark:text-surface-400 font-medium">Root-cause fixes baked into modals, drawers, forms, virtual scroller, and resizable+reorderable tables.</p>
                            </div>
                        </div>
                        <div class="col-span-12 md:col-span-6 xl:col-span-3 flex justify-center">
                            <div class="box p-6 w-full animate-duration-500" arkAnimateOnScroll enterClass="animate-fadein">
                                <div class="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                                    <i class="pi pi-palette text-2xl"></i>
                                </div>
                                <div class="font-semibold mb-3 text-lg">Single Fixed Design System</div>
                                <p class="m-0 text-surface-500 dark:text-surface-400 font-medium">No multi-theme churn—one predictable visual language customized cleanly via --ark-* design tokens and ark-ng/tailwind.</p>
                            </div>
                        </div>
                        <div class="col-span-12 md:col-span-6 xl:col-span-3 flex justify-center">
                            <div class="box p-6 w-full animate-duration-500" arkAnimateOnScroll enterClass="animate-fadein">
                                <div class="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                                    <i class="pi pi-box text-2xl"></i>
                                </div>
                                <div class="font-semibold mb-3 text-lg">Zero &#64;primeuix Deps</div>
                                <p class="m-0 text-surface-500 dark:text-surface-400 font-medium">Styling, design-token, utility, and motion engines are internalized in pure TypeScript—only tslib + Angular peers.</p>
                            </div>
                        </div>
                        <div class="col-span-12 md:col-span-6 xl:col-span-3 flex justify-center">
                            <div class="box p-6 w-full animate-duration-500" arkAnimateOnScroll enterClass="animate-fadein">
                                <div class="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                                    <i class="pi pi-objects-column text-2xl"></i>
                                </div>
                                <div class="font-semibold mb-3 text-lg">80+ UI Components</div>
                                <p class="m-0 text-surface-500 dark:text-surface-400 font-medium">Full suite of standalone Angular components across 264 secondary entrypoints with clean ark-* selectors.</p>
                            </div>
                        </div>
                        <div class="col-span-12 md:col-span-6 xl:col-span-3 flex justify-center">
                            <div class="box p-6 w-full animate-duration-500" arkAnimateOnScroll enterClass="animate-fadein">
                                <div class="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                                    <i class="pi pi-bolt text-2xl"></i>
                                </div>
                                <div class="font-semibold mb-3 text-lg">Angular 21 &amp; 22 Ready</div>
                                <p class="m-0 text-surface-500 dark:text-surface-400 font-medium">Compiled with Angular 22, zoneless change detection, and TypeScript 6.0 with smooth upgrade compatibility.</p>
                            </div>
                        </div>
                        <div class="col-span-12 md:col-span-6 xl:col-span-3 flex justify-center">
                            <div class="box p-6 w-full animate-duration-500" arkAnimateOnScroll enterClass="animate-fadein">
                                <div class="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                                    <i class="pi pi-arrow-right-arrow-left text-2xl"></i>
                                </div>
                                <div class="font-semibold mb-3 text-lg">Migration CLI</div>
                                <p class="m-0 text-surface-500 dark:text-surface-400 font-medium">Run npx ark-ng-migrate to convert PrimeNG 21 templates, styles, and imports safely without touching Tailwind classes.</p>
                            </div>
                        </div>
                        <div class="col-span-12 md:col-span-6 xl:col-span-3 flex justify-center">
                            <div class="box p-6 w-full animate-duration-500" arkAnimateOnScroll enterClass="animate-fadein">
                                <div class="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                                    <i class="pi pi-check-circle text-2xl"></i>
                                </div>
                                <div class="font-semibold mb-3 text-lg">WCAG Accessibility</div>
                                <p class="m-0 text-surface-500 dark:text-surface-400 font-medium">Keyboard navigation, ARIA roles, screen-reader attributes, and RTL layout support across interactive controls.</p>
                            </div>
                        </div>
                        <div class="col-span-12 md:col-span-6 xl:col-span-3 flex justify-center">
                            <div class="box p-6 w-full animate-duration-500" arkAnimateOnScroll enterClass="animate-fadein">
                                <div class="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                                    <i class="pi pi-sparkles text-2xl"></i>
                                </div>
                                <div class="font-semibold mb-3 text-lg">AI &amp; MCP Ready</div>
                                <p class="m-0 text-surface-500 dark:text-surface-400 font-medium">Ships with &#64;ark-ng/mcp server and llms.txt documentation so coding assistants understand every ark-* API.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `
})
export class FeaturesSectionComponent {
    constructor(private configService: AppConfigService) {}

    get isDarkMode() {
        return this.configService.appState().darkTheme;
    }
}
