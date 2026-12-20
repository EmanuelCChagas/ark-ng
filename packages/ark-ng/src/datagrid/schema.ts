import type { Signal } from '@angular/core';
import type { Observable } from 'rxjs';

export type ArkNestedPath = `${string}.${string}`;

export type ArkFieldKey<TRow> = (keyof TRow & string) | ArkNestedPath;

export type ArkKeysMatching<TRow, TAllowed> = {
    [K in keyof TRow & string]: [NonNullable<TRow[K]>] extends [TAllowed] ? K : never;
}[keyof TRow & string];

export type ArkFieldValue<TRow, K extends string> = K extends keyof TRow ? TRow[K] : any;

export type ArkCellAlignment = 'start' | 'center' | 'end';

export type ArkFilterKind = boolean | 'text' | 'numeric' | 'date' | 'boolean';

export type ArkTagSeverity = 'success' | 'info' | 'warn' | 'danger' | 'secondary' | 'contrast';

export type ArkActionSeverity = 'primary' | 'secondary' | 'success' | 'info' | 'warn' | 'danger' | 'contrast';

export interface ArkCellContext<TRow = any, TValue = any> {
    readonly row: TRow;
    readonly value: TValue;
    readonly rowIndex: number;
    readonly colId: string;
    readonly editing: boolean;
}

export interface ArkMonogramOptions {
    maxChars?: 1 | 2;
}

export interface ArkMonogramStyle {
    readonly initials: string;
    readonly hue: string;
    readonly background: string;
    readonly color: string;
}

export interface ArkStatusTone {
    label?: string;
    severity?: ArkTagSeverity;
    icon?: string;
}

export interface ArkRowAction<TRow = any> {
    id: string;
    label?: string;
    icon?: string;
    severity?: ArkActionSeverity;
    tooltip?: string;
    hidden?: (ctx: ArkCellContext<TRow, undefined>) => boolean;
    disabled?: (ctx: ArkCellContext<TRow, undefined>) => boolean;
    onInvoke: (ctx: ArkCellContext<TRow, undefined>, event: Event) => void;
}

export type ArkChoiceSource<TRow, TValue, TOpt = any> = readonly TOpt[] | Signal<readonly TOpt[]> | ((ctx: ArkCellContext<TRow, TValue>) => readonly TOpt[]);

export interface ArkColumnCommon<TRow = any, TValue = any> {
    readonly id: string;
    readonly field?: string;
    readonly header: string;
    readonly width?: number;
    readonly minWidth?: number;
    readonly maxWidth?: number;
    readonly align?: ArkCellAlignment;
    readonly sortable?: boolean;
    readonly filter?: ArkFilterKind;
    readonly frozen?: boolean;
    readonly alignFrozen?: 'left' | 'right';
    readonly hideable?: boolean;
    readonly hidden?: boolean | Signal<boolean>;
    readonly redact?: (ctx: ArkCellContext<TRow, TValue>) => boolean | string;
    readonly editable?: boolean | ((ctx: ArkCellContext<TRow, TValue>) => boolean);
    readonly validate?: (ctx: ArkCellContext<TRow, TValue>) => string | null | undefined;
    readonly emptyText?: string;
}

export interface ArkTextColumnSpec<TRow = any, TValue = any> extends ArkColumnCommon<TRow, TValue> {
    readonly kind: 'text';
    readonly field: string;
    readonly truncate?: boolean;
    readonly monogram?: boolean | ArkMonogramOptions;
    readonly pattern?: string | ((ctx: ArkCellContext<TRow, TValue>) => string | null | undefined);
    readonly placeholder?: string;
    readonly format?: (ctx: ArkCellContext<TRow, TValue>) => string;
}

export interface ArkNumberColumnSpec<TRow = any, TValue = number | null | undefined> extends ArkColumnCommon<TRow, TValue> {
    readonly kind: 'number';
    readonly field: string;
    readonly precision?: number | readonly [number, number];
    readonly prefix?: string;
    readonly suffix?: string;
    readonly locale?: string;
    readonly useGrouping?: boolean;
    readonly min?: number;
    readonly max?: number;
    readonly step?: number;
}

export interface ArkCurrencyColumnSpec<TRow = any, TValue = number | null | undefined> extends ArkColumnCommon<TRow, TValue> {
    readonly kind: 'currency';
    readonly field: string;
    readonly currency?: string | ((ctx: ArkCellContext<TRow, TValue>) => string);
    readonly currencyDisplay?: 'symbol' | 'code' | 'narrowSymbol';
    readonly precision?: number;
    readonly locale?: string;
    readonly min?: number;
    readonly max?: number;
}

