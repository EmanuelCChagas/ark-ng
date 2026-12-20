import { CommonModule } from '@angular/common';
import {
    booleanAttribute,
    ChangeDetectionStrategy,
    ChangeDetectorRef,
    Component,
    ContentChild,
    ContentChildren,
    Directive,
    EventEmitter,
    inject,
    Input,
    NgModule,
    numberAttribute,
    OnChanges,
    Output,
    QueryList,
    SimpleChanges,
    TemplateRef,
    ViewChild,
    ViewEncapsulation
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AutoCompleteCompleteEvent, AutoCompleteModule } from 'ark-ng/autocomplete';
import { AvatarModule } from 'ark-ng/avatar';
import { BaseComponent } from 'ark-ng/basecomponent';
import { ButtonModule } from 'ark-ng/button';
import { CheckboxModule } from 'ark-ng/checkbox';
import { DatePickerModule } from 'ark-ng/datepicker';
import { InputMaskModule } from 'ark-ng/inputmask';
import { InputNumberModule } from 'ark-ng/inputnumber';
import { InputTextModule } from 'ark-ng/inputtext';
import { MultiSelectModule } from 'ark-ng/multiselect';
import { RatingModule } from 'ark-ng/rating';
import { SelectModule } from 'ark-ng/select';
import { Table, TableModule } from 'ark-ng/table';
import { TagModule } from 'ark-ng/tag';
import { ToggleSwitchModule } from 'ark-ng/toggleswitch';
import { TooltipModule } from 'ark-ng/tooltip';
import type { TableAutoFitOptions, TableColumnSizingMode, TableViewMenuLabels } from 'ark-ng/types/table';
import { isObservable, Subscription } from 'rxjs';
import { ArkOverflowTooltip } from './overflow-tooltip';
import {
    applyPatternMask,
    ArkActionsColumnSpec,
    ArkBooleanColumnSpec,
    ArkCellCommitEvent,
    ArkCellContext,
    ArkColumnSpec,
    ArkCurrencyColumnSpec,
    ArkLookupColumnSpec,
    ArkMonogramStyle,
    ArkMultiSelectColumnSpec,
    ArkNumberColumnSpec,
    ArkRowAction,
    ArkSelectColumnSpec,
    ArkStatusColumnSpec,
    ArkStatusTone,
    ArkTemporalColumnSpec,
    ArkTextColumnSpec,
    computeMonogram,
    formatCurrencyCell,
    formatNumberCell,
    formatTemporalCell,
    resolveNestedPath,
    writeNestedPath
} from './schema';
import { DataGridStyle } from './style/datagridstyle';

/**
 * Projects a custom cell template for a specific column id inside `<ark-datagrid>`.
 * Example: `<ng-template arkCell="customerName" let-ctx let-row="row">...</ng-template>`
 */
@Directive({
    selector: 'ng-template[arkCell]',
    standalone: true
})
export class ArkCellDef {
    @Input('arkCell') columnId!: string;
    readonly template = inject(TemplateRef<any>);
}

/**
 * Projects an expandable row detail template inside `<ark-datagrid>`.
 * Example: `<ng-template arkRowDetail let-row let-rowIndex="rowIndex">...</ng-template>`
 */
@Directive({
    selector: 'ng-template[arkRowDetail]',
    standalone: true
})
export class ArkRowDetailDef {
    readonly template = inject(TemplateRef<any>);
}

/**
 * Declarative, schema-driven DataGrid built natively on `<ark-table>` with strongly-typed
 * column descriptors (`createArkColumns<TRow>()`), clean read-first inline editing,
 * content-proportional auto-fit, and anchored view controls.
 * @group Components
 */
