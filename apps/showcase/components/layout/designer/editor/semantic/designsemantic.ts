import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AccordionModule } from 'ark-ng/accordion';
import { TabsModule } from 'ark-ng/tabs';
import { FieldsetModule } from 'ark-ng/fieldset';
import { DesignTokenField } from '@/components/layout/designer/editor/designtokenfield';
import { DesignSemanticSection } from './designsemanticsection';
import { DesignerService } from '@/service/designerservice';
import { AppConfigService } from '@/service/appconfigservice';

const SEMANTIC_ORDER = ['primary', 'surface', 'focusRing', 'formField', 'list', 'navigation', 'overlay', 'content', 'mask'];

@Component({
    selector: 'design-semantic',
    standalone: true,
    imports: [CommonModule, FormsModule, AccordionModule, TabsModule, FieldsetModule, DesignTokenField, DesignSemanticSection],
    template: `
        <section>
            <ark-accordion [value]="['0', '1']" [multiple]="true">
                <ark-accordion-panel value="0">
                    <ark-accordion-header>Common</ark-accordion-header>
                    <ark-accordion-content>
                        <div>
                            <form (keydown)="onKeyDown($event)" class="flex flex-col gap-3">
                                <ark-fieldset *ngIf="hasCommonPrimitives()" legend="General" [toggleable]="true">
                                    <div class="grid grid-cols-4 gap-x-2 gap-y-3">
                                        <ng-container *ngFor="let item of commonPrimitivesArray()">
                                            <design-token-field [(modelValue)]="tokens()[item.key]" [label]="camelCaseToSpaces(item.key)" />
                                        </ng-container>
                                    </div>
                                </ark-fieldset>
                                <ark-fieldset *ngFor="let item of commonObjectsArray()" [legend]="capitalize(camelCaseToSpaces(item.key))" [toggleable]="true">
                                    <design-semantic-section [path]="item.key" [root]="true" />
                                </ark-fieldset>
                            </form>
                        </div>
                    </ark-accordion-content>
                </ark-accordion-panel>

                <ark-accordion-panel value="1">
                    <ark-accordion-header>Color Scheme</ark-accordion-header>
                    <ark-accordion-content>
                        <ark-tabs [value]="activeColorScheme()" (valueChange)="onColorSchemeChange($event)">
                            <ark-tablist>
                                <ark-tab value="cs-0">Light</ark-tab>
                                <ark-tab value="cs-1">Dark</ark-tab>
                            </ark-tablist>
                            <ark-tabpanels class="!px-0">
                                <ark-tabpanel value="cs-0">
                                    <form (keydown)="onKeyDown($event)" class="flex flex-col gap-3">
                                        <ark-fieldset *ngIf="hasLightPrimitives()" legend="General" [toggleable]="true">
                                            <div class="grid grid-cols-4 gap-x-2 gap-y-3">
                                                <ng-container *ngFor="let item of lightPrimitivesArray()">
                                                    <design-token-field [(modelValue)]="lightTokens()[item.key]" [label]="camelCaseToSpaces(item.key)" />
                                                </ng-container>
                                            </div>
                                        </ark-fieldset>
                                        <ark-fieldset *ngFor="let item of lightObjectsArray()" [legend]="capitalize(camelCaseToSpaces(item.key))" [toggleable]="true">
                                            <design-semantic-section [path]="'colorScheme.light.' + item.key" [root]="true" [switchable]="true" />
                                        </ark-fieldset>
                                    </form>
                                </ark-tabpanel>
                                <ark-tabpanel value="cs-1">
                                    <form (keydown)="onKeyDown($event)" class="flex flex-col gap-3">
                                        <ark-fieldset *ngIf="hasDarkPrimitives()" legend="General" [toggleable]="true">
                                            <div class="grid grid-cols-4 gap-x-2 gap-y-3">
                                                <ng-container *ngFor="let item of darkPrimitivesArray()">
                                                    <design-token-field [(modelValue)]="darkTokens()[item.key]" [label]="camelCaseToSpaces(item.key)" />
                                                </ng-container>
                                            </div>
                                        </ark-fieldset>
                                        <ark-fieldset *ngFor="let item of darkObjectsArray()" [legend]="capitalize(camelCaseToSpaces(item.key))" [toggleable]="true">
                                            <design-semantic-section [path]="'colorScheme.dark.' + item.key" [root]="true" [switchable]="true" />
                                        </ark-fieldset>
                                    </form>
                                </ark-tabpanel>
                            </ark-tabpanels>
                        </ark-tabs>
                    </ark-accordion-content>
                </ark-accordion-panel>
            </ark-accordion>
        </section>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class DesignSemantic {
    designerService = inject(DesignerService);
    configService = inject(AppConfigService);

    tokens = computed(() => this.designerService.designer().theme.preset.semantic);

    commonTokens = computed(() => {
        const result: any = {};
        const tokens = this.tokens();
        if (!tokens) return result;

        for (const key in tokens) {
            if (tokens.hasOwnProperty(key) && key !== 'colorScheme') {
                result[key] = tokens[key];
            }
        }
        return result;
    });

    commonPrimitivesArray = computed(() => {
        const obj = this.commonTokens();
        return Object.keys(obj)
            .filter((key) => !this.isObject(obj[key]))
            .map((key) => ({ key, value: obj[key] }));
    });

    hasCommonPrimitives = computed(() => this.commonPrimitivesArray().length > 0);

    commonObjectsArray = computed(() => {
        const obj = this.commonTokens();
        const keys = Object.keys(obj).filter((key) => this.isObject(obj[key]));

        keys.sort((a, b) => {
            const indexA = SEMANTIC_ORDER.indexOf(a);
            const indexB = SEMANTIC_ORDER.indexOf(b);
            const orderA = indexA === -1 ? SEMANTIC_ORDER.length : indexA;
            const orderB = indexB === -1 ? SEMANTIC_ORDER.length : indexB;
            return orderA - orderB;
        });

        return keys.map((key) => ({ key, value: obj[key] }));
    });

    lightTokens = computed(() => this.tokens()?.colorScheme?.light || {});

    lightPrimitivesArray = computed(() => {
        const obj = this.lightTokens();
        return Object.keys(obj)
            .filter((key) => !this.isObject(obj[key]))
            .map((key) => ({ key, value: obj[key] }));
    });

    hasLightPrimitives = computed(() => this.lightPrimitivesArray().length > 0);

    lightObjectsArray = computed(() => {
        const obj = this.lightTokens();
        const keys = Object.keys(obj).filter((key) => this.isObject(obj[key]));

        keys.sort((a, b) => {
            const indexA = SEMANTIC_ORDER.indexOf(a);
            const indexB = SEMANTIC_ORDER.indexOf(b);
            const orderA = indexA === -1 ? SEMANTIC_ORDER.length : indexA;
            const orderB = indexB === -1 ? SEMANTIC_ORDER.length : indexB;
            return orderA - orderB;
        });

        return keys.map((key) => ({ key, value: obj[key] }));
    });

    darkTokens = computed(() => this.tokens()?.colorScheme?.dark || {});

    darkPrimitivesArray = computed(() => {
        const obj = this.darkTokens();
        return Object.keys(obj)
            .filter((key) => !this.isObject(obj[key]))
            .map((key) => ({ key, value: obj[key] }));
    });

    hasDarkPrimitives = computed(() => this.darkPrimitivesArray().length > 0);

    darkObjectsArray = computed(() => {
        const obj = this.darkTokens();
        const keys = Object.keys(obj).filter((key) => this.isObject(obj[key]));

        keys.sort((a, b) => {
            const indexA = SEMANTIC_ORDER.indexOf(a);
            const indexB = SEMANTIC_ORDER.indexOf(b);
            const orderA = indexA === -1 ? SEMANTIC_ORDER.length : indexA;
            const orderB = indexB === -1 ? SEMANTIC_ORDER.length : indexB;
            return orderA - orderB;
        });

        return keys.map((key) => ({ key, value: obj[key] }));
    });

    activeColorScheme = computed(() => (this.configService.appState().darkTheme ? 'cs-1' : 'cs-0'));

    onKeyDown(event: KeyboardEvent) {
        if (event.code === 'Enter' || event.code === 'NumpadEnter') {
            this.designerService.applyTheme(this.designerService.designer().theme);
            event.preventDefault();
        }
    }

    onColorSchemeChange(value: string) {
        if (value === 'cs-0') {
            this.configService.appState.update((state) => ({ ...state, darkTheme: false }));
        } else if (value === 'cs-1') {
            this.configService.appState.update((state) => ({ ...state, darkTheme: true }));
        }
    }

    camelCaseToSpaces(val: string): string {
        return val.replace(/([a-z])([A-Z])/g, '$1 $2');
    }

    capitalize(str: string): string {
        if (typeof str !== 'string' || str.length === 0) {
            return str;
        }
        return str.charAt(0).toUpperCase() + str.slice(1);
    }

    isObject(val: any): boolean {
        return val !== null && typeof val === 'object';
    }
}
