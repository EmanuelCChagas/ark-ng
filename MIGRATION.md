# Migrating from PrimeNG 21 to ArkNG 22

ArkNG (`ark-ng` `22.x`) is an independent, 100% MIT-licensed fork of PrimeNG `21.1.10` ported to **Angular 22** (`22.3+`) and **TypeScript 6.0**. It replaces every `p-` / `[p*]` / `--p-` / `PrimeTemplate` prefix with the clean **`ark-` / `[ark*]` / `--ark-` / `ArkTemplate`** namespace, embeds a built-in design system (`ArkTheme`) in `ark-ng/config`, ships an official **`ark-ng/tailwind`** plugin, and includes the **`ark-ng-migrate`** CLI to automate upgrading existing projects safely.

---

## Automated Migration CLI (`npx ark-ng-migrate`)

`ark-ng` ships an official migration CLI that safely rewrites HTML templates, TypeScript files, CSS/SCSS stylesheets, and `tailwind.config.*` files — **while strictly protecting Tailwind CSS padding classes (`p-0`, `p-0.5`, `p-1`..`p-96`, `p-px`, `p-auto`, `p-[...]`, `-p-*`, `md:p-8`), HTML `<p>` / `</p>` tags, PrimeIcons (`pi pi-*`), and component-level `[inputStyle]` bindings**.

```bash
# 1. Preview every file that would be updated (no disk writes)
npx ark-ng-migrate ./src --dry-run

# 2. Apply the migration to your source directory
npx ark-ng-migrate ./src

# 3. Also migrate your Tailwind config if present
npx ark-ng-migrate ./tailwind.config.js
```

> [!TIP]
> `ark-ng-migrate` is idempotent — running it multiple times on an already-migrated directory produces zero additional diffs.

---

## Step 1 — Update Dependencies (`package.json`)

1. Remove `primeng`, `@primeng/themes`, `tailwindcss-primeui`, and any direct `@primeuix/themes` or `@primeuix/styled` entries (ArkNG bundles and re-exports its built-in design system from `ark-ng/config` and Tailwind plugin from `ark-ng/tailwind`).
2. Upgrade Angular packages to `^22.3.0` and TypeScript to `~6.0.0` (note: `ark-ng` also supports Angular 21 via `"^21.0.0 || ^22.0.0"` peer dependencies for incremental upgrades).
3. Install `ark-ng`. Keep `primeicons` as-is if your app uses `pi pi-*` icons.

```bash
# Remove PrimeNG packages
pnpm remove primeng @primeng/themes @primeuix/themes tailwindcss-primeui

# Install ArkNG (keep primeicons unchanged)
pnpm add ark-ng@^22.0.0
```

Example `package.json` diff:

```diff
   "dependencies": {
-    "@angular/animations": "^21.0.0",
-    "@angular/cdk": "^21.0.0",
-    "@angular/common": "^21.0.0",
-    "@angular/compiler": "^21.0.0",
-    "@angular/core": "^21.0.0",
-    "@angular/forms": "^21.0.0",
-    "@angular/platform-browser": "^21.0.0",
-    "@angular/router": "^21.0.0",
-    "@primeng/themes": "^21.0.0",
-    "primeng": "^21.1.10",
+    "@angular/animations": "^22.3.0",
+    "@angular/cdk": "^22.3.0",
+    "@angular/common": "^22.3.0",
+    "@angular/compiler": "^22.3.0",
+    "@angular/core": "^22.3.0",
+    "@angular/forms": "^22.3.0",
+    "@angular/platform-browser": "^22.3.0",
+    "@angular/router": "^22.3.0",
+    "ark-ng": "^22.0.0",
     "primeicons": "^7.0.0"
   },
   "devDependencies": {
-    "@angular/cli": "^21.0.0",
-    "@angular/compiler-cli": "^21.0.0",
-    "tailwindcss-primeui": "^0.6.1",
-    "typescript": "~5.9.0"
+    "@angular/cli": "^22.3.0",
+    "@angular/compiler-cli": "^22.3.0",
+    "typescript": "~6.0.0"
   }
```

---

## Step 2 — Complete Migration Mapping Tables (`PrimeNG 21` → `ArkNG 22`)