@Component({
    selector: 'ark-datagrid',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TableModule,
        ButtonModule,
        InputTextModule,
        InputNumberModule,
        InputMaskModule,
        CheckboxModule,
        ToggleSwitchModule,
        DatePickerModule,
        SelectModule,
        MultiSelectModule,
        AutoCompleteModule,
        TagModule,
        RatingModule,
        AvatarModule,
        TooltipModule,
        ArkOverflowTooltip
    ],
    providers: [DataGridStyle],
    changeDetection: ChangeDetectionStrategy.Default,
    encapsulation: ViewEncapsulation.None,
    host: {
        '[class]': "cn(cx('root'), styleClass)"
    },
    template: `
        <ark-table
            #innerTable
            [value]="data"
            [columns]="activeSchemaColumns"
            [dataKey]="dataKey"
            [columnSizing]="columnSizing"
            [minColumnWidth]="minColumnWidth"
            [maxAutoColumnWidth]="maxAutoColumnWidth"
            [fillViewport]="fillViewport"
            [viewMenu]="viewMenu"
            [viewMenuLabels]="viewMenuLabels"
            [paginator]="paginator"
            [rows]="rows"
            [rowsPerPageOptions]="rowsPerPageOptions"
            [resizableColumns]="resizableColumns"
            [reorderableColumns]="reorderableColumns"
            [columnResizeMode]="columnResizeMode"
            [removableSort]="removableSort"
            [stripedRows]="stripedRows"
            [showGridlines]="showGridlines"
            [loading]="loading"
            [scrollable]="scrollable || fillViewport"
            [scrollHeight]="fillViewport ? 'flex' : scrollHeight"
            [stateKey]="stateKey"
            [stateStorage]="stateStorage"
            [selectionMode]="selectionMode"
            [selection]="selection"
            (selectionChange)="onSelectionChange($event)"
            [expandedRowKeys]="expandedRowKeys"
            (onViewReset)="onTableViewReset()"
        >
            <ng-template arkTemplate="header" let-cols>
                <tr>
                    <th *ngIf="rowDetailDef" data-ark-fixed-width="48" style="width: 48px"></th>
                    <th *ngIf="selectionMode === 'multiple'" data-ark-fixed-width="48" style="width: 48px">
                        <ark-tableHeaderCheckbox />
                    </th>
                    <th
                        *ngFor="let col of cols; trackBy: trackByColumn"
                        [attr.data-ark-col]="col.id"
                        [attr.data-ark-fixed-width]="col.width || null"
                        [style.width.px]="col.width || null"
                        [class]="headerCellClasses(col)"
                        [arkSortableColumn]="col.sortable && col.field ? col.field : undefined"
                        [arkSortableColumnDisabled]="!col.sortable || !col.field"
                        arkResizableColumn
                        [arkResizableColumnDisabled]="!resizableColumns || col.kind === 'actions'"
                        arkReorderableColumn
                        [arkReorderableColumnDisabled]="!reorderableColumns || col.kind === 'actions'"
                        arkFrozenColumn
                        [frozen]="!!col.frozen"
                        [alignFrozen]="col.alignFrozen || 'left'"
                    >
                        <span class="ark-datagrid-header-cell">
                            <span>{{ col.header }}</span>
                            <ark-sortIcon *ngIf="col.sortable && col.field" [field]="col.field" />
                            <ark-columnFilter *ngIf="col.filter && col.field" [type]="resolveFilterType(col)" [field]="col.field" display="menu" />
                        </span>
                    </th>
                </tr>
            </ng-template>

            <ng-template arkTemplate="body" let-row let-cols="columns" let-rowIndex="rowIndex" let-expanded="expanded">
                <tr [attr.data-ark-row]="automation ? resolveRowKey(row, rowIndex) : null">
                    <td *ngIf="rowDetailDef" style="width: 48px">
                        <button
                            type="button"
                            arkButton
                            [arkRowToggler]="row"
                            [text]="true"
                            [rounded]="true"
                            size="small"
                            [icon]="expanded ? 'pi pi-chevron-down' : 'pi pi-chevron-right'"
                            [attr.aria-label]="expanded ? 'Collapse row' : 'Expand row'"
                        ></button>
                    </td>
                    <td *ngIf="selectionMode === 'multiple'" style="width: 48px">
                        <ark-tableCheckbox [value]="row" />
                    </td>
                    <td
                        *ngFor="let col of cols; trackBy: trackByColumn"
                        [attr.data-ark-col]="automation ? col.id : null"
                        [class]="bodyCellClasses(row, col, rowIndex)"
                        [attr.aria-invalid]="isCellInvalid(row, col, rowIndex) ? 'true' : null"
                        [attr.tabindex]="isCellEditable(row, col, rowIndex) && col.kind !== 'boolean' && col.kind !== 'score' && col.kind !== 'actions' ? 0 : null"
                        [arkTooltip]="validationMessage(row, col, rowIndex) || undefined"
                        [tooltipDisabled]="!validationMessage(row, col, rowIndex)"
                        arkFrozenColumn
                        [frozen]="!!col.frozen"
                        [alignFrozen]="col.alignFrozen || 'left'"
                        (click)="onCellClick($event, row, col, rowIndex)"
                        (keydown.enter)="onCellEnterKey($event, row, col, rowIndex)"
                    >
                        <!-- 1. Consumer custom cell template override -->
                        <ng-container *ngIf="getCustomCellTemplate(col.id) as customTpl; else defaultCellBlock">
                            <ng-container
                                *ngTemplateOutlet="
                                    customTpl;
                                    context: {
                                        $implicit: createContext(row, col, rowIndex),
                                        row: row,
                                        value: resolveValue(row, col),
                                        rowIndex: rowIndex,
                                        col: col
                                    }
                                "
                            ></ng-container>
                        </ng-container>

                        <ng-template #defaultCellBlock>
                            <!-- 2. Row-level cell suppression (keeps <td> aligned in the grid) -->
                            <ng-container *ngIf="resolveRedaction(row, col, rowIndex) as redacted; else activeCellBlock">
                                <span class="ark-datagrid-read-text">{{ redacted }}</span>
                            </ng-container>

                            <ng-template #activeCellBlock>
                                <!-- 3. On-demand edit controls (ONLY when cell is actively editing AND editable) -->
                                <ng-container *ngIf="isEditingCell(row, col, rowIndex); else readModeBlock">
                                    <ng-container [ngSwitch]="col.kind">
                                        <ng-container *ngSwitchCase="'text'">
                                            <ark-inputmask
                                                *ngIf="resolvePattern(row, col, rowIndex) as maskPattern; else plainTextEditor"
                                                class="ark-datagrid-editor"
                                                [mask]="maskPattern"
                                                [(ngModel)]="draftValue"
                                                [placeholder]="col.placeholder || ''"
                                                (onBlur)="commitActiveEdit(row, col, rowIndex)"
                                                (keydown.enter)="commitActiveEdit(row, col, rowIndex)"
                                                (keydown.escape)="cancelActiveEdit($event)"
                                                (click)="$event.stopPropagation()"
                                            />
                                            <ng-template #plainTextEditor>
                                                <input
                                                    arkInputText
                                                    type="text"
                                                    class="ark-datagrid-editor"
                                                    [(ngModel)]="draftValue"
                                                    [placeholder]="col.placeholder || ''"
                                                    (blur)="commitActiveEdit(row, col, rowIndex)"
                                                    (keydown.enter)="commitActiveEdit(row, col, rowIndex)"
                                                    (keydown.escape)="cancelActiveEdit($event)"
                                                    (click)="$event.stopPropagation()"
                                                />
                                            </ng-template>
                                        </ng-container>

                                        <ark-inputnumber
                                            *ngSwitchCase="'number'"
                                            class="ark-datagrid-editor"
                                            [(ngModel)]="draftValue"
                                            [minFractionDigits]="resolveMinFraction(col)"
                                            [maxFractionDigits]="resolveMaxFraction(col)"
                                            [prefix]="col.prefix || ''"
                                            [suffix]="col.suffix || ''"
                                            [useGrouping]="col.useGrouping ?? true"
                                            [locale]="col.locale || locale"
                                            [min]="col.min"
                                            [max]="col.max"
                                            (onBlur)="commitActiveEdit(row, col, rowIndex)"
                                            (keydown.enter)="commitActiveEdit(row, col, rowIndex)"
                                            (keydown.escape)="cancelActiveEdit($event)"
                                            (click)="$event.stopPropagation()"
                                        />

                                        <ark-inputnumber
                                            *ngSwitchCase="'currency'"
                                            class="ark-datagrid-editor"
                                            mode="currency"
                                            [(ngModel)]="draftValue"
                                            [currency]="resolveCurrencyCode(row, col, rowIndex)"
                                            [locale]="col.locale || locale"
                                            [minFractionDigits]="col.precision ?? 2"
                                            [maxFractionDigits]="col.precision ?? 2"
                                            [min]="col.min"
                                            [max]="col.max"
                                            (onBlur)="commitActiveEdit(row, col, rowIndex)"
                                            (keydown.enter)="commitActiveEdit(row, col, rowIndex)"
                                            (keydown.escape)="cancelActiveEdit($event)"
                                            (click)="$event.stopPropagation()"
                                        />

                                        <ark-datepicker
                                            *ngSwitchCase="'temporal'"
                                            class="ark-datagrid-editor"
                                            [(ngModel)]="draftValue"
                                            [showTime]="col.granularity === 'datetime' || col.granularity === 'time'"
                                            [timeOnly]="col.granularity === 'time'"
                                            [dateFormat]="col.dateFormat"
                                            appendTo="body"
                                            (onSelect)="commitActiveEdit(row, col, rowIndex)"
                                            (onClose)="commitActiveEdit(row, col, rowIndex)"
                                            (keydown.escape)="cancelActiveEdit($event)"
                                            (click)="$event.stopPropagation()"
                                        />

                                        <ark-select
                                            *ngSwitchCase="'select'"
                                            class="ark-datagrid-editor"
                                            [(ngModel)]="draftValue"
                                            [options]="resolveChoices(row, col, rowIndex)"
                                            [optionLabel]="col.optionLabel"
                                            [optionValue]="col.optionValue"
                                            [placeholder]="col.placeholder || ''"
                                            appendTo="body"
                                            (onChange)="commitActiveEdit(row, col, rowIndex)"
                                            (keydown.escape)="cancelActiveEdit($event)"
                                            (click)="$event.stopPropagation()"
                                        />

                                        <ark-multiselect
                                            *ngSwitchCase="'multiSelect'"
                                            class="ark-datagrid-editor"
                                            [(ngModel)]="draftValue"
                                            [options]="resolveChoices(row, col, rowIndex)"
                                            [optionLabel]="col.optionLabel"
                                            [optionValue]="col.optionValue"
                                            [maxSelectedLabels]="col.maxLabels ?? 2"
                                            [placeholder]="col.placeholder || ''"
                                            appendTo="body"
                                            (onPanelHide)="commitActiveEdit(row, col, rowIndex)"
                                            (keydown.escape)="cancelActiveEdit($event)"
                                            (click)="$event.stopPropagation()"
                                        />

                                        <ark-autocomplete
                                            *ngSwitchCase="'lookup'"
                                            class="ark-datagrid-editor"
                                            [(ngModel)]="draftValue"
                                            [suggestions]="lookupSuggestions"
                                            [optionLabel]="col.optionLabel"
                                            [minLength]="col.minLength ?? 1"
                                            [placeholder]="col.placeholder || ''"
                                            appendTo="body"
                                            (completeMethod)="onLookupSearch($event, row, col, rowIndex)"
                                            (onSelect)="commitActiveEdit(row, col, rowIndex)"
                                            (onBlur)="commitActiveEdit(row, col, rowIndex)"
                                            (keydown.escape)="cancelActiveEdit($event)"
                                            (click)="$event.stopPropagation()"
                                        />
                                    </ng-container>
                                </ng-container>

                                <!-- 4. Clean Read-First DOM (zero disabled inputs) -->
                                <ng-template #readModeBlock>
                                    <ng-container [ngSwitch]="col.kind">
                                        <!-- TEXT (with optional FNV-1a monogram & overflow-only tooltip) -->
                                        <ng-container *ngSwitchCase="'text'">
                                            <span *ngIf="col.monogram; else plainTextRead" class="ark-datagrid-monogram">
                                                <ng-container *ngIf="resolveMonogram(row, col, rowIndex) as mono">
                                                    <ark-avatar class="ark-datagrid-monogram-avatar" [label]="mono.initials" shape="circle" size="normal" [style]="{ background: mono.background, color: mono.color }" />
                                                </ng-container>
                                                <span
                                                    [class.ark-datagrid-truncate]="col.truncate !== false"
                                                    class="ark-datagrid-read-text"
                                                    [arkOverflowTooltip]="formatReadCell(row, col, rowIndex)"
                                                    [arkOverflowTooltipEnabled]="col.truncate !== false"
                                                >
                                                    {{ formatReadCell(row, col, rowIndex) }}
                                                </span>
                                            </span>
                                            <ng-template #plainTextRead>
                                                <span
                                                    [class.ark-datagrid-truncate]="col.truncate !== false"
                                                    class="ark-datagrid-read-text"
                                                    [arkOverflowTooltip]="formatReadCell(row, col, rowIndex)"
                                                    [arkOverflowTooltipEnabled]="col.truncate !== false"
                                                >
                                                    {{ formatReadCell(row, col, rowIndex) }}
                                                </span>
                                            </ng-template>
                                        </ng-container>

                                        <!-- BOOLEAN (interactive when editable, clean read text/badge when read-only) -->
                                        <ng-container *ngSwitchCase="'boolean'">
                                            <ng-container *ngIf="isCellEditable(row, col, rowIndex); else readOnlyBoolean">
                                                <ark-toggleswitch
                                                    *ngIf="col.control === 'switch'; else checkboxControl"
                                                    [ngModel]="!!resolveValue(row, col)"
                                                    (onChange)="commitDirect(row, col, $event.checked, rowIndex)"
                                                    (click)="$event.stopPropagation()"
                                                />
                                                <ng-template #checkboxControl>
                                                    <ark-checkbox [binary]="true" [ngModel]="!!resolveValue(row, col)" (onChange)="commitDirect(row, col, $event.checked, rowIndex)" (click)="$event.stopPropagation()" />
                                                </ng-template>
                                            </ng-container>
                                            <ng-template #readOnlyBoolean>
                                                <span class="ark-datagrid-read-text">
                                                    {{ resolveValue(row, col) ? (col.trueLabel ?? 'Yes') : (col.falseLabel ?? 'No') }}
                                                </span>
                                            </ng-template>
                                        </ng-container>

                                        <!-- STATUS (declarative tone map keyed on raw value) -->
                                        <ng-container *ngSwitchCase="'status'">
                                            <ng-container *ngIf="resolveStatusTone(row, col, rowIndex) as tone; else emptyStatusBlock">
                                                <ark-tag [value]="tone.label" [severity]="tone.severity" [icon]="tone.icon" [rounded]="!!col.rounded" />
                                            </ng-container>
                                            <ng-template #emptyStatusBlock>
                                                <span class="ark-datagrid-read-text">{{ col.emptyText ?? '—' }}</span>
                                            </ng-template>
                                        </ng-container>

                                        <!-- SCORE -->
                                        <ark-rating
                                            *ngSwitchCase="'score'"
                                            [ngModel]="resolveValue(row, col)"
                                            [stars]="col.stars ?? 5"
                                            [readonly]="!isCellEditable(row, col, rowIndex)"
                                            (onRate)="isCellEditable(row, col, rowIndex) && commitDirect(row, col, $event.value, rowIndex)"
                                            (click)="$event.stopPropagation()"
                                        />

                                        <!-- ACTIONS -->
                                        <div *ngSwitchCase="'actions'" class="ark-datagrid-actions" (click)="$event.stopPropagation()">
                                            <ng-container *ngFor="let action of resolveVisibleActions(row, col, rowIndex)">
                                                <button
                                                    type="button"
                                                    arkButton
                                                    size="small"
                                                    [text]="!action.label"
                                                    [outlined]="!!action.label"
                                                    [label]="action.label"
                                                    [icon]="action.icon"
                                                    [severity]="action.severity"
                                                    [disabled]="isActionDisabled(action, row, col, rowIndex)"
                                                    [arkTooltip]="action.tooltip || undefined"
                                                    [tooltipDisabled]="!action.tooltip"
                                                    [attr.data-ark-action]="action.id"
                                                    (click)="invokeAction(action, row, col, rowIndex, $event)"
                                                ></button>
                                            </ng-container>
                                        </div>

                                        <!-- NUMBER / CURRENCY / TEMPORAL / SELECT / MULTISELECT / LOOKUP / CUSTOM -->
                                        <span *ngSwitchDefault class="ark-datagrid-read-text ark-datagrid-truncate" [arkOverflowTooltip]="formatReadCell(row, col, rowIndex)">
                                            {{ formatReadCell(row, col, rowIndex) }}
                                        </span>
                                    </ng-container>
                                </ng-template>
                            </ng-template>
                        </ng-template>
                    </td>
                </tr>
            </ng-template>

            <ng-template *ngIf="rowDetailDef" arkTemplate="expandedrow" let-row let-rowIndex="rowIndex">
                <tr>
                    <td [attr.colspan]="totalColSpan" class="ark-datagrid-detail-cell">
                        <ng-container *ngTemplateOutlet="rowDetailDef.template; context: { $implicit: row, row: row, rowIndex: rowIndex }"></ng-container>
                    </td>
                </tr>
            </ng-template>

            <ng-template arkTemplate="emptymessage">
                <tr>
                    <td [attr.colspan]="totalColSpan">{{ emptyMessage }}</td>
                </tr>
            </ng-template>
        </ark-table>
    `
})
export class ArkDataGrid<TRow extends Record<string, any> = any> extends BaseComponent implements OnChanges {
    componentName = 'DataGrid';

