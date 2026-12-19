import { ExtendedCSS } from '../types';

const css = /*css*/ `
    li.ark-autocomplete-option,
    div.ark-cascadeselect-option-content,
    li.ark-listbox-option,
    li.ark-multiselect-option,
    li.ark-select-option,
    li.ark-listbox-option,
    div.ark-tree-node-content,
    li.ark-datatable-filter-constraint,
    .ark-datatable .ark-datatable-tbody > tr,
    .ark-treetable .ark-treetable-tbody > tr,
    div.ark-menu-item-content,
    div.ark-tieredmenu-item-content,
    div.ark-contextmenu-item-content,
    div.ark-menubar-item-content,
    div.ark-megamenu-item-content,
    div.ark-panelmenu-header-content,
    div.ark-panelmenu-item-content,
    th.ark-datatable-header-cell,
    th.ark-treetable-header-cell,
    thead.ark-datatable-thead > tr > th,
    .ark-treetable thead.ark-treetable-thead>tr>th {
        transition: none;
    }
`;

export default css satisfies ExtendedCSS;
