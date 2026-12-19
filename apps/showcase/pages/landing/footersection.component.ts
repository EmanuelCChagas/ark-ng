import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
    selector: 'footer-section',
    standalone: true,
    imports: [CommonModule, RouterModule],
    template: `
        <section class="landing-footer pt-20 px-8 lg:px-20">
            <div class="landing-footer-container">
                <div class="flex flex-wrap z-10">
                    <div class="w-6/12 lg:w-3/12 flex">
                        <ul class="list-none p-0 m-0">
                            <li class="font-bold mb-8">Getting Started</li>
                            <li class="mb-6">
                                <a [routerLink]="['installation']" class="text-surface-500 dark:text-surface-400 font-medium hover:text-primary rounded transition-all duration-300">Installation</a>
                            </li>
                            <li class="mb-6">
                                <a [routerLink]="['configuration']" class="text-surface-500 dark:text-surface-400 font-medium hover:text-primary rounded transition-all duration-300">Configuration</a>
                            </li>
                            <li class="mb-6">
                                <a [routerLink]="['button']" class="text-surface-500 dark:text-surface-400 font-medium hover:text-primary rounded transition-all duration-300">Components</a>
                            </li>
                        </ul>
                    </div>
                    <div class="w-6/12 lg:w-3/12 flex">
                        <ul class="list-none p-0 m-0">
                            <li class="font-bold mb-8">Theming</li>
                            <li class="mb-6">
                                <a [routerLink]="'/theming/styled'" class="text-surface-500 dark:text-surface-400 font-medium hover:text-primary rounded transition-all duration-300">Styled Mode</a>
                            </li>
                            <li class="mb-6">
                                <a [routerLink]="'/theming/unstyled'" class="text-surface-500 dark:text-surface-400 font-medium hover:text-primary rounded transition-all duration-300">Unstyled Mode</a>
                            </li>
                            <li class="mb-6">
                                <a [routerLink]="'/tailwind'" class="text-surface-500 dark:text-surface-400 font-medium hover:text-primary rounded transition-all duration-300">Tailwind CSS</a>
                            </li>
                        </ul>
                    </div>
                    <div class="w-6/12 lg:w-3/12 flex">
                        <ul class="list-none p-0 m-0">
                            <li class="font-bold mt-8 lg:mt-0 mb-8">AI &amp; Guides</li>
                            <li class="mb-6">
                                <a [routerLink]="'/mcp'" class="text-surface-500 dark:text-surface-400 font-medium hover:text-primary rounded transition-all duration-300">MCP Server</a>
                            </li>
                            <li class="mb-6">
                                <a [routerLink]="'/llms'" class="text-surface-500 dark:text-surface-400 font-medium hover:text-primary rounded transition-all duration-300">LLMs.txt</a>
                            </li>
                            <li class="mb-6">
                                <a [routerLink]="'/guides/accessibility'" class="text-surface-500 dark:text-surface-400 font-medium hover:text-primary rounded transition-all duration-300">Accessibility</a>
                            </li>
                        </ul>
                    </div>
                    <div class="w-6/12 lg:w-3/12 flex">
                        <ul class="list-none p-0 m-0">
                            <li class="font-bold mt-8 lg:mt-0 mb-8">Open Source</li>
                            <li class="mb-6">
                                <a href="https://github.com/EmanuelCChagas/ark-ng" target="_blank" rel="noopener noreferrer" class="text-surface-500 dark:text-surface-400 font-medium hover:text-primary rounded transition-all duration-300"
                                    >Source Code</a
                                >
                            </li>
                            <li class="mb-6">
                                <a
                                    href="https://github.com/EmanuelCChagas/ark-ng/blob/main/MIGRATION.md"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    class="text-surface-500 dark:text-surface-400 font-medium hover:text-primary rounded transition-all duration-300"
                                    >Migration Guide</a
                                >
                            </li>
                            <li class="mb-6">
                                <a href="https://github.com/EmanuelCChagas/ark-ng/issues" target="_blank" rel="noopener noreferrer" class="text-surface-500 dark:text-surface-400 font-medium hover:text-primary rounded transition-all duration-300"
                                    >Issues</a
                                >
                            </li>
                            <li class="mb-6">
                                <a
                                    href="https://github.com/EmanuelCChagas/ark-ng/blob/main/LICENSE"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    class="text-surface-500 dark:text-surface-400 font-medium hover:text-primary rounded transition-all duration-300"
                                    >MIT License</a
                                >
                            </li>
                        </ul>
                    </div>
                </div>

                <hr class="section-divider" />

                <div class="flex flex-wrap items-center justify-between py-12 gap-6">
                    <div class="flex flex-col gap-2">
                        <div class="flex items-center gap-2.5">
                            <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect width="32" height="32" rx="8" fill="var(--ark-primary-color)" />
                                <path d="M16 5.5L6.5 25.5H10.8L12.8 20.9H19.2L21.2 25.5H25.5L16 5.5ZM14.3 17.3L16 13.2L17.7 17.3H14.3Z" fill="var(--ark-primary-contrast-color)" />
                            </svg>
                            <span class="text-xl font-bold tracking-tight text-surface-900 dark:text-surface-0">Ark<span class="text-primary">NG</span></span>
                            <span class="px-2 py-0.5 text-xs font-semibold rounded-full bg-primary/10 text-primary border border-primary/20">v22 · MIT</span>
                        </div>
                        <p class="m-0 text-sm text-surface-500 dark:text-surface-400">
                            ArkNG — Independent MIT-licensed fork of PrimeNG v21.1.10, ported to Angular 22 with zero PrimeUIX dependencies.
                        </p>
                    </div>
                    <div class="flex items-center gap-2">
                        <a href="https://github.com/EmanuelCChagas/ark-ng" target="_blank" rel="noopener noreferrer" class="linkbox linkbox-icon" aria-label="ArkNG on GitHub">
                            <i class="pi pi-github"></i>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    `
})
export class FooterSectionComponent {}