    private readonly cdr = inject(ChangeDetectorRef);
    _componentStyle = inject(DataGridStyle);

    @ViewChild('innerTable') innerTable?: Table<TRow>;

    @ContentChildren(ArkCellDef) cellDefs?: QueryList<ArkCellDef>;
    @ContentChild(ArkRowDetailDef) rowDetailDef?: ArkRowDetailDef;

    @Input() data: TRow[] = [];
    @Input() schema: readonly ArkColumnSpec<TRow>[] = [];
    @Input() dataKey: string = 'id';
    @Input() locale: string | undefined;
    @Input() styleClass: string | undefined;

    @Input() columnSizing: TableColumnSizingMode = 'auto-fit';
    @Input({ transform: numberAttribute }) minColumnWidth: number = 80;
    @Input({ transform: numberAttribute }) maxAutoColumnWidth: number = 480;
    @Input({ transform: booleanAttribute }) fillViewport: boolean = false;
    @Input({ transform: booleanAttribute }) viewMenu: boolean = true;
    @Input() viewMenuLabels: TableViewMenuLabels = {};

    @Input({ transform: booleanAttribute }) paginator: boolean = false;
    @Input({ transform: numberAttribute }) rows: number = 10;
    @Input() rowsPerPageOptions: number[] | undefined = [10, 25, 50];
    @Input({ transform: booleanAttribute }) resizableColumns: boolean = true;
    @Input({ transform: booleanAttribute }) reorderableColumns: boolean = true;
    @Input() columnResizeMode: 'fit' | 'expand' = 'fit';
    @Input({ transform: booleanAttribute }) removableSort: boolean = true;
    @Input({ transform: booleanAttribute }) stripedRows: boolean = false;
    @Input({ transform: booleanAttribute }) showGridlines: boolean = false;
    @Input({ transform: booleanAttribute }) loading: boolean = false;
    @Input({ transform: booleanAttribute }) scrollable: boolean = false;
    @Input() scrollHeight: string | undefined;