export interface ArkBooleanColumnSpec<TRow = any, TValue = boolean | null | undefined> extends ArkColumnCommon<TRow, TValue> {
    readonly kind: 'boolean';
    readonly field: string;
    readonly control?: 'checkbox' | 'switch';
    readonly trueLabel?: string;
    readonly falseLabel?: string;
    readonly immediate?: boolean;
}

export interface ArkTemporalColumnSpec<TRow = any, TValue = Date | string | number | null | undefined> extends ArkColumnCommon<TRow, TValue> {
    readonly kind: 'temporal';
    readonly field: string;
    readonly granularity?: 'date' | 'datetime' | 'time';
    readonly dateFormat?: string;
    readonly locale?: string;
}

export interface ArkSelectColumnSpec<TRow = any, TValue = any, TOpt = any> extends ArkColumnCommon<TRow, TValue> {
    readonly kind: 'select';
    readonly field: string;
    readonly choices: ArkChoiceSource<TRow, TValue, TOpt>;
    readonly optionLabel?: string;
    readonly optionValue?: string;
    readonly placeholder?: string;
}

export interface ArkMultiSelectColumnSpec<TRow = any, TValue = any, TOpt = any> extends ArkColumnCommon<TRow, TValue> {
    readonly kind: 'multiSelect';
    readonly field: string;
    readonly choices: ArkChoiceSource<TRow, TValue, TOpt>;
    readonly optionLabel?: string;
    readonly optionValue?: string;
    readonly maxLabels?: number;
    readonly placeholder?: string;
}

export interface ArkLookupColumnSpec<TRow = any, TValue = any, TOpt = any> extends ArkColumnCommon<TRow, TValue> {
    readonly kind: 'lookup';
    readonly field: string;
    readonly search: (query: string, ctx: ArkCellContext<TRow, TValue>) => Observable<readonly TOpt[]> | Promise<readonly TOpt[]> | readonly TOpt[];
    readonly optionLabel?: string;
    readonly displayText?: (ctx: ArkCellContext<TRow, TValue>) => string;
    readonly minLength?: number;
    readonly placeholder?: string;
}

export interface ArkStatusColumnSpec<TRow = any, TValue = any> extends ArkColumnCommon<TRow, TValue> {
    readonly kind: 'status';
    readonly field: string;
    readonly tones: Record<string, ArkStatusTone> | ((value: TValue, ctx: ArkCellContext<TRow, TValue>) => ArkStatusTone | null | undefined);
    readonly rounded?: boolean;
}

export interface ArkScoreColumnSpec<TRow = any, TValue = number | null | undefined> extends ArkColumnCommon<TRow, TValue> {
    readonly kind: 'score';
    readonly field: string;
    readonly stars?: number;
}

export interface ArkActionsColumnSpec<TRow = any> extends ArkColumnCommon<TRow, undefined> {
    readonly kind: 'actions';
    readonly items: readonly ArkRowAction<TRow>[];
}

export interface ArkCustomColumnSpec<TRow = any, TValue = any> extends ArkColumnCommon<TRow, TValue> {
    readonly kind: 'custom';
    readonly render?: (ctx: ArkCellContext<TRow, TValue>) => string;
}

export type ArkColumnSpec<TRow = any> =
    | ArkTextColumnSpec<TRow>
    | ArkNumberColumnSpec<TRow>
    | ArkCurrencyColumnSpec<TRow>
    | ArkBooleanColumnSpec<TRow>
    | ArkTemporalColumnSpec<TRow>
    | ArkSelectColumnSpec<TRow>
    | ArkMultiSelectColumnSpec<TRow>
    | ArkLookupColumnSpec<TRow>
    | ArkStatusColumnSpec<TRow>
    | ArkScoreColumnSpec<TRow>
    | ArkActionsColumnSpec<TRow>
    | ArkCustomColumnSpec<TRow>;

type OmitBuilt<T> = Omit<T, 'kind' | 'field' | 'id' | 'header'> & {
    id?: string;
    header?: string;
};

