import { Injectable } from '@angular/core';
import { style as datatable_style } from './datatable.css';
import { BaseStyle } from 'ark-ng/base';

const style = /*css*/ `
${datatable_style}

/* For PrimeNG */
.ark-datatable-scrollable-table > .ark-datatable-thead {
    top: 0;
    z-index: 2;
}

.ark-datatable-scrollable-table > .ark-datatable-frozen-tbody {
    position: sticky;
    z-index: 2;
}

.ark-datatable-scrollable-table > .ark-datatable-frozen-tbody + .ark-datatable-frozen-tbody {
    z-index: 1;
}

.ark-datatable-mask.ark-overlay-mask {
    position: absolute;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 3;
}

.ark-datatable-filter-overlay {
    position: absolute;
    background: dt('datatable.filter.overlay.select.background');
    color: dt('datatable.filter.overlay.select.color');
    border: 1px solid dt('datatable.filter.overlay.select.border.color');
    border-radius: dt('datatable.filter.overlay.select.border.radius');
    box-shadow: dt('datatable.filter.overlay.select.shadow');
    min-width: 12.5rem;
}

.ark-datatable-filter-rule {
    border-bottom: 1px solid dt('datatable.filter.rule.border.color');
}

.ark-datatable-filter-rule:last-child {
    border-bottom: 0 none;
}

.ark-datatable-filter-add-rule-button,
.ark-datatable-filter-remove-rule-button {
    width: 100%;
}

.ark-datatable-filter-remove-button {
    width: 100%;
}

.ark-datatable-thead > tr > th {
    padding: dt('datatable.header.cell.padding');
    background: dt('datatable.header.cell.background');
    border-color: dt('datatable.header.cell.border.color');
    border-style: solid;
    border-width: 0 0 1px 0;
    color: dt('datatable.header.cell.color');
    font-weight: dt('datatable.column.title.font.weight');
    text-align: start;
    transition:
        background dt('datatable.transition.duration'),
        color dt('datatable.transition.duration'),
        border-color dt('datatable.transition.duration'),
        outline-color dt('datatable.transition.duration'),
        box-shadow dt('datatable.transition.duration');
}

.ark-datatable-thead > tr > th ark-columnfilter {
    font-weight: normal;
}

.ark-datatable-thead > tr > th,
.ark-datatable-sort-icon,
.ark-datatable-sort-badge {
    vertical-align: middle;
}

.ark-datatable-thead > tr > th.ark-datatable-column-sorted {
    background: dt('datatable.header.cell.selected.background');
    color: dt('datatable.header.cell.selected.color');
}

.ark-datatable-thead > tr > th.ark-datatable-column-sorted .ark-datatable-sort-icon {
    color: dt('datatable.header.cell.selected.color');
}

.ark-datatable.ark-datatable-striped .ark-datatable-tbody > tr:nth-child(odd) {
    background: dt('datatable.row.striped.background');
}

.ark-datatable.ark-datatable-striped .ark-datatable-tbody > tr:nth-child(odd).ark-datatable-row-selected {
    background: dt('datatable.row.selected.background');
    color: dt('datatable.row.selected.color');
}

ark-sortIcon, ark-sort-icon, ark-sorticon {
    display: inline-flex;
    align-items: center;
    gap: dt('datatable.header.cell.gap');
}

.ark-datatable .ark-editable-column.ark-cell-editing {
    padding: 0;
}

.ark-datatable .ark-editable-column.ark-cell-editing ark-celleditor {
    display: block;
    width: 100%;
}

.ark-datatable-view-bar {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    padding: 0.375rem 0.5rem;
    border-bottom: 1px solid dt('datatable.header.cell.border.color');
    background: dt('datatable.header.cell.background');
}

.ark-datatable-paginator-right-group {
    display: inline-flex;
    align-items: center;
    gap: 0.375rem;
}

.ark-datatable-view-menu {
    position: relative;
    display: inline-flex;
    align-items: center;
}

.ark-datatable-view-menu-trigger {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 2rem;
    height: 2rem;
    border: 1px solid dt('datatable.header.cell.border.color');
    border-radius: dt('datatable.filter.overlay.select.border.radius');
    background: transparent;
    color: dt('datatable.header.cell.color');
    cursor: pointer;
    transition: background dt('datatable.transition.duration'), border-color dt('datatable.transition.duration');
}

.ark-datatable-view-menu-trigger:hover {
    background: dt('datatable.header.cell.hover.background');
}

.ark-datatable-view-menu-badge {
    position: absolute;
    top: -0.35rem;
    inset-inline-end: -0.35rem;
    min-width: 1.05rem;
    height: 1.05rem;
    padding: 0 0.25rem;
    border-radius: 9999px;
    background: var(--ark-primary-color, #2563eb);
    color: var(--ark-primary-contrast-color, #ffffff);
    font-size: 0.6875rem;
    font-weight: 600;
    line-height: 1.05rem;
    text-align: center;
}

.ark-datatable-view-menu-panel {
    position: absolute;
    inset-inline-end: 0;
    z-index: 1005;
    min-width: 14.5rem;
    max-width: 18rem;
    padding: 0.625rem;
    background: dt('datatable.filter.overlay.select.background');
    color: dt('datatable.filter.overlay.select.color');
    border: 1px solid dt('datatable.filter.overlay.select.border.color');
    border-radius: dt('datatable.filter.overlay.select.border.radius');
    box-shadow: dt('datatable.filter.overlay.select.shadow');
    text-align: start;
}

.ark-datatable-view-menu-panel-top {
    bottom: calc(100% + 0.375rem);
}

.ark-datatable-view-menu-panel-bottom {
    top: calc(100% + 0.375rem);
}

.ark-datatable-view-menu-header {
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    opacity: 0.72;
    padding: 0.125rem 0.25rem 0.5rem;
    border-bottom: 1px solid dt('datatable.filter.rule.border.color');
    margin-bottom: 0.375rem;
}

.ark-datatable-view-menu-actions {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
}

.ark-datatable-view-menu-action {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    width: 100%;
    padding: 0.425rem 0.5rem;
    border: 0;
    border-radius: 0.375rem;
    background: transparent;
    color: inherit;
    font-size: 0.875rem;
    cursor: pointer;
    text-align: start;
}

.ark-datatable-view-menu-action:hover:not(:disabled) {
    background: dt('datatable.header.cell.hover.background');
}

.ark-datatable-view-menu-action:disabled {
    opacity: 0.45;
    cursor: not-allowed;
}

.ark-datatable-view-menu-section {
    margin-top: 0.5rem;
    padding-top: 0.5rem;
    border-top: 1px solid dt('datatable.filter.rule.border.color');
}

.ark-datatable-view-menu-section-title {
    font-size: 0.75rem;
    font-weight: 600;
    opacity: 0.72;
    margin-bottom: 0.375rem;
    padding: 0 0.25rem;
}

.ark-datatable-view-menu-columns {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    max-height: 12rem;
    overflow-y: auto;
}

.ark-datatable-view-menu-column {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.25rem;
    border-radius: 0.25rem;
    font-size: 0.85rem;
    cursor: pointer;
}

.ark-datatable-view-menu-column:hover {
    background: dt('datatable.header.cell.hover.background');
}
`;

