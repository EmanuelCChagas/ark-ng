export const style = /*css*/ `
    .ark-message {
        display: grid;
        grid-template-rows: 1fr;
        border-radius: dt('message.border.radius');
        outline-width: dt('message.border.width');
        outline-style: solid;
    }

    .ark-message-content-wrapper {
        min-height: 0;
    }

    .ark-message-content {
        display: flex;
        align-items: center;
        padding: dt('message.content.padding');
        gap: dt('message.content.gap');
    }

    .ark-message-icon {
        flex-shrink: 0;
    }

    .ark-message-close-button {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        margin-inline-start: auto;
        overflow: hidden;
        position: relative;
        width: dt('message.close.button.width');
        height: dt('message.close.button.height');
        border-radius: dt('message.close.button.border.radius');
        background: transparent;
        transition:
            background dt('message.transition.duration'),
            color dt('message.transition.duration'),
            outline-color dt('message.transition.duration'),
            box-shadow dt('message.transition.duration'),
            opacity 0.3s;
        outline-color: transparent;
        color: inherit;
        padding: 0;
        border: none;
        cursor: pointer;
        user-select: none;
    }

    .ark-message-close-icon {
        font-size: dt('message.close.icon.size');
        width: dt('message.close.icon.size');
        height: dt('message.close.icon.size');
    }

    .ark-message-close-button:focus-visible {
        outline-width: dt('message.close.button.focus.ring.width');
        outline-style: dt('message.close.button.focus.ring.style');
        outline-offset: dt('message.close.button.focus.ring.offset');
    }

    .ark-message-info {
        background: dt('message.info.background');
        outline-color: dt('message.info.border.color');
        color: dt('message.info.color');
        box-shadow: dt('message.info.shadow');
    }

    .ark-message-info .ark-message-close-button:focus-visible {
        outline-color: dt('message.info.close.button.focus.ring.color');
        box-shadow: dt('message.info.close.button.focus.ring.shadow');
    }

    .ark-message-info .ark-message-close-button:hover {
        background: dt('message.info.close.button.hover.background');
    }

    .ark-message-info.ark-message-outlined {
        color: dt('message.info.outlined.color');
        outline-color: dt('message.info.outlined.border.color');
    }

    .ark-message-info.ark-message-simple {
        color: dt('message.info.simple.color');
    }

    .ark-message-success {
        background: dt('message.success.background');
        outline-color: dt('message.success.border.color');
        color: dt('message.success.color');
        box-shadow: dt('message.success.shadow');
    }

    .ark-message-success .ark-message-close-button:focus-visible {
        outline-color: dt('message.success.close.button.focus.ring.color');
        box-shadow: dt('message.success.close.button.focus.ring.shadow');
    }

    .ark-message-success .ark-message-close-button:hover {
        background: dt('message.success.close.button.hover.background');
    }

    .ark-message-success.ark-message-outlined {
        color: dt('message.success.outlined.color');
        outline-color: dt('message.success.outlined.border.color');
    }

    .ark-message-success.ark-message-simple {
        color: dt('message.success.simple.color');
    }

    .ark-message-warn {
        background: dt('message.warn.background');
        outline-color: dt('message.warn.border.color');
        color: dt('message.warn.color');
        box-shadow: dt('message.warn.shadow');
    }

    .ark-message-warn .ark-message-close-button:focus-visible {
        outline-color: dt('message.warn.close.button.focus.ring.color');
        box-shadow: dt('message.warn.close.button.focus.ring.shadow');
    }

    .ark-message-warn .ark-message-close-button:hover {
        background: dt('message.warn.close.button.hover.background');
    }

    .ark-message-warn.ark-message-outlined {
        color: dt('message.warn.outlined.color');
        outline-color: dt('message.warn.outlined.border.color');
    }

    .ark-message-warn.ark-message-simple {
        color: dt('message.warn.simple.color');
    }

    .ark-message-error {
        background: dt('message.error.background');
        outline-color: dt('message.error.border.color');
        color: dt('message.error.color');
        box-shadow: dt('message.error.shadow');
    }

    .ark-message-error .ark-message-close-button:focus-visible {
        outline-color: dt('message.error.close.button.focus.ring.color');
        box-shadow: dt('message.error.close.button.focus.ring.shadow');
    }

    .ark-message-error .ark-message-close-button:hover {
        background: dt('message.error.close.button.hover.background');
    }

    .ark-message-error.ark-message-outlined {
        color: dt('message.error.outlined.color');
        outline-color: dt('message.error.outlined.border.color');
    }

    .ark-message-error.ark-message-simple {
        color: dt('message.error.simple.color');
    }

    .ark-message-secondary {
        background: dt('message.secondary.background');
        outline-color: dt('message.secondary.border.color');
        color: dt('message.secondary.color');
        box-shadow: dt('message.secondary.shadow');
    }

    .ark-message-secondary .ark-message-close-button:focus-visible {
        outline-color: dt('message.secondary.close.button.focus.ring.color');
        box-shadow: dt('message.secondary.close.button.focus.ring.shadow');
    }

    .ark-message-secondary .ark-message-close-button:hover {
        background: dt('message.secondary.close.button.hover.background');
    }

    .ark-message-secondary.ark-message-outlined {
        color: dt('message.secondary.outlined.color');
        outline-color: dt('message.secondary.outlined.border.color');
    }

    .ark-message-secondary.ark-message-simple {
        color: dt('message.secondary.simple.color');
    }

    .ark-message-contrast {
        background: dt('message.contrast.background');
        outline-color: dt('message.contrast.border.color');
        color: dt('message.contrast.color');
        box-shadow: dt('message.contrast.shadow');
    }

    .ark-message-contrast .ark-message-close-button:focus-visible {
        outline-color: dt('message.contrast.close.button.focus.ring.color');
        box-shadow: dt('message.contrast.close.button.focus.ring.shadow');
    }

    .ark-message-contrast .ark-message-close-button:hover {
        background: dt('message.contrast.close.button.hover.background');
    }

    .ark-message-contrast.ark-message-outlined {
        color: dt('message.contrast.outlined.color');
        outline-color: dt('message.contrast.outlined.border.color');
    }

    .ark-message-contrast.ark-message-simple {
        color: dt('message.contrast.simple.color');
    }

    .ark-message-text {
        font-size: dt('message.text.font.size');
        font-weight: dt('message.text.font.weight');
    }

    .ark-message-icon {
        font-size: dt('message.icon.size');
        width: dt('message.icon.size');
        height: dt('message.icon.size');
    }

    .ark-message-sm .ark-message-content {
        padding: dt('message.content.sm.padding');
    }

    .ark-message-sm .ark-message-text {
        font-size: dt('message.text.sm.font.size');
    }

    .ark-message-sm .ark-message-icon {
        font-size: dt('message.icon.sm.size');
        width: dt('message.icon.sm.size');
        height: dt('message.icon.sm.size');
    }

    .ark-message-sm .ark-message-close-icon {
        font-size: dt('message.close.icon.sm.size');
        width: dt('message.close.icon.sm.size');
        height: dt('message.close.icon.sm.size');
    }

    .ark-message-lg .ark-message-content {
        padding: dt('message.content.lg.padding');
    }

    .ark-message-lg .ark-message-text {
        font-size: dt('message.text.lg.font.size');
    }

    .ark-message-lg .ark-message-icon {
        font-size: dt('message.icon.lg.size');
        width: dt('message.icon.lg.size');
        height: dt('message.icon.lg.size');
    }

    .ark-message-lg .ark-message-close-icon {
        font-size: dt('message.close.icon.lg.size');
        width: dt('message.close.icon.lg.size');
        height: dt('message.close.icon.lg.size');
    }

    .ark-message-outlined {
        background: transparent;
        outline-width: dt('message.outlined.border.width');
    }

    .ark-message-simple {
        background: transparent;
        outline-color: transparent;
        box-shadow: none;
    }

    .ark-message-simple .ark-message-content {
        padding: dt('message.simple.content.padding');
    }

    .ark-message-outlined .ark-message-close-button:hover,
    .ark-message-simple .ark-message-close-button:hover {
        background: transparent;
    }

    .ark-message-enter-active {
        animation: ark-animate-message-enter 0.3s ease-out forwards;
        overflow: hidden;
    }

    .ark-message-leave-active {
        animation: ark-animate-message-leave 0.15s ease-in forwards;
        overflow: hidden;
    }

    @keyframes ark-animate-message-enter {
        from {
            opacity: 0;
            grid-template-rows: 0fr;
        }
        to {
            opacity: 1;
            grid-template-rows: 1fr;
        }
    }

    @keyframes ark-animate-message-leave {
        from {
            opacity: 1;
            grid-template-rows: 1fr;
        }
        to {
            opacity: 0;
            margin: 0;
            grid-template-rows: 0fr;
        }
    }
`;
