import { Injectable } from '@angular/core';
import { BaseStyle } from 'ark-ng/base';

const style = /*css*/ `
/* For PrimeNG */
.ark-treetable {
    position: relative;
}

.ark-treetable table {
    border-collapse: collapse;
    width: 100%;
    table-layout: fixed;
}

.ark-treetable .ark-sortable-column {
    cursor: pointer;
    user-select: none;
}

.ark-treetable .ark-sortable-column .ark-column-title,
.ark-treetable .ark-sortable-column .ark-sortable-column-icon,
.ark-treetable .ark-sortable-column .ark-sortable-column-badge {
    vertical-align: middle;
}

.ark-treetable-sort-icon {
    color: dt('treetable.sort.icon.color');
    font-size: dt('treetable.sort.icon.size');
    width: dt('treetable.sort.icon.size');
    height: dt('treetable.sort.icon.size');
    transition: color dt('treetable.transition.duration');
}

.ark-treetable .ark-sortable-column .ark-sortable-column-badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
}

.ark-treetable-auto-layout>.ark-treetable-wrapper {
    overflow-x: auto;
}

.ark-treetable-auto-layout>.ark-treetable-wrapper>table {
    table-layout: auto;
}

.ark-treetable-hoverable-rows .ark-treetable-tbody>tr {
    cursor: pointer;
}

.ark-treetable-toggler {
    cursor: pointer;
    user-select: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    vertical-align: middle;
    overflow: hidden;
    position: relative;
}


/* Scrollable */
.ark-treetable-scrollable-wrapper {
    position: relative;
}

.ark-treetable-scrollable-header,
.ark-treetable-scrollable-footer {
    overflow: hidden;
    flex-shrink: 0;
}

.ark-treetable-scrollable-body {
    overflow: auto;
    position: relative;
}

.ark-treetable-virtual-table {
    position: absolute;
}

/* Frozen Columns */
.ark-treetable-frozen-view .ark-treetable-scrollable-body {
    overflow: hidden;
}

.ark-treetable-frozen-view>.ark-treetable-scrollable-body>table>.ark-treetable-tbody>tr>td:last-child {
    border-right: 0 none;
}

.ark-treetable-unfrozen-view {
    position: absolute;
    top: 0;
}

/* Flex Scrollable */
.ark-treetable-flex-scrollable {
    display: flex;
    flex-direction: column;
    flex: 1;
    height: 100%;
}

.ark-treetable-flex-scrollable .ark-treetable-scrollable-wrapper,
.ark-treetable-flex-scrollable .ark-treetable-scrollable-view {
    display: flex;
    flex-direction: column;
    flex: 1;
    height: 100%;
}

.ark-treetable-flex-scrollable .ark-treetable-virtual-scrollable-body {
    flex: 1;
}

/* Resizable */
.ark-treetable-resizable>.ark-treetable-wrapper {
    overflow-x: auto;
}

.ark-treetable-resizable .ark-treetable-thead>tr>th,
.ark-treetable-resizable .ark-treetable-tfoot>tr>td,
.ark-treetable-resizable .ark-treetable-tbody>tr>td {
    overflow: hidden;
}

.ark-treetable-resizable .ark-resizable-column {
    background-clip: padding-box;
    position: relative;
}

.ark-treetable-resizable-fit .ark-resizable-column:last-child .ark-column-resizer {
    display: none;
}

.ark-treetable .ark-column-resizer {
    display: block;
    position: absolute;
    top: 0;
    right: 0;
    margin: 0;
    width: dt('treetable.column.resizer.width');
    height: 100%;
    padding: 0px;
    cursor: col-resize;
    border: 1px solid transparent;
}

.ark-treetable .ark-column-resizer-helper {
    width: dt('treetable.resize.indicator.width');
    position: absolute;
    z-index: 10;
    display: none;
    background: dt('treetable.resize.indicator.color');
}

.ark-treetable .ark-row-editor-init,
.ark-treetable .ark-row-editor-save,
.ark-treetable .ark-row-editor-cancel {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    position: relative;
}


/* Reorder */
.ark-treetable-reorder-indicator-up,
.ark-treetable-reorder-indicator-down {
    position: absolute;
    display: none;
}

[ttReorderableColumn] {
    cursor: move;
}

/* Loader */
.ark-treetable-mask {
    position: absolute !important;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 2;
}

.ark-treetable-loading-icon {
    font-size: dt('treetable.loading.icon.size');
    width: dt('treetable.loading.icon.size');
    height: dt('treetable.loading.icon.size');
}

/* Virtual Scroll */
.ark-treetable .ark-scroller-loading {
    transform: none !important;
    min-height: 0;
    position: sticky;
    top: 0;
    left: 0;
}

.ark-treetable .ark-paginator-top {
    border-color: dt('treetable.paginator.top.border.color');
    border-style: solid;
    border-width: dt('treetable.paginator.top.border.width');
}

.ark-treetable .ark-paginator-bottom {
    border-color: dt('treetable.paginator.bottom.border.color');
    border-style: solid;
    border-width: dt('treetable.paginator.bottom.border.width');
}

.ark-treetable .ark-treetable-header {
    background: dt('treetable.header.background');
    color: dt('treetable.header.color');
    border-color: dt('treetable.header.border.color');
    border-style: solid;
    border-width: dt('treetable.header.border.width');
    padding: dt('treetable.header.padding');
    font-weight: dt('treetable.column.title.font.weight');
}

.ark-treetable .ark-treetable-footer {
    background: dt('treetable.footer.background');
    color: dt('treetable.footer.color');
    border-color: dt('treetable.footer.border.color');
    border-style: solid;
    border-width: dt('treetable.footer.border.width');
    padding: dt('treetable.footer.padding');
    font-weight: dt('treetable.column.footer.font.weight');
}

.ark-treetable .ark-treetable-thead>tr>th {
    padding: dt('treetable.header.cell.padding');
    background: dt('treetable.header.cell.background');
    border-color: dt('treetable.header.cell.border.color');
    border-style: solid;
    border-width: 0 0 1px 0;
    color: dt('treetable.header.cell.color');
    font-weight: dt('treetable.column.title.font.weight');
    text-align: start;
    transition: background dt('treetable.transition.duration'), color dt('treetable.transition.duration'), border-color dt('treetable.transition.duration'),
            outline-color dt('treetable.transition.duration'), box-shadow dt('treetable.transition.duration');
}

.ark-treetable .ark-treetable-tfoot>tr>td {
    text-align: start;
    padding: dt('treetable.footer.cell.padding');
    border-color: dt('treetable.footer.cell.border.color');
    border-style: solid;
    border-width: 0 0 1px 0;
    color: dt('treetable.footer.cell.color');
    background: dt('treetable.footer.cell.background');
    font-weight: dt('treetable.column.footer.font.weight');
}

.ark-treetable .ark-sortable-column {
    cursor: pointer;
    user-select: none;
    outline-color: transparent;
    vertical-align: middle;
}

.ark-treetable .ark-sortable-column .ark-sortable-column-icon {
    color: dt('treetable.sort.icon.color');
    transition: color dt('treetable.transition.duration');
}


.ark-treetable .ark-sortable-column:not(.ark-treetable-column-sorted):hover {
    background: dt('treetable.header.cell.hover.background');
    color: dt('treetable.header.cell.hover.color');
}

.ark-treetable .ark-sortable-column:not(.ark-treetable-column-sorted):hover .ark-treetable-sort-icon {
    color: dt('treetable.sort.icon.hover.color');
}

.ark-treetable .ark-sortable-column.ark-treetable-column-sorted {
    background: dt('treetable.header.cell.selected.background');
    color: dt('treetable.header.cell.selected.color');
}

.ark-treetable .ark-sortable-column.ark-treetable-column-sorted .ark-treetable-sort-icon {
    color: dt('treetable.header.cell.selected.color');
}

.ark-treetable .ark-sortable-column:focus-visible {
    box-shadow: dt('treetable.header.cell.focus.ring.shadow');
    outline: dt('treetable.header.cell.focus.ring.width') dt('treetable.header.cell.focus.ring.style') dt('treetable.header.cell.focus.ring.color');
    outline-offset: dt('treetable.header.cell.focus.ring.offset');
}

.ark-treetable-hoverable .ark-treetable-selectable-row {
    cursor: pointer;
}

.ark-treetable .ark-treetable-tbody > tr {
    outline-color: transparent;
    background: dt('treetable.row.background');
    color: dt('treetable.row.color');
}

.ark-treetable .ark-treetable-tbody>tr>td {
    text-align: start;
    border-color: dt('treetable.body.cell.border.color');
    border-style: solid;
    border-width: 0 0 1px 0;
    padding: dt('treetable.body.cell.padding');
}

.ark-treetable .ark-treetable-tbody>tr>td .ark-treetable-toggler {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    position: relative;
    width: dt('treetable.node.toggle.button.size');
    height: dt('treetable.node.toggle.button.size');
    color: dt('treetable.node.toggle.button.color');
    border: 0 none;
    background: transparent;
    cursor: pointer;
    border-radius: dt('treetable.node.toggle.button.border.radius');
    transition: background dt('treetable.transition.duration'), color dt('treetable.transition.duration'), border-color dt('treetable.transition.duration'),
            outline-color dt('treetable.transition.duration'), box-shadow dt('treetable.transition.duration');
    outline-color: transparent;
    user-select: none;
}

.ark-treetable .ark-treetable-tbody>tr>td .ark-treetable-toggler:enabled:hover {
    color: dt('treetable.node.toggle.button.hover.color');
    background: dt('treetable.node.toggle.button.hover.background');
}

.ark-treetable .ark-treetable-tbody>tr>tr.treetable-row-selected .ark-treetable-toggler:hover {
    background: dt('treetable.node.toggle.button.selected.hover.background');
    color: dt('treetable.node.toggle.button.selected.hover.color');
}

.ark-treetable .ark-treetable-tbody>tr>td .ark-treetable-toggler:focus-visible {
    box-shadow: dt('treetable.node.toggle.button.focus.ring.shadow');
    outline: dt('treetable.node.toggle.button.focus.ring.width') dt('treetable.node.toggle.button.focus.ring.style') dt('treetable.node.toggle.button.focus.ring.color');
    outline-offset: dt('treetable.node.toggle.button.focus.ring.offset');
}


.ark-treetable .ark-treetable-tbody>tr.ark-treetable-row-selected {
    background: dt('treetable.row.selected.background');
    color: dt('treetable.row.selected.color');
}

.ark-treetable-tbody > tr:focus-visible,
.ark-treetable-tbody > tr.ark-treetable-contextmenu-row-selected {
    box-shadow: dt('treetable.row.focus.ring.shadow');
    outline: dt('treetable.row.focus.ring.width') dt('treetable.row.focus.ring.style') dt('treetable.row.focus.ring.color');
    outline-offset: dt('treetable.row.focus.ring.offset');
}

.ark-treetable .ark-treetable-tbody>tr.ark-treetable-row-selected .ark-treetable-toggler {
    color: inherit;
}

.ark-treetable .ark-treetable-tbody>tr.ark-treetable-row-selected .ark-treetable-toggler:hover {
    background: dt('treetable.node.toggle.button.selected.hover.background');
    color: dt('treetable.node.toggle.button.selected.hover.color');
}

.ark-treetable.ark-treetable-hoverable-rows .ark-treetable-tbody>tr:not(.ark-treetable-row-selected):hover {
    background: dt('treetable.row.hover.background');
    color: dt('treetable.row.hover.color');
}

.ark-treetable-gridlines .ark-treetable-header {
    border-width: 1px 1px 0 1px;
}

.ark-treetable-gridlines .ark-treetable-footer {
    border-width: 0 1px 1px 1px;
}

.ark-treetable-gridlines .ark-treetable-paginator-top {
    border-width: 1px 1px 0 1px;
}

.ark-treetable-gridlines .ark-treetable-paginator-bottom {
    border-width: 0 1px 1px 1px;
}

.ark-treetable-gridlines .ark-treetable-thead > tr > th {
    border-width: 1px 0 1px 1px;
}

.ark-treetable-gridlines .ark-treetable-thead > tr > th:last-child {
    border-width: 1px;
}

.ark-treetable-gridlines .ark-treetable-tbody > tr > td {
    border-width: 1px 0 0 1px;
}

.ark-treetable-gridlines .ark-treetable-tbody > tr > td:last-child {
    border-width: 1px 1px 0 1px;
}

.ark-treetable-gridlines .ark-treetable-tbody > tr:last-child > td {
    border-width: 1px 0 1px 1px;
}

.ark-treetable-gridlines .ark-treetable-tbody > tr:last-child > td:last-child {
    border-width: 1px;
}

.ark-treetable-gridlines .ark-treetable-tfoot > tr > td {
    border-width: 1px 0 1px 1px;
}

.ark-treetable-gridlines .ark-treetable-tfoot > tr > td:last-child {
    border-width: 1px 1px 1px 1px;
}

.ark-treetable.ark-treetable-gridlines .ark-treetable-thead + .ark-treetable-tfoot > tr > td {
    border-width: 0 0 1px 1px;
}

.ark-treetable.ark-treetable-gridlines .ark-treetable-thead + .ark-treetable-tfoot > tr > td:last-child {
    border-width: 0 1px 1px 1px;
}

.ark-treetable.ark-treetable-gridlines:has(.ark-treetable-thead):has(.ark-treetable-tbody) .ark-treetable-tbody > tr > td {
    border-width: 0 0 1px 1px;
}

.ark-treetable.ark-treetable-gridlines:has(.ark-treetable-thead):has(.ark-treetable-tbody) .ark-treetable-tbody > tr > td:last-child {
    border-width: 0 1px 1px 1px;
}

.ark-treetable.ark-treetable-gridlines:has(.ark-treetable-tbody):has(.ark-treetable-tfoot) .ark-treetable-tbody > tr:last-child > td {
    border-width: 0 0 0 1px;
}

.ark-treetable.ark-treetable-gridlines:has(.ark-treetable-tbody):has(.ark-treetable-tfoot) .ark-treetable-tbody > tr:last-child > td:last-child {
    border-width: 0 1px 0 1px;
}

.ark-treetable.ark-treetable-sm .ark-treetable-header {
    padding: 0.65625rem 0.875rem;
}

.ark-treetable.ark-treetable-sm .ark-treetable-thead>tr>th {
    padding: 0.375rem 0.5rem;
}

.ark-treetable.ark-treetable-sm .ark-treetable-tbody>tr>td {
    padding: 0.375rem 0.5rem;
}

.ark-treetable.ark-treetable-sm .ark-treetable-tfoot>tr>td {
    padding: 0.375rem 0.5rem;
}

.ark-treetable.ark-treetable-sm .ark-treetable-footer {
    padding: 0.375rem 0.5rem;
}

.ark-treetable.ark-treetable-lg .ark-treetable-header {
    padding: 0.9375rem 1.25rem;
}

.ark-treetable.ark-treetable-lg .ark-treetable-thead>tr>th {
    padding: 0.9375rem 1.25rem;
}

.ark-treetable.ark-treetable-lg .ark-treetable-tbody>tr>td {
    padding: 0.9375rem 1.25rem;
}

.ark-treetable.ark-treetable-lg .ark-treetable-tfoot>tr>td {
    padding: 0.9375rem 1.25rem;
}

.ark-treetable.ark-treetable-lg .ark-treetable-footer {
    padding: 0.9375rem 1.25rem;
}

ark-treetabletoggler + ark-treetablecheckbox .ark-checkbox,
ark-treetable-toggler + ark-treetable-checkbox .ark-checkbox,
ark-tree-table-toggler + ark-tree-table-checkbox .ark-checkbox {
    vertical-align: middle;
}

ark-treetabletoggler + ark-treetablecheckbox + span,
ark-treetable-toggler + ark-treetable-checkbox + span,
ark-tree-table-toggler + ark-tree-table-checkbox + span {
    vertical-align: middle;
}

ark-treetable-sort-icon {
    display: inline-flex;
    align-items: center;
    gap: dt('treetable.header.cell.gap');
}
`;