export interface ArkColumnBuilder<TRow> {
    text<K extends ArkFieldKey<TRow>>(field: K, options?: OmitBuilt<ArkTextColumnSpec<TRow, ArkFieldValue<TRow, K>>>): ArkTextColumnSpec<TRow, ArkFieldValue<TRow, K>>;
    number<K extends ArkKeysMatching<TRow, number> | ArkNestedPath>(field: K, options?: OmitBuilt<ArkNumberColumnSpec<TRow, ArkFieldValue<TRow, K>>>): ArkNumberColumnSpec<TRow, ArkFieldValue<TRow, K>>;
    currency<K extends ArkKeysMatching<TRow, number> | ArkNestedPath>(field: K, options?: OmitBuilt<ArkCurrencyColumnSpec<TRow, ArkFieldValue<TRow, K>>>): ArkCurrencyColumnSpec<TRow, ArkFieldValue<TRow, K>>;
    boolean<K extends ArkKeysMatching<TRow, boolean> | ArkNestedPath>(field: K, options?: OmitBuilt<ArkBooleanColumnSpec<TRow, ArkFieldValue<TRow, K>>>): ArkBooleanColumnSpec<TRow, ArkFieldValue<TRow, K>>;
    temporal<K extends ArkKeysMatching<TRow, Date | string | number> | ArkNestedPath>(field: K, options?: OmitBuilt<ArkTemporalColumnSpec<TRow, ArkFieldValue<TRow, K>>>): ArkTemporalColumnSpec<TRow, ArkFieldValue<TRow, K>>;
    select<K extends ArkFieldKey<TRow>, TOpt = any>(field: K, options: OmitBuilt<ArkSelectColumnSpec<TRow, ArkFieldValue<TRow, K>, TOpt>>): ArkSelectColumnSpec<TRow, ArkFieldValue<TRow, K>, TOpt>;
    multiSelect<K extends ArkKeysMatching<TRow, readonly any[]> | ArkNestedPath, TOpt = any>(field: K, options: OmitBuilt<ArkMultiSelectColumnSpec<TRow, ArkFieldValue<TRow, K>, TOpt>>): ArkMultiSelectColumnSpec<TRow, ArkFieldValue<TRow, K>, TOpt>;
    lookup<K extends ArkFieldKey<TRow>, TOpt = any>(field: K, options: OmitBuilt<ArkLookupColumnSpec<TRow, ArkFieldValue<TRow, K>, TOpt>>): ArkLookupColumnSpec<TRow, ArkFieldValue<TRow, K>, TOpt>;
    status<K extends ArkFieldKey<TRow>>(field: K, options: OmitBuilt<ArkStatusColumnSpec<TRow, ArkFieldValue<TRow, K>>>): ArkStatusColumnSpec<TRow, ArkFieldValue<TRow, K>>;
    score<K extends ArkKeysMatching<TRow, number> | ArkNestedPath>(field: K, options?: OmitBuilt<ArkScoreColumnSpec<TRow, ArkFieldValue<TRow, K>>>): ArkScoreColumnSpec<TRow, ArkFieldValue<TRow, K>>;
    actions(options: Omit<ArkActionsColumnSpec<TRow>, 'kind' | 'id' | 'header'> & { id?: string; header?: string }): ArkActionsColumnSpec<TRow>;
    custom(id: string, options: Omit<ArkCustomColumnSpec<TRow>, 'kind' | 'id'>): ArkCustomColumnSpec<TRow>;
}

export interface ArkCellCommitEvent<TRow = any, TValue = any> {
    readonly row: TRow;
    readonly rowIndex: number;
    readonly colId: string;
    readonly field: string;
    readonly previousValue: TValue;
    readonly value: TValue;
}

function defaultHeaderFromField(field: string): string {
    const leaf = field.split('.').pop() || field;
    const spaced = leaf.replace(/([a-z0-9])([A-Z])/g, '$1 $2').replace(/[_-]+/g, ' ');
    return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}

/**
 * Creates a strongly-typed declarative column builder for `<ark-datagrid>`.
 * Direct keys of `TRow` are validated for existence and value compatibility at compile time.
 */