const classes = {
    root: ({ instance }) => [
        'ark-datatable ark-component',
        {
            'ark-datatable-hoverable': instance.rowHover || instance.selectionMode,
            'ark-datatable-resizable': instance.resizableColumns,
            'ark-datatable-resizable-fit': instance.resizableColumns && instance.columnResizeMode === 'fit',
            'ark-datatable-scrollable': instance.scrollable || instance.fillViewport,
            'ark-datatable-flex-scrollable': (instance.scrollable && instance.scrollHeight === 'flex') || instance.fillViewport,
            'ark-datatable-fill-viewport': instance.fillViewport,
            'ark-datatable-striped': instance.stripedRows,
            'ark-datatable-gridlines': instance.showGridlines,
            'ark-datatable-sm': instance.size === 'small',
            'ark-datatable-lg': instance.size === 'large'
        }
    ],
    mask: 'ark-datatable-mask ark-overlay-mask',
    loadingIcon: 'ark-datatable-loading-icon',
    header: 'ark-datatable-header',
    pcPaginator: ({ instance }) => 'ark-datatable-paginator-' + instance.paginatorPosition,
    tableContainer: 'ark-datatable-table-container',
    table: ({ instance }) => [
        'ark-datatable-table',
        {
            'ark-datatable-scrollable-table': instance.scrollable,
            'ark-datatable-resizable-table': instance.resizableColumns,
            'ark-datatable-resizable-table-fit': instance.resizableColumns && instance.columnResizeMode === 'fit'
        }
    ],
    thead: 'ark-datatable-thead',
    columnResizer: 'ark-datatable-column-resizer',
    columnHeaderContent: 'ark-datatable-column-header-content',
    columnTitle: 'ark-datatable-column-title',
    columnFooter: 'ark-datatable-column-footer',
    sortIcon: 'ark-datatable-sort-icon',
    pcSortBadge: 'ark-datatable-sort-badge',
    filter: ({ instance }) => ({
        'ark-datatable-filter': true,
        'ark-datatable-inline-filter': instance.display === 'row',
        'ark-datatable-popover-filter': instance.display === 'menu'
    }),
    filterElementContainer: 'ark-datatable-filter-element-container',
    pcColumnFilterButton: 'ark-datatable-column-filter-button',
    pcColumnFilterClearButton: 'ark-datatable-column-filter-clear-button',
    filterOverlay: ({ instance }) => ({
        'ark-datatable-filter-overlay ark-component': true,
        'ark-datatable-filter-overlay-popover': instance.display === 'menu'
    }),
    filterConstraintList: 'ark-datatable-filter-constraint-list',

    filterConstraint: ({ selected }) => ({
        'ark-datatable-filter-constraint': true,
        'ark-datatable-filter-constraint-selected': selected
    }),
    filterConstraintSeparator: 'ark-datatable-filter-constraint-separator',
    filterOperator: 'ark-datatable-filter-operator',
    pcFilterOperatorDropdown: 'ark-datatable-filter-operator-dropdown',
    filterRuleList: 'ark-datatable-filter-rule-list',
    filterRule: 'ark-datatable-filter-rule',
    pcFilterConstraintDropdown: 'ark-datatable-filter-constraint-dropdown',
    pcFilterRemoveRuleButton: 'ark-datatable-filter-remove-rule-button',
    pcFilterAddRuleButton: 'ark-datatable-filter-add-rule-button',
    filterButtonbar: 'ark-datatable-filter-buttonbar',
    pcFilterClearButton: 'ark-datatable-filter-clear-button',
    pcFilterApplyButton: 'ark-datatable-filter-apply-button',
    tbody: ({ instance }) => ({
        'ark-datatable-tbody': true,
        'ark-datatable-frozen-tbody': instance.frozenValue || instance.frozenBodyTemplate,
        'ark-virtualscroller-content': instance.virtualScroll
    }),
    rowGroupHeader: 'ark-datatable-row-group-header',
    rowToggleButton: 'ark-datatable-row-toggle-button',
    rowToggleIcon: 'ark-datatable-row-toggle-icon',
    rowExpansion: 'ark-datatable-row-expansion',
    rowGroupFooter: 'ark-datatable-row-group-footer',
    emptyMessage: 'ark-datatable-empty-message',
    bodyCell: ({ instance }) => ({
        'ark-datatable-frozen-column': instance.columnProp('frozen')
    }),
    reorderableRowHandle: 'ark-datatable-reorderable-row-handle',
    pcRowEditorInit: 'ark-datatable-row-editor-init',
    pcRowEditorSave: 'ark-datatable-row-editor-save',
    pcRowEditorCancel: 'ark-datatable-row-editor-cancel',
    tfoot: 'ark-datatable-tfoot',
    footerCell: ({ instance }) => ({
        'ark-datatable-frozen-column': instance.columnProp('frozen')
    }),
    virtualScrollerSpacer: 'ark-datatable-virtualscroller-spacer',
    footer: 'ark-datatable-tfoot',
    columnResizeIndicator: 'ark-datatable-column-resize-indicator',
    rowReorderIndicatorUp: 'ark-datatable-row-reorder-indicator-up',
    rowReorderIndicatorDown: 'ark-datatable-row-reorder-indicator-down',
    sortableColumn: ({ instance }) => ({
        'ark-datatable-sortable-column': instance.isEnabled(),
        ' ark-datatable-column-sorted': instance.sorted
    }),
    sortableColumnIcon: 'ark-datatable-sort-icon',
    sortableColumnBadge: 'ark-sortable-column-badge',
    selectableRow: ({ instance }) => ({
        'ark-datatable-selectable-row': instance.isEnabled(),
        'ark-datatable-row-selected': instance.selected
    }),
    resizableColumn: 'ark-datatable-resizable-column',
    reorderableColumn: 'ark-datatable-reorderable-column',
    rowEditorCancel: 'ark-datatable-row-editor-cancel',
    frozenColumn: ({ instance }) => ({
        'ark-datatable-frozen-column': instance.frozen,
        'ark-datatable-frozen-column-left': instance.alignFrozenLeft === 'left'
    }),
    contextMenuRowSelected: ({ instance }) => ({
        'ark-datatable-contextmenu-row-selected': instance.selected
    })
};

