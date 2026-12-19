import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { isPrimeNGClassToken, migrateContent } from '../bin/ark-ng-migrate.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CLI_PATH = path.resolve(__dirname, '../bin/ark-ng-migrate.mjs');

const SAMPLE_HTML = `<section class="p-4 pt-2 px-6 md:p-8 -p-2 p-0 p-0.5 p-px p-auto p-[14px] hover:p-3">
    <p class="p-4 pt-2 px-6 md:p-8 text-muted-color">Paragraph with <strong>Tailwind</strong> padding</p>
    <p>Plain paragraph</p>

    <p-table styleClass="p-datatable-sm p-datatable-striped" [value]="products">
        <ng-template pTemplate="header">
            <tr>
                <th pSortableColumn="code">Code <p-sortIcon field="code"></p-sortIcon></th>
                <th pResizableColumn pReorderableColumn pFrozenColumn>Name</th>
            </tr>
        </ng-template>
        <ng-template pTemplate="body" let-product let-rowIndex="rowIndex">
            <tr [pSelectableRow]="product" [pSelectableRowIndex]="rowIndex" [pEditableRow]="product" [pContextMenuRow]="product">
                <td [pEditableColumn]="product.code" pEditableColumnField="code">
                    <button pButton pButtonLabel="Go" pButtonIcon="pi pi-arrow-right" pRipple [pTooltip]="'Edit'" pAutoFocus></button>
                </td>
                <td>
                    <p-button label="Save" icon="pi pi-check" pRipple [pTooltip]="'Save'" [pBadge]="'2'" />
                    <input pInputText pSize="small" [pKeyFilter]="'int'" [inputStyle]="{ width: '100%' }" data-placeholder="Enter code" />
                    <textarea pTextarea pInputTextarea></textarea>
                    <svg data-p-icon="check"></svg>
                </td>
            </tr>
        </ng-template>
    </p-table>

    <p-dialog [(visible)]="visible" [pFocusTrap]="true">
        <p-header>Header</p-header>
        <div pAnimateOnScroll pStyleClass="@next" [pBind]="ptm('root')" [pMotion]="visible" [pMotionName]="'p-anchored-overlay'" (pMotionOnAfterLeave)="onDone()">
            Content
        </div>
        <p-footer>Footer</p-footer>
    </p-dialog>
</section>
`;

const SAMPLE_SCSS = `.my-card {
    color: var(--p-primary-500);
    background: var(--p-surface-0);
    border-color: var(--p-content-border-color);
}

:host ::ng-deep .p-datatable .p-button-sm {
    padding: 0.5rem;
}

.p-tooltip[data-p-active="true"] [data-pc-section="root"] {
    z-index: 1100;
}

.p-4 {
    /* Tailwind utility class must NOT be rewritten */
    padding: 1rem;
}
`;

const SAMPLE_TS = `import { Component, ContentChildren, QueryList, inject } from '@angular/core';
import { PrimeTemplate } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { PrimeNG, providePrimeNG, PRIME_NG_CONFIG, PrimeNGConfigType } from 'primeng/config';
import Aura from '@primeng/themes/aura';
import { definePreset } from '@primeng/themes';

export const appConfig = {
    providers: [
        providePrimeNG({
            ripple: true,
            inputStyle: 'filled',
            theme: {
                preset: Aura,
                options: {
                    darkModeSelector: '.p-dark'
                }
            }
        })
    ]
};

export const CustomPreset = definePreset(Aura, {});
export const TOKEN = PRIME_NG_CONFIG;
export type ConfigAlias = PrimeNGConfigType;

@Component({
    selector: 'app-demo',
    standalone: true,
    imports: [ButtonModule, TableModule],
    template: \`
        <p class="p-4 md:p-8">Inline paragraph</p>
        <p-button label="Inline" icon="pi pi-check" pRipple [pTooltip]="'Tip'" />
    \`
})
export class DemoComponent {
    private config = inject(PrimeNG);
    @ContentChildren(PrimeTemplate) templates!: QueryList<PrimeTemplate>;
}
`;