    @Input({ transform: booleanAttribute }) automation: boolean = false;
    @Input() stateKey: string | undefined;
    @Input() stateStorage: 'session' | 'local' = 'local';
    @Input() selectionMode: 'single' | 'multiple' | null | undefined;
    @Input() selection: any;
    @Input() expandedRowKeys: { [key: string]: boolean } = {};
    @Input() emptyMessage: string = 'No records found';

    @Output() selectionChange = new EventEmitter<any>();
    @Output() cellCommit = new EventEmitter<ArkCellCommitEvent<TRow>>();
    @Output() viewReset = new EventEmitter<void>();

    activeEditCell: { rowKey: string; colId: string } | null = null;
    draftValue: any = null;
    lookupSuggestions: any[] = [];

    private _choicesCache = new WeakMap<object, Map<string, readonly any[]>>();
    private _lookupSub: Subscription | null = null;

    override ngOnChanges(changes: SimpleChanges): void {
        super.ngOnChanges(changes);
        if (changes['data'] || changes['schema']) {
            this._choicesCache = new WeakMap<object, Map<string, readonly any[]>>();
        }
    }

    override onDestroy(): void {
        this._lookupSub?.unsubscribe();
        this._lookupSub = null;
    }

    get activeSchemaColumns(): ArkColumnSpec<TRow>[] {
        return (this.schema || []).filter((col) => {
            if (col.hidden === undefined) return true;
            return typeof col.hidden === 'function' ? !col.hidden() : !col.hidden;
        });
    }