export function createArkColumns<TRow extends Record<string, any>>(): ArkColumnBuilder<TRow> {
    return {
        text(field, options = {} as any) {
            return {
                kind: 'text',
                field,
                id: options.id ?? field,
                header: options.header ?? defaultHeaderFromField(field),
                truncate: options.truncate ?? true,
                ...options
            };
        },
        number(field, options = {} as any) {
            return {
                kind: 'number',
                field,
                id: options.id ?? field,
                header: options.header ?? defaultHeaderFromField(field),
                align: options.align ?? 'end',
                ...options
            };
        },
        currency(field, options = {} as any) {
            return {
                kind: 'currency',
                field,
                id: options.id ?? field,
                header: options.header ?? defaultHeaderFromField(field),
                align: options.align ?? 'end',
                currency: options.currency ?? 'USD',
                ...options
            };
        },
        boolean(field, options = {} as any) {
            return {
                kind: 'boolean',
                field,
                id: options.id ?? field,
                header: options.header ?? defaultHeaderFromField(field),
                align: options.align ?? 'center',
                control: options.control ?? 'checkbox',
                immediate: options.immediate ?? true,
                ...options
            };
        },
        temporal(field, options = {} as any) {
            return {
                kind: 'temporal',
                field,
                id: options.id ?? field,
                header: options.header ?? defaultHeaderFromField(field),
                granularity: options.granularity ?? 'date',
                ...options
            };
        },
        select(field, options) {
            return {
                kind: 'select',
                field,
                id: options.id ?? field,
                header: options.header ?? defaultHeaderFromField(field),
                ...options
            };
        },
        multiSelect(field, options) {
            return {
                kind: 'multiSelect',
                field,
                id: options.id ?? field,
                header: options.header ?? defaultHeaderFromField(field),
                maxLabels: options.maxLabels ?? 2,
                ...options
            };
        },
        lookup(field, options) {
            return {
                kind: 'lookup',
                field,
                id: options.id ?? field,
                header: options.header ?? defaultHeaderFromField(field),
                ...options
            };
        },
        status(field, options) {
            return {
                kind: 'status',
                field,
                id: options.id ?? field,
                header: options.header ?? defaultHeaderFromField(field),
                ...options
            };
        },
        score(field, options = {} as any) {
            return {
                kind: 'score',
                field,
                id: options.id ?? field,
                header: options.header ?? defaultHeaderFromField(field),
                stars: options.stars ?? 5,
                ...options
            };
        },
        actions(options) {
            return {
                kind: 'actions',
                id: options.id ?? '__actions__',
                header: options.header ?? '',
                align: options.align ?? 'end',
                hideable: options.hideable ?? false,
                ...options
            };
        },
        custom(id, options) {
            return {
                kind: 'custom',
                id,
                ...options
            };
        }
    };
}

const MONOGRAM_HUES = ['primary', 'sky', 'emerald', 'amber', 'violet', 'rose', 'cyan', 'teal'] as const;

const MONOGRAM_FALLBACK_HEX: Record<(typeof MONOGRAM_HUES)[number], string> = {
    primary: '#3b82f6',
    sky: '#0ea5e9',
    emerald: '#10b981',
    amber: '#f59e0b',
    violet: '#8b5cf6',
    rose: '#f43f5e',
    cyan: '#06b6d4',
    teal: '#14b8a6'
};

/**
 * Deterministic 32-bit FNV-1a monogram generator mapped over `--ark-*` semantic CSS variables.
 */
