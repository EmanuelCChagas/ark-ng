export const style = /*css*/ `
    .ark-radiobutton {
        position: relative;
        display: inline-flex;
        user-select: none;
        vertical-align: bottom;
        width: dt('radiobutton.width');
        height: dt('radiobutton.height');
    }

    .ark-radiobutton-input {
        cursor: pointer;
        appearance: none;
        position: absolute;
        top: 0;
        inset-inline-start: 0;
        width: 100%;
        height: 100%;
        padding: 0;
        margin: 0;
        opacity: 0;
        z-index: 1;
        outline: 0 none;
        border: 1px solid transparent;
        border-radius: 50%;
    }

    .ark-radiobutton-box {
        display: flex;
        justify-content: center;
        align-items: center;
        border-radius: 50%;
        border: 1px solid dt('radiobutton.border.color');
        background: dt('radiobutton.background');
        width: dt('radiobutton.width');
        height: dt('radiobutton.height');
        transition:
            background dt('radiobutton.transition.duration'),
            color dt('radiobutton.transition.duration'),
            border-color dt('radiobutton.transition.duration'),
            box-shadow dt('radiobutton.transition.duration'),
            outline-color dt('radiobutton.transition.duration');
        outline-color: transparent;
        box-shadow: dt('radiobutton.shadow');
    }

    .ark-radiobutton-icon {
        transition-duration: dt('radiobutton.transition.duration');
        background: transparent;
        font-size: dt('radiobutton.icon.size');
        width: dt('radiobutton.icon.size');
        height: dt('radiobutton.icon.size');
        border-radius: 50%;
        backface-visibility: hidden;
        transform: translateZ(0) scale(0.1);
    }

    .ark-radiobutton:not(.ark-disabled):has(.ark-radiobutton-input:hover) .ark-radiobutton-box {
        border-color: dt('radiobutton.hover.border.color');
    }

    .ark-radiobutton-checked .ark-radiobutton-box {
        border-color: dt('radiobutton.checked.border.color');
        background: dt('radiobutton.checked.background');
    }

    .ark-radiobutton-checked .ark-radiobutton-box .ark-radiobutton-icon {
        background: dt('radiobutton.icon.checked.color');
        transform: translateZ(0) scale(1, 1);
        visibility: visible;
    }

    .ark-radiobutton-checked:not(.ark-disabled):has(.ark-radiobutton-input:hover) .ark-radiobutton-box {
        border-color: dt('radiobutton.checked.hover.border.color');
        background: dt('radiobutton.checked.hover.background');
    }

    .ark-radiobutton:not(.ark-disabled):has(.ark-radiobutton-input:hover).ark-radiobutton-checked .ark-radiobutton-box .ark-radiobutton-icon {
        background: dt('radiobutton.icon.checked.hover.color');
    }

    .ark-radiobutton:not(.ark-disabled):has(.ark-radiobutton-input:focus-visible) .ark-radiobutton-box {
        border-color: dt('radiobutton.focus.border.color');
        box-shadow: dt('radiobutton.focus.ring.shadow');
        outline: dt('radiobutton.focus.ring.width') dt('radiobutton.focus.ring.style') dt('radiobutton.focus.ring.color');
        outline-offset: dt('radiobutton.focus.ring.offset');
    }

    .ark-radiobutton-checked:not(.ark-disabled):has(.ark-radiobutton-input:focus-visible) .ark-radiobutton-box {
        border-color: dt('radiobutton.checked.focus.border.color');
    }

    .ark-radiobutton.ark-invalid > .ark-radiobutton-box {
        border-color: dt('radiobutton.invalid.border.color');
    }

    .ark-radiobutton.ark-variant-filled .ark-radiobutton-box {
        background: dt('radiobutton.filled.background');
    }

    .ark-radiobutton.ark-variant-filled.ark-radiobutton-checked .ark-radiobutton-box {
        background: dt('radiobutton.checked.background');
    }

    .ark-radiobutton.ark-variant-filled:not(.ark-disabled):has(.ark-radiobutton-input:hover).ark-radiobutton-checked .ark-radiobutton-box {
        background: dt('radiobutton.checked.hover.background');
    }

    .ark-radiobutton.ark-disabled {
        opacity: 1;
    }

    .ark-radiobutton.ark-disabled .ark-radiobutton-box {
        background: dt('radiobutton.disabled.background');
        border-color: dt('radiobutton.checked.disabled.border.color');
    }

    .ark-radiobutton-checked.ark-disabled .ark-radiobutton-box .ark-radiobutton-icon {
        background: dt('radiobutton.icon.disabled.color');
    }

    .ark-radiobutton-sm,
    .ark-radiobutton-sm .ark-radiobutton-box {
        width: dt('radiobutton.sm.width');
        height: dt('radiobutton.sm.height');
    }

    .ark-radiobutton-sm .ark-radiobutton-icon {
        font-size: dt('radiobutton.icon.sm.size');
        width: dt('radiobutton.icon.sm.size');
        height: dt('radiobutton.icon.sm.size');
    }

    .ark-radiobutton-lg,
    .ark-radiobutton-lg .ark-radiobutton-box {
        width: dt('radiobutton.lg.width');
        height: dt('radiobutton.lg.height');
    }

    .ark-radiobutton-lg .ark-radiobutton-icon {
        font-size: dt('radiobutton.icon.lg.size');
        width: dt('radiobutton.icon.lg.size');
        height: dt('radiobutton.icon.lg.size');
    }
`;