    get totalColSpan(): number {
        const visibleCount = this.innerTable?.visibleColumns?.length ?? this.activeSchemaColumns.length;
        return visibleCount + (this.rowDetailDef ? 1 : 0) + (this.selectionMode === 'multiple' ? 1 : 0);
    }

    trackByColumn(_index: number, col: ArkColumnSpec<TRow>): string {
        return col.id;
    }

    resolveRowKey(row: TRow, rowIndex: number): string {
        const keyVal = resolveNestedPath(row, this.dataKey);
        return keyVal != null ? String(keyVal) : String(rowIndex);
    }

    resolveValue(row: TRow, col: ArkColumnSpec<TRow>): any {
        return col.field ? resolveNestedPath(row, col.field) : undefined;
    }

    createContext(row: TRow, col: ArkColumnSpec<TRow>, rowIndex: number): ArkCellContext<TRow, any> {
        return {
            row,
            value: this.resolveValue(row, col),
            rowIndex,
            colId: col.id,
            editing: this.isEditingCell(row, col, rowIndex)
        };
    }

    getCustomCellTemplate(colId: string): TemplateRef<any> | null {
        if (!this.cellDefs) return null;
        const found = this.cellDefs.find((def) => def.columnId === colId);
        return found ? found.template : null;
    }

