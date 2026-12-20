# ArkNG (`ark-ng`)

> [!IMPORTANT]
> **ArkNG (`ark-ng`) is a stability-first, opinionated UI component library for Angular 22 (`21 | 22` & TypeScript `6.0`), released under the MIT license.**
>
> Originally forked from [PrimeNG](https://github.com/primefaces/primeng) `v21.1.10` (commit [`e35af53`](https://github.com/primefaces/primeng/commit/e35af53afc675c9565b4aba07e6ec9f39bff7c5e), MIT) as its initial baseline, ArkNG **is not a continuation of PrimeNG** — it deliberately diverged into an independent library focused on predictable production stability, zero external `@primeuix/*` dependencies, and a single fixed visual design system customizable via `--ark-*` design tokens.

[![Live Showcase & Docs](https://img.shields.io/badge/Live%20Showcase%20%26%20Docs-emanuelcchagas.github.io%2Fark--ng-0ea5e9.svg)](https://emanuelcchagas.github.io/ark-ng/)
[![Zero @primeuix Dependencies](https://img.shields.io/badge/Dependencies-Zero%20%40primeuix%2F*-10b981.svg)](#packages)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)
[![Angular 22](https://img.shields.io/badge/Angular-21%20%7C%2022-dd0031.svg)](https://angular.dev)
[![TypeScript 6](https://img.shields.io/badge/TypeScript-6.0-3178c6.svg)](https://www.typescriptlang.org/)

> **[Explore the Live Interactive Showcase & Docs → https://emanuelcchagas.github.io/ark-ng/](https://emanuelcchagas.github.io/ark-ng/)**

---

## Why ArkNG Exists

Large Angular applications need a UI component library that stays **predictable and rock-solid** across upgrades instead of forcing teams to write wrappers, directives, and CSS workarounds around shifting theme layers and broken edge cases.

ArkNG started from the MIT-licensed PrimeNG `21.1.10` baseline and intentionally broke away from the multi-theme, upstream-tracking model:

- **One Fixed, Cohesive Visual System (No Switchable Themes)** — Switchable theme packs (`Lara`, `Material`, `Nora`, external `@primeuix/themes` presets) multiply CSS specificity conflicts and visual regressions across versions. ArkNG ships **one opinionated built-in visual design system** (`ark-ng/config`) configured cleanly in a dedicated `theme.ts` file (or via `theme: 'default'`) with compile-time safety — never cluttered inline `theme: { ... }` blocks inside `app.config.ts`.
- **Hardened Core Stability (Fixes at the Root, Not Wrappers)** — Long-standing edge-case bugs in modals, drawers, forms, virtual scroll, and data tables are fixed directly inside the core components:
  - **Table, TreeTable & Declarative DataGrid (`ark-ng/datagrid`):** `[resizableColumns]="true"` + `[reorderableColumns]="true"` work together without zeroing column widths or misaligning indices; `[columnSizing]="'auto-fit'"` sizes columns proportionally to real content while respecting fixed and user-dragged widths; `[fillViewport]="true"` and `[viewMenu]="true"` (anchored column visibility, auto-fit, clear filters & sort, reset default view) ship natively in `<ark-table>`; and `<ark-datagrid>` + `createArkColumns<TRow>()` provide 12 compile-time-typed column kinds with clean read-first inline editing. `[removableSort]="true"` restores original row order non-destructively (preserving inline edits); `selectionKeys` resyncs automatically on host rollback or `null`; radio selection follows WAI-ARIA by default; and hidden tables never pin `width: 0px !important`.
  - **Overlays (`Dialog`, `DynamicDialog`, `Drawer`):** dynamic `closable` / `closeOnEscape` / `dismissableMask` and `[canClose]` guard evaluated at the top z-index layer; popup-safe `Escape` (never closes a modal while an inner select/datepicker/menu/tooltip is open); automatic heading discovery for `aria-labelledby` (zero dangling IDs); reliable `onHide` on programmatic close; SSR-safe focus restoration.
  - **Form Controls & Accessibility:** automatic `NgControl` sync (`$required()`, `$invalid()`) across 15 controls without `NG0200`; automatic `<label>` discovery in `Select` / `MultiSelect` (zero `NG0100` in `FloatLabel`); `MultiSelect` `onToggleAll` preserving hidden filtered selections; `Editor` flushing detached `delayedCommand` and releasing `Tab` (`tabMovesFocus`); `DatePicker` `[inline]="true"` keyboard tab-stops; accessible `<button>` `toggleMask` in `Password`; and `Scroller` out-of-range shrink protection with zero-drift virtual lists.
- **Zero `@primeuix/*` External Dependencies** — `ark-ng` depends **only on `tslib` + Angular `peerDependencies`** (`@ark-ng/mcp` also has zero `@primeuix/*` dependencies). All styling, design-token, utility, and motion engines are internalized in pure TypeScript under MIT.
- **100% `ark-*` Namespace** — Every HTML element selector (`<ark-button>`, `<ark-table>`, `<ark-dialog>`), directive/input (`[arkButton]`, `[arkTooltip]`, `[arkTemplate]`, `ArkTemplate`), emitted CSS class (`.ark-button`, `.ark-datatable`), data attribute (`data-ark-*`, `data-arkc-*`), and CSS custom property (`--ark-primary-500`) uses the clean `ark-` prefix.
- **Built-In Tailwind CSS Plugin (`ark-ng/tailwind`)** — Official Tailwind CSS v3 & v4 plugin wired directly to `var(--ark-*)` tokens, replacing `tailwindcss-primeui`.
- **One-Command Migration CLI (`npx ark-ng-migrate`)** — Optional codemod for teams moving existing PrimeNG 21 apps (`<p-*>`, `[p*]`, `PrimeTemplate`, `.p-*`, `--p-*`, `primeng/*`, `tailwindcss-primeui`) onto ArkNG while strictly protecting Tailwind padding utilities (`p-4`, `px-6`, `md:p-8`) and HTML `<p>` tags.
- **Angular 21 & 22 Ready** — Built with Angular `22.3+`, `ng-packagr 22.3+`, and TypeScript `6.0`, with `"^21.0.0 || ^22.0.0"` peer dependencies.

---

## Packages

| Package | Directory | Description | License |
| :--- | :--- | :--- | :--- |
| **`ark-ng`** | [`packages/ark-ng`](./packages/ark-ng) | 80+ standalone Angular UI components (**264** FESM2022 secondary entrypoints & `.d.ts` bundles), built-in `ArkTheme` design system (`ark-ng/config`), built-in Tailwind plugin (`ark-ng/tailwind`), and `ark-ng-migrate` CLI. | `MIT` |
| **`@ark-ng/mcp`** | [`packages/mcp`](./packages/mcp) | Model Context Protocol (MCP) server (`ark-ng-mcp`) exposing `ark-*` component APIs, props, events, templates, and examples to AI coding assistants. | `MIT` |

---

## Installation & Setup

Install `ark-ng` (and optionally `primeicons` for icons) — no separate themes or Tailwind plugin packages needed:

```bash
pnpm add ark-ng primeicons
# or
npm install ark-ng primeicons
```

ArkNG enforces a **compile-time theme contract**: every project must either create a dedicated **`src/theme.ts`** file, pass a custom theme module created with `defineArkTheme(...)`, or explicitly opt into ArkNG's built-in style with `theme: 'default'`. Calling `provideArkNG()` or `provideArkNG({ ripple: true })` without a registered `theme.ts` file and without `theme: 'default'` **fails TypeScript compilation**.

### Option A — Dedicated `src/theme.ts` File (Recommended)

Define your design tokens in `src/theme.ts` via `registerArkTheme` from `'ark-ng/theme'`, then import `src/theme.ts` once before calling `provideArkNG()` — `provideArkNG` picks it up automatically with zero `theme:` boilerplate in `app.config.ts`:

```ts
// src/theme.ts
import { palette, registerArkTheme } from 'ark-ng/theme';

export default registerArkTheme({
    semantic: {
        primary: palette('#2563eb')
    },
    options: {
        prefix: 'ark',
        darkModeSelector: '.ark-dark'
    }
});
```

```ts
// src/app/app.config.ts
import '../theme';
import { ApplicationConfig } from '@angular/core';
import { provideArkNG } from 'ark-ng/config';

export const appConfig: ApplicationConfig = {
    providers: [
        provideArkNG({
            ripple: true
        })
    ]
};
```

### Option B — Custom Theme File Location via `theme` Argument

Store your theme in any file using `defineArkTheme` from `'ark-ng/config'` and pass it explicitly to `provideArkNG`:

```ts
// src/styles/company.theme.ts
import { defineArkTheme, palette } from 'ark-ng/config';

export const companyTheme = defineArkTheme({
    semantic: {
        primary: palette('#0f766e')
    },
    options: {
        darkModeSelector: '.ark-dark'
    }
});
```

```ts
// src/app/app.config.ts
import { ApplicationConfig } from '@angular/core';
import { provideArkNG } from 'ark-ng/config';
import { companyTheme } from '../styles/company.theme';

export const appConfig: ApplicationConfig = {
    providers: [
        provideArkNG({
            ripple: true,
            theme: companyTheme
        })
    ]
};
```

### Option C — Built-In Default Theme (`theme: 'default'`, No `theme.ts` Required)

Use ArkNG's default visual style (`ArkTheme` with `--ark-*` CSS custom properties) without creating a `theme.ts` file:

```ts
// src/app/app.config.ts
import { ApplicationConfig } from '@angular/core';
import { provideArkNG } from 'ark-ng/config';

export const appConfig: ApplicationConfig = {
    providers: [
        provideArkNG({
            ripple: true,
            theme: 'default'
        })
    ]
};
```

> [!NOTE]
> Calling `provideArkNG()`, `provideArkNG({ ripple: true })` (without `src/theme.ts` and without `theme: 'default'`), or passing a raw inline object literal `provideArkNG({ theme: { semantic: ... } })` **intentionally breaks compilation** (`tsc` / `ng build`). For unstyled mode, pass `provideArkNG({ theme: 'none', unstyled: true })`.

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

## Customizing Colors, CSS Variables & Design Tokens in `theme.ts`

Everything you need to customize colors, surfaces, component tokens, CSS variable prefixes, and dark mode is built directly into `ark-ng/theme` and `ark-ng/config`.

### 1. Declarative Overrides in `src/theme.ts`

Keep all `semantic`, `primitive`, `components`, `extend`, and `options` overrides cleanly isolated in `src/theme.ts` — ArkNG merges them onto its built-in `ArkTheme` automatically with `options.prefix` defaulting to `'ark'` (`--ark-primary-500`, `--ark-surface-0`, etc.):

```ts
// src/theme.ts
import { palette, registerArkTheme } from 'ark-ng/theme';

export default registerArkTheme({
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
        prefix: 'ark',                 // default CSS custom property prefix (e.g. --ark-primary-500)
        darkModeSelector: '.ark-dark', // or 'system' / false
        cssLayer: false                // or { name: 'arkng', order: 'theme, base, arkng' }
    }
});
```

> [!TIP]
> To disable built-in styling completely (unstyled mode), pass `provideArkNG({ theme: 'none', unstyled: true })`.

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
- **Copyright (c) 2026 Emanuel Chagas** — ArkNG stability-first Angular 22 architecture, core bug fixes, `ark-*` namespace, fixed built-in design system, Tailwind plugin, migration CLI, and Angular 22 / TypeScript 6.0 engineering.

ArkNG is an independent project—not a continuation of PrimeNG, and not affiliated with, endorsed by, or sponsored by PrimeTek Informatics. All upstream PrimeTek copyright notices are preserved verbatim in [`LICENSE`](./LICENSE) and [`LICENSE.md`](./LICENSE.md).
