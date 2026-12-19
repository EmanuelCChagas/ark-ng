export const style = /*css*/ `
    .ark-treeselect {
        display: inline-flex;
        cursor: pointer;
        position: relative;
        user-select: none;
        background: dt('treeselect.background');
        border: 1px solid dt('treeselect.border.color');
        transition:
            background dt('treeselect.transition.duration'),
            color dt('treeselect.transition.duration'),
            border-color dt('treeselect.transition.duration'),
            outline-color dt('treeselect.transition.duration'),
            box-shadow dt('treeselect.transition.duration');
        border-radius: dt('treeselect.border.radius');
        outline-color: transparent;
        box-shadow: dt('treeselect.shadow');
    }

    .ark-treeselect:not(.ark-disabled):hover {
        border-color: dt('treeselect.hover.border.color');
    }

    .ark-treeselect:not(.ark-disabled).ark-focus {
        border-color: dt('treeselect.focus.border.color');
        box-shadow: dt('treeselect.focus.ring.shadow');
        outline: dt('treeselect.focus.ring.width') dt('treeselect.focus.ring.style') dt('treeselect.focus.ring.color');
        outline-offset: dt('treeselect.focus.ring.offset');
    }

    .ark-treeselect.ark-variant-filled {
        background: dt('treeselect.filled.background');
    }

    .ark-treeselect.ark-variant-filled:not(.ark-disabled):hover {
        background: dt('treeselect.filled.hover.background');
    }

    .ark-treeselect.ark-variant-filled.ark-focus {
        background: dt('treeselect.filled.focus.background');
    }

    .ark-treeselect.ark-invalid {
        border-color: dt('treeselect.invalid.border.color');
    }

    .ark-treeselect.ark-disabled {
        opacity: 1;
        background: dt('treeselect.disabled.background');
    }

    .ark-treeselect-clear-icon {
        align-self: center;
        color: dt('treeselect.clear.icon.color');
        inset-inline-end: dt('treeselect.dropdown.width');
    }

    .ark-treeselect-dropdown {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        background: transparent;
        color: dt('treeselect.dropdown.color');
        width: dt('treeselect.dropdown.width');
        border-start-end-radius: dt('border.radius.md');
        border-end-end-radius: dt('border.radius.md');
    }

    .ark-treeselect-label-container {
        overflow: hidden;
        flex: 1 1 auto;
        cursor: pointer;
    }

    .ark-treeselect-label {
        display: flex;
        align-items: center;
        gap: calc(dt('treeselect.padding.y') / 2);
        white-space: nowrap;
        cursor: pointer;
        overflow: hidden;
        text-overflow: ellipsis;
        padding: dt('treeselect.padding.y') dt('treeselect.padding.x');
        color: dt('treeselect.color');
    }

    .ark-treeselect-label.ark-placeholder {
        color: dt('treeselect.placeholder.color');
    }

    .ark-treeselect.ark-invalid .ark-treeselect-label.ark-placeholder {
        color: dt('treeselect.invalid.placeholder.color');
    }

    .ark-treeselect:has(.ark-select-clear-icon) .ark-treeselect-label {
        padding-inline-end: dt('treeselect.padding.x');
    }

    .ark-treeselect.ark-disabled .ark-treeselect-label {
        color: dt('treeselect.disabled.color');
    }

    .ark-treeselect-label-empty {
        overflow: hidden;
        visibility: hidden;
    }

    .ark-treeselect-overlay {
        position: absolute;
        top: 0;
        left: 0;
        background: dt('treeselect.overlay.background');
        color: dt('treeselect.overlay.color');
        border: 1px solid dt('treeselect.overlay.border.color');
        border-radius: dt('treeselect.overlay.border.radius');
        box-shadow: dt('treeselect.overlay.shadow');
        overflow: hidden;
        min-width: 100%;
        will-change: transform;
    }

    .ark-treeselect-tree-container {
        overflow: auto;
    }

    .ark-treeselect-empty-message {
        padding: dt('treeselect.empty.message.padding');
        background: transparent;
    }

    .ark-treeselect-fluid {
        display: flex;
    }

    .ark-treeselect-overlay .ark-tree {
        padding: dt('treeselect.tree.padding');
    }

    .ark-treeselect-overlay .ark-tree-loading {
        min-height: 3rem;
    }

    .ark-treeselect-label .ark-chip {
        padding-block-start: calc(dt('treeselect.padding.y') / 2);
        padding-block-end: calc(dt('treeselect.padding.y') / 2);
        border-radius: dt('treeselect.chip.border.radius');
    }

    .ark-treeselect-label:has(.ark-chip) {
        padding: calc(dt('treeselect.padding.y') / 2) calc(dt('treeselect.padding.x') / 2);
    }

    .ark-treeselect-sm .ark-treeselect-label {
        font-size: dt('treeselect.sm.font.size');
        padding-block: dt('treeselect.sm.padding.y');
        padding-inline: dt('treeselect.sm.padding.x');
    }

    .ark-treeselect-sm .ark-treeselect-dropdown .ark-icon {
        font-size: dt('treeselect.sm.font.size');
        width: dt('treeselect.sm.font.size');
        height: dt('treeselect.sm.font.size');
    }

    .ark-treeselect-lg .ark-treeselect-label {
        font-size: dt('treeselect.lg.font.size');
        padding-block: dt('treeselect.lg.padding.y');
        padding-inline: dt('treeselect.lg.padding.x');
    }

    .ark-treeselect-lg .ark-treeselect-dropdown .ark-icon {
        font-size: dt('treeselect.lg.font.size');
        width: dt('treeselect.lg.font.size');
        height: dt('treeselect.lg.font.size');
    }
`;