    resolveFilterType(col: ArkColumnSpec<TRow>): string {
        if (typeof col.filter === 'string') return col.filter;
        if (col.kind === 'number' || col.kind === 'currency' || col.kind === 'score') return 'numeric';
        if (col.kind === 'temporal') return 'date';
        if (col.kind === 'boolean') return 'boolean';
        return 'text';
    }

    headerCellClasses(col: ArkColumnSpec<TRow>): string {
        const align = col.align === 'center' ? 'ark-datagrid-cell-align-center' : col.align === 'end' ? 'ark-datagrid-cell-align-end' : '';
        return align;
    }

    bodyCellClasses(row: TRow, col: ArkColumnSpec<TRow>, rowIndex: number): string {
        const classes = ['ark-datagrid-cell'];
        if (col.align === 'center') classes.push('ark-datagrid-cell-align-center');
        if (col.align === 'end') classes.push('ark-datagrid-cell-align-end');
        if (this.isCellEditable(row, col, rowIndex) && col.kind !== 'actions') classes.push('ark-datagrid-cell-editable');
        if (this.isEditingCell(row, col, rowIndex)) classes.push('ark-datagrid-cell-editing');
        if (this.isCellInvalid(row, col, rowIndex)) classes.push('ark-datagrid-cell-invalid');
        return classes.join(' ');
    }

    resolveRedaction(row: TRow, col: ArkColumnSpec<TRow>, rowIndex: number): string | null {
        if (!col.redact) return null;
        const result = (col.redact as (ctx: ArkCellContext<TRow, any>) => boolean | string)(this.createContext(row, col, rowIndex));
        if (!result) return null;
        return typeof result === 'string' ? result : (col.emptyText ?? '—');
    }

    isCellEditable(row: TRow, col: ArkColumnSpec<TRow>, rowIndex: number): boolean {
        if (!col.editable || col.kind === 'actions' || col.kind === 'status' || col.kind === 'custom') {
            return false;
        }
        if (this.resolveRedaction(row, col, rowIndex)) {
            return false;
        }
        if (typeof col.editable === 'function') {
            return Boolean((col.editable as (ctx: ArkCellContext<TRow, any>) => boolean)(this.createContext(row, col, rowIndex)));
        }
        return Boolean(col.editable);
    }

    validationMessage(row: TRow, col: ArkColumnSpec<TRow>, rowIndex: number): string | null {
        if (!col.validate) return null;
        const msg = (col.validate as (ctx: ArkCellContext<TRow, any>) => string | null | undefined)(this.createContext(row, col, rowIndex));
        return msg ? String(msg) : null;
    }

    isCellInvalid(row: TRow, col: ArkColumnSpec<TRow>, rowIndex: number): boolean {
        return Boolean(this.validationMessage(row, col, rowIndex));
    }

    isEditingCell(row: TRow, col: ArkColumnSpec<TRow>, rowIndex: number): boolean {
        if (!this.activeEditCell) return false;
        return this.activeEditCell.colId === col.id && this.activeEditCell.rowKey === this.resolveRowKey(row, rowIndex);
    }

    onCellClick(event: Event, row: TRow, col: ArkColumnSpec<TRow>, rowIndex: number): void {
        if (col.kind === 'boolean' || col.kind === 'score' || col.kind === 'actions') {
            return;
        }
        if (!this.isCellEditable(row, col, rowIndex)) {
            return;
        }
        if (this.isEditingCell(row, col, rowIndex)) {
            return;
        }
        event.stopPropagation();
        this.startEdit(row, col, rowIndex);
    }

    onCellEnterKey(event: Event, row: TRow, col: ArkColumnSpec<TRow>, rowIndex: number): void {
        if (this.isEditingCell(row, col, rowIndex) || !this.isCellEditable(row, col, rowIndex)) {
            return;
        }
        event.preventDefault();
        this.startEdit(row, col, rowIndex);
    }

