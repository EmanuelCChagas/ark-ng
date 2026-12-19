export const style = /*css*/ `
    .ark-cascadeselect {
        display: inline-flex;
        cursor: pointer;
        position: relative;
        user-select: none;
        background: dt('cascadeselect.background');
        border: 1px solid dt('cascadeselect.border.color');
        transition:
            background dt('cascadeselect.transition.duration'),
            color dt('cascadeselect.transition.duration'),
            border-color dt('cascadeselect.transition.duration'),
            outline-color dt('cascadeselect.transition.duration'),
            box-shadow dt('cascadeselect.transition.duration');
        border-radius: dt('cascadeselect.border.radius');
        outline-color: transparent;
        box-shadow: dt('cascadeselect.shadow');
    }

    .ark-cascadeselect:not(.ark-disabled):hover {
        border-color: dt('cascadeselect.hover.border.color');
    }

    .ark-cascadeselect:not(.ark-disabled).ark-focus {
        border-color: dt('cascadeselect.focus.border.color');
        box-shadow: dt('cascadeselect.focus.ring.shadow');
        outline: dt('cascadeselect.focus.ring.width') dt('cascadeselect.focus.ring.style') dt('cascadeselect.focus.ring.color');
        outline-offset: dt('cascadeselect.focus.ring.offset');
    }

    .ark-cascadeselect.ark-variant-filled {
        background: dt('cascadeselect.filled.background');
    }

    .ark-cascadeselect.ark-variant-filled:not(.ark-disabled):hover {
        background: dt('cascadeselect.filled.hover.background');
    }

    .ark-cascadeselect.ark-variant-filled.ark-focus {
        background: dt('cascadeselect.filled.focus.background');
    }

    .ark-cascadeselect.ark-invalid {
        border-color: dt('cascadeselect.invalid.border.color');
    }

    .ark-cascadeselect.ark-disabled {
        opacity: 1;
        background: dt('cascadeselect.disabled.background');
    }

    .ark-cascadeselect-dropdown {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        background: transparent;
        color: dt('cascadeselect.dropdown.color');
        width: dt('cascadeselect.dropdown.width');
        border-start-end-radius: dt('border.radius.md');
        border-end-end-radius: dt('border.radius.md');
    }

    .ark-cascadeselect-clear-icon {
        align-self: center;
        color: dt('cascadeselect.clear.icon.color');
        inset-inline-end: dt('cascadeselect.dropdown.width');
    }

    .ark-cascadeselect-label {
        display: block;
        white-space: nowrap;
        overflow: hidden;
        flex: 1 1 auto;
        width: 1%;
        text-overflow: ellipsis;
        cursor: pointer;
        padding: dt('cascadeselect.padding.y') dt('cascadeselect.padding.x');
        background: transparent;
        border: 0 none;
        outline: 0 none;
    }

    .ark-cascadeselect-label.ark-placeholder {
        color: dt('cascadeselect.placeholder.color');
    }

    .ark-cascadeselect.ark-invalid .ark-cascadeselect-label.ark-placeholder {
        color: dt('cascadeselect.invalid.placeholder.color');
    }

    .ark-cascadeselect.ark-disabled .ark-cascadeselect-label {
        color: dt('cascadeselect.disabled.color');
    }

    .ark-cascadeselect-label-empty {
        overflow: hidden;
        visibility: hidden;
    }

    .ark-cascadeselect-overlay {
        background: dt('cascadeselect.overlay.background');
        color: dt('cascadeselect.overlay.color');
        border: 1px solid dt('cascadeselect.overlay.border.color');
        border-radius: dt('cascadeselect.overlay.border.radius');
        box-shadow: dt('cascadeselect.overlay.shadow');
    }

    .ark-cascadeselect .ark-cascadeselect-overlay {
        min-width: 100%;
    }

    .ark-cascadeselect-option-list {
        display: none;
        min-width: 100%;
        position: absolute;
        z-index: 1;
    }

    .ark-cascadeselect-list {
        min-width: 100%;
        margin: 0;
        padding: 0;
        list-style-type: none;
        padding: dt('cascadeselect.list.padding');
        display: flex;
        flex-direction: column;
        gap: dt('cascadeselect.list.gap');
    }

    .ark-cascadeselect-option {
        cursor: pointer;
        font-weight: normal;
        white-space: nowrap;
        border: 0 none;
        color: dt('cascadeselect.option.color');
        background: transparent;
        border-radius: dt('cascadeselect.option.border.radius');
    }

    .ark-cascadeselect-option-active {
        overflow: visible;
    }

    .ark-cascadeselect-option-active > .ark-cascadeselect-option-content {
        background: dt('cascadeselect.option.focus.background');
        color: dt('cascadeselect.option.focus.color');
    }

    .ark-cascadeselect-option:not(.ark-cascadeselect-option-selected):not(.ark-disabled).ark-focus > .ark-cascadeselect-option-content {
        background: dt('cascadeselect.option.focus.background');
        color: dt('cascadeselect.option.focus.color');
    }

    .ark-cascadeselect-option:not(.ark-cascadeselect-option-selected):not(.ark-disabled):hover > .ark-cascadeselect-option-content {
        background: dt('cascadeselect.option.focus.background');
        color: dt('cascadeselect.option.focus.color');
    }

    .ark-cascadeselect-option:not(.ark-cascadeselect-option-selected):not(.ark-disabled).ark-focus > .ark-cascadeselect-option-content > .ark-cascadeselect-group-icon-container > .ark-cascadeselect-group-icon {
        color: dt('cascadeselect.option.icon.focus.color');
    }

    .ark-cascadeselect-option:not(.ark-cascadeselect-option-selected):not(.ark-disabled):hover > .ark-cascadeselect-option-content > .ark-cascadeselect-group-icon-container > .ark-cascadeselect-group-icon {
        color: dt('cascadeselect.option.icon.focus.color');
    }

    .ark-cascadeselect-option-selected > .ark-cascadeselect-option-content {
        background: dt('cascadeselect.option.selected.background');
        color: dt('cascadeselect.option.selected.color');
    }

    .ark-cascadeselect-option-selected.ark-focus > .ark-cascadeselect-option-content {
        background: dt('cascadeselect.option.selected.focus.background');
        color: dt('cascadeselect.option.selected.focus.color');
    }

    .ark-cascadeselect-option-active > .ark-cascadeselect-option-list {
        inset-inline-start: 100%;
        inset-block-start: 0;
    }

    .ark-cascadeselect-option-content {
        display: flex;
        align-items: center;
        justify-content: space-between;
        overflow: hidden;
        position: relative;
        padding: dt('cascadeselect.option.padding');
        border-radius: dt('cascadeselect.option.border.radius');
        transition:
            background dt('cascadeselect.transition.duration'),
            color dt('cascadeselect.transition.duration'),
            border-color dt('cascadeselect.transition.duration'),
            box-shadow dt('cascadeselect.transition.duration'),
            outline-color dt('cascadeselect.transition.duration');
    }

    .ark-cascadeselect-group-icon {
        font-size: dt('cascadeselect.option.icon.size');
        width: dt('cascadeselect.option.icon.size');
        height: dt('cascadeselect.option.icon.size');
        color: dt('cascadeselect.option.icon.color');
    }

    .ark-cascadeselect-group-icon:dir(rtl) {
        transform: rotate(180deg);
    }

    .ark-cascadeselect-mobile-active .ark-cascadeselect-option-list {
        position: static;
        box-shadow: none;
        border: 0 none;
        padding-inline-start: dt('tieredmenu.submenu.mobile.indent');
        padding-inline-end: 0;
    }

    .ark-cascadeselect-mobile-active .ark-cascadeselect-group-icon {
        transition: transform 0.2s;
        transform: rotate(90deg);
    }

    .ark-cascadeselect-mobile-active .ark-cascadeselect-option-active > .ark-cascadeselect-option-content .ark-cascadeselect-group-icon {
        transform: rotate(-90deg);
    }

    .ark-cascadeselect-sm .ark-cascadeselect-label {
        font-size: dt('cascadeselect.sm.font.size');
        padding-block: dt('cascadeselect.sm.padding.y');
        padding-inline: dt('cascadeselect.sm.padding.x');
    }

    .ark-cascadeselect-sm .ark-cascadeselect-dropdown .ark-icon {
        font-size: dt('cascadeselect.sm.font.size');
        width: dt('cascadeselect.sm.font.size');
        height: dt('cascadeselect.sm.font.size');
    }

    .ark-cascadeselect-lg .ark-cascadeselect-label {
        font-size: dt('cascadeselect.lg.font.size');
        padding-block: dt('cascadeselect.lg.padding.y');
        padding-inline: dt('cascadeselect.lg.padding.x');
    }

    .ark-cascadeselect-lg .ark-cascadeselect-dropdown .ark-icon {
        font-size: dt('cascadeselect.lg.font.size');
        width: dt('cascadeselect.lg.font.size');
        height: dt('cascadeselect.lg.font.size');
    }

    .ark-cascadeselect-fluid {
        display: flex;
    }

    .ark-cascadeselect-fluid .ark-cascadeselect-label {
        width: 1%;
    }

    .ark-cascadeselect-fluid .ark-cascadeselect-overlay .ark-cascadeselect-overlay {
         min-width: 12.5rem;
    }
`;
