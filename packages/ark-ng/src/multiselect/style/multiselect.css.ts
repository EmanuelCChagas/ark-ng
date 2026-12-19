export const style = /*css*/ `
    .ark-multiselect {
        display: inline-flex;
        cursor: pointer;
        position: relative;
        user-select: none;
        background: dt('multiselect.background');
        border: 1px solid dt('multiselect.border.color');
        transition:
            background dt('multiselect.transition.duration'),
            color dt('multiselect.transition.duration'),
            border-color dt('multiselect.transition.duration'),
            outline-color dt('multiselect.transition.duration'),
            box-shadow dt('multiselect.transition.duration');
        border-radius: dt('multiselect.border.radius');
        outline-color: transparent;
        box-shadow: dt('multiselect.shadow');
    }

    .ark-multiselect:not(.ark-disabled):hover {
        border-color: dt('multiselect.hover.border.color');
    }

    .ark-multiselect:not(.ark-disabled).ark-focus {
        border-color: dt('multiselect.focus.border.color');
        box-shadow: dt('multiselect.focus.ring.shadow');
        outline: dt('multiselect.focus.ring.width') dt('multiselect.focus.ring.style') dt('multiselect.focus.ring.color');
        outline-offset: dt('multiselect.focus.ring.offset');
    }

    .ark-multiselect.ark-variant-filled {
        background: dt('multiselect.filled.background');
    }

    .ark-multiselect.ark-variant-filled:not(.ark-disabled):hover {
        background: dt('multiselect.filled.hover.background');
    }

    .ark-multiselect.ark-variant-filled.ark-focus {
        background: dt('multiselect.filled.focus.background');
    }

    .ark-multiselect.ark-invalid {
        border-color: dt('multiselect.invalid.border.color');
    }

    .ark-multiselect.ark-disabled {
        opacity: 1;
        background: dt('multiselect.disabled.background');
    }

    .ark-multiselect-dropdown {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        background: transparent;
        color: dt('multiselect.dropdown.color');
        width: dt('multiselect.dropdown.width');
        border-start-end-radius: dt('multiselect.border.radius');
        border-end-end-radius: dt('multiselect.border.radius');
    }

    .ark-multiselect-clear-icon {
        align-self: center;
        color: dt('multiselect.clear.icon.color');
        inset-inline-end: dt('multiselect.dropdown.width');
    }

    .ark-multiselect-label-container {
        overflow: hidden;
        flex: 1 1 auto;
        cursor: pointer;
    }

    .ark-multiselect-label {
        white-space: nowrap;
        cursor: pointer;
        overflow: hidden;
        text-overflow: ellipsis;
        padding: dt('multiselect.padding.y') dt('multiselect.padding.x');
        color: dt('multiselect.color');
    }

    .ark-multiselect-display-chip .ark-multiselect-label {
        display: flex;
        align-items: center;
        gap: calc(dt('multiselect.padding.y') / 2);
    }

    .ark-multiselect-label.ark-placeholder {
        color: dt('multiselect.placeholder.color');
    }

    .ark-multiselect.ark-invalid .ark-multiselect-label.ark-placeholder {
        color: dt('multiselect.invalid.placeholder.color');
    }

    .ark-multiselect.ark-disabled .ark-multiselect-label {
        color: dt('multiselect.disabled.color');
    }

    .ark-multiselect-label-empty {
        overflow: hidden;
        visibility: hidden;
    }

    .ark-multiselect-overlay {
        position: absolute;
        top: 0;
        left: 0;
        background: dt('multiselect.overlay.background');
        color: dt('multiselect.overlay.color');
        border: 1px solid dt('multiselect.overlay.border.color');
        border-radius: dt('multiselect.overlay.border.radius');
        box-shadow: dt('multiselect.overlay.shadow');
        min-width: 100%;
    }

    .ark-multiselect-header {
        display: flex;
        align-items: center;
        padding: dt('multiselect.list.header.padding');
    }

    .ark-multiselect-header .ark-checkbox {
        margin-inline-end: dt('multiselect.option.gap');
    }

    .ark-multiselect-filter-container {
        flex: 1 1 auto;
    }

    .ark-multiselect-filter {
        width: 100%;
    }

    .ark-multiselect-list-container {
        overflow: auto;
    }

    .ark-multiselect-list {
        margin: 0;
        padding: 0;
        list-style-type: none;
        padding: dt('multiselect.list.padding');
        display: flex;
        flex-direction: column;
        gap: dt('multiselect.list.gap');
    }

    .ark-multiselect-option {
        cursor: pointer;
        font-weight: normal;
        white-space: nowrap;
        position: relative;
        overflow: hidden;
        display: flex;
        align-items: center;
        gap: dt('multiselect.option.gap');
        padding: dt('multiselect.option.padding');
        border: 0 none;
        color: dt('multiselect.option.color');
        background: transparent;
        transition:
            background dt('multiselect.transition.duration'),
            color dt('multiselect.transition.duration'),
            border-color dt('multiselect.transition.duration'),
            box-shadow dt('multiselect.transition.duration'),
            outline-color dt('multiselect.transition.duration');
        border-radius: dt('multiselect.option.border.radius');
    }

    .ark-multiselect-option:not(.ark-multiselect-option-selected):not(.ark-disabled).ark-focus {
        background: dt('multiselect.option.focus.background');
        color: dt('multiselect.option.focus.color');
    }

    .ark-multiselect-option:not(.ark-multiselect-option-selected):not(.ark-disabled):hover {
        background: dt('multiselect.option.focus.background');
        color: dt('multiselect.option.focus.color');
    }

    .ark-multiselect-option.ark-multiselect-option-selected {
        background: dt('multiselect.option.selected.background');
        color: dt('multiselect.option.selected.color');
    }

    .ark-multiselect-option.ark-multiselect-option-selected.ark-focus {
        background: dt('multiselect.option.selected.focus.background');
        color: dt('multiselect.option.selected.focus.color');
    }

    .ark-multiselect-option-group {
        cursor: auto;
        margin: 0;
        padding: dt('multiselect.option.group.padding');
        background: dt('multiselect.option.group.background');
        color: dt('multiselect.option.group.color');
        font-weight: dt('multiselect.option.group.font.weight');
    }

    .ark-multiselect-empty-message {
        padding: dt('multiselect.empty.message.padding');
    }

    .ark-multiselect-label .ark-chip {
        padding-block-start: calc(dt('multiselect.padding.y') / 2);
        padding-block-end: calc(dt('multiselect.padding.y') / 2);
        border-radius: dt('multiselect.chip.border.radius');
    }

    .ark-multiselect-label:has(.ark-chip) {
        padding: calc(dt('multiselect.padding.y') / 2) calc(dt('multiselect.padding.x') / 2);
    }

    .ark-multiselect-fluid {
        display: flex;
        width: 100%;
    }

    .ark-multiselect-sm .ark-multiselect-label {
        font-size: dt('multiselect.sm.font.size');
        padding-block: dt('multiselect.sm.padding.y');
        padding-inline: dt('multiselect.sm.padding.x');
    }

    .ark-multiselect-sm .ark-multiselect-dropdown .ark-icon {
        font-size: dt('multiselect.sm.font.size');
        width: dt('multiselect.sm.font.size');
        height: dt('multiselect.sm.font.size');
    }

    .ark-multiselect-lg .ark-multiselect-label {
        font-size: dt('multiselect.lg.font.size');
        padding-block: dt('multiselect.lg.padding.y');
        padding-inline: dt('multiselect.lg.padding.x');
    }

    .ark-multiselect-lg .ark-multiselect-dropdown .ark-icon {
        font-size: dt('multiselect.lg.font.size');
        width: dt('multiselect.lg.font.size');
        height: dt('multiselect.lg.font.size');
    }

    .ark-floatlabel-in .ark-multiselect-filter {
        padding-block-start: dt('multiselect.padding.y');
        padding-block-end: dt('multiselect.padding.y');
    }
`;
