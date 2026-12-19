export const style = /*css*/ `
    .ark-tree {
        display: block;
        background: dt('tree.background');
        color: dt('tree.color');
        padding: dt('tree.padding');
        position: relative;
    }

    .ark-tree-root-children,
    .ark-tree-node-children {
        display: flex;
        list-style-type: none;
        flex-direction: column;
        margin: 0;
        gap: dt('tree.gap');
    }

    .ark-tree-root-children {
        padding: 0;
        padding-block-start: dt('tree.gap');
    }

    .ark-tree-node-children {
        padding: 0;
        padding-block-start: dt('tree.gap');
        padding-inline-start: dt('tree.indent');
    }

    .ark-tree-node {
        padding: 0;
        outline: 0 none;
    }

    .ark-tree-node-content {
        border-radius: dt('tree.node.border.radius');
        padding: dt('tree.node.padding');
        display: flex;
        align-items: center;
        outline-color: transparent;
        color: dt('tree.node.color');
        gap: dt('tree.node.gap');
        transition:
            background dt('tree.transition.duration'),
            color dt('tree.transition.duration'),
            outline-color dt('tree.transition.duration'),
            box-shadow dt('tree.transition.duration');
    }

    .ark-tree-node-content[data-ark-dragging] {
        outline: 1px dashed dt('primary.color');
        outline-offset: -1px;
    }

    .ark-tree-node-content[data-arkc-section="drag-image"] {
        background: dt('tree.background');
    }

    .ark-tree-node:focus-visible > .ark-tree-node-content {
        box-shadow: dt('tree.node.focus.ring.shadow');
        outline: dt('tree.node.focus.ring.width') dt('tree.node.focus.ring.style') dt('tree.node.focus.ring.color');
        outline-offset: dt('tree.node.focus.ring.offset');
    }

    .ark-tree-node-content.ark-tree-node-selectable:not(.ark-tree-node-selected):hover {
        background: dt('tree.node.hover.background');
        color: dt('tree.node.hover.color');
    }

    .ark-tree-node-content.ark-tree-node-selectable:not(.ark-tree-node-selected):hover .ark-tree-node-icon {
        color: dt('tree.node.icon.hover.color');
    }

    .ark-tree-node-content.ark-tree-node-selected {
        background: dt('tree.node.selected.background');
        color: dt('tree.node.selected.color');
    }

    .ark-tree-node-content.ark-tree-node-selected .ark-tree-node-toggle-button {
        color: inherit;
    }

    .ark-tree-node-content.ark-tree-node-dragover {
        background: dt('tree.node.hover.background');
        color: dt('tree.node.hover.color');
    }

    .ark-tree-node-content:focus-visible,
    .ark-tree-node-content.ark-tree-node-contextmenu-selected {
        box-shadow: dt('tree.node.focus.ring.shadow');
        outline: dt('tree.node.focus.ring.width') dt('tree.node.focus.ring.style') dt('tree.node.focus.ring.color');
        outline-offset: dt('tree.node.focus.ring.offset');
    }

    .ark-tree-node-drop-point {
		outline: 1px solid dt('primary.color');
	}

    .ark-tree-node-toggle-button {
        cursor: pointer;
        user-select: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        position: relative;
        flex-shrink: 0;
        width: dt('tree.node.toggle.button.size');
        height: dt('tree.node.toggle.button.size');
        color: dt('tree.node.toggle.button.color');
        border: 0 none;
        background: transparent;
        border-radius: dt('tree.node.toggle.button.border.radius');
        transition:
            background dt('tree.transition.duration'),
            color dt('tree.transition.duration'),
            border-color dt('tree.transition.duration'),
            outline-color dt('tree.transition.duration'),
            box-shadow dt('tree.transition.duration');
        outline-color: transparent;
        padding: 0;
    }

    .ark-tree-node-toggle-button:enabled:hover {
        background: dt('tree.node.toggle.button.hover.background');
        color: dt('tree.node.toggle.button.hover.color');
    }

    .ark-tree-node-content.ark-tree-node-selected .ark-tree-node-toggle-button:hover {
        background: dt('tree.node.toggle.button.selected.hover.background');
        color: dt('tree.node.toggle.button.selected.hover.color');
    }

    .ark-tree-root {
        overflow: auto;
    }

    .ark-tree-node-selectable {
        cursor: pointer;
        user-select: none;
    }

    .ark-tree-node-leaf > .ark-tree-node-content .ark-tree-node-toggle-button {
        visibility: hidden;
    }

    .ark-tree-node-icon {
        color: dt('tree.node.icon.color');
        transition: color dt('tree.transition.duration');
    }

    .ark-tree-node-content.ark-tree-node-selected .ark-tree-node-icon {
        color: dt('tree.node.icon.selected.color');
    }

    .ark-tree-filter {
        margin: dt('tree.filter.margin');
    }

    .ark-tree-filter-input {
        width: 100%;
    }

    .ark-tree-loading-icon {
        font-size: dt('tree.loading.icon.size');
        width: dt('tree.loading.icon.size');
        height: dt('tree.loading.icon.size');
    }

    .ark-tree .ark-tree-mask {
        position: absolute;
        z-index: 1;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .ark-tree-flex-scrollable {
        display: flex;
        flex: 1;
        height: 100%;
        flex-direction: column;
    }

    .ark-tree-flex-scrollable .ark-tree-root {
        flex: 1;
    }
`;
