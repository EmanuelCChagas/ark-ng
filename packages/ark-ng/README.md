# ArkNG (`ark-ng`)

[![Live Showcase & Docs](https://img.shields.io/badge/Live%20Showcase%20%26%20Docs-emanuelcchagas.github.io%2Fark--ng-0ea5e9.svg)](https://emanuelcchagas.github.io/ark-ng/)
[![Zero @primeuix Dependencies](https://img.shields.io/badge/Dependencies-Zero%20%40primeuix%2F*-10b981.svg)](#highlights)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

> **[Live Interactive Showcase & Docs → https://emanuelcchagas.github.io/ark-ng/](https://emanuelcchagas.github.io/ark-ng/)**

> [!IMPORTANT]
> **ArkNG (`ark-ng`) is an independent, 100% MIT-licensed fork of [PrimeNG](https://github.com/primefaces/primeng) `v21.1.10` (commit `e35af53`, the final MIT-licensed Community release by PrimeTek Informatics before PrimeNG v22 transitioned to the commercial PrimeUI license), ported and maintained for Angular 22 (`22.3+` & TypeScript `6.0`).**

## Highlights

- **Pure MIT License** — Forked strictly from Community `21.1.10` with zero commercial or `-lts` code.
- **Zero `@primeuix/*` External Dependencies** — Depends **only on `tslib` + Angular `peerDependencies`**. All styling, design-token, utility, and motion engines are internalized in pure TypeScript under MIT.
- **100% `ark-*` Namespace** — Clean `<ark-*>` element selectors, `[ark*]` directives/inputs, `ArkTemplate`, `.ark-*` CSS classes, `data-ark-*` attributes, and `--ark-*` CSS custom properties.
- **Built-In Token-Customizable Design System (`ark-ng/theme`)** — Ships with `ArkTheme` (Aura-based design tokens) and compile-time-checked `theme.ts` registration (`registerArkTheme`, `defineArkTheme`, `palette`, `updatePreset`, `updatePrimaryPalette`, `updateSurfacePalette`, `$dt`, `$t`) — no separate themes package required.
- **Built-In Tailwind CSS Plugin (`ark-ng/tailwind`)** — Wires Tailwind utilities and colors (`primary`, `surface-*`, `border-surface`, `text-muted-color`, enter/leave animations) directly to `var(--ark-*)`.
- **Automated Migration CLI (`npx ark-ng-migrate`)** — Safely migrates PrimeNG 21 projects to ArkNG 22 with strict protection for Tailwind `p-4` padding classes and HTML `<p>` tags.
- **80+ Standalone UI Components + Declarative `ark-ng/datagrid`** — Full suite of tables (with native `columnSizing="auto-fit"`, `[fillViewport]`, and `[viewMenu]`), strongly-typed `<ark-datagrid>` (`createArkColumns<TRow>()` with 12 column kinds and clean read-first editing), forms, overlays, menus, panels, trees, charts, and accessibility-ready primitives.
- **Angular 21 & 22 Support** — Compiled with Angular `22.3+` and TypeScript `6.0`, with `"^21.0.0 || ^22.0.0"` peer dependencies.

## Quick Start

```bash
npm install ark-ng primeicons
# or
pnpm add ark-ng primeicons
```

Register your project's `src/theme.ts` file (or opt into the built-in style with `theme: 'default'`). Omitting both fails TypeScript compilation:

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
    providers: [provideArkNG({ ripple: true })]
};
```

Or use ArkNG's built-in default style without a `theme.ts` file (`provideArkNG({ theme: 'default' })`), or pass a custom theme from any path using `defineArkTheme(...)` from `'ark-ng/config'`.

Use components and directives in your templates:

```html
<ark-button label="Save" icon="pi pi-check" [arkTooltip]="'Save changes'" />
```

## Tailwind CSS Setup (`ark-ng/tailwind`)

```js
// tailwind.config.js
import arkTailwindPlugin from 'ark-ng/tailwind';

export default {
    darkMode: ['selector', '.ark-dark'],
    content: ['./src/**/*.{html,ts}'],
    plugins: [arkTailwindPlugin]
};
```

## Customizing Colors, CSS Variables & Design Tokens (`theme.ts` or Custom Path)

Override primary brand colors, light/dark surface palettes, component tokens, CSS variable prefix, and dark mode inside `src/theme.ts` (picked up automatically by `provideArkNG()`) or export a theme from a custom file via `defineArkTheme` and pass `provideArkNG({ theme: customTheme })`:

```ts
// src/styles/company.theme.ts
import { defineArkTheme, palette } from 'ark-ng/config';

export const companyTheme = defineArkTheme({
    semantic: {
        primary: palette('#2563eb')
    },
    components: {
        button: {
            root: { borderRadius: '0.75rem' }
        }
    },
    options: {
        prefix: 'ark',
        darkModeSelector: '.ark-dark'
    }
});

// src/app/app.config.ts
import { ApplicationConfig } from '@angular/core';
import { provideArkNG } from 'ark-ng/config';
import { companyTheme } from '../styles/company.theme';

export const appConfig: ApplicationConfig = {
    providers: [
        provideArkNG({
            theme: companyTheme
        })
    ]
};
```

Update palettes dynamically at runtime from `'ark-ng/config'`:

```ts
import { palette, updatePreset, updatePrimaryPalette, updateSurfacePalette } from 'ark-ng/config';

updatePrimaryPalette(palette('#0f766e'));
updateSurfacePalette({ 0: '#ffffff', 50: '{slate.50}', 950: '{slate.950}' });
updatePreset({ components: { button: { root: { borderRadius: '9999px' } } } });
```

## Migrating from PrimeNG 21

```bash
npx ark-ng-migrate ./src --dry-run
npx ark-ng-migrate ./src
```

See the **[PrimeNG 21 → ArkNG 22 Migration Guide](https://github.com/EmanuelCChagas/ark-ng/blob/main/MIGRATION.md)** and the [monorepo README](https://github.com/EmanuelCChagas/ark-ng#readme) for complete mapping tables, `app.config.ts` examples, and the MCP server (`@ark-ng/mcp`).

## License & Attribution

MIT License — Copyright (c) 2016–2026 PrimeTek Informatics; Copyright (c) 2026 Emanuel Chagas (ArkNG fork & Angular 22 port). See [`LICENSE`](./LICENSE).