const SAMPLE_TAILWIND_CONFIG = `module.exports = {
    darkMode: ['selector', '[class="p-dark"]'],
    content: ['./src/**/*.{html,ts}'],
    plugins: [require('tailwindcss-primeui')]
};
`;

test('isPrimeNGClassToken strictly protects Tailwind padding classes', () => {
    // Tailwind padding classes MUST return false
    for (const tw of ['p-0', 'p-0.5', 'p-1', 'p-2', 'p-4', 'p-8', 'p-12', 'p-96', 'p-px', 'p-auto', 'p-[12px]', '-p-4']) {
        assert.equal(isPrimeNGClassToken(tw), false, `Expected Tailwind class "${tw}" NOT to be matched as PrimeNG`);
    }

    // Real PrimeNG classes MUST return true
    for (const p of ['p-button', 'p-button-sm', 'p-datatable', 'p-datatable-sm', 'p-datatable-striped', 'p-component', 'p-disabled', 'p-hidden-accessible', 'p-anchored-overlay', 'p-dark', 'p-px-2', 'p-text-center']) {
        assert.equal(isPrimeNGClassToken(p), true, `Expected PrimeNG class "${p}" to be matched`);
    }
});

test('ark-ng-migrate CLI --dry-run reports files without modifying disk', () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ark-ng-migrate-dry-'));
    try {
        const htmlPath = path.join(tmpDir, 'demo.component.html');
        fs.writeFileSync(htmlPath, SAMPLE_HTML, 'utf8');

        const output = execFileSync(process.execPath, [CLI_PATH, tmpDir, '--dry-run'], { encoding: 'utf8' });
        assert.match(output, /\[dry-run\] updated:/);
        assert.equal(fs.readFileSync(htmlPath, 'utf8'), SAMPLE_HTML, 'dry-run must not modify files');
    } finally {
        fs.rmSync(tmpDir, { recursive: true, force: true });
    }
});

