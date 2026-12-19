#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SKIP_DIRS = new Set(['node_modules', '.git', '.angular', 'dist', 'coverage', '.nx', '.turbo']);

const SUPPORTED_EXTENSIONS = new Set(['.html', '.ts', '.mts', '.cts', '.css', '.scss', '.sass', '.less']);
const TAILWIND_CONFIG_RE = /^tailwind\.config\.(?:js|cjs|mjs|ts)$/i;

/**
 * Complete exact dictionary of PrimeNG -> ArkNG directives, inputs, outputs, and template bindings.
 */
export const DIRECTIVE_AND_INPUT_MAP = Object.freeze({
    pAnimateOnScroll: 'arkAnimateOnScroll',
    pAutoFocus: 'arkAutoFocus',
    pBadge: 'arkBadge',
    pBadgePT: 'arkBadgePT',
    pBadgeUnstyled: 'arkBadgeUnstyled',
    pBind: 'arkBind',
    pButton: 'arkButton',
    pButtonIcon: 'arkButtonIcon',
    pButtonIconPT: 'arkButtonIconPT',
    pButtonLabel: 'arkButtonLabel',
    pButtonLabelPT: 'arkButtonLabelPT',
    pButtonLabelUnstyled: 'arkButtonLabelUnstyled',
    pButtonPT: 'arkButtonPT',
    pButtonUnstyled: 'arkButtonUnstyled',
    pCancelEditableRow: 'arkCancelEditableRow',
    pCascadeSelectSub: 'arkCascadeSelectSub',
    pClass: 'arkClass',
    pContextMenuRow: 'arkContextMenuRow',
    pContextMenuRowDisabled: 'arkContextMenuRowDisabled',
    pContextMenuRowIndex: 'arkContextMenuRowIndex',
    pDraggable: 'arkDraggable',
    pDraggableDisabled: 'arkDraggableDisabled',
    pDroppable: 'arkDroppable',
    pDroppableDisabled: 'arkDroppableDisabled',
    pDynamicDialogContent: 'arkDynamicDialogContent',
    pEditableColumn: 'arkEditableColumn',
    pEditableColumnDisabled: 'arkEditableColumnDisabled',
    pEditableColumnField: 'arkEditableColumnField',
    pEditableColumnRowIndex: 'arkEditableColumnRowIndex',
    pEditableRow: 'arkEditableRow',
    pEditableRowDisabled: 'arkEditableRowDisabled',
    pFileContent: 'arkFileContent',
    pFluid: 'arkFluid',
    pFocusCellSelector: 'arkFocusCellSelector',
    pFocusTrap: 'arkFocusTrap',
    pFocusTrapDisabled: 'arkFocusTrapDisabled',
    pFrozenColumn: 'arkFrozenColumn',
    pGalleriaContent: 'arkGalleriaContent',
    pGalleriaItem: 'arkGalleriaItem',
    pGalleriaItemSlot: 'arkGalleriaItemSlot',
    pGalleriaThumbnails: 'arkGalleriaThumbnails',
    pInitEditableRow: 'arkInitEditableRow',
    pInplaceContent: 'arkInplaceContent',
    pInplaceDisplay: 'arkInplaceDisplay',
    pInputMask: 'arkInputMask',
    pInputMaskPT: 'arkInputMaskPT',
    pInputMaskUnstyled: 'arkInputMaskUnstyled',
    pInputText: 'arkInputText',
    pInputTextarea: 'arkInputTextarea',
    pInputTextPT: 'arkInputTextPT',
    pInputTextUnstyled: 'arkInputTextUnstyled',
    pKeyFilter: 'arkKeyFilter',
    pMegaMenuSub: 'arkMegaMenuSub',
    pMenubarSub: 'arkMenubarSub',
    pMenuItemContent: 'arkMenuItemContent',
    pMotion: 'arkMotion',
    pMotionAppear: 'arkMotionAppear',
    pMotionDisabled: 'arkMotionDisabled',
    pMotionDuration: 'arkMotionDuration',
    pMotionEnter: 'arkMotionEnter',
    pMotionEnterActiveClass: 'arkMotionEnterActiveClass',
    pMotionEnterFromClass: 'arkMotionEnterFromClass',
    pMotionEnterToClass: 'arkMotionEnterToClass',
    pMotionHideStrategy: 'arkMotionHideStrategy',
    pMotionLeave: 'arkMotionLeave',
    pMotionLeaveActiveClass: 'arkMotionLeaveActiveClass',
    pMotionLeaveFromClass: 'arkMotionLeaveFromClass',
    pMotionLeaveToClass: 'arkMotionLeaveToClass',
    pMotionName: 'arkMotionName',
    pMotionOnAfterEnter: 'arkMotionOnAfterEnter',
    pMotionOnAfterLeave: 'arkMotionOnAfterLeave',
    pMotionOnBeforeEnter: 'arkMotionOnBeforeEnter',
    pMotionOnBeforeLeave: 'arkMotionOnBeforeLeave',
    pMotionOnEnter: 'arkMotionOnEnter',
    pMotionOnEnterCancelled: 'arkMotionOnEnterCancelled',
    pMotionOnLeave: 'arkMotionOnLeave',
    pMotionOnLeaveCancelled: 'arkMotionOnLeaveCancelled',
    pMotionOptions: 'arkMotionOptions',
    pMotionSafe: 'arkMotionSafe',
    pMotionType: 'arkMotionType',
    pMultiSelectItem: 'arkMultiSelectItem',
    pOrganizationChartNode: 'arkOrganizationChartNode',
    pPanelMenuList: 'arkPanelMenuList',
    pPanelMenuSub: 'arkPanelMenuSub',
    pPassword: 'arkPassword',
    pPasswordPT: 'arkPasswordPT',
    pPasswordUnstyled: 'arkPasswordUnstyled',
    pReorderableColumn: 'arkReorderableColumn',
    pReorderableColumnDisabled: 'arkReorderableColumnDisabled',
    pReorderableRow: 'arkReorderableRow',
    pReorderableRowDisabled: 'arkReorderableRowDisabled',
    pReorderableRowHandle: 'arkReorderableRowHandle',
    pResizableColumn: 'arkResizableColumn',
    pResizableColumnDisabled: 'arkResizableColumnDisabled',
    pRipple: 'arkRipple',
    pRowGroupHeader: 'arkRowGroupHeader',
    pRowToggler: 'arkRowToggler',
    pRowTogglerDisabled: 'arkRowTogglerDisabled',
    pSaveEditableRow: 'arkSaveEditableRow',
    pSelectableRow: 'arkSelectableRow',
    pSelectableRowDblClick: 'arkSelectableRowDblClick',
    pSelectableRowDisabled: 'arkSelectableRowDisabled',
    pSelectableRowIndex: 'arkSelectableRowIndex',
    pSize: 'arkSize',
    pSortableColumn: 'arkSortableColumn',
    pSortableColumnDisabled: 'arkSortableColumnDisabled',
    pStyleClass: 'arkStyleClass',
    pTableBody: 'arkTableBody',
    pTableBodyTemplate: 'arkTableBodyTemplate',
    pTemplate: 'arkTemplate',
    pTextarea: 'arkTextarea',
    pTextareaPT: 'arkTextareaPT',
    pTextareaUnstyled: 'arkTextareaUnstyled',
    pTooltip: 'arkTooltip',
    pTooltipPT: 'arkTooltipPT',
    pTooltipUnstyled: 'arkTooltipUnstyled',
    pTreeTableBody: 'arkTreeTableBody',
    pTreeTableBodyTemplate: 'arkTreeTableBodyTemplate',
    pValidateOnly: 'arkValidateOnly'
});

