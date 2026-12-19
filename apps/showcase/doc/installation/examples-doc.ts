import { AppCode } from '@/components/doc/app.code';
import { AppDocSectionText } from '@/components/doc/app.docsectiontext';
import { Code } from '@/domain/code';
import { Component } from '@angular/core';

@Component({
    selector: 'examples-doc',
    standalone: true,
    imports: [AppDocSectionText, AppCode],
    template: `
        <app-docsectiontext>
            <p>
                ArkNG ships with a built-in Tailwind CSS plugin at <code>ark-ng/tailwind</code> wired directly to <code>var(--ark-*)</code> design tokens, so no external Tailwind integration package is required.
            </p>
        </app-docsectiontext>
        <app-code [code]="tailwindCode" [hideToggleCode]="true" class="block mb-6"></app-code>
        <app-docsectiontext>
            <p>
                Migrating an existing PrimeNG 21 application? Use the built-in <code>ark-ng-migrate</code> CLI to rewrite imports, <code>&lt;p-*&gt;</code> selectors, directives, CSS variables, and Tailwind config automatically without touching Tailwind padding utilities like <code>p-4</code>.
            </p>
        </app-docsectiontext>
        <app-code [code]="migrateCode" [hideToggleCode]="true"></app-code>
    `
})
export class ExamplesDoc {
    tailwindCode: Code = {
        typescript: `// tailwind.config.js
import arkTailwindPlugin from 'ark-ng/tailwind';

export default {
    darkMode: ['selector', '.ark-dark'],
    content: ['./src/**/*.{html,ts}'],
    plugins: [arkTailwindPlugin]
};`
    };

    migrateCode: Code = {
        command: `# Preview changes without modifying files
npx ark-ng-migrate ./src --dry-run

# Apply migration across your source directory
npx ark-ng-migrate ./src`
    };
}