test('ark-ng-migrate CLI migrates multi-file fixture with 100% conversion and Tailwind/<p>/pi preservation', () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ark-ng-migrate-full-'));
    try {
        const htmlPath = path.join(tmpDir, 'demo.component.html');
        const scssPath = path.join(tmpDir, 'demo.component.scss');
        const tsPath = path.join(tmpDir, 'demo.component.ts');
        const twPath = path.join(tmpDir, 'tailwind.config.js');

        fs.writeFileSync(htmlPath, SAMPLE_HTML, 'utf8');
        fs.writeFileSync(scssPath, SAMPLE_SCSS, 'utf8');
        fs.writeFileSync(tsPath, SAMPLE_TS, 'utf8');
        fs.writeFileSync(twPath, SAMPLE_TAILWIND_CONFIG, 'utf8');

        const output = execFileSync(process.execPath, [CLI_PATH, tmpDir], { encoding: 'utf8' });
        assert.match(output, /4 of 4 files updated/);

        const html = fs.readFileSync(htmlPath, 'utf8');
        const scss = fs.readFileSync(scssPath, 'utf8');
        const ts = fs.readFileSync(tsPath, 'utf8');
        const tw = fs.readFileSync(twPath, 'utf8');

        // 1. HTML assertions: 100% conversion of PrimeNG tags, directives, classes, data attrs
        assert.match(html, /<ark-table styleClass="ark-datatable-sm ark-datatable-striped"/);
        assert.match(html, /<\/ark-table>/);
        assert.match(html, /<ng-template arkTemplate="header">/);
        assert.match(html, /<th arkSortableColumn="code">Code <ark-sortIcon field="code"><\/ark-sortIcon><\/th>/);
        assert.match(html, /<th arkResizableColumn arkReorderableColumn arkFrozenColumn>/);
        assert.match(html, /\[arkSelectableRow\]="product" \[arkSelectableRowIndex\]="rowIndex" \[arkEditableRow\]="product" \[arkContextMenuRow\]="product"/);
        assert.match(html, /\[arkEditableColumn\]="product\.code" arkEditableColumnField="code"/);
        assert.match(html, /<button arkButton arkButtonLabel="Go" arkButtonIcon="pi pi-arrow-right" arkRipple \[arkTooltip\]="'Edit'" arkAutoFocus>/);
        assert.match(html, /<ark-button label="Save" icon="pi pi-check" arkRipple \[arkTooltip\]="'Save'" \[arkBadge\]="'2'" \/>/);
        assert.match(html, /<input arkInputText arkSize="small" \[arkKeyFilter\]="'int'" \[inputStyle\]="\{ width: '100%' \}" data-placeholder="Enter code" \/>/);
        assert.match(html, /<textarea arkTextarea arkInputTextarea><\/textarea>/);
        assert.match(html, /<svg data-ark-icon="check"><\/svg>/);
        assert.match(html, /<ark-dialog \[\(visible\)\]="visible" \[arkFocusTrap\]="true">/);
        assert.match(html, /<ark-header>Header<\/ark-header>/);
        assert.match(html, /<ark-footer>Footer<\/ark-footer>/);
        assert.match(html, /arkAnimateOnScroll arkStyleClass="@next" \[arkBind\]="ptm\('root'\)" \[arkMotion\]="visible" \[arkMotionName\]="'ark-anchored-overlay'" \(arkMotionOnAfterLeave\)="onDone\(\)"/);

        // 1b. HTML preservation assertions: <p>, Tailwind padding, pi icons, component [inputStyle], data-placeholder
        assert.match(html, /<p class="p-4 pt-2 px-6 md:p-8 text-muted-color">Paragraph/);
        assert.match(html, /<\/p>/);
        assert.match(html, /<p>Plain paragraph<\/p>/);
        assert.match(html, /class="p-4 pt-2 px-6 md:p-8 -p-2 p-0 p-0\.5 p-px p-auto p-\[14px\] hover:p-3"/);
        assert.match(html, /icon="pi pi-check"/);
        assert.match(html, /arkButtonIcon="pi pi-arrow-right"/);
        assert.match(html, /\[inputStyle\]="\{ width: '100%' \}"/);
        assert.match(html, /data-placeholder="Enter code"/);
        assert.doesNotMatch(html, /<p-|pTemplate|pSortableColumn|pButton|pRipple|pTooltip|pInputText|p-datatable/);

        // 2. SCSS assertions
        assert.match(scss, /var\(--ark-primary-500\)/);
        assert.match(scss, /var\(--ark-surface-0\)/);
        assert.match(scss, /var\(--ark-content-border-color\)/);
        assert.match(scss, /:host ::ng-deep \.ark-datatable \.ark-button-sm/);
        assert.match(scss, /\.ark-tooltip\[data-ark-active="true"\] \[data-arkc-section="root"\]/);
        assert.match(scss, /\.p-4 \{/, 'Tailwind .p-4 selector must be preserved');
        assert.doesNotMatch(scss, /--p-|\.p-datatable|\.p-button|data-p-|data-pc-/);

        // 3. TS assertions
        assert.match(ts, /import \{ ArkTemplate \} from 'ark-ng\/api';/);
        assert.match(ts, /import \{ ButtonModule \} from 'ark-ng\/button';/);
        assert.match(ts, /import \{ TableModule \} from 'ark-ng\/table';/);
        assert.match(ts, /import \{ ArkNG, provideArkNG, ARK_NG_CONFIG, ArkNGConfigType, defineArkTheme \} from 'ark-ng\/config';/);
        assert.match(ts, /import \{ ArkTheme \} from 'ark-ng\/config';/);
        assert.match(ts, /import \{ definePreset \} from 'ark-ng\/config';/);
        assert.match(ts, /provideArkNG\(\{\s*ripple: true,\s*inputVariant: 'filled',\s*theme: defineArkTheme\(\{\s*preset: ArkTheme,/s);
        assert.match(ts, /darkModeSelector: '\.ark-dark'/);
        assert.match(ts, /definePreset\(ArkTheme, \{\}\)/);
        assert.match(ts, /private config = inject\(ArkNG\);/);
        assert.match(ts, /@ContentChildren\(ArkTemplate\) templates!: QueryList<ArkTemplate>;/);
        assert.match(ts, /<p class="p-4 md:p-8">Inline paragraph<\/p>/);
        assert.match(ts, /<ark-button label="Inline" icon="pi pi-check" arkRipple \[arkTooltip\]="'Tip'" \/>/);
        assert.doesNotMatch(ts, /'primeng\/|providePrimeNG|PRIME_NG_CONFIG|PrimeNGConfigType|PrimeTemplate|@primeng\/themes/);

        // 4. Tailwind config assertions
        assert.match(tw, /require\('ark-ng\/tailwind'\)/);
        assert.match(tw, /\[class="ark-dark"\]/);
        assert.doesNotMatch(tw, /tailwindcss-primeui|p-dark/);
    } finally {
        fs.rmSync(tmpDir, { recursive: true, force: true });
    }
});

test('migrateContent converts preset-only Aura theme to theme: "default"', () => {
    const input = `import { providePrimeNG } from 'primeng/config';
import Aura from '@primeng/themes/aura';

export const appConfig = {
    providers: [
        providePrimeNG({
            ripple: true,
            theme: {
                preset: Aura
            }
        })
    ]
};
`;
    const migrated = migrateContent(input, 'app.config.ts');
    assert.match(migrated, /theme: 'default'/);
    assert.equal(migrateContent(migrated, 'app.config.ts'), migrated);
});

test('ark-ng-migrate CLI extracts inline theme from src/app/app.config.ts into src/theme.ts idempotently', () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ark-ng-migrate-theme-'));
    try {
        const appConfigPath = path.join(tmpDir, 'src', 'app', 'app.config.ts');
        fs.mkdirSync(path.dirname(appConfigPath), { recursive: true });
        fs.writeFileSync(
            appConfigPath,
            `import { ApplicationConfig } from '@angular/core';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeng/themes/aura';

export const appConfig: ApplicationConfig = {
    providers: [
        providePrimeNG({
            ripple: true,
            theme: {
                preset: Aura,
                options: {
                    darkModeSelector: '.p-dark'
                }
            }
        })
    ]
};
`,
            'utf8'
        );

        const output = execFileSync(process.execPath, [CLI_PATH, tmpDir], { encoding: 'utf8' });
        assert.match(output, /created:.*src\/theme\.ts/);

        const themePath = path.join(tmpDir, 'src', 'theme.ts');
        assert.ok(fs.existsSync(themePath), 'src/theme.ts should be created');

        const themeContent = fs.readFileSync(themePath, 'utf8');
        const configContent = fs.readFileSync(appConfigPath, 'utf8');

        assert.match(themeContent, /import \{ registerArkTheme \} from 'ark-ng\/theme';/);
        assert.match(themeContent, /export default registerArkTheme\(/);
        assert.match(themeContent, /darkModeSelector: '\.ark-dark'/);
        assert.match(configContent, /^import '\.\.\/theme';/);
        assert.match(configContent, /provideArkNG\(\{\s*ripple: true\s*\}\)/s);
        assert.doesNotMatch(configContent, /theme\s*:\s*\{/);

        // Second run must be 100% idempotent
        const secondOutput = execFileSync(process.execPath, [CLI_PATH, tmpDir], { encoding: 'utf8' });
        assert.match(secondOutput, /0 of 2 files updated/);
    } finally {
        fs.rmSync(tmpDir, { recursive: true, force: true });
    }
});

test('migrateContent is idempotent when run a second time', () => {
    const firstHtml = migrateContent(SAMPLE_HTML, 'a.html');
    const secondHtml = migrateContent(firstHtml, 'a.html');
    assert.equal(secondHtml, firstHtml);

    const firstTs = migrateContent(SAMPLE_TS, 'a.ts');
    const secondTs = migrateContent(firstTs, 'a.ts');
    assert.equal(secondTs, firstTs);

    const firstScss = migrateContent(SAMPLE_SCSS, 'a.scss');
    const secondScss = migrateContent(firstScss, 'a.scss');
    assert.equal(secondScss, firstScss);
});