const DIRECTIVE_REGEX = new RegExp(
    `\\b(${Object.keys(DIRECTIVE_AND_INPUT_MAP)
        .sort((a, b) => b.length - a.length)
        .join('|')})\\b`,
    'g'
);

/**
 * Exact verified set of PrimeNG CSS class prefixes (matches exact token OR `<prefix>-*`).
 * Deliberately excludes Tailwind CSS padding tokens (`p-0`..`p-96`, `p-0.5`, `p-px`, `p-auto`, `p-[...]`).
 */
export const PRIMENG_CLASS_PREFIXES = [
    'p-accordion',
    'p-accordioncontent',
    'p-accordionheader',
    'p-accordionpanel',
    'p-anchored-overlay',
    'p-animate-anchored-overlay',
    'p-animate-collapsible',
    'p-animate-dialog',
    'p-animate-drawer',
    'p-animate-galleria',
    'p-animate-image',
    'p-animate-message',
    'p-animate-overlay-mask',
    'p-animate-toast',
    'p-animateonscroll',
    'p-auto-complete',
    'p-autocomplete',
    'p-avatar',
    'p-avatargroup',
    'p-badge',
    'p-bind',
    'p-block-ui',
    'p-blockui',
    'p-both-scroll',
    'p-breadcrumb',
    'p-button',
    'p-buttongroup',
    'p-calendar',
    'p-card',
    'p-carousel',
    'p-cascade-select',
    'p-cascadeselect',
    'p-cell-editor',
    'p-celleditor',
    'p-chart',
    'p-check-box',
    'p-checkbox',
    'p-chip',
    'p-chips',
    'p-col',
    'p-collapsible',
    'p-color-picker',
    'p-colorpicker',
    'p-column',
    'p-columnfilter',
    'p-columnfilterformelement',
    'p-component',
    'p-confirm-dialog',
    'p-confirm-popup',
    'p-confirmdialog',
    'p-confirmpopup',
    'p-connected-overlay',
    'p-context-menu',
    'p-contextmenu',
    'p-contextmenusub',
    'p-dark',
    'p-data-view',
    'p-datatable',
    'p-dataview',
    'p-date-picker',
    'p-datepicker',
    'p-dialog',
    'p-disabled',
    'p-divider',
    'p-dock',
    'p-draggable',
    'p-drawer',
    'p-dropdown',
    'p-dynamic-dialog',
    'p-dynamicdialog',
    'p-editable-column',
    'p-editor',
    'p-element',
    'p-emptylabel',
    'p-error',
    'p-field',
    'p-fieldset',
    'p-fileupload',
    'p-filled',
    'p-float-label',
    'p-floatlabel',
    'p-fluid',
    'p-focus',
    'p-footer',
    'p-formgrid',
    'p-frozen-column',
    'p-galleria',
    'p-grid',
    'p-header',
    'p-hidden-accessible',
    'p-hidden-focusable',
    'p-hidden-space',
    'p-highlight',
    'p-horizontal-scroll',
    'p-icon',
    'p-iconfield',
    'p-ifta-label',
    'p-iftalabel',
    'p-image',
    'p-imagecompare',
    'p-ink',
    'p-inline-message',
    'p-inlinemessage',
    'p-inplace',
    'p-inplacecontent',
    'p-inplacedisplay',
    'p-input-icon',
    'p-inputchips',
    'p-inputfield',
    'p-inputgroup',
    'p-inputgroupaddon',
    'p-inputicon',
    'p-inputmask',
    'p-inputnumber',
    'p-inputotp',
    'p-inputswitch',
    'p-inputtext',
    'p-inputwrapper',
    'p-invalid',
    'p-items-hidden',
    'p-knob',
    'p-link',
    'p-list-box',
    'p-listbox',
    'p-mega-menu',
    'p-megamenu',
    'p-megamenusub',
    'p-menu',
    'p-menubar',
    'p-menubarsub',
    'p-menuitem',
    'p-message',
    'p-meter-group',
    'p-metergroup',
    'p-metergrouplabel',
    'p-modal',
    'p-motion',
    'p-multi-select',
    'p-multiselect',
    'p-order-list',
    'p-orderlist',
    'p-organization-chart',
    'p-organizationchart',
    'p-overflow-hidden',
    'p-overlay',
    'p-overlay-badge',
    'p-overlay-mask',
    'p-overlaybadge',
    'p-overlaypanel',
    'p-paginator',
    'p-panel',
    'p-panel-menu',
    'p-panelmenu',
    'p-password',
    'p-pick-list',
    'p-picklist',
    'p-placeholder',
    'p-popover',
    'p-progress-bar',
    'p-progress-spinner',
    'p-progressbar',
    'p-progressspinner',
    'p-radio-button',
    'p-radiobutton',
    'p-rating',
    'p-readonly',
    'p-reorderable-column',
    'p-reset',
    'p-resizable-column',
    'p-ripple',
    'p-row-editor',
    'p-row-toggler',
    'p-rowgroup',
    'p-scroll-panel',
    'p-scroll-top',
    'p-scrollbar',
    'p-scroller',
    'p-scrollpanel',
    'p-scrolltop',
    'p-select',
    'p-select-button',
    'p-selectable-row',
    'p-selectbutton',
    'p-selectitem',
    'p-sidebar',
    'p-skeleton',
    'p-slider',
    'p-sort-icon',
    'p-sortable-column',
    'p-sorticon',
    'p-speed-dial',
    'p-speeddial',
    'p-split-button',
    'p-splitbutton',
    'p-splitter',
    'p-splitterpanel',
    'p-sr-only',
    'p-step',
    'p-stepitem',
    'p-steplist',
    'p-steppanel',
    'p-steppanels',
    'p-stepper',
    'p-steps',
    'p-tab',
    'p-table',
    'p-tablecheckbox',
    'p-tableheadercheckbox',
    'p-tableradiobutton',
    'p-tablist',
    'p-tabmenu',
    'p-tabpanel',
    'p-tabpanels',
    'p-tabs',
    'p-tabview',
    'p-tag',
    'p-terminal',
    'p-textarea',
    'p-tiered-menu',
    'p-tieredmenu',
    'p-tieredmenusub',
    'p-timeline',
    'p-toast',
    'p-toastitem',
    'p-toggle-button',
    'p-toggle-switch',
    'p-toggleable-content',
    'p-togglebutton',
    'p-toggleswitch',
    'p-toolbar',
    'p-tooltip',
    'p-tree',
    'p-tree-select',
    'p-tree-table',
    'p-treenode',
    'p-treeselect',
    'p-treetable',
    'p-treetablecelleditor',
    'p-treetablecheckbox',
    'p-treetableheadercheckbox',
    'p-treetablesorticon',
    'p-treetabletoggler',
    'p-unselectable-text',
    'p-variant',
    'p-virtual-scroller',
    'p-virtualscroller'
];