export function computeMonogram(label: string, maxChars: 1 | 2 = 2): ArkMonogramStyle {
    const clean = String(label ?? '').trim();
    const parts = clean.split(/\s+/).filter(Boolean);
    let initials = '?';
    if (parts.length >= 2 && maxChars === 2) {
        initials = (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    } else if (parts.length === 1) {
        initials = parts[0].slice(0, maxChars).toUpperCase();
    }

    let hash = 0x811c9dc5;
    for (let i = 0; i < clean.length; i++) {
        hash ^= clean.charCodeAt(i);
        hash = Math.imul(hash, 0x01000193);
    }

    const hue = MONOGRAM_HUES[(hash >>> 0) % MONOGRAM_HUES.length];
    const fallback = MONOGRAM_FALLBACK_HEX[hue];
    const tokenVar = hue === 'primary' ? `var(--ark-primary-500, ${fallback})` : `var(--ark-${hue}-500, ${fallback})`;
    const textVar = hue === 'primary' ? `var(--ark-primary-600, ${fallback})` : `var(--ark-${hue}-600, ${fallback})`;

    return {
        initials,
        hue,
        background: `color-mix(in srgb, ${tokenVar} 18%, transparent)`,
        color: textVar
    };
}

/**
 * Pure read-mode mask formatter supporting `9` (digit), `a` (letter), `*` (alphanumeric),
 * and literal separator characters.
 */
export function applyPatternMask(raw: unknown, pattern: string): string {
    if (raw === null || raw === undefined || raw === '') {
        return '';
    }
    const source = String(raw);
    const alnum = source.replace(/[^a-zA-Z0-9]/g, '');
    if (!alnum) {
        return source;
    }

    let out = '';
    let cursor = 0;
    for (let i = 0; i < pattern.length && cursor < alnum.length; i++) {
        const token = pattern[i];
        if (token === '9') {
            while (cursor < alnum.length && !/\d/.test(alnum[cursor])) cursor++;
            if (cursor < alnum.length) out += alnum[cursor++];
        } else if (token === 'a') {
            while (cursor < alnum.length && !/[a-zA-Z]/.test(alnum[cursor])) cursor++;
            if (cursor < alnum.length) out += alnum[cursor++];
        } else if (token === '*') {
            out += alnum[cursor++];
        } else {
            out += token;
        }
    }
    return out || source;
}

export function formatNumberCell(value: unknown, spec: ArkNumberColumnSpec<any>, defaultLocale?: string): string {
    if (value === null || value === undefined || value === '') {
        return spec.emptyText ?? '—';
    }
    const num = Number(value);
    if (Number.isNaN(num)) {
        return String(value);
    }

    const intlOpts: Intl.NumberFormatOptions = {
        useGrouping: spec.useGrouping ?? true
    };

    if (spec.precision !== undefined) {
        if (typeof spec.precision === 'number') {
            intlOpts.minimumFractionDigits = spec.precision;
            intlOpts.maximumFractionDigits = spec.precision;
        } else {
            intlOpts.minimumFractionDigits = spec.precision[0];
            intlOpts.maximumFractionDigits = spec.precision[1];
        }
    }

    const formatted = new Intl.NumberFormat(spec.locale ?? defaultLocale, intlOpts).format(num);
    return `${spec.prefix ?? ''}${formatted}${spec.suffix ?? ''}`;
}

export function formatCurrencyCell(value: unknown, spec: ArkCurrencyColumnSpec<any>, ctx: ArkCellContext<any>, defaultLocale?: string): string {
    if (value === null || value === undefined || value === '') {
        return spec.emptyText ?? '—';
    }
    const num = Number(value);
    if (Number.isNaN(num)) {
        return String(value);
    }

    const currencyCode = typeof spec.currency === 'function' ? spec.currency(ctx) : (spec.currency ?? 'USD');
    const intlOpts: Intl.NumberFormatOptions = {
        style: 'currency',
        currency: currencyCode,
        currencyDisplay: spec.currencyDisplay ?? 'symbol'
    };

    if (spec.precision !== undefined) {
        intlOpts.minimumFractionDigits = spec.precision;
        intlOpts.maximumFractionDigits = spec.precision;
    }

    return new Intl.NumberFormat(spec.locale ?? defaultLocale, intlOpts).format(num);
}

export function formatTemporalCell(value: unknown, spec: ArkTemporalColumnSpec<any>, defaultLocale?: string): string {
    if (value === null || value === undefined || value === '') {
        return spec.emptyText ?? '—';
    }
    const date = value instanceof Date ? value : new Date(value as string | number);
    if (Number.isNaN(date.getTime())) {
        return String(value);
    }

    const locale = spec.locale ?? defaultLocale;
    const granularity = spec.granularity ?? 'date';
    if (granularity === 'datetime') {
        return new Intl.DateTimeFormat(locale, { dateStyle: 'short', timeStyle: 'short' }).format(date);
    }
    if (granularity === 'time') {
        return new Intl.DateTimeFormat(locale, { timeStyle: 'short' }).format(date);
    }
    return new Intl.DateTimeFormat(locale, { dateStyle: 'short' }).format(date);
}

export function resolveNestedPath(obj: any, path: string | undefined): any {
    if (!obj || !path) {
        return undefined;
    }
    if (!path.includes('.')) {
        return obj[path];
    }
    return path.split('.').reduce((acc, part) => (acc != null ? acc[part] : undefined), obj);
}

export function writeNestedPath(obj: any, path: string, value: any): void {
    if (!obj || !path) {
        return;
    }
    if (!path.includes('.')) {
        obj[path] = value;
        return;
    }
    const parts = path.split('.');
    let cursor = obj;
    for (let i = 0; i < parts.length - 1; i++) {
        const key = parts[i];
        if (cursor[key] == null || typeof cursor[key] !== 'object') {
            cursor[key] = {};
        }
        cursor = cursor[key];
    }
    cursor[parts[parts.length - 1]] = value;
}