const classes = {
    root: ({ instance }) => [
        'ark-treetable ark-component',
        {
            'ark-treetable-gridlines': instance.showGridlines,
            'ark-treetable-hoverable-rows': instance.rowHover || instance.selectionMode === 'single' || instance.selectionMode === 'multiple',
            'ark-treetable-auto-layout': instance.autoLayout,
            'ark-treetable-resizable': instance.resizableColumns,
            'ark-treetable-resizable-fit': instance.resizableColumns && instance.columnResizeMode === 'fit',
            'ark-treetable-flex-scrollable': instance.scrollable && instance.scrollHeight === 'flex'
        }
    ],
    loading: 'ark-treetable-loading',
    mask: 'ark-treetable-mask ark-overlay-mask',
    loadingIcon: 'ark-treetable-loading-icon',
    header: 'ark-treetable-header',
    pcPaginator: ({ instance }) => ['ark-treetable-paginator-' + instance.paginatorPosition, instance.paginatorStyleClass],
    tableContainer: 'ark-treetable-table-container',
    table: ({ instance }) => ({
        'ark-treetable-table': true,
        'ark-treetable-scrollable-table': instance.scrollable,
        'ark-treetable-resizable-table': instance.resizableColumns,
        'ark-treetable-resizable-table-fit': instance.resizableColumns && instance.columnResizeMode === 'fit'
    }),
    thead: 'ark-treetable-thead',
    sortableColumn: ({ instance }) => ({
        'ark-sortable-column': instance.isEnabled(),
        'ark-treetable-column-sorted': instance.sorted
    }),
    sortableColumnIcon: 'ark-treetable-sort-icon',
    sortableColumnBadge: 'ark-sortable-column-badge',
    columnResizer: 'ark-treetable-column-resizer',
    columnHeaderContent: 'ark-treetable-column-header-content',
    columnTitle: 'ark-treetable-column-title',
    sortIcon: 'ark-treetable-sort-icon',
    pcSortBadge: 'ark-treetable-sort-badge',
    tbody: 'ark-treetable-tbody',
    row: ({ instance }) => ({
        'ark-treetable-row-selected': instance.selected
    }),
    contextMenuRow: ({ instance }) => ({
        'ark-treetable-contextmenu-row-selected': instance.selected
    }),
    toggler: 'ark-treetable-toggler',
    nodeToggleButton: 'ark-treetable-node-toggle-button',
    nodeToggleIcon: 'ark-treetable-node-toggle-icon',
    pcNodeCheckbox: 'ark-treetable-node-checkbox',
    tfoot: 'ark-treetable-tfoot',
    footerCell: ({ instance }) => ({
        'ark-treetable-frozen-column': instance.columnProp('frozen')
    }),
    footer: 'ark-treetable-footer',
    columnResizeIndicator: 'ark-treetable-column-resize-indicator',
    wrapper: 'ark-treetable-wrapper',
    scrollableWrapper: 'ark-treetable-scrollable-wrapper',
    scrollableView: 'ark-treetable-scrollable-view',
    frozenView: 'ark-treetable-frozen-view',
    columnResizerHelper: 'ark-column-resizer-helper',
    reorderIndicatorUp: 'ark-treetable-reorder-indicator-up',
    reorderIndicatorDown: 'ark-treetable-reorder-indicator-down',
    scrollableHeader: 'ark-treetable-scrollable-header',
    scrollableHeaderBox: 'ark-treetable-scrollable-header-box',
    scrollableHeaderTable: 'ark-treetable-scrollable-header-table',
    scrollableBody: 'ark-treetable-scrollable-body',
    scrollableFooter: 'ark-treetable-scrollable-footer',
    scrollableFooterBox: 'ark-treetable-scrollable-footer-box',
    scrollableFooterTable: 'ark-treetable-scrollable-footer-table'
};