const inlineStyles = {
    tableContainer: ({ instance }) => ({
        'max-height': instance.virtualScroll ? '' : instance.scrollHeight,
        overflow: 'auto'
    }),
    thead: { position: 'sticky' },
    tfoot: { position: 'sticky' },
    rowGroupHeader: ({ instance }) => ({
        top: instance.getFrozenRowGroupHeaderStickyPosition
    })
};

@Injectable()
export class TableStyle extends BaseStyle {
    name = 'datatable';

    style = style;

    classes = classes;

    inlineStyles = inlineStyles;
}

/**
 *
 * DataTable displays data in tabular format.
 *
 * [Live Demo](https://www.primeng.org/table/)
 *
 * @module tablestyle
 *
 */
export enum TableClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-datatable',
    /**
     * Class name of the mask element
     */
    mask = 'ark-datatable-mask',
    /**
     * Class name of the loading icon element
     */
    loadingIcon = 'ark-datatable-loading-icon',
    /**
     * Class name of the header element
     */
    header = 'ark-datatable-header',
    /**
     * Class name of the paginator element
     */
    pcPaginator = 'ark-datatable-paginator-[position]',
    /**
     * Class name of the table container element
     */
    tableContainer = 'ark-datatable-table-container',
    /**
     * Class name of the table element
     */
    table = 'ark-datatable-table',
    /**
     * Class name of the thead element
     */
    thead = 'ark-datatable-thead',
    /**
     * Class name of the column resizer element
     */
    columnResizer = 'ark-datatable-column-resizer',
    /**
     * Class name of the column header content element
     */
    columnHeaderContent = 'ark-datatable-column-header-content',
    /**
     * Class name of the column title element
     */
    columnTitle = 'ark-datatable-column-title',
    /**
     * Class name of the sort icon element
     */
    sortIcon = 'ark-datatable-sort-icon',
    /**
     * Class name of the sort badge element
     */
    pcSortBadge = 'ark-datatable-sort-badge',
    /**
     * Class name of the filter element
     */
    filter = 'ark-datatable-filter',
    /**
     * Class name of the filter element container element
     */
    filterElementContainer = 'ark-datatable-filter-element-container',
    /**
     * Class name of the column filter button element
     */
    pcColumnFilterButton = 'ark-datatable-column-filter-button',
    /**
     * Class name of the column filter clear button element
     */
    pcColumnFilterClearButton = 'ark-datatable-column-filter-clear-button',
    /**
     * Class name of the filter overlay element
     */
    filterOverlay = 'ark-datatable-filter-overlay',
    /**
     * Class name of the filter constraint list element
     */
    filterConstraintList = 'ark-datatable-filter-constraint-list',
    /**
     * Class name of the filter constraint element
     */
    filterConstraint = 'ark-datatable-filter-constraint',
    /**
     * Class name of the filter constraint separator element
     */
    filterConstraintSeparator = 'ark-datatable-filter-constraint-separator',
    /**
     * Class name of the filter operator element
     */
    filterOperator = 'ark-datatable-filter-operator',
    /**
     * Class name of the filter operator dropdown element
     */
    pcFilterOperatorDropdown = 'ark-datatable-filter-operator-dropdown',
    /**
     * Class name of the filter rule list element
     */
    filterRuleList = 'ark-datatable-filter-rule-list',
    /**
     * Class name of the filter rule element
     */
    filterRule = 'ark-datatable-filter-rule',
    /**
     * Class name of the filter constraint dropdown element
     */
    pcFilterConstraintDropdown = 'ark-datatable-filter-constraint-dropdown',
    /**
     * Class name of the filter remove rule button element
     */
    pcFilterRemoveRuleButton = 'ark-datatable-filter-remove-rule-button',
    /**
     * Class name of the filter add rule button element
     */
    pcFilterAddRuleButton = 'ark-datatable-filter-add-rule-button',
    /**
     * Class name of the filter buttonbar element
     */
    filterButtonbar = 'ark-datatable-filter-buttonbar',
    /**
     * Class name of the filter clear button element
     */
    pcFilterClearButton = 'ark-datatable-filter-clear-button',
    /**
     * Class name of the filter apply button element
     */
    pcFilterApplyButton = 'ark-datatable-filter-apply-button',
    /**
     * Class name of the tbody element
     */
    tbody = 'ark-datatable-tbody',
    /**
     * Class name of the row group header element
     */
    rowGroupHeader = 'ark-datatable-row-group-header',
    /**
     * Class name of the row toggle button element
     */
    rowToggleButton = 'ark-datatable-row-toggle-button',
    /**
     * Class name of the row toggle icon element
     */
    rowToggleIcon = 'ark-datatable-row-toggle-icon',
    /**
     * Class name of the row expansion element
     */
    rowExpansion = 'ark-datatable-row-expansion',
    /**
     * Class name of the row group footer element
     */
    rowGroupFooter = 'ark-datatable-row-group-footer',
    /**
     * Class name of the empty message element
     */
    emptyMessage = 'ark-datatable-empty-message',
    /**
     * Class name of the reorderable row handle element
     */
    reorderableRowHandle = 'ark-datatable-reorderable-row-handle',
    /**
     * Class name of the row editor init element
     */
    pcRowEditorInit = 'ark-datatable-row-editor-init',
    /**
     * Class name of the row editor save element
     */
    pcRowEditorSave = 'ark-datatable-row-editor-save',
    /**
     * Class name of the row editor cancel element
     */
    pcRowEditorCancel = 'ark-datatable-row-editor-cancel',
    /**
     * Class name of the tfoot element
     */
    tfoot = 'ark-datatable-tfoot',
    /**
     * Class name of the virtual scroller spacer element
     */
    virtualScrollerSpacer = 'ark-datatable-virtualscroller-spacer',
    /**
     * Class name of the footer element
     */
    footer = 'ark-datatable-footer',
    /**
     * Class name of the column resize indicator element
     */
    columnResizeIndicator = 'ark-datatable-column-resize-indicator',
    /**
     * Class name of the row reorder indicator up element
     */
    rowReorderIndicatorUp = 'ark-datatable-row-reorder-indicator-up',
    /**
     * Class name of the row reorder indicator down element
     */
    rowReorderIndicatorDown = 'ark-datatable-row-reorder-indicator-down',
    /**
     * Class name of the sortable column element
     */
    sortableColumn = 'ark-datatable-sortable-column',
    /**
     * Class name of the sortable column icon element
     */
    sortableColumnIcon = 'ark-sortable-column-icon',
    /**
     * Class name of the sortable column badge element
     */
    sortableColumnBadge = 'ark-sortable-column-badge',
    /**
     * Class name of the selectable row element
     */
    selectableRow = 'ark-datatable-selectable-row',
    /**
     * Class name of the resizable column element
     */
    resizableColumn = 'ark-datatable-resizable-column',
    /**
     * Class name of the row editor cancel element
     */
    rowEditorCancel = 'ark-datatable-row-editor-cancel',
    /**
     * Class name of the frozen column element
     */
    frozenColumn = 'ark-datatable-frozen-column',
    /**
     * Class name of the contextmenu row selected element
     */
    contextMenuRowSelected = 'ark-datatable-contextmenu-row-selected'
}