### 2.1 HTML Element Selectors (`<p-*>` → `<ark-*>`)

| PrimeNG 21 | ArkNG 22 | Notes |
| :--- | :--- | :--- |
| `<p-button>`, `<p-table>`, `<p-dialog>`, `<p-select>`, `<p-datepicker>`, `<p-toast>` | `<ark-button>`, `<ark-table>`, `<ark-dialog>`, `<ark-select>`, `<ark-datepicker>`, `<ark-toast>` | All component element tags switch from `p-*` to `ark-*`. |
| `<p-header>`, `<p-footer>` | `<ark-header>`, `<ark-footer>` | Shared header/footer content projection selectors. |
| `<p-accordion-panel>`, `<p-autoComplete>`, `<p-columnFilter>`, `<p-sortIcon>` | `<ark-accordion-panel>`, `<ark-autoComplete>`, `<ark-columnFilter>`, `<ark-sortIcon>` | All camelCase and kebab-case aliases keep their casing after `ark-`. |
| `<p>...</p>` | `<p>...</p>` | Standard HTML `<p>` paragraph tags are **never modified**. |

### 2.2 Directives, Inputs, Outputs & Templates (`[p*]` → `[ark*]`, `PrimeTemplate` → `ArkTemplate`)

| PrimeNG 21 | ArkNG 22 | Notes |
| :--- | :--- | :--- |
| `[pButton]`, `[pButtonLabel]`, `[pButtonIcon]` | `[arkButton]`, `[arkButtonLabel]`, `[arkButtonIcon]` | Directive selectors and PT/unstyled inputs (`pButtonPT` → `arkButtonPT`, etc.). |
| `[pTooltip]`, `[pRipple]`, `[pAutoFocus]`, `[pFocusTrap]`, `[pStyleClass]` | `[arkTooltip]`, `[arkRipple]`, `[arkAutoFocus]`, `[arkFocusTrap]`, `[arkStyleClass]` | All utility directives and their input aliases. |
| `[pInputText]`, `[pTextarea]`, `[pInputTextarea]`, `[pPassword]`, `[pInputMask]`, `[pKeyFilter]`, `pSize` | `[arkInputText]`, `[arkTextarea]`, `[arkInputTextarea]`, `[arkPassword]`, `[arkInputMask]`, `[arkKeyFilter]`, `arkSize` | Form directives and size/PT/unstyled bindings. |
| `[pSortableColumn]`, `[pSelectableRow]`, `[pEditableColumn]`, `[pEditableRow]`, `[pRowToggler]`, `[pFrozenColumn]`, `[pResizableColumn]`, `[pReorderableColumn]`, `[pContextMenuRow]` | `[arkSortableColumn]`, `[arkSelectableRow]`, `[arkEditableColumn]`, `[arkEditableRow]`, `[arkRowToggler]`, `[arkFrozenColumn]`, `[arkResizableColumn]`, `[arkReorderableColumn]`, `[arkContextMenuRow]` | All `Table` / `TreeTable` directives and `*Disabled` / `*Index` / `*Field` inputs. |
| `[pTemplate]` & `PrimeTemplate` (`'primeng/api'`) | `[arkTemplate]` & `ArkTemplate` (`'ark-ng/api'`) | Update `<ng-template arkTemplate="...">` and `@ContentChildren(ArkTemplate)`. |
| `[pMotion]`, `[pMotionName]`, `[pMotionOptions]`, `(pMotionOnAfterLeave)` | `[arkMotion]`, `[arkMotionName]`, `[arkMotionOptions]`, `(arkMotionOnAfterLeave)` | All motion inputs/outputs; default motion name is `'ark'`. |
| `[pBadge]`, `[pBind]`, `[pClass]`, `[pAnimateOnScroll]`, `[pDraggable]`, `[pDroppable]` | `[arkBadge]`, `[arkBind]`, `[arkClass]`, `[arkAnimateOnScroll]`, `[arkDraggable]`, `[arkDroppable]` | Pass-through, badge, drag-drop, and scroll-animation directives. |

### 2.3 CSS Classes (`.p-*` → `.ark-*`, with Tailwind `p-4` Safety)

