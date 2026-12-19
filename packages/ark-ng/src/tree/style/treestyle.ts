import { Injectable } from '@angular/core';
import { style } from './tree.css';
import { BaseStyle } from 'ark-ng/base';

const classes = {
    root: ({ instance }) => [
        'ark-tree ark-component',
        {
            'ark-tree-selectable': instance.selectionMode != null,
            'ark-tree-loading': instance.loading,
            'ark-tree-flex-scrollable': instance.scrollHeight === 'flex',
            'ark-tree-node-dragover': instance.dragHover
        }
    ],
    mask: 'ark-tree-mask ark-overlay-mask',
    loadingIcon: 'ark-tree-loading-icon',
    pcFilterInput: 'ark-tree-filter-input',
    wrapper: 'ark-tree-root',
    rootChildren: 'ark-tree-root-children',
    node: ({ instance }) => ({ 'ark-tree-node': true, 'ark-tree-node-leaf': instance.isLeaf() }),
    nodeContent: ({ instance }) => ({
        'ark-tree-node-content': true,
        'ark-tree-node-selectable': instance.selectable,
        'ark-tree-node-dragover': instance.isNodeDropActive(),
        'ark-tree-node-selected': instance.selectionMode === 'checkbox' && instance.tree.highlightOnSelect ? instance.checked : instance.selected,
        'ark-tree-node-contextmenu-selected': instance.isContextMenuSelected()
    }),
    nodeToggleButton: 'ark-tree-node-toggle-button',
    nodeToggleIcon: 'ark-tree-node-toggle-icon',
    nodeCheckbox: 'ark-tree-node-checkbox',
    nodeIcon: 'ark-tree-node-icon',
    nodeLabel: 'ark-tree-node-label',
    nodeChildren: 'ark-tree-node-children',
    emptyMessage: 'ark-tree-empty-message',
    dropPoint: 'ark-tree-node-drop-point'
};

@Injectable()
export class TreeStyle extends BaseStyle {
    name = 'tree';

    style = style;

    classes = classes;
}

/**
 *
 * Tree is used to display hierarchical data.
 *
 * [Live Demo](https://www.primeng.org/tree/)
 *
 * @module treestyle
 *
 */
export enum TreeClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-tree',
    /**
     * Class name of the mask element
     */
    mask = 'ark-tree-mask',
    /**
     * Class name of the loading icon element
     */
    loadingIcon = 'ark-tree-loading-icon',
    /**
     * Class name of the filter input element
     */
    pcFilterInput = 'ark-tree-filter-input',
    /**
     * Class name of the wrapper element
     */
    wrapper = 'ark-tree-root',
    /**
     * Class name of the root children element
     */
    rootChildren = 'ark-tree-root-children',
    /**
     * Class name of the node element
     */
    node = 'ark-tree-node',
    /**
     * Class name of the node content element
     */
    nodeContent = 'ark-tree-node-content',
    /**
     * Class name of the node toggle button element
     */
    nodeToggleButton = 'ark-tree-node-toggle-button',
    /**
     * Class name of the node toggle icon element
     */
    nodeToggleIcon = 'ark-tree-node-toggle-icon',
    /**
     * Class name of the node checkbox element
     */
    nodeCheckbox = 'ark-tree-node-checkbox',
    /**
     * Class name of the node icon element
     */
    nodeIcon = 'ark-tree-node-icon',
    /**
     * Class name of the node label element
     */
    nodeLabel = 'ark-tree-node-label',
    /**
     * Class name of the node children element
     */
    nodeChildren = 'ark-tree-node-children',
    /**
     * Class name of the empty message element
     */
    emptyMessage = 'ark-tree-empty-message',
    /**
     * Class name of the drop point element
     */
    dropPoint = 'ark-tree-node-droppoint'
}

export interface TreeStyle extends BaseStyle {}