    private startEdit(row: TRow, col: ArkColumnSpec<TRow>, rowIndex: number): void {
        const current = this.resolveValue(row, col);
        this.activeEditCell = {
            rowKey: this.resolveRowKey(row, rowIndex),
            colId: col.id
        };
        if (col.kind === 'temporal' && current != null && !(current instanceof Date)) {
            const parsed = new Date(current);
            this.draftValue = Number.isNaN(parsed.getTime()) ? null : parsed;
        } else if (Array.isArray(current)) {
            this.draftValue = [...current];
        } else {
            this.draftValue = current;
        }
        this.lookupSuggestions = [];
        this.cdr.markForCheck();
    }

    commitActiveEdit(row: TRow, col: ArkColumnSpec<TRow>, rowIndex: number): void {
        if (!this.isEditingCell(row, col, rowIndex)) {
            return;
        }
        const nextVal = this.draftValue;
        this.activeEditCell = null;
        this.commitDirect(row, col, nextVal, rowIndex);
    }

    cancelActiveEdit(event?: Event): void {
        event?.stopPropagation();
        this.activeEditCell = null;
        this.draftValue = null;
        this.cdr.markForCheck();
    }

    commitDirect(row: TRow, col: ArkColumnSpec<TRow>, nextValue: any, rowIndex: number): void {
        if (!col.field) return;
        const previousValue = this.resolveValue(row, col);
        if (Object.is(previousValue, nextValue)) {
            this.cdr.markForCheck();
            return;
        }
        writeNestedPath(row, col.field, nextValue);
        if (row && typeof row === 'object') {
            this._choicesCache.delete(row);
        }
        this.cellCommit.emit({
            row,
            rowIndex,
            colId: col.id,
            field: col.field,
            previousValue,
            value: nextValue
        });
        this.cdr.markForCheck();
    }

    resolvePattern(row: TRow, col: ArkTextColumnSpec<TRow>, rowIndex: number): string | null {
        if (!col.pattern) return null;
        const pattern = typeof col.pattern === 'function' ? col.pattern(this.createContext(row, col, rowIndex)) : col.pattern;
        return pattern || null;
    }

    resolveMinFraction(col: ArkNumberColumnSpec<TRow>): number | undefined {
        if (col.precision === undefined) return undefined;
        return typeof col.precision === 'number' ? col.precision : col.precision[0];
    }

    resolveMaxFraction(col: ArkNumberColumnSpec<TRow>): number | undefined {
        if (col.precision === undefined) return undefined;
        return typeof col.precision === 'number' ? col.precision : col.precision[1];
    }

    resolveCurrencyCode(row: TRow, col: ArkCurrencyColumnSpec<TRow>, rowIndex: number): string {
        return typeof col.currency === 'function' ? col.currency(this.createContext(row, col, rowIndex)) : (col.currency ?? 'USD');
    }

    resolveMonogram(row: TRow, col: ArkTextColumnSpec<TRow>, rowIndex: number): ArkMonogramStyle {
        const text = this.formatReadCell(row, col, rowIndex);
        const maxChars = typeof col.monogram === 'object' && col.monogram?.maxChars ? col.monogram.maxChars : 2;
        return computeMonogram(text, maxChars);
    }

    resolveChoices(row: TRow, col: ArkSelectColumnSpec<TRow> | ArkMultiSelectColumnSpec<TRow>, rowIndex: number): any[] {
        const source = col.choices;
        if (Array.isArray(source)) {
            return source as any[];
        }
        if (typeof source === 'function') {
            if (row && typeof row === 'object') {
                let rowMap = this._choicesCache.get(row);
                if (!rowMap) {
                    rowMap = new Map<string, readonly any[]>();
                    this._choicesCache.set(row, rowMap);
                }
                const cached = rowMap.get(col.id);
                if (cached) {
                    return cached as any[];
                }
                const resolved = (source as Function).length === 0 ? (source as () => readonly any[])() : (source as (ctx: ArkCellContext<TRow>) => readonly any[])(this.createContext(row, col, rowIndex));
                const list = Array.isArray(resolved) ? resolved : [];
                rowMap.set(col.id, list);
                return list as any[];
            }
            const resolved = (source as (ctx: ArkCellContext<TRow>) => readonly any[])(this.createContext(row, col, rowIndex));
            return Array.isArray(resolved) ? (resolved as any[]) : [];
        }
        return [];
    }

    onLookupSearch(event: AutoCompleteCompleteEvent, row: TRow, col: ArkLookupColumnSpec<TRow>, rowIndex: number): void {
        this._lookupSub?.unsubscribe();
        this._lookupSub = null;
        const result = col.search(event.query ?? '', this.createContext(row, col, rowIndex));
        if (isObservable(result)) {
            this._lookupSub = result.subscribe((items) => {
                this.lookupSuggestions = Array.isArray(items) ? [...items] : [];
                this.cdr.markForCheck();
            });
        } else if (result && typeof (result as Promise<any>).then === 'function') {
            (result as Promise<readonly any[]>).then((items) => {
                this.lookupSuggestions = Array.isArray(items) ? [...items] : [];
                this.cdr.markForCheck();
            });
        } else if (Array.isArray(result)) {
            this.lookupSuggestions = [...result];
        }
    }

