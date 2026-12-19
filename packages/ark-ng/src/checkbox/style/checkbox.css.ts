export const style = /*css*/ `
    .ark-checkbox {
        position: relative;
        display: inline-flex;
        user-select: none;
        vertical-align: bottom;
        width: dt('checkbox.width');
        height: dt('checkbox.height');
    }

    .ark-checkbox-input {
        cursor: pointer;
        appearance: none;
        position: absolute;
        inset-block-start: 0;
        inset-inline-start: 0;
        width: 100%;
        height: 100%;
        padding: 0;
        margin: 0;
        opacity: 0;
        z-index: 1;
        outline: 0 none;
        border: 1px solid transparent;
        border-radius: dt('checkbox.border.radius');
    }

    .ark-checkbox-box {
        display: flex;
        justify-content: center;
        align-items: center;
        border-radius: dt('checkbox.border.radius');
        border: 1px solid dt('checkbox.border.color');
        background: dt('checkbox.background');
        width: dt('checkbox.width');
        height: dt('checkbox.height');
        transition:
            background dt('checkbox.transition.duration'),
            color dt('checkbox.transition.duration'),
            border-color dt('checkbox.transition.duration'),
            box-shadow dt('checkbox.transition.duration'),
            outline-color dt('checkbox.transition.duration');
        outline-color: transparent;
        box-shadow: dt('checkbox.shadow');
    }

    .ark-checkbox-icon {
        transition-duration: dt('checkbox.transition.duration');
        color: dt('checkbox.icon.color');
        font-size: dt('checkbox.icon.size');
        width: dt('checkbox.icon.size');
        height: dt('checkbox.icon.size');
    }

    .ark-checkbox:not(.ark-disabled):has(.ark-checkbox-input:hover) .ark-checkbox-box {
        border-color: dt('checkbox.hover.border.color');
    }

    .ark-checkbox-checked .ark-checkbox-box {
        border-color: dt('checkbox.checked.border.color');
        background: dt('checkbox.checked.background');
    }

    .ark-checkbox-checked .ark-checkbox-icon {
        color: dt('checkbox.icon.checked.color');
    }

    .ark-checkbox-checked:not(.ark-disabled):has(.ark-checkbox-input:hover) .ark-checkbox-box {
        background: dt('checkbox.checked.hover.background');
        border-color: dt('checkbox.checked.hover.border.color');
    }

    .ark-checkbox-checked:not(.ark-disabled):has(.ark-checkbox-input:hover) .ark-checkbox-icon {
        color: dt('checkbox.icon.checked.hover.color');
    }

    .ark-checkbox:not(.ark-disabled):has(.ark-checkbox-input:focus-visible) .ark-checkbox-box {
        border-color: dt('checkbox.focus.border.color');
        box-shadow: dt('checkbox.focus.ring.shadow');
        outline: dt('checkbox.focus.ring.width') dt('checkbox.focus.ring.style') dt('checkbox.focus.ring.color');
        outline-offset: dt('checkbox.focus.ring.offset');
    }

    .ark-checkbox-checked:not(.ark-disabled):has(.ark-checkbox-input:focus-visible) .ark-checkbox-box {
        border-color: dt('checkbox.checked.focus.border.color');
    }

    .ark-checkbox.ark-invalid > .ark-checkbox-box {
        border-color: dt('checkbox.invalid.border.color');
    }

    .ark-checkbox.ark-variant-filled .ark-checkbox-box {
        background: dt('checkbox.filled.background');
    }

    .ark-checkbox-checked.ark-variant-filled .ark-checkbox-box {
        background: dt('checkbox.checked.background');
    }

    .ark-checkbox-checked.ark-variant-filled:not(.ark-disabled):has(.ark-checkbox-input:hover) .ark-checkbox-box {
        background: dt('checkbox.checked.hover.background');
    }

    .ark-checkbox.ark-disabled {
        opacity: 1;
    }

    .ark-checkbox.ark-disabled .ark-checkbox-box {
        background: dt('checkbox.disabled.background');
        border-color: dt('checkbox.checked.disabled.border.color');
    }

    .ark-checkbox.ark-disabled .ark-checkbox-box .ark-checkbox-icon {
        color: dt('checkbox.icon.disabled.color');
    }

    .ark-checkbox-sm,
    .ark-checkbox-sm .ark-checkbox-box {
        width: dt('checkbox.sm.width');
        height: dt('checkbox.sm.height');
    }

    .ark-checkbox-sm .ark-checkbox-icon {
        font-size: dt('checkbox.icon.sm.size');
        width: dt('checkbox.icon.sm.size');
        height: dt('checkbox.icon.sm.size');
    }

    .ark-checkbox-lg,
    .ark-checkbox-lg .ark-checkbox-box {
        width: dt('checkbox.lg.width');
        height: dt('checkbox.lg.height');
    }

    .ark-checkbox-lg .ark-checkbox-icon {
        font-size: dt('checkbox.icon.lg.size');
        width: dt('checkbox.icon.lg.size');
        height: dt('checkbox.icon.lg.size');
    }
`;
