import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, '../dist');
const WORKSPACE_NODE_MODULES = path.resolve(__dirname, '../../../node_modules');

function compileProject(files, { strict = true } = {}) {
    assert.ok(fs.existsSync(path.join(DIST_DIR, 'package.json')), `Expected built ark-ng dist at ${DIST_DIR}. Run pnpm run build:lib first.`);

    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ark-ng-theme-contract-'));
    try {
        const nodeModulesDir = path.join(tmpDir, 'node_modules');
        fs.mkdirSync(nodeModulesDir, { recursive: true });
        fs.symlinkSync(DIST_DIR, path.join(nodeModulesDir, 'ark-ng'), 'dir');

        // Link @angular and rxjs peer types from the monorepo node_modules so ark-ng .d.ts resolves cleanly
        for (const dep of ['@angular', 'rxjs']) {
            const target = path.join(WORKSPACE_NODE_MODULES, dep);
            if (fs.existsSync(target)) {
                fs.symlinkSync(target, path.join(nodeModulesDir, dep), 'dir');
            }
        }

        const rootNames = [];
        for (const [relPath, content] of Object.entries(files)) {
            const absPath = path.join(tmpDir, relPath);
            fs.mkdirSync(path.dirname(absPath), { recursive: true });
            fs.writeFileSync(absPath, content, 'utf8');
            if (relPath === 'src/main.ts') {
                rootNames.push(absPath);
            }
        }

        const options = {
            target: ts.ScriptTarget.ES2022,
            module: ts.ModuleKind.ES2022,
            moduleResolution: ts.ModuleResolutionKind.Bundler,
            strict,
            strictNullChecks: strict,
            skipLibCheck: true,
            noEmit: true,
            types: []
        };

        const program = ts.createProgram(rootNames, options);
        return ts.getPreEmitDiagnostics(program).map((d) => ({
            code: d.code,
            message: ts.flattenDiagnosticMessageText(d.messageText, '\n')
        }));
    } finally {
        fs.rmSync(tmpDir, { recursive: true, force: true });
    }
}

for (const strict of [true, false]) {
    const label = strict ? 'strict: true' : 'strict: false';

    test(`[${label}] 1. fails compilation when no theme.ts exists and provideArkNG() has 0 args`, () => {
        const diags = compileProject(
            {
                'src/main.ts': `import { provideArkNG } from 'ark-ng/config';\nexport const p = provideArkNG();\n`
            },
            { strict }
        );
        assert.ok(
            diags.some((d) => d.code === 2554 || d.code === 2555),
            `Expected TS2554/TS2555, got: ${JSON.stringify(diags)}`
        );
    });

    test(`[${label}] 2. fails compilation when no theme.ts exists and provideArkNG({ ripple: true }) omits theme`, () => {
        const diags = compileProject(
            {
                'src/main.ts': `import { provideArkNG } from 'ark-ng/config';\nexport const p = provideArkNG({ ripple: true });\n`
            },
            { strict }
        );
        assert.ok(
            diags.some((d) => d.code === 2345),
            `Expected TS2345, got: ${JSON.stringify(diags)}`
        );
    });

    test(`[${label}] 3. fails compilation when passing raw inline theme object literal`, () => {
        const diags = compileProject(
            {
                'src/main.ts': `import { provideArkNG } from 'ark-ng/config';\nexport const p = provideArkNG({ ripple: true, theme: { semantic: {} } });\n`
            },
            { strict }
        );
        assert.ok(
            diags.some((d) => d.code === 2353 || d.code === 2322),
            `Expected TS2353/TS2322, got: ${JSON.stringify(diags)}`
        );
    });

    test(`[${label}] 4. compiles cleanly without theme.ts when theme: 'default' is passed`, () => {
        const diags = compileProject(
            {
                'src/main.ts': `import { provideArkNG } from 'ark-ng/config';\nexport const p = provideArkNG({ ripple: true, theme: 'default' });\n`
            },
            { strict }
        );
        assert.deepEqual(diags, []);
    });

    test(`[${label}] 5. compiles cleanly without theme.ts when a custom theme file using defineArkTheme is passed`, () => {
        const diags = compileProject(
            {
                'src/styles/custom-theme.ts': `import { defineArkTheme, palette } from 'ark-ng/config';\nexport const customTheme = defineArkTheme({ semantic: { primary: palette('#0f766e') } });\n`,
                'src/main.ts': `import { provideArkNG } from 'ark-ng/config';\nimport { customTheme } from './styles/custom-theme';\nexport const p = provideArkNG({ ripple: true, theme: customTheme });\n`
            },
            { strict }
        );
        assert.deepEqual(diags, []);
    });

    test(`[${label}] 6. compiles cleanly with src/theme.ts (registerArkTheme from ark-ng/theme) and provideArkNG() / provideArkNG({ ripple: true })`, () => {
        const diags = compileProject(
            {
                'src/theme.ts': `import { registerArkTheme, palette } from 'ark-ng/theme';\nexport default registerArkTheme({ semantic: { primary: palette('#2563eb') } });\n`,
                'src/main.ts': `import './theme';\nimport { provideArkNG } from 'ark-ng/config';\nexport const p1 = provideArkNG({ ripple: true });\nexport const p2 = provideArkNG();\n`
            },
            { strict }
        );
        assert.deepEqual(diags, []);
    });

    test(`[${label}] 7. fails compilation when importing ./theme that does not exist on disk`, () => {
        const diags = compileProject(
            {
                'src/main.ts': `import './theme';\nimport { provideArkNG } from 'ark-ng/config';\nexport const p = provideArkNG({ ripple: true });\n`
            },
            { strict }
        );
        assert.ok(
            diags.some((d) => d.code === 2307 || d.code === 2882),
            `Expected TS2307/TS2882, got: ${JSON.stringify(diags)}`
        );
    });
}