| PrimeNG 21 | ArkNG 22 | Notes |
| :--- | :--- | :--- |
| `.p-button`, `.p-button-sm`, `.p-datatable`, `.p-datatable-sm`, `.p-dialog`, `.p-component` | `.ark-button`, `.ark-button-sm`, `.ark-datatable`, `.ark-datatable-sm`, `.ark-dialog`, `.ark-component` | All emitted ArkNG component & utility classes use `.ark-*`. |
| `.p-disabled`, `.p-invalid`, `.p-filled`, `.p-focus`, `.p-highlight`, `.p-hidden-accessible`, `.p-overflow-hidden`, `.p-dark` | `.ark-disabled`, `.ark-invalid`, `.ark-filled`, `.ark-focus`, `.ark-highlight`, `.ark-hidden-accessible`, `.ark-overflow-hidden`, `.ark-dark` | State, accessibility, and dark-mode classes. |
| `p-4`, `pt-2`, `px-6`, `md:p-8`, `-p-2`, `p-0.5`, `p-px`, `p-auto`, `p-[12px]` | **Unchanged** | `ark-ng-migrate` strictly preserves all Tailwind CSS padding utilities. |
| `pi pi-check`, `pi pi-search` | **Unchanged** | PrimeIcons classes remain `pi pi-*`. |

### 2.4 CSS Custom Properties & Data Attributes (`--p-*` → `--ark-*`)

| PrimeNG 21 | ArkNG 22 | Notes |
| :--- | :--- | :--- |
| `--p-primary-500`, `--p-surface-0`, `--p-content-border-color`, `--p-button-*` | `--ark-primary-500`, `--ark-surface-0`, `--ark-content-border-color`, `--ark-button-*` | `options.prefix` defaults to `'ark'` in `provideArkNG()`. |
| `data-p`, `data-p-icon`, `data-p-active`, `data-p-selected`, `data-p-disabled` | `data-ark`, `data-ark-icon`, `data-ark-active`, `data-ark-selected`, `data-ark-disabled` | Component state and icon data attributes (`data-placeholder` is never touched). |
| `data-pc-name`, `data-pc-section`, `data-pc-extend` | `data-arkc-name`, `data-arkc-section`, `data-arkc-extend` | Pass-through component section metadata attributes. |
| `data-primeng-style-id` | `data-arkng-style-id` | Injected `<style>` element identifier attribute. |

### 2.5 TypeScript Imports & Configuration Symbols

| PrimeNG 21 | ArkNG 22 | Notes |
| :--- | :--- | :--- |
| `'primeng/<entrypoint>'` | `'ark-ng/<entrypoint>'` | All secondary entrypoints (`button`, `table`, `api`, `config`, `types/*`, etc.) map 1:1. |
| `providePrimeNG` (`'primeng/config'`) | `provideArkNG` (`'ark-ng/config'`) | Root Angular provider function. |
| `PrimeNG` service (`'primeng/config'`) | `ArkNG` service (`'ark-ng/config'`) | Injectable root configuration service (`inject(ArkNG)`). |
| `PRIME_NG_CONFIG` (`'primeng/config'`) | `ARK_NG_CONFIG` (`'ark-ng/config'`) | Angular `InjectionToken<ArkNGConfigType>`. |
| `PrimeNGConfigType` (`'primeng/config'`) | `ArkNGConfigType` (`'ark-ng/config'`) | Configuration object type accepted by `provideArkNG()`. |
| `Aura` from `'@primeng/themes/aura'` or `'@primeuix/themes/aura'` | `src/theme.ts` (`registerArkTheme` from `'ark-ng/theme'`) or `theme: 'default'` | Inline raw `theme: { ... }` objects in `provideArkNG` are disallowed at compile time; define overrides in `theme.ts` or pass `theme: 'default'` / `defineArkTheme(...)`. |
| `definePreset`, `updatePreset`, `updatePrimaryPalette`, `updateSurfacePalette`, `usePreset`, `palette`, `$dt`, `$t` | Import directly from `'ark-ng/config'` | Re-exported from `'ark-ng/config'` — no separate theme package needed. |
| Global `providePrimeNG({ inputStyle: 'filled' })` | `provideArkNG({ inputVariant: 'filled' })` | Component-level `[inputStyle]` CSS object inputs are unaffected. |
| `@primeng/mcp` (`primeng-mcp`) | `@ark-ng/mcp` (`ark-ng-mcp`) | Update MCP client/editor configuration if using the AI docs MCP server. |