    resolveStatusTone(row: TRow, col: ArkStatusColumnSpec<TRow>, rowIndex: number): ArkStatusTone | null {
        const val = this.resolveValue(row, col);
        if (val === null || val === undefined || val === '') {
            return null;
        }
        if (typeof col.tones === 'function') {
            const tone = col.tones(val, this.createContext(row, col, rowIndex));
            if (!tone) return null;
            return { label: tone.label ?? String(val), severity: tone.severity, icon: tone.icon };
        }
        const matched = col.tones[String(val)];
        if (matched) {
            return { label: matched.label ?? String(val), severity: matched.severity, icon: matched.icon };
        }
        return { label: String(val) };
    }

    resolveVisibleActions(row: TRow, col: ArkActionsColumnSpec<TRow>, rowIndex: number): ArkRowAction<TRow>[] {
        const ctx = this.createContext(row, col, rowIndex);
        return (col.items || []).filter((item) => !item.hidden || !item.hidden(ctx));
    }

    isActionDisabled(action: ArkRowAction<TRow>, row: TRow, col: ArkActionsColumnSpec<TRow>, rowIndex: number): boolean {
        if (!action.disabled) return false;
        return Boolean(action.disabled(this.createContext(row, col, rowIndex)));
    }

    invokeAction(action: ArkRowAction<TRow>, row: TRow, col: ArkActionsColumnSpec<TRow>, rowIndex: number, event: Event): void {
        event.stopPropagation();
        action.onInvoke(this.createContext(row, col, rowIndex), event);
    }

    formatReadCell(row: TRow, col: ArkColumnSpec<TRow>, rowIndex: number): string {
        const ctx = this.createContext(row, col, rowIndex);
        const value = ctx.value;
        const empty = col.emptyText ?? '—';

        switch (col.kind) {
            case 'text': {
                if (col.format) return col.format(ctx);
                if (value === null || value === undefined || value === '') return empty;
                const mask = this.resolvePattern(row, col, rowIndex);
                return mask ? applyPatternMask(value, mask) : String(value);
            }
            case 'number':
                return formatNumberCell(value, col, this.locale);
            case 'currency':
                return formatCurrencyCell(value, col, ctx, this.locale);
            case 'temporal':
                return formatTemporalCell(value, col, this.locale);
            case 'select': {
                if (value === null || value === undefined || value === '') return empty;
                const choices = this.resolveChoices(row, col, rowIndex);
                const optVal = col.optionValue;
                const optLabel = col.optionLabel;
                const matched = choices.find((item) => (optVal ? item?.[optVal] === value : item === value));
                if (matched != null) {
                    return optLabel && typeof matched === 'object' ? String(matched[optLabel] ?? empty) : String(matched);
                }
                return optLabel && typeof value === 'object' ? String(value[optLabel] ?? empty) : String(value);
            }
            case 'multiSelect': {
                if (!Array.isArray(value) || value.length === 0) return empty;
                const choices = this.resolveChoices(row, col, rowIndex);
                const optVal = col.optionValue;
                const optLabel = col.optionLabel;
                const labels = value.map((v) => {
                    const matched = choices.find((item) => (optVal ? item?.[optVal] === v : item === v));
                    if (matched != null) {
                        return optLabel && typeof matched === 'object' ? String(matched[optLabel] ?? v) : String(matched);
                    }
                    return optLabel && typeof v === 'object' ? String(v[optLabel] ?? v) : String(v);
                });
                const maxLabels = col.maxLabels ?? 2;
                if (labels.length > maxLabels) {
                    return `${labels.slice(0, maxLabels).join(', ')} +${labels.length - maxLabels}`;
                }
                return labels.join(', ');
            }
            case 'lookup': {
                if (col.displayText) return col.displayText(ctx);
                if (value === null || value === undefined || value === '') return empty;
                if (col.optionLabel && typeof value === 'object') {
                    return String(value[col.optionLabel] ?? empty);
                }
                return String(value);
            }
            case 'custom':
                return col.render ? col.render(ctx) : value != null && value !== '' ? String(value) : empty;
            default:
                return value != null && value !== '' ? String(value) : empty;
        }
    }

    onSelectionChange(value: any): void {
        this.selection = value;
        this.selectionChange.emit(value);
    }

    onTableViewReset(): void {
        this.activeEditCell = null;
        this.viewReset.emit();
    }

    /** Triggers proportional content auto-fit on the underlying `<ark-table>`. */
    public autoFitColumns(options?: TableAutoFitOptions): void {
        this.innerTable?.autoFitColumns(options);
    }

    /** Clears active filters and sort on the underlying `<ark-table>`. */
    public clearFiltersAndSort(): void {
        this.innerTable?.clearFiltersAndSort();
    }

    /** Resets column visibility, order, widths, filters, sort, and persisted state. */
    public resetView(): void {
        this.innerTable?.resetView();
    }
}

@NgModule({
    imports: [ArkDataGrid, ArkCellDef, ArkRowDetailDef],
    exports: [ArkDataGrid, ArkCellDef, ArkRowDetailDef]
})
export class DataGridModule {}
