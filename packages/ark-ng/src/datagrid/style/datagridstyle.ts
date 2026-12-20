import { Injectable } from '@angular/core';
import { BaseStyle } from 'ark-ng/base';

const style = /*css*/ `
.ark-datagrid {
    display: block;
    width: 100%;
}

.ark-datagrid.ark-datagrid-fill-viewport {
    display: flex;
    flex-direction: column;
    flex: 1 1 auto;
    height: 100%;
    min-height: 0;
}

.ark-datagrid-header-cell {
    display: inline-flex;
    align-items: center;
    gap: 0.375rem;
    max-width: 100%;
}

.ark-datagrid-cell {
    vertical-align: middle;
}

.ark-datagrid-cell-align-center {
    text-align: center;
}

.ark-datagrid-cell-align-end {
    text-align: end;
}

.ark-datagrid-cell-editable {
    cursor: pointer;
}

.ark-datagrid-cell-editable:hover {
    background: color-mix(in srgb, var(--ark-primary-500, #3b82f6) 6%, transparent);
}

.ark-datagrid-cell-editing {
    padding: 0.25rem 0.375rem !important;
}

.ark-datagrid-cell-invalid {
    box-shadow: inset 0 0 0 1.5px var(--ark-red-500, #ef4444);
    background: color-mix(in srgb, var(--ark-red-500, #ef4444) 8%, transparent);
}

.ark-datagrid-read-text {
    display: inline-block;
    max-width: 100%;
    vertical-align: middle;
}

.ark-datagrid-truncate {
    display: block;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    max-width: 100%;
}

.ark-datagrid-monogram {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    max-width: 100%;
    min-width: 0;
}

.ark-datagrid-monogram-avatar {
    flex: 0 0 auto;
    font-size: 0.75rem;
    font-weight: 600;
}

.ark-datagrid-actions {
    display: inline-flex;
    align-items: center;
    justify-content: flex-end;
    gap: 0.25rem;
}

.ark-datagrid-editor {
    width: 100%;
}

.ark-datagrid-detail-cell {
    padding: 0.875rem 1.25rem;
    background: color-mix(in srgb, var(--ark-surface-500, #64748b) 5%, transparent);
}
`;

const classes = {
    root: ({ instance }: any) => ['ark-datagrid', { 'ark-datagrid-fill-viewport': instance?.fillViewport }]
};

@Injectable()
export class DataGridStyle extends BaseStyle {
    name = 'datagrid';

    style = style;

    classes = classes;
}