@Injectable()
export class TreeTableStyle extends BaseStyle {
    name = 'treetable';

    style = style;

    classes = classes;
}

/**
 *
 * TreeTable is used to display hierarchical data in tabular format.
 *
 * [Live Demo](https://www.primeng.org/treetable/)
 *
 * @module treetablestyle
 *
 */
export enum TreeTableClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-treetable',
    /**
     * Class name of the loading element
     */
    loading = 'ark-treetable-loading',
    /**
     * Class name of the mask element
     */
    mask = 'ark-treetable-mask',
    /**
     * Class name of the loading icon element
     */
    loadingIcon = 'ark-treetable-loading-icon',
    /**
     * Class name of the header element
     */
    header = 'ark-treetable-header',
    /**
     * Class name of the paginator element
     */
    pcPaginator = 'ark-treetable-paginator-[position]',
    /**
     * Class name of the table container element
     */
    tableContainer = 'ark-treetable-table-container',
    /**
     * Class name of the table element
     */
    table = 'ark-treetable-table',
    /**
     * Class name of the thead element
     */
    thead = 'ark-treetable-thead',
    /**
     * Class name of the column resizer element
     */
    columnResizer = 'ark-treetable-column-resizer',
    /**
     * Class name of the column title element
     */
    columnTitle = 'ark-treetable-column-title',
    /**
     * Class name of the sort icon element
     */
    sortIcon = 'ark-treetable-sort-icon',
    /**
     * Class name of the sort badge element
     */
    pcSortBadge = 'ark-treetable-sort-badge',
    /**
     * Class name of the tbody element
     */
    tbody = 'ark-treetable-tbody',
    /**
     * Class name of the node toggle button element
     */
    nodeToggleButton = 'ark-treetable-node-toggle-button',
    /**
     * Class name of the node toggle icon element
     */
    nodeToggleIcon = 'ark-treetable-node-toggle-icon',
    /**
     * Class name of the node checkbox element
     */
    pcNodeCheckbox = 'ark-treetable-node-checkbox',
    /**
     * Class name of the empty message element
     */
    emptyMessage = 'ark-treetable-empty-message',
    /**
     * Class name of the tfoot element
     */
    tfoot = 'ark-treetable-tfoot',
    /**
     * Class name of the footer element
     */
    footer = 'ark-treetable-footer',
    /**
     * Class name of the column resize indicator element
     */
    columnResizeIndicator = 'ark-treetable-column-resize-indicator',
    /**
     * Class name of the wrapper element
     */
    wrapper = 'ark-treetable-wrapper',
    /**
     * Class name of the scrollable wrapper element
     */
    scrollableWrapper = 'ark-treetable-scrollable-wrapper',
    /**
     * Class name of the scrollable view element
     */
    scrollableView = 'ark-treetable-scrollable-view',
    /**
     * Class name of the frozen view element
     */
    frozenView = 'ark-treetable-frozen-view',
    /**
     * Class name of the column resizer helper element
     */
    columnResizerHelper = 'ark-treetable-column-resizer-helper',
    /**
     * Class name of the reorder indicator up element
     */
    reorderIndicatorUp = 'ark-treetable-reorder-indicator-up',
    /**
     * Class name of the reorder indicator down element
     */
    reorderIndicatorDown = 'ark-treetable-reorder-indicator-down',
    /**
     * Class name of the scrollable header element
     */
    scrollableHeader = 'ark-treetable-scrollable-header',
    /**
     * Class name of the scrollable header box element
     */
    scrollableHeaderBox = 'ark-treetable-scrollable-header-box',
    /**
     * Class name of the scrollable header table element
     */
    scrollableHeaderTable = 'ark-treetable-scrollable-header-table',
    /**
     * Class name of the scrollable body element
     */
    scrollableBody = 'ark-treetable-scrollable-body',
    /**
     * Class name of the scrollable footer element
     */
    scrollableFooter = 'ark-treetable-scrollable-footer',
    /**
     * Class name of the scrollable footer box element
     */
    scrollableFooterBox = 'ark-treetable-scrollable-footer-box',
    /**
     * Class name of the scrollable footer table element
     */
    scrollableFooterTable = 'ark-treetable-scrollable-footer-table',
    /**
     * Class name of the sortable column icon element
     */
    sortableColumnIcon = 'ark-sortable-column-icon'
}

export interface TreeTableStyle extends BaseStyle {}