### 2.6 Tailwind CSS Plugin

| PrimeNG 21 | ArkNG 22 | Notes |
| :--- | :--- | :--- |
| `tailwindcss-primeui` | `'ark-ng/tailwind'` (`arkTailwindPlugin` / `createArkTailwindPlugin`) | Built directly into `ark-ng`; wires all theme colors and utilities to `var(--ark-*)`. |
| `darkMode: ['selector', '[class="p-dark"]']` | `darkMode: ['selector', '[class="ark-dark"]']` (or `'.ark-dark'`) | Matches ArkNG's `ark-dark` class convention. |

---

## Step 3 — Before & After Examples

### 3.1 `app.config.ts`

**Before (PrimeNG 21):**

```ts
import { ApplicationConfig } from '@angular/core';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeng/themes/aura';

export const appConfig: ApplicationConfig = {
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
```

**After (ArkNG 22):**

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
            ripple: true,
            inputVariant: 'filled'
        })
    ]
};
```

> [!NOTE]
> Projects without a `theme.ts` file can opt into the built-in style with `provideArkNG({ ripple: true, theme: 'default' })`, or pass a custom theme file created with `defineArkTheme(...)` via `provideArkNG({ theme: customTheme })`. Omitting both fails compilation.

### 3.2 Component Template & Styles

**Before (PrimeNG 21):**

```html
<p class="p-4 md:p-8 text-muted-color">Products</p>

<p-table styleClass="p-datatable-sm p-datatable-striped" [value]="products">
    <ng-template pTemplate="header">
        <tr>
            <th pSortableColumn="code">Code <p-sortIcon field="code" /></th>
        </tr>
    </ng-template>
    <ng-template pTemplate="body" let-product>
        <tr>
            <td>
                <p-button label="Save" icon="pi pi-check" pRipple [pTooltip]="'Save'" />
            </td>
        </tr>
    </ng-template>
</p-table>
```

**After (ArkNG 22):**

```html
<p class="p-4 md:p-8 text-muted-color">Products</p>

<ark-table styleClass="ark-datatable-sm ark-datatable-striped" [value]="products">
    <ng-template arkTemplate="header">
        <tr>
            <th arkSortableColumn="code">Code <ark-sortIcon field="code" /></th>
        </tr>
    </ng-template>
    <ng-template arkTemplate="body" let-product>
        <tr>
            <td>
                <ark-button label="Save" icon="pi pi-check" arkRipple [arkTooltip]="'Save'" />
            </td>
        </tr>
    </ng-template>
</ark-table>
```

```scss
// Before
.my-card {
    color: var(--p-primary-500);
}
:host ::ng-deep .p-datatable .p-button-sm {
    padding: 0.5rem;
}

// After
.my-card {
    color: var(--ark-primary-500);
}
:host ::ng-deep .ark-datatable .ark-button-sm {
    padding: 0.5rem;
}
```

### 3.3 `tailwind.config.js`

**Before (PrimeNG 21):**

```js
import PrimeUI from 'tailwindcss-primeui';

export default {
    darkMode: ['selector', '[class="p-dark"]'],
    content: ['./src/**/*.{html,ts}'],
    plugins: [PrimeUI]
};
```

**After (ArkNG 22):**

```js
import arkTailwindPlugin from 'ark-ng/tailwind';

export default {
    darkMode: ['selector', '[class="ark-dark"]'],
    content: ['./src/**/*.{html,ts}'],
    plugins: [arkTailwindPlugin]
};
```

---

## Step 4 — Verify Your Migration

After running `npx ark-ng-migrate ./src`:

1. Run your TypeScript check and Angular build (`ng build` / `tsc --noEmit`) to catch any custom wrappers or dynamic CSS selectors.
2. Verify any custom `theme.options.prefix` overrides match your Tailwind plugin (`createArkTailwindPlugin({ prefix })`) if you changed the prefix from the default `'ark'`.
3. Update any global `config.inputStyle` calls (e.g., `inject(ArkNG).inputVariant.set('filled')`).
