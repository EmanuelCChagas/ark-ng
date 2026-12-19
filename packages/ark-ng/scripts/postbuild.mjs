import fs from 'fs-extra';
import path from 'path';
import { resolvePath } from '../../../scripts/build-helper.mjs';

const { __dirname, __workspace, OUTPUT_DIR } = resolvePath(import.meta.url);

fs.copySync(path.resolve(__dirname, '../README.md'), `${OUTPUT_DIR}/README.md`);
fs.copySync(path.resolve(__workspace, './LICENSE'), `${OUTPUT_DIR}/LICENSE`);
fs.copySync(path.resolve(__workspace, './LICENSE.md'), `${OUTPUT_DIR}/LICENSE.md`);

const srcBin = path.resolve(__dirname, '../bin/ark-ng-migrate.mjs');
const destBin = path.resolve(OUTPUT_DIR, 'bin/ark-ng-migrate.mjs');
fs.ensureDirSync(path.dirname(destBin));
fs.copySync(srcBin, destBin);
fs.chmodSync(destBin, 0o755);

const distPkgPath = path.resolve(OUTPUT_DIR, 'package.json');
if (fs.existsSync(distPkgPath)) {
    const distPkg = fs.readJsonSync(distPkgPath);
    distPkg.bin = {
        ...(distPkg.bin || {}),
        'ark-ng-migrate': './bin/ark-ng-migrate.mjs'
    };
    fs.writeJsonSync(distPkgPath, distPkg, { spaces: 2 });
}

// ng-packagr's generated flat barrel (`export * from './public_api'`) drops default exports by ESM spec.
// Preserve the default export on `ark-ng/tailwind` so both `import arkTailwindPlugin from 'ark-ng/tailwind'`
// and Tailwind v4 `@plugin "ark-ng/tailwind"` work out of the box alongside named imports.
const tailwindMjsPath = path.resolve(OUTPUT_DIR, 'fesm2022/ark-ng-tailwind.mjs');
if (fs.existsSync(tailwindMjsPath)) {
    const mjs = fs.readFileSync(tailwindMjsPath, 'utf8');
    if (!/\bas default\b|\bexport default\b/.test(mjs)) {
        const patched = mjs.replace(/export\s*\{([^}]+)\};/, 'export {$1, arkTailwindPlugin as default };');
        fs.writeFileSync(tailwindMjsPath, patched, 'utf8');
    }
}

const tailwindDtsPath = path.resolve(OUTPUT_DIR, 'types/ark-ng-tailwind.d.ts');
if (fs.existsSync(tailwindDtsPath)) {
    const dts = fs.readFileSync(tailwindDtsPath, 'utf8');
    if (!/\bexport default\b/.test(dts)) {
        fs.writeFileSync(tailwindDtsPath, `${dts.trimEnd()}\nexport default arkTailwindPlugin;\n`, 'utf8');
    }
}

// Preserve default export and `declare module 'ark-ng/config'` augmentation on `ark-ng/theme`.
const themeMjsPath = path.resolve(OUTPUT_DIR, 'fesm2022/ark-ng-theme.mjs');
if (fs.existsSync(themeMjsPath)) {
    const mjs = fs.readFileSync(themeMjsPath, 'utf8');
    if (!/\bas default\b|\bexport default\b/.test(mjs)) {
        const patched = mjs.replace(/export\s*\{([^}]+)\};/, 'export {$1, registerArkTheme as default };');
        fs.writeFileSync(themeMjsPath, patched, 'utf8');
    }
}

const themeDtsPath = path.resolve(OUTPUT_DIR, 'types/ark-ng-theme.d.ts');
if (fs.existsSync(themeDtsPath)) {
    let dts = fs.readFileSync(themeDtsPath, 'utf8');
    if (!/\bexport default\b/.test(dts)) {
        dts = `${dts.trimEnd()}\nexport default registerArkTheme;\n`;
    }
    if (!/declare\s+module\s+['"]ark-ng\/config['"]/.test(dts)) {
        dts = `${dts.trimEnd()}\n\ndeclare module 'ark-ng/config' {\n    interface ArkThemeRegister {\n        registered: true;\n    }\n}\n`;
    }
    fs.writeFileSync(themeDtsPath, dts, 'utf8');
}
