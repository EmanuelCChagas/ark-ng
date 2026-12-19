# ArkNG (`ark-ng`)

> [!IMPORTANT]
> **ArkNG (`ark-ng`) is an independent, 100% MIT-licensed fork of [PrimeNG](https://github.com/primefaces/primeng) `v21.1.10` (commit [`e35af53`](https://github.com/primefaces/primeng/commit/e35af53afc675c9565b4aba07e6ec9f39bff7c5e), the final MIT-licensed Community release by PrimeTek Informatics before PrimeNG v22 transitioned to the commercial PrimeUI license), ported and maintained for Angular 22 (`22.3+` & TypeScript `6.0`).**

[![Live Showcase & Docs](https://img.shields.io/badge/Live%20Showcase%20%26%20Docs-emanuelcchagas.github.io%2Fark--ng-0ea5e9.svg)](https://emanuelcchagas.github.io/ark-ng/)
[![Zero @primeuix Dependencies](https://img.shields.io/badge/Dependencies-Zero%20%40primeuix%2F*-10b981.svg)](#packages)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)
[![Angular 22](https://img.shields.io/badge/Angular-21%20%7C%2022-dd0031.svg)](https://angular.dev)
[![TypeScript 6](https://img.shields.io/badge/TypeScript-6.0-3178c6.svg)](https://www.typescriptlang.org/)

> **[Explore the Live Interactive Showcase & Docs → https://emanuelcchagas.github.io/ark-ng/](https://emanuelcchagas.github.io/ark-ng/)**

---

## Why ArkNG Exists

Starting with v22, upstream PrimeNG moved away from the MIT license to the commercial PrimeUI license. Organizations and open-source teams upgrading Angular applications to **Angular 22** and **TypeScript 6.0** need a clean, permissive, independent continuation of the last MIT-licensed Community release (`21.1.10`) without commercial licensing constraints.

**ArkNG delivers a clean, self-contained identity and developer experience:**
- **Pure MIT Licensing** — Strictly forked from Community tag `21.1.10` (zero `-lts` or post-relicense upstream code).
- **Zero `@primeuix/*` External Dependencies** — `ark-ng` depends **only on `tslib` + Angular `peerDependencies`** (`@ark-ng/mcp` also has zero `@primeuix/*` dependencies). All styling, design-token, utility, and motion engines are internalized in pure TypeScript under MIT.
- **100% `ark-*` Namespace** — Every HTML element selector (`<ark-button>`, `<ark-table>`, `<ark-dialog>`), directive/input (`[arkButton]`, `[arkTooltip]`, `[arkTemplate]`, `ArkTemplate`), emitted CSS class (`.ark-button`, `.ark-datatable`), data attribute (`data-ark-*`, `data-arkc-*`), and CSS custom property (`--ark-primary-500`) uses the clean `ark-` prefix.
- **Single Built-In Design System (`ArkTheme`)** — Ships with a cohesive Aura-based visual design system and full design-token engine embedded directly inside `ark-ng/config`, emitting `--ark-*` CSS variables out of the box with zero extra theme packages.
- **Built-In Tailwind CSS Plugin (`ark-ng/tailwind`)** — Official Tailwind CSS v3 & v4 plugin wired directly to `var(--ark-*)` tokens, replacing `tailwindcss-primeui`.
- **One-Command Migration CLI (`npx ark-ng-migrate`)** — Automated codemod that migrates PrimeNG 21 apps (`<p-*>`, `[p*]`, `PrimeTemplate`, `.p-*`, `--p-*`, `primeng/*`, `tailwindcss-primeui`) with strict protection for Tailwind padding utilities (`p-4`, `px-6`, `md:p-8`) and HTML `<p>` tags.
- **Angular 21 & 22 Support** — Built with Angular `22.3+`, `ng-packagr 22.3+`, and TypeScript `6.0`, with `"^21.0.0 || ^22.0.0"` peer dependencies for smooth incremental upgrades.

---

## Packages

| Package | Directory | Description | License |
| :--- | :--- | :--- | :--- |
| **`ark-ng`** | [`packages/ark-ng`](./packages/ark-ng) | 80+ standalone Angular UI components (**264** FESM2022 secondary entrypoints & `.d.ts` bundles), built-in `ArkTheme` design system (`ark-ng/config`), built-in Tailwind plugin (`ark-ng/tailwind`), and `ark-ng-migrate` CLI. | `MIT` |
| **`@ark-ng/mcp`** | [`packages/mcp`](./packages/mcp) | Model Context Protocol (MCP) server (`ark-ng-mcp`) exposing `ark-*` component APIs, props, events, templates, and examples to AI coding assistants. | `MIT` |

---

## Installation & Zero-Config Setup

Install `ark-ng` (and optionally `primeicons` for icons) — no separate themes or Tailwind plugin packages needed:

```bash
pnpm add ark-ng primeicons
# or
npm install ark-ng primeicons
```

Register `provideArkNG()` in your `app.config.ts` — ArkNG's built-in visual style (`ArkTheme`) and `--ark-*` CSS custom properties are applied automatically with zero configuration:

```ts
import { ApplicationConfig } from '@angular/core';
import { provideArkNG } from 'ark-ng/config';

export const appConfig: ApplicationConfig = {
    providers: [
        provideArkNG()
    ]
};
```

Use any component or directive in your standalone Angular components:

```ts
import { Component } from '@angular/core';
import { ButtonModule } from 'ark-ng/button';
import { TooltipModule } from 'ark-ng/tooltip';

@Component({
    selector: 'app-example',
    standalone: true,
    imports: [ButtonModule, TooltipModule],
    template: `
        <ark-button label="Save" icon="pi pi-check" [arkTooltip]="'Save changes'" />
    `
})
export class ExampleComponent {}
```

Custom templates use `arkTemplate` (and `ArkTemplate` from `'ark-ng/api'`):

```html
<ark-table [value]="products">
    <ng-template arkTemplate="header">
        <tr>
            <th arkSortableColumn="code">Code</th>
        </tr>
    </ng-template>
</ark-table>
```

---

## Built-In Tailwind CSS Integration (`ark-ng/tailwind`)

ArkNG ships its own Tailwind CSS plugin directly at `ark-ng/tailwind`, wiring semantic colors (`bg-primary`, `text-surface-500`, `text-muted-color`, `border-surface`, `bg-emphasis`, `bg-highlight`, `rounded-border`) and enter/leave animation utilities to `var(--ark-*)`:

```js
// tailwind.config.js (Tailwind v3)
import arkTailwindPlugin from 'ark-ng/tailwind';

export default {
    darkMode: ['selector', '.ark-dark'],
    content: ['./src/**/*.{html,ts}'],
    plugins: [arkTailwindPlugin]
};
```

Need a custom CSS variable prefix? Use the factory export:

```js
import { createArkTailwindPlugin } from 'ark-ng/tailwind';

export default {
    plugins: [createArkTailwindPlugin({ prefix: 'my-app' })]
};
```

---

## Customizing Colors, CSS Variables & Design Tokens in `app.config.ts`

Everything you need to customize colors, surfaces, component tokens, CSS variable prefixes, and dark mode is built directly into `ark-ng/config`.

### 1. Declarative Overrides in `provideArkNG`

Pass `semantic`, `primitive`, `components`, `extend`, and `options` directly under `theme` in `app.config.ts` — ArkNG merges them onto its built-in `ArkTheme` automatically with `options.prefix` defaulting to `'ark'` (`--ark-primary-500`, `--ark-surface-0`, etc.):

```ts
import { ApplicationConfig } from '@angular/core';
import { palette, provideArkNG } from 'ark-ng/config';

export const appConfig: ApplicationConfig = {
    providers: [
        provideArkNG({
            ripple: true,
            theme: {
                semantic: {
                    // Generate a full 50–950 scale from any brand hex color (or reference '{indigo.50}'..'{indigo.950}')
                    primary: palette('#2563eb'),
                    colorScheme: {
                        light: {
                            surface: {
                                0: '#ffffff',
                                50: '{slate.50}',
                                100: '{slate.100}',
                                200: '{slate.200}',
                                300: '{slate.300}',
                                400: '{slate.400}',
                                500: '{slate.500}',
                                600: '{slate.600}',
                                700: '{slate.700}',
                                800: '{slate.800}',
                                900: '{slate.900}',
                                950: '{slate.950}'
                            }
                        },
                        dark: {
                            surface: {
                                0: '#ffffff',
                                50: '{zinc.50}',
                                100: '{zinc.100}',
                                200: '{zinc.200}',
                                300: '{zinc.300}',
                                400: '{zinc.400}',
                                500: '{zinc.500}',
                                600: '{zinc.600}',
                                700: '{zinc.700}',
                                800: '{zinc.800}',
                                900: '{zinc.900}',
                                950: '{zinc.950}'
                            }
                        }
                    }
                },
                components: {
                    button: {
                        root: {
                            borderRadius: '0.75rem'
                        }
                    }
                },
                options: {
                    prefix: 'ark',              // default CSS custom property prefix (e.g. --ark-primary-500)
                    darkModeSelector: '.ark-dark', // or 'system' / false
                    cssLayer: false             // or { name: 'arkng', order: 'theme, base, arkng' }
                }
            }
        })
    ]
};
```

> [!TIP]
> To disable built-in styling completely (unstyled mode), pass `provideArkNG({ theme: 'none' })` or `provideArkNG({ theme: false })`.

### 2. Runtime Dynamic Theme Updates

Switch palettes or patch design tokens dynamically at runtime using helpers imported directly from `'ark-ng/config'`:

```ts
import { palette, updatePreset, updatePrimaryPalette, updateSurfacePalette } from 'ark-ng/config';

// Change primary color palette at runtime
updatePrimaryPalette(palette('#0f766e'));

// Switch surface palette (light & dark or scoped to { light: ..., dark: ... })
updateSurfacePalette({
    0: '#ffffff',
    50: '{slate.50}',
    // ...
    950: '{slate.950}'
});

// Merge arbitrary semantic or component token overrides at runtime
updatePreset({
    components: {
        button: {
            root: { borderRadius: '9999px' }
        }
    }
});
```

All built-in styling and design-token primitives (`definePreset`, `updatePreset`, `updatePrimaryPalette`, `updateSurfacePalette`, `usePreset`, `palette`, `$dt`, `$t`) along with `ArkTheme` and `DEFAULT_ARK_THEME_OPTIONS` are internalized in pure TypeScript and exported directly from `'ark-ng/config'` — with zero `@primeuix/*` dependencies.

---

## Migrating from PrimeNG 21

Run the built-in migration CLI included with `ark-ng`:

```bash
# Preview changes without modifying files
npx ark-ng-migrate ./src --dry-run

# Apply migration across your source directory and Tailwind config
npx ark-ng-migrate ./src
npx ark-ng-migrate ./tailwind.config.js
```

See the complete **[PrimeNG 21 → ArkNG 22 Migration Guide (`MIGRATION.md`)](./MIGRATION.md)** for the full HTML, directive, CSS class, CSS variable, TypeScript, and Tailwind migration tables and before/after examples.

---

## Building from Source & Verification

Requires **Node.js 22+** and **pnpm 10+**:

```bash
# Install workspace dependencies (Angular 22.3+ & TypeScript 6.0)
pnpm install

# Build both distributable packages and the static GitHub Pages showcase
pnpm run build:lib      # packages/ark-ng/dist (264+ FESM2022 + .d.ts entrypoints, ark-ng/tailwind, bin/ark-ng-migrate.mjs)
pnpm run build:mcp      # packages/mcp/dist    (ark-ng-mcp CLI & MCP server)
pnpm run build:gh-pages # apps/showcase/dist/showcase/browser (static Angular 22 SPA for /ark-ng/)

# Run the ark-ng-migrate CLI test suite
node packages/ark-ng/scripts/test-migrator.mjs
```

---

## License & Attribution

ArkNG is released under the **[MIT License](./LICENSE)**.

- **Copyright (c) 2016–2026 PrimeTek Informatics** — Original PrimeNG Community (`v21.1.10`, commit `e35af53`) authors and copyright holders.
- **Copyright (c) 2026 Emanuel Chagas** — ArkNG independent fork, `ark-*` namespace rebranding, built-in design system, Tailwind plugin, migration CLI, and Angular 22 / TypeScript 6.0 port.

ArkNG is an independent community project and is not affiliated with, endorsed by, or sponsored by PrimeTek Informatics. All upstream PrimeTek copyright notices are preserved verbatim in [`LICENSE`](./LICENSE) and [`LICENSE.md`](./LICENSE.md).
