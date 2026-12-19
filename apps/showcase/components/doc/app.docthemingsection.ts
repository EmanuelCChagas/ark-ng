import APIDoc from '@/doc/apidoc/index.json';
import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { ArkTheme } from 'ark-ng/config';
import { AppDocSectionNav } from './app.docsection-nav';
import { AppDocStyledPreset } from './app.docstyledpreset';
import { AppDocThemingTable } from './app.docthemingtable';

function toKebab(str: string): string {
    return str.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
}

function extractTokens(componentKey: string, obj: Record<string, any>): { name: string; token: string; variable: string }[] {
    const seen = new Set<string>();
    const results: { name: string; token: string; variable: string }[] = [];

    const walk = (node: any, path: string[]) => {
        if (!node || typeof node !== 'object') {
            return;
        }
        for (const [k, v] of Object.entries(node)) {
            if (k === 'colorScheme' && v && typeof v === 'object') {
                walk((v as any).light, path);
                walk((v as any).dark, path);
                continue;
            }
            const nextPath = [...path, k];
            if (v !== null && typeof v === 'object' && !Array.isArray(v)) {
                walk(v, nextPath);
            } else {
                const token = `${componentKey}.${nextPath.join('.')}`;
                const variable = `--ark-${toKebab(componentKey)}-${nextPath.map(toKebab).join('-')}`;
                if (!seen.has(variable)) {
                    seen.add(variable);
                    results.push({
                        name: nextPath.join('.'),
                        token,
                        variable
                    });
                }
            }
        }
    };

    walk(obj, []);
    return results;
}

@Component({
    selector: 'app-docthemingsection',
    standalone: true,
    imports: [CommonModule, AppDocThemingTable, AppDocStyledPreset, AppDocSectionNav],
    template: `
        <div class="doc-main">
            <div class="doc-intro">
                <h1>{{ header() }} Theming</h1>
            </div>

            <!-- CSS Classes Table -->
            @if (classDoc()) {
                <app-docthemingtable [id]="header() + 'Classes'" label="CSS Classes" description="List of class names used in the styled mode." tableType="classes" [data]="classDoc().classes" />
            }

            <!-- Design Tokens Table -->
            @if (tokensDoc()) {
                <app-docthemingtable [id]="header() + 'DesignTokens'" [label]="header() + ' Design Tokens'" description="List of design tokens used in a preset." tableType="tokens" [data]="tokensDoc().tokens" />
            }

            <app-docstyledpreset [data]="componentName().toLowerCase()" />
        </div>
        <app-docsection-nav [docs]="navItems()" />
    `,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppDocThemingSection {
    header = input.required<string>();
    docs = input<string>('');
    componentName = input<string>('');

    tokensDoc = signal<any>(null);
    classDoc = signal<any>(null);
    navItems = signal<any[]>([]);

    ngOnInit() {
        this.createDocs();
    }

    createDocs() {
        const docName = this.header().toLowerCase().replace(/\s+/g, '');
        const themeDocKey = docName === 'table' ? 'datatable' : docName;
        const navItems: any[] = [];

        // Check for CSS classes
        if (APIDoc[docName]?.style?.classes?.values) {
            const classes = APIDoc[docName].style.classes.values;

            if (classes && classes.length > 0) {
                this.classDoc.set({ classes });
                navItems.push({
                    id: this.header() + 'Classes',
                    label: 'CSS Classes'
                });
            }
        }

        // Check for design tokens from built-in ArkTheme
        const componentTheme = (ArkTheme as any)?.components?.[themeDocKey];
        if (componentTheme) {
            const tokens = extractTokens(themeDocKey, componentTheme);
            if (tokens.length > 0) {
                this.tokensDoc.set({ tokens });
                navItems.push({
                    id: this.header() + 'DesignTokens',
                    label: 'Design Tokens'
                });
                navItems.push({
                    id: 'built-in-presets',
                    label: 'Built-in Presets'
                });
            }
        }

        this.navItems.set(navItems);
    }
}