/**
 * Legacy PrimeFlex utility prefixes that REQUIRE a trailing hyphen + value (so `p-px` alone is NEVER matched!).
 */
const PRIMEFLEX_HYPHEN_PREFIXES = ['p-d-', 'p-jc-', 'p-ai-', 'p-m-', 'p-mt-', 'p-mb-', 'p-ml-', 'p-mr-', 'p-mx-', 'p-my-', 'p-p-', 'p-pt-', 'p-pb-', 'p-pl-', 'p-pr-', 'p-px-', 'p-py-', 'p-text-'];

/**
 * Explicit Tailwind CSS padding utility guard:
 * Matches `p-0`, `p-0.5`, `p-1`..`p-96`, `p-px`, `p-auto`, `p-[...]`, `-p-*`.
 */
const TAILWIND_PADDING_RE = /^-?p-(?:auto|px|\d+(?:\.\d+)?|\[[^\]]+\])$/i;

const PRIMENG_CLASS_PREFIX_SET = new Set(PRIMENG_CLASS_PREFIXES);
const SORTED_CLASS_PREFIXES = [...PRIMENG_CLASS_PREFIXES].sort((a, b) => b.length - a.length);

export function isPrimeNGClassToken(token) {
    if (!token || !token.startsWith('p-')) return false;
    if (TAILWIND_PADDING_RE.test(token)) return false;

    const lower = token.toLowerCase();

    if (PRIMENG_CLASS_PREFIX_SET.has(lower)) return true;

    for (const prefix of PRIMEFLEX_HYPHEN_PREFIXES) {
        if (lower.startsWith(prefix) && lower.length > prefix.length) {
            return true;
        }
    }

    for (const prefix of SORTED_CLASS_PREFIXES) {
        if (lower.startsWith(`${prefix}-`)) {
            return true;
        }
    }

    return false;
}

