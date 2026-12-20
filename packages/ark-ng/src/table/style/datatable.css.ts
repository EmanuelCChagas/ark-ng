export const style = /*css*/ `
    .ark-datatable {
        position: relative;
        display: block;
    }

    .ark-datatable-table {
        border-spacing: 0;
        border-collapse: separate;
        width: 100%;
    }

    .ark-datatable-scrollable > .ark-datatable-table-container {
        position: relative;
    }

    .ark-datatable-scrollable-table > .ark-datatable-thead {
        inset-block-start: 0;
        z-index: 1;
    }

    .ark-datatable-scrollable-table > .ark-datatable-frozen-tbody {
        position: sticky;
        z-index: 1;
    }

    .ark-datatable-scrollable-table > .ark-datatable-tfoot {
        inset-block-end: 0;
        z-index: 1;
    }

    .ark-datatable-scrollable .ark-datatable-frozen-column {
        position: sticky;
    }

    .ark-datatable-scrollable th.ark-datatable-frozen-column {
        z-index: 1;
    }

    .ark-datatable-scrollable td.ark-datatable-frozen-column {
        background: inherit;
    }

    .ark-datatable-scrollable > .ark-datatable-table-container > .ark-datatable-table > .ark-datatable-thead,
    .ark-datatable-scrollable > .ark-datatable-table-container > .ark-virtualscroller > .ark-datatable-table > .ark-datatable-thead {
        background: dt('datatable.header.cell.background');
    }

    .ark-datatable-scrollable > .ark-datatable-table-container > .ark-datatable-table > .ark-datatable-tfoot,
    .ark-datatable-scrollable > .ark-datatable-table-container > .ark-virtualscroller > .ark-datatable-table > .ark-datatable-tfoot {
        background: dt('datatable.footer.cell.background');
    }

    .ark-datatable-flex-scrollable {
        display: flex;
        flex-direction: column;
        height: 100%;
    }

    .ark-datatable-flex-scrollable > .ark-datatable-table-container {
        display: flex;
        flex-direction: column;
        flex: 1;
        height: 100%;
    }

    .ark-datatable-fill-viewport {
        display: flex;
        flex-direction: column;
        flex: 1 1 auto;
        height: 100%;
        min-height: 0;
    }

    .ark-datatable-fill-viewport > .ark-datatable-table-container {
        flex: 1 1 auto;
        min-height: 0;
        overflow: auto;
    }

    .ark-datatable-scrollable-table > .ark-datatable-tbody > .ark-datatable-row-group-header {
        position: sticky;
        z-index: 1;
    }

    .ark-datatable-resizable-table > .ark-datatable-thead > tr > th,
    .ark-datatable-resizable-table > .ark-datatable-tfoot > tr > td,
    .ark-datatable-resizable-table > .ark-datatable-tbody > tr > td {
        overflow: hidden;
        white-space: nowrap;
    }

    .ark-datatable-resizable-table > .ark-datatable-thead > tr > th.ark-datatable-resizable-column:not(.ark-datatable-frozen-column) {
        background-clip: padding-box;
        position: relative;
    }

    .ark-datatable-resizable-table-fit > .ark-datatable-thead > tr > th.ark-datatable-resizable-column:last-child .ark-datatable-column-resizer {
        display: none;
    }

    .ark-datatable-column-resizer {
        display: block;
        position: absolute;
        inset-block-start: 0;
        inset-inline-end: 0;
        margin: 0;
        width: dt('datatable.column.resizer.width');
        height: 100%;
        padding: 0;
        cursor: col-resize;
        border: 1px solid transparent;
    }

    .ark-datatable-column-header-content {
        display: flex;
        align-items: center;
        gap: dt('datatable.header.cell.gap');
    }

    .ark-datatable-column-resize-indicator {
        width: dt('datatable.resize.indicator.width');
        position: absolute;
        z-index: 10;
        display: none;
        background: dt('datatable.resize.indicator.color');
    }

    .ark-datatable-row-reorder-indicator-up,
    .ark-datatable-row-reorder-indicator-down {
        position: absolute;
        display: none;
    }

    .ark-datatable-reorderable-column,
    .ark-datatable-reorderable-row-handle {
        cursor: move;
    }

    .ark-datatable-mask {
        position: absolute;
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 2;
    }

    .ark-datatable-inline-filter {
        display: flex;
        align-items: center;
        width: 100%;
        gap: dt('datatable.filter.inline.gap');
    }

    .ark-datatable-inline-filter .ark-datatable-filter-element-container {
        flex: 1 1 auto;
        width: 1%;
    }

    .ark-datatable-filter-overlay {
        background: dt('datatable.filter.overlay.select.background');
        color: dt('datatable.filter.overlay.select.color');
        border: 1px solid dt('datatable.filter.overlay.select.border.color');
        border-radius: dt('datatable.filter.overlay.select.border.radius');
        box-shadow: dt('datatable.filter.overlay.select.shadow');
        min-width: 12.5rem;
    }

    .ark-datatable-filter-constraint-list {
        margin: 0;
        list-style: none;
        display: flex;
        flex-direction: column;
        padding: dt('datatable.filter.constraint.list.padding');
        gap: dt('datatable.filter.constraint.list.gap');
    }

    .ark-datatable-filter-constraint {
        padding: dt('datatable.filter.constraint.padding');
        color: dt('datatable.filter.constraint.color');
        border-radius: dt('datatable.filter.constraint.border.radius');
        cursor: pointer;
        transition:
            background dt('datatable.transition.duration'),
            color dt('datatable.transition.duration'),
            border-color dt('datatable.transition.duration'),
            box-shadow dt('datatable.transition.duration');
    }

    .ark-datatable-filter-constraint-selected {
        background: dt('datatable.filter.constraint.selected.background');
        color: dt('datatable.filter.constraint.selected.color');
    }

    .ark-datatable-filter-constraint:not(.ark-datatable-filter-constraint-selected):not(.ark-disabled):hover {
        background: dt('datatable.filter.constraint.focus.background');
        color: dt('datatable.filter.constraint.focus.color');
    }

    .ark-datatable-filter-constraint:focus-visible {
        outline: 0 none;
        background: dt('datatable.filter.constraint.focus.background');
        color: dt('datatable.filter.constraint.focus.color');
    }

    .ark-datatable-filter-constraint-selected:focus-visible {
        outline: 0 none;
        background: dt('datatable.filter.constraint.selected.focus.background');
        color: dt('datatable.filter.constraint.selected.focus.color');
    }

    .ark-datatable-filter-constraint-separator {
        border-block-start: 1px solid dt('datatable.filter.constraint.separator.border.color');
    }

    .ark-datatable-popover-filter {
        display: inline-flex;
        margin-inline-start: auto;
    }

    .ark-datatable-filter-overlay-popover {
        background: dt('datatable.filter.overlay.popover.background');
        color: dt('datatable.filter.overlay.popover.color');
        border: 1px solid dt('datatable.filter.overlay.popover.border.color');
        border-radius: dt('datatable.filter.overlay.popover.border.radius');
        box-shadow: dt('datatable.filter.overlay.popover.shadow');
        min-width: 12.5rem;
        padding: dt('datatable.filter.overlay.popover.padding');
        display: flex;
        flex-direction: column;
        gap: dt('datatable.filter.overlay.popover.gap');
    }

    .ark-datatable-filter-operator-dropdown {
        width: 100%;
    }

    .ark-datatable-filter-rule-list,
    .ark-datatable-filter-rule {
        display: flex;
        flex-direction: column;
        gap: dt('datatable.filter.overlay.popover.gap');
    }

    .ark-datatable-filter-rule {
        border-block-end: 1px solid dt('datatable.filter.rule.border.color');
        padding-bottom: dt('datatable.filter.overlay.popover.gap');
    }

    .ark-datatable-filter-rule:last-child {
        border-block-end: 0 none;
        padding-bottom: 0;
    }

    .ark-datatable-filter-add-rule-button {
        width: 100%;
    }

    .ark-datatable-filter-remove-rule-button {
        width: 100%;
    }

    .ark-datatable-filter-buttonbar {
        padding: 0;
        display: flex;
        align-items: center;
        justify-content: space-between;
    }

    .ark-datatable-virtualscroller-spacer {
        display: flex;
    }

    .ark-datatable .ark-virtualscroller .ark-virtualscroller-loading {
        transform: none !important;
        min-height: 0;
        position: sticky;
        inset-block-start: 0;
        inset-inline-start: 0;
    }

    .ark-datatable-paginator-top {
        border-color: dt('datatable.paginator.top.border.color');
        border-style: solid;
        border-width: dt('datatable.paginator.top.border.width');
    }

    .ark-datatable-paginator-bottom {
        border-color: dt('datatable.paginator.bottom.border.color');
        border-style: solid;
        border-width: dt('datatable.paginator.bottom.border.width');
    }

    .ark-datatable-header {
        background: dt('datatable.header.background');
        color: dt('datatable.header.color');
        border-color: dt('datatable.header.border.color');
        border-style: solid;
        border-width: dt('datatable.header.border.width');
        padding: dt('datatable.header.padding');
    }

    .ark-datatable-footer {
        background: dt('datatable.footer.background');
        color: dt('datatable.footer.color');
        border-color: dt('datatable.footer.border.color');
        border-style: solid;
        border-width: dt('datatable.footer.border.width');
        padding: dt('datatable.footer.padding');
    }

    .ark-datatable-header-cell {
        padding: dt('datatable.header.cell.padding');
        background: dt('datatable.header.cell.background');
        border-color: dt('datatable.header.cell.border.color');
        border-style: solid;
        border-width: 0 0 1px 0;
        color: dt('datatable.header.cell.color');
        font-weight: normal;
        text-align: start;
        transition:
            background dt('datatable.transition.duration'),
            color dt('datatable.transition.duration'),
            border-color dt('datatable.transition.duration'),
            outline-color dt('datatable.transition.duration'),
            box-shadow dt('datatable.transition.duration');
    }

    .ark-datatable-column-title {
        font-weight: dt('datatable.column.title.font.weight');
    }

    .ark-datatable-tbody > tr {
        outline-color: transparent;
        background: dt('datatable.row.background');
        color: dt('datatable.row.color');
        transition:
            background dt('datatable.transition.duration'),
            color dt('datatable.transition.duration'),
            border-color dt('datatable.transition.duration'),
            outline-color dt('datatable.transition.duration'),
            box-shadow dt('datatable.transition.duration');
    }

    .ark-datatable-tbody > tr > td {
        text-align: start;
        border-color: dt('datatable.body.cell.border.color');
        border-style: solid;
        border-width: 0 0 1px 0;
        padding: dt('datatable.body.cell.padding');
    }

    .ark-datatable-hoverable .ark-datatable-tbody > tr:not(.ark-datatable-row-selected):hover {
        background: dt('datatable.row.hover.background');
        color: dt('datatable.row.hover.color');
    }

    .ark-datatable-tbody > tr.ark-datatable-row-selected {
        background: dt('datatable.row.selected.background');
        color: dt('datatable.row.selected.color');
    }

    .ark-datatable-tbody > tr:has(+ .ark-datatable-row-selected) > td {
        border-block-end-color: dt('datatable.body.cell.selected.border.color');
    }

    .ark-datatable-tbody > tr.ark-datatable-row-selected > td {
        border-block-end-color: dt('datatable.body.cell.selected.border.color');
    }

    .ark-datatable-tbody > tr:focus-visible,
    .ark-datatable-tbody > tr.ark-datatable-contextmenu-row-selected {
        box-shadow: dt('datatable.row.focus.ring.shadow');
        outline: dt('datatable.row.focus.ring.width') dt('datatable.row.focus.ring.style') dt('datatable.row.focus.ring.color');
        outline-offset: dt('datatable.row.focus.ring.offset');
    }

    .ark-datatable-tfoot > tr > td {
        text-align: start;
        padding: dt('datatable.footer.cell.padding');
        border-color: dt('datatable.footer.cell.border.color');
        border-style: solid;
        border-width: 0 0 1px 0;
        color: dt('datatable.footer.cell.color');
        background: dt('datatable.footer.cell.background');
    }

    .ark-datatable-column-footer {
        font-weight: dt('datatable.column.footer.font.weight');
    }

    .ark-datatable-sortable-column {
        cursor: pointer;
        user-select: none;
        outline-color: transparent;
    }

    .ark-datatable-column-title,
    .ark-datatable-sort-icon,
    .ark-datatable-sort-badge {
        vertical-align: middle;
    }

    .ark-datatable-sort-icon {
        color: dt('datatable.sort.icon.color');
        font-size: dt('datatable.sort.icon.size');
        width: dt('datatable.sort.icon.size');
        height: dt('datatable.sort.icon.size');
        transition: color dt('datatable.transition.duration');
    }

    .ark-datatable-sortable-column:not(.ark-datatable-column-sorted):hover {
        background: dt('datatable.header.cell.hover.background');
        color: dt('datatable.header.cell.hover.color');
    }

    .ark-datatable-sortable-column:not(.ark-datatable-column-sorted):hover .ark-datatable-sort-icon {
        color: dt('datatable.sort.icon.hover.color');
    }

    .ark-datatable-column-sorted {
        background: dt('datatable.header.cell.selected.background');
        color: dt('datatable.header.cell.selected.color');
    }

    .ark-datatable-column-sorted .ark-datatable-sort-icon {
        color: dt('datatable.header.cell.selected.color');
    }

    .ark-datatable-sortable-column:focus-visible {
        box-shadow: dt('datatable.header.cell.focus.ring.shadow');
        outline: dt('datatable.header.cell.focus.ring.width') dt('datatable.header.cell.focus.ring.style') dt('datatable.header.cell.focus.ring.color');
        outline-offset: dt('datatable.header.cell.focus.ring.offset');
    }

    .ark-datatable-hoverable .ark-datatable-selectable-row {
        cursor: pointer;
    }

    .ark-datatable-tbody > tr.ark-datatable-dragpoint-top > td {
        box-shadow: inset 0 2px 0 0 dt('datatable.drop.point.color');
    }

    .ark-datatable-tbody > tr.ark-datatable-dragpoint-bottom > td {
        box-shadow: inset 0 -2px 0 0 dt('datatable.drop.point.color');
    }

    .ark-datatable-loading-icon {
        font-size: dt('datatable.loading.icon.size');
        width: dt('datatable.loading.icon.size');
        height: dt('datatable.loading.icon.size');
    }

    .ark-datatable-gridlines .ark-datatable-header {
        border-width: 1px 1px 0 1px;
    }

    .ark-datatable-gridlines .ark-datatable-footer {
        border-width: 0 1px 1px 1px;
    }

    .ark-datatable-gridlines .ark-datatable-paginator-top {
        border-width: 1px 1px 0 1px;
    }

    .ark-datatable-gridlines .ark-datatable-paginator-bottom {
        border-width: 0 1px 1px 1px;
    }

    .ark-datatable-gridlines .ark-datatable-thead > tr > th {
        border-width: 1px 0 1px 1px;
    }

    .ark-datatable-gridlines .ark-datatable-thead > tr > th:last-child {
        border-width: 1px;
    }

    .ark-datatable-gridlines .ark-datatable-tbody > tr > td {
        border-width: 1px 0 0 1px;
    }

    .ark-datatable-gridlines .ark-datatable-tbody > tr > td:last-child {
        border-width: 1px 1px 0 1px;
    }

    .ark-datatable-gridlines .ark-datatable-tbody > tr:last-child > td {
        border-width: 1px 0 1px 1px;
    }

    .ark-datatable-gridlines .ark-datatable-tbody > tr:last-child > td:last-child {
        border-width: 1px;
    }

    .ark-datatable-gridlines .ark-datatable-tfoot > tr > td {
        border-width: 1px 0 1px 1px;
    }

    .ark-datatable-gridlines .ark-datatable-tfoot > tr > td:last-child {
        border-width: 1px 1px 1px 1px;
    }

    .ark-datatable.ark-datatable-gridlines .ark-datatable-thead + .ark-datatable-tfoot > tr > td {
        border-width: 0 0 1px 1px;
    }

    .ark-datatable.ark-datatable-gridlines .ark-datatable-thead + .ark-datatable-tfoot > tr > td:last-child {
        border-width: 0 1px 1px 1px;
    }

    .ark-datatable.ark-datatable-gridlines:has(.ark-datatable-thead):has(.ark-datatable-tbody) .ark-datatable-tbody > tr > td {
        border-width: 0 0 1px 1px;
    }

    .ark-datatable.ark-datatable-gridlines:has(.ark-datatable-thead):has(.ark-datatable-tbody) .ark-datatable-tbody > tr > td:last-child {
        border-width: 0 1px 1px 1px;
    }

    .ark-datatable.ark-datatable-gridlines:has(.ark-datatable-tbody):has(.ark-datatable-tfoot) .ark-datatable-tbody > tr:last-child > td {
        border-width: 0 0 0 1px;
    }

    .ark-datatable.ark-datatable-gridlines:has(.ark-datatable-tbody):has(.ark-datatable-tfoot) .ark-datatable-tbody > tr:last-child > td:last-child {
        border-width: 0 1px 0 1px;
    }

    .ark-datatable.ark-datatable-striped .ark-datatable-tbody > tr.ark-row-odd {
        background: dt('datatable.row.striped.background');
    }

    .ark-datatable.ark-datatable-striped .ark-datatable-tbody > tr.ark-row-odd.ark-datatable-row-selected {
        background: dt('datatable.row.selected.background');
        color: dt('datatable.row.selected.color');
    }

    .ark-datatable-striped.ark-datatable-hoverable .ark-datatable-tbody > tr:not(.ark-datatable-row-selected):hover {
        background: dt('datatable.row.hover.background');
        color: dt('datatable.row.hover.color');
    }

    .ark-datatable.ark-datatable-sm .ark-datatable-header {
        padding: dt('datatable.header.sm.padding');
    }

    .ark-datatable.ark-datatable-sm .ark-datatable-thead > tr > th {
        padding: dt('datatable.header.cell.sm.padding');
    }

    .ark-datatable.ark-datatable-sm .ark-datatable-tbody > tr > td {
        padding: dt('datatable.body.cell.sm.padding');
    }

    .ark-datatable.ark-datatable-sm .ark-datatable-tfoot > tr > td {
        padding: dt('datatable.footer.cell.sm.padding');
    }

    .ark-datatable.ark-datatable-sm .ark-datatable-footer {
        padding: dt('datatable.footer.sm.padding');
    }

    .ark-datatable.ark-datatable-lg .ark-datatable-header {
        padding: dt('datatable.header.lg.padding');
    }

    .ark-datatable.ark-datatable-lg .ark-datatable-thead > tr > th {
        padding: dt('datatable.header.cell.lg.padding');
    }

    .ark-datatable.ark-datatable-lg .ark-datatable-tbody > tr > td {
        padding: dt('datatable.body.cell.lg.padding');
    }

    .ark-datatable.ark-datatable-lg .ark-datatable-tfoot > tr > td {
        padding: dt('datatable.footer.cell.lg.padding');
    }

    .ark-datatable.ark-datatable-lg .ark-datatable-footer {
        padding: dt('datatable.footer.lg.padding');
    }

    .ark-datatable-row-toggle-button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        position: relative;
        width: dt('datatable.row.toggle.button.size');
        height: dt('datatable.row.toggle.button.size');
        color: dt('datatable.row.toggle.button.color');
        border: 0 none;
        background: transparent;
        cursor: pointer;
        border-radius: dt('datatable.row.toggle.button.border.radius');
        transition:
            background dt('datatable.transition.duration'),
            color dt('datatable.transition.duration'),
            border-color dt('datatable.transition.duration'),
            outline-color dt('datatable.transition.duration'),
            box-shadow dt('datatable.transition.duration');
        outline-color: transparent;
        user-select: none;
    }

    .ark-datatable-row-toggle-button:enabled:hover {
        color: dt('datatable.row.toggle.button.hover.color');
        background: dt('datatable.row.toggle.button.hover.background');
    }

    .ark-datatable-tbody > tr.ark-datatable-row-selected .ark-datatable-row-toggle-button:hover {
        background: dt('datatable.row.toggle.button.selected.hover.background');
        color: dt('datatable.row.toggle.button.selected.hover.color');
    }

    .ark-datatable-row-toggle-button:focus-visible {
        box-shadow: dt('datatable.row.toggle.button.focus.ring.shadow');
        outline: dt('datatable.row.toggle.button.focus.ring.width') dt('datatable.row.toggle.button.focus.ring.style') dt('datatable.row.toggle.button.focus.ring.color');
        outline-offset: dt('datatable.row.toggle.button.focus.ring.offset');
    }

    .ark-datatable-row-toggle-icon:dir(rtl) {
        transform: rotate(180deg);
    }
`;
