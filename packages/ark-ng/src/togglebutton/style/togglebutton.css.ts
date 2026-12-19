export const style = /*css*/ `
    .ark-togglebutton {
        display: inline-flex;
        cursor: pointer;
        user-select: none;
        overflow: hidden;
        position: relative;
        color: dt('togglebutton.color');
        background: dt('togglebutton.background');
        border: 1px solid dt('togglebutton.border.color');
        padding: dt('togglebutton.padding');
        font-size: 1rem;
        font-family: inherit;
        font-feature-settings: inherit;
        transition:
            background dt('togglebutton.transition.duration'),
            color dt('togglebutton.transition.duration'),
            border-color dt('togglebutton.transition.duration'),
            outline-color dt('togglebutton.transition.duration'),
            box-shadow dt('togglebutton.transition.duration');
        border-radius: dt('togglebutton.border.radius');
        outline-color: transparent;
        font-weight: dt('togglebutton.font.weight');
    }

    .ark-togglebutton-content {
        display: inline-flex;
        flex: 1 1 auto;
        align-items: center;
        justify-content: center;
        gap: dt('togglebutton.gap');
        padding: dt('togglebutton.content.padding');
        background: transparent;
        border-radius: dt('togglebutton.content.border.radius');
        transition:
            background dt('togglebutton.transition.duration'),
            color dt('togglebutton.transition.duration'),
            border-color dt('togglebutton.transition.duration'),
            outline-color dt('togglebutton.transition.duration'),
            box-shadow dt('togglebutton.transition.duration');
    }

    .ark-togglebutton:not(:disabled):not(.ark-togglebutton-checked):hover {
        background: dt('togglebutton.hover.background');
        color: dt('togglebutton.hover.color');
    }

    .ark-togglebutton.ark-togglebutton-checked {
        background: dt('togglebutton.checked.background');
        border-color: dt('togglebutton.checked.border.color');
        color: dt('togglebutton.checked.color');
    }

    .ark-togglebutton-checked .ark-togglebutton-content {
        background: dt('togglebutton.content.checked.background');
        box-shadow: dt('togglebutton.content.checked.shadow');
    }

    .ark-togglebutton:focus-visible {
        box-shadow: dt('togglebutton.focus.ring.shadow');
        outline: dt('togglebutton.focus.ring.width') dt('togglebutton.focus.ring.style') dt('togglebutton.focus.ring.color');
        outline-offset: dt('togglebutton.focus.ring.offset');
    }

    .ark-togglebutton.ark-invalid {
        border-color: dt('togglebutton.invalid.border.color');
    }

    .ark-togglebutton:disabled {
        opacity: 1;
        cursor: default;
        background: dt('togglebutton.disabled.background');
        border-color: dt('togglebutton.disabled.border.color');
        color: dt('togglebutton.disabled.color');
    }

    .ark-togglebutton-label,
    .ark-togglebutton-icon {
        position: relative;
        transition: none;
    }

    .ark-togglebutton-icon {
        color: dt('togglebutton.icon.color');
    }

    .ark-togglebutton:not(:disabled):not(.ark-togglebutton-checked):hover .ark-togglebutton-icon {
        color: dt('togglebutton.icon.hover.color');
    }

    .ark-togglebutton.ark-togglebutton-checked .ark-togglebutton-icon {
        color: dt('togglebutton.icon.checked.color');
    }

    .ark-togglebutton:disabled .ark-togglebutton-icon {
        color: dt('togglebutton.icon.disabled.color');
    }

    .ark-togglebutton-sm {
        padding: dt('togglebutton.sm.padding');
        font-size: dt('togglebutton.sm.font.size');
    }

    .ark-togglebutton-sm .ark-togglebutton-content {
        padding: dt('togglebutton.content.sm.padding');
    }

    .ark-togglebutton-lg {
        padding: dt('togglebutton.lg.padding');
        font-size: dt('togglebutton.lg.font.size');
    }

    .ark-togglebutton-lg .ark-togglebutton-content {
        padding: dt('togglebutton.content.lg.padding');
    }

    .ark-togglebutton-fluid {
        width: 100%;
    }
`;