function findBalancedClose(content, openIndex, openChar, closeChar) {
    let idx = openIndex + 1;
    let depth = 1;
    let inSingle = false;
    let inDouble = false;
    let inTemplate = false;
    let escaped = false;

    while (idx < content.length && depth > 0) {
        const ch = content[idx];
        if (escaped) {
            escaped = false;
        } else if (ch === '\\') {
            escaped = true;
        } else if (inSingle) {
            if (ch === "'") inSingle = false;
        } else if (inDouble) {
            if (ch === '"') inDouble = false;
        } else if (inTemplate) {
            if (ch === '`') inTemplate = false;
        } else if (ch === "'") {
            inSingle = true;
        } else if (ch === '"') {
            inDouble = true;
        } else if (ch === '`') {
            inTemplate = true;
        } else if (ch === openChar) {
            depth++;
        } else if (ch === closeChar) {
            depth--;
            if (depth === 0) return idx;
        }
        idx++;
    }

    return -1;
}

function stripRedundantArkThemePreset(objectLiteral) {
    const inner = objectLiteral.slice(1, -1);
    const cleaned = inner
        .replace(/(^|[,{\s])preset\s*:\s*ArkTheme\s*,?/g, '$1')
        .replace(/,\s*$/, '')
        .trim();
    if (!cleaned) {
        return null;
    }
    return `{\n    ${cleaned.replace(/\n/g, '\n')}\n}`;
}

function ensureConfigImport(content, symbolName) {
    const configImportRe = /(import\s*\{)([^}]*)(\}\s*from\s*['"]ark-ng\/config['"]\s*;?)/;
    const existing = content.match(configImportRe);
    if (existing) {
        if (new RegExp(`\\b${symbolName}\\b`).test(existing[2])) {
            return content;
        }
        const trimmed = existing[2].trim();
        const nextList = trimmed ? ` ${trimmed}, ${symbolName} ` : ` ${symbolName} `;
        return content.replace(configImportRe, `$1${nextList}$3`);
    }
    return `import { ${symbolName} } from 'ark-ng/config';\n${content}`;
}

/**
 * Replaces `inputStyle:` -> `inputVariant:` and migrates raw inline `theme: { ... }`
 * objects inside `provideArkNG({ ... })` calls so migrated code conforms to ArkNG's
 * compile-time theme contract (`theme.ts`, `defineArkTheme(...)`, or `theme: 'default'`).
 */
function migrateProvideConfigCalls(content, { extractInlineTheme = false } = {}) {
    const callRe = /\bprovideArkNG\s*\(/g;
    let result = '';
    let lastIndex = 0;
    let match;
    let needsDefineArkTheme = false;
    let extractedThemeObject = null;

    while ((match = callRe.exec(content)) !== null) {
        const start = match.index;
        const openParen = callRe.lastIndex - 1;
        const closeParen = findBalancedClose(content, openParen, '(', ')');
        if (closeParen === -1) break;
        const end = closeParen + 1;

        let segment = content.slice(start, end).replace(/\binputStyle(\s*:)/g, 'inputVariant$1');

        const themePropMatch = /\btheme\s*:\s*\{/.exec(segment);
        if (themePropMatch) {
            const propStart = themePropMatch.index;
            const braceStart = propStart + themePropMatch[0].length - 1;
            const braceEnd = findBalancedClose(segment, braceStart, '{', '}');

            if (braceEnd !== -1) {
                const rawThemeObj = segment.slice(braceStart, braceEnd + 1);
                const innerOnly = rawThemeObj
                    .slice(1, -1)
                    .replace(/(^|[,{\s])preset\s*:\s*ArkTheme\s*,?/g, '$1')
                    .trim();

                if (!innerOnly) {
                    segment = `${segment.slice(0, propStart)}theme: 'default'${segment.slice(braceEnd + 1)}`;
                } else if (extractInlineTheme && !extractedThemeObject) {
                    extractedThemeObject = stripRedundantArkThemePreset(rawThemeObj);
                    // Remove the `theme: { ... }` property and any trailing/leading comma cleanly
                    let removeStart = propStart;
                    let removeEnd = braceEnd + 1;
                    while (removeEnd < segment.length && /[ \t]/.test(segment[removeEnd])) removeEnd++;
                    if (segment[removeEnd] === ',') {
                        removeEnd++;
                    } else {
                        // Trim preceding comma if this was the last property
                        let prev = removeStart - 1;
                        while (prev >= 0 && /\s/.test(segment[prev])) prev--;
                        if (prev >= 0 && segment[prev] === ',') {
                            removeStart = prev;
                        }
                    }
                    // Trim line whitespace left behind by removed property
                    const beforeProp = segment.slice(0, removeStart).replace(/[ \t]*$/, '');
                    const afterProp = segment.slice(removeEnd).replace(/^[ \t]*\r?\n/, '');
                    segment = `${beforeProp}${afterProp}`;
                } else {
                    needsDefineArkTheme = true;
                    segment = `${segment.slice(0, braceStart)}defineArkTheme(${rawThemeObj})${segment.slice(braceEnd + 1)}`;
                }
            }
        }

        result += content.slice(lastIndex, start) + segment;
        lastIndex = end;
        callRe.lastIndex = end;
    }

    result += content.slice(lastIndex);
    if (needsDefineArkTheme) {
        result = ensureConfigImport(result, 'defineArkTheme');
    }

    return { content: result, extractedThemeObject };
}

/**
 * Migrates the contents of a single file (`.html`, `.ts`, `.scss`, `.css`, `tailwind.config.*`, etc.)
 * from PrimeNG 21 to ArkNG 22 (`ark-*`, `[ark*]`, `.ark-*`, `--ark-*`, `ArkTemplate`, `ark-ng/*`, `ark-ng/tailwind`).
 */
export function migrateContent(content, filePath = '', options = {}) {
    const baseName = path.basename(filePath);
    const ext = path.extname(filePath).toLowerCase();
    const isTailwindConfig = TAILWIND_CONFIG_RE.test(baseName);
    const isTs = ext === '.ts' || ext === '.mts' || ext === '.cts';
    const isHtml = ext === '.html';
    const isStyle = ext === '.css' || ext === '.scss' || ext === '.sass' || ext === '.less';

    let next = content;
    let extractedThemeObject = null;

    // 1. TypeScript & Tailwind config imports/symbols
    if (isTs || isTailwindConfig || !filePath) {
        // primeng/* -> ark-ng/*
        next = next.replace(/(['"])primeng(\/[^'"]*)?\1/g, '$1ark-ng$2$1');

        // tailwindcss-primeui -> ark-ng/tailwind
        next = next.replace(/(['"])tailwindcss-primeui\1/g, '$1ark-ng/tailwind$1');

        // @primeng/themes/aura or @primeuix/themes/aura default import -> ArkTheme from 'ark-ng/config'
        let migratedAuraPreset = false;
        next = next.replace(/import\s+([A-Za-z_$][A-Za-z0-9_$]*)\s+from\s+(['"])@(?:primeng|primeuix)\/themes\/aura\2\s*;?/g, (_m, ident, quote) => {
            if (ident === 'Aura') {
                migratedAuraPreset = true;
                return `import { ArkTheme } from ${quote}ark-ng/config${quote};`;
            }
            return `import { ArkTheme as ${ident} } from ${quote}ark-ng/config${quote};`;
        });

        // Other @primeng/themes* or @primeuix/themes* imports -> 'ark-ng/config'
        next = next.replace(/(['"])@(?:primeng|primeuix)\/themes(?:\/[^'"]*)?\1/g, '$1ark-ng/config$1');

        if (migratedAuraPreset) {
            next = next.replace(/\bAura\b/g, 'ArkTheme');
        }

        // Core config symbols
        next = next.replace(/\bprovidePrimeNG\b/g, 'provideArkNG');
        next = next.replace(/\bPRIME_NG_CONFIG\b/g, 'ARK_NG_CONFIG');
        next = next.replace(/\bPrimeNGConfigType\b/g, 'ArkNGConfigType');
        next = next.replace(/\bPrimeTemplate\b/g, 'ArkTemplate');

        // PrimeNG service symbol (when imported from ark-ng/config or used in DI)
        if (/import\s*\{[^}]*\bPrimeNG\b[^}]*\}\s*from\s*['"]ark-ng\/config['"]/.test(next) || /\binject\s*\(\s*PrimeNG\s*\)/.test(next)) {
            next = next.replace(/\bPrimeNG\b/g, 'ArkNG');
        }

        // provideArkNG({ inputStyle: ..., theme: { ... } })
        const migratedConfig = migrateProvideConfigCalls(next, { extractInlineTheme: Boolean(options.extractInlineTheme) });
        next = migratedConfig.content;
        extractedThemeObject = migratedConfig.extractedThemeObject;
    }

    // 2. HTML element tags (<p-button>, </p-button>, <p-autoComplete>, etc.)
    // Strictly requires `p-` followed by a letter, NEVER matches `<p>`, `</p>`, or `<p class="...">`.
    if (isHtml || isTs || !filePath) {
        next = next.replace(/(<\/?)p-([a-zA-Z][a-zA-Z0-9-]*)/g, '$1ark-$2');
    }

    // 3. Angular directives, inputs, outputs, and template bindings (`pButton`, `[pTooltip]`, `pTemplate`, etc.)
    if (isHtml || isTs || !filePath) {
        next = next.replace(DIRECTIVE_REGEX, (match) => DIRECTIVE_AND_INPUT_MAP[match] ?? match);
    }

    // 4. CSS custom properties (--p-* -> --ark-*)
    next = next.replace(/--p-([a-zA-Z][a-zA-Z0-9-]*)/g, '--ark-$1');

    // 5. Data attributes (data-p-*, data-pc-*, data-primeng-style-id, and exact data-p attribute)
    next = next.replace(/data-primeng-style-id/g, 'data-arkng-style-id');
    next = next.replace(/data-pc-([a-zA-Z0-9_-]+)/g, 'data-arkc-$1');
    next = next.replace(/data-p-([a-zA-Z0-9_-]+)/g, 'data-ark-$1');
    next = next.replace(/(\[attr\.|\[)data-p(?=[=\]~|^$*\s])/g, '$1data-ark');

    // 6. PrimeNG CSS classes (p-* -> ark-*) WITH STRICT TAILWIND PROTECTION
    // Never matches negative Tailwind utilities (`-p-4`), Tailwind padding (`p-0`..`p-96`, `p-0.5`, `p-px`, `p-auto`, `p-[...]`),
    // responsive/state Tailwind padding (`md:p-8`, `hover:p-2`), or PrimeIcons (`pi pi-*`).
    if (isHtml || isTs || isStyle || isTailwindConfig || !filePath) {
        next = next.replace(/(?<![a-zA-Z0-9_-])(p-[a-zA-Z][a-zA-Z0-9_-]*)/g, (match) => {
            if (isPrimeNGClassToken(match)) {
                return `ark-${match.slice(2)}`;
            }
            return match;
        });
    }

    if (options.returnMetadata) {
        return { content: next, extractedThemeObject };
    }

    return next;
}

function isSupportedFile(filePath) {
    const base = path.basename(filePath);
    if (TAILWIND_CONFIG_RE.test(base)) return true;
    return SUPPORTED_EXTENSIONS.has(path.extname(base).toLowerCase());
}

function collectFiles(targetPath, files = []) {
    const stat = fs.statSync(targetPath);
    if (stat.isFile()) {
        if (isSupportedFile(targetPath)) files.push(targetPath);
        return files;
    }

    for (const entry of fs.readdirSync(targetPath, { withFileTypes: true })) {
        const full = path.join(targetPath, entry.name);
        if (entry.isDirectory()) {
            if (!SKIP_DIRS.has(entry.name)) {
                collectFiles(full, files);
            }
        } else if (entry.isFile() && isSupportedFile(full)) {
            files.push(full);
        }
    }
    return files;
}

export function migrateDirectory(targetDir, { dryRun = false, quiet = false } = {}) {
    const resolvedTarget = path.resolve(targetDir);
    if (!fs.existsSync(resolvedTarget)) {
        throw new Error(`Target path does not exist: ${resolvedTarget}`);
    }

    const files = collectFiles(resolvedTarget);
    const changedFiles = [];
    const createdFiles = [];

    for (const file of files) {
        const before = fs.readFileSync(file, 'utf8');
        const base = path.basename(file);
        const isAppConfig = base === 'app.config.ts' || base === 'main.ts';
        const fileDir = path.dirname(file);
        const themeTargetDir = path.basename(fileDir) === 'app' ? path.dirname(fileDir) : fileDir;
        const themeFilePath = path.join(themeTargetDir, 'theme.ts');
        const shouldExtractTheme = isAppConfig && !fs.existsSync(themeFilePath) && !createdFiles.includes(themeFilePath);

        const migrated = migrateContent(before, file, {
            extractInlineTheme: shouldExtractTheme,
            returnMetadata: true
        });
        let after = migrated.content;

        if (migrated.extractedThemeObject) {
            const importPath = themeTargetDir === fileDir ? './theme' : '../theme';
            if (!new RegExp(`import\\s+['"]${importPath.replace('.', '\\.')}['"]`).test(after)) {
                after = `import '${importPath}';\n${after}`;
            }

            const rawThemeSource = `import { registerArkTheme } from 'ark-ng/theme';\n\nexport default registerArkTheme(${migrated.extractedThemeObject});\n`;
            const themeSource = migrateContent(rawThemeSource, themeFilePath);
            if (!dryRun) {
                fs.writeFileSync(themeFilePath, themeSource, 'utf8');
            }
            createdFiles.push(themeFilePath);
            if (!quiet) {
                const relTheme = path.relative(process.cwd(), themeFilePath) || themeFilePath;
                console.log(`${dryRun ? '[dry-run] ' : ''}created: ${relTheme}`);
            }
        }

        if (after !== before) {
            if (!dryRun) {
                fs.writeFileSync(file, after, 'utf8');
            }
            changedFiles.push(file);
            if (!quiet) {
                const rel = path.relative(process.cwd(), file) || file;
                console.log(`${dryRun ? '[dry-run] ' : ''}updated: ${rel}`);
            }
        }
    }

    return {
        scanned: files.length,
        changed: changedFiles.length,
        changedFiles,
        createdFiles
    };
}

function printHelp() {
    console.log(`ark-ng-migrate — Migrate PrimeNG 21 projects to ArkNG 22 (ark-*)

Usage:
  ark-ng-migrate <target-dir-or-file> [--dry-run] [--quiet]

Options:
  --dry-run   Preview modified files without writing changes to disk
  --quiet     Suppress per-file output
  -h, --help  Show this help message

Examples:
  npx ark-ng-migrate ./src --dry-run
  npx ark-ng-migrate ./src
  npx ark-ng-migrate ./tailwind.config.js`);
}

const isDirectExecution = process.argv[1] && path.resolve(fileURLToPath(import.meta.url)) === path.resolve(process.argv[1]);

if (isDirectExecution) {
    const args = process.argv.slice(2);
    if (args.includes('--help') || args.includes('-h')) {
        printHelp();
        process.exit(0);
    }

    const dryRun = args.includes('--dry-run');
    const quiet = args.includes('--quiet');
    const positional = args.filter((a) => !a.startsWith('-'));
    const target = positional[0];

    if (!target) {
        printHelp();
        process.exit(1);
    }

    try {
        const result = migrateDirectory(target, { dryRun, quiet });
        console.log(`\nDone (${dryRun ? 'dry-run: ' : ''}${result.changed} of ${result.scanned} files ${dryRun ? 'would be ' : ''}updated).`);
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
}
