export const style = /*css*/ `
    .ark-toast {
        width: dt('toast.width');
        white-space: pre-line;
        word-break: break-word;
    }

    .ark-toast-message {
        margin: 0 0 1rem 0;
        display: grid;
        grid-template-rows: 1fr;
    }

    .ark-toast-message-icon {
        flex-shrink: 0;
        font-size: dt('toast.icon.size');
        width: dt('toast.icon.size');
        height: dt('toast.icon.size');
    }

    .ark-toast-message-content {
        display: flex;
        align-items: flex-start;
        padding: dt('toast.content.padding');
        gap: dt('toast.content.gap');
        min-height: 0;
        overflow: hidden;
        transition: padding 250ms ease-in;
    }

    .ark-toast-message-text {
        flex: 1 1 auto;
        display: flex;
        flex-direction: column;
        gap: dt('toast.text.gap');
    }

    .ark-toast-summary {
        font-weight: dt('toast.summary.font.weight');
        font-size: dt('toast.summary.font.size');
    }

    .ark-toast-detail {
        font-weight: dt('toast.detail.font.weight');
        font-size: dt('toast.detail.font.size');
    }

    .ark-toast-close-button {
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        position: relative;
        cursor: pointer;
        background: transparent;
        transition:
            background dt('toast.transition.duration'),
            color dt('toast.transition.duration'),
            outline-color dt('toast.transition.duration'),
            box-shadow dt('toast.transition.duration');
        outline-color: transparent;
        color: inherit;
        width: dt('toast.close.button.width');
        height: dt('toast.close.button.height');
        border-radius: dt('toast.close.button.border.radius');
        margin: -25% 0 0 0;
        right: -25%;
        padding: 0;
        border: none;
        user-select: none;
    }

    .ark-toast-close-button:dir(rtl) {
        margin: -25% 0 0 auto;
        left: -25%;
        right: auto;
    }

    .ark-toast-message-info,
    .ark-toast-message-success,
    .ark-toast-message-warn,
    .ark-toast-message-error,
    .ark-toast-message-secondary,
    .ark-toast-message-contrast {
        border-width: dt('toast.border.width');
        border-style: solid;
        backdrop-filter: blur(dt('toast.blur'));
        border-radius: dt('toast.border.radius');
    }

    .ark-toast-close-icon {
        font-size: dt('toast.close.icon.size');
        width: dt('toast.close.icon.size');
        height: dt('toast.close.icon.size');
    }

    .ark-toast-close-button:focus-visible {
        outline-width: dt('focus.ring.width');
        outline-style: dt('focus.ring.style');
        outline-offset: dt('focus.ring.offset');
    }

    .ark-toast-message-info {
        background: dt('toast.info.background');
        border-color: dt('toast.info.border.color');
        color: dt('toast.info.color');
        box-shadow: dt('toast.info.shadow');
    }

    .ark-toast-message-info .ark-toast-detail {
        color: dt('toast.info.detail.color');
    }

    .ark-toast-message-info .ark-toast-close-button:focus-visible {
        outline-color: dt('toast.info.close.button.focus.ring.color');
        box-shadow: dt('toast.info.close.button.focus.ring.shadow');
    }

    .ark-toast-message-info .ark-toast-close-button:hover {
        background: dt('toast.info.close.button.hover.background');
    }

    .ark-toast-message-success {
        background: dt('toast.success.background');
        border-color: dt('toast.success.border.color');
        color: dt('toast.success.color');
        box-shadow: dt('toast.success.shadow');
    }

    .ark-toast-message-success .ark-toast-detail {
        color: dt('toast.success.detail.color');
    }

    .ark-toast-message-success .ark-toast-close-button:focus-visible {
        outline-color: dt('toast.success.close.button.focus.ring.color');
        box-shadow: dt('toast.success.close.button.focus.ring.shadow');
    }

    .ark-toast-message-success .ark-toast-close-button:hover {
        background: dt('toast.success.close.button.hover.background');
    }

    .ark-toast-message-warn {
        background: dt('toast.warn.background');
        border-color: dt('toast.warn.border.color');
        color: dt('toast.warn.color');
        box-shadow: dt('toast.warn.shadow');
    }

    .ark-toast-message-warn .ark-toast-detail {
        color: dt('toast.warn.detail.color');
    }

    .ark-toast-message-warn .ark-toast-close-button:focus-visible {
        outline-color: dt('toast.warn.close.button.focus.ring.color');
        box-shadow: dt('toast.warn.close.button.focus.ring.shadow');
    }

    .ark-toast-message-warn .ark-toast-close-button:hover {
        background: dt('toast.warn.close.button.hover.background');
    }

    .ark-toast-message-error {
        background: dt('toast.error.background');
        border-color: dt('toast.error.border.color');
        color: dt('toast.error.color');
        box-shadow: dt('toast.error.shadow');
    }

    .ark-toast-message-error .ark-toast-detail {
        color: dt('toast.error.detail.color');
    }

    .ark-toast-message-error .ark-toast-close-button:focus-visible {
        outline-color: dt('toast.error.close.button.focus.ring.color');
        box-shadow: dt('toast.error.close.button.focus.ring.shadow');
    }

    .ark-toast-message-error .ark-toast-close-button:hover {
        background: dt('toast.error.close.button.hover.background');
    }

    .ark-toast-message-secondary {
        background: dt('toast.secondary.background');
        border-color: dt('toast.secondary.border.color');
        color: dt('toast.secondary.color');
        box-shadow: dt('toast.secondary.shadow');
    }

    .ark-toast-message-secondary .ark-toast-detail {
        color: dt('toast.secondary.detail.color');
    }

    .ark-toast-message-secondary .ark-toast-close-button:focus-visible {
        outline-color: dt('toast.secondary.close.button.focus.ring.color');
        box-shadow: dt('toast.secondary.close.button.focus.ring.shadow');
    }

    .ark-toast-message-secondary .ark-toast-close-button:hover {
        background: dt('toast.secondary.close.button.hover.background');
    }

    .ark-toast-message-contrast {
        background: dt('toast.contrast.background');
        border-color: dt('toast.contrast.border.color');
        color: dt('toast.contrast.color');
        box-shadow: dt('toast.contrast.shadow');
    }
    
    .ark-toast-message-contrast .ark-toast-detail {
        color: dt('toast.contrast.detail.color');
    }

    .ark-toast-message-contrast .ark-toast-close-button:focus-visible {
        outline-color: dt('toast.contrast.close.button.focus.ring.color');
        box-shadow: dt('toast.contrast.close.button.focus.ring.shadow');
    }

    .ark-toast-message-contrast .ark-toast-close-button:hover {
        background: dt('toast.contrast.close.button.hover.background');
    }

    .ark-toast-top-center {
        transform: translateX(-50%);
    }

    .ark-toast-bottom-center {
        transform: translateX(-50%);
    }

    .ark-toast-center {
        min-width: 20vw;
        transform: translate(-50%, -50%);
    }

    .ark-toast-message-enter-active {
        animation: ark-animate-toast-enter 300ms ease-out;
    }

    .ark-toast-message-leave-active {
        animation: ark-animate-toast-leave 250ms ease-in;
    }

    .ark-toast-message-leave-to .ark-toast-message-content {
        padding-top: 0;
        padding-bottom: 0;
    }

    @keyframes ark-animate-toast-enter {
        from {
            opacity: 0;
            transform: scale(0.6);
        }
        to {
            opacity: 1;
            grid-template-rows: 1fr;
        }
    }

     @keyframes ark-animate-toast-leave {
        from {
            opacity: 1;
        }
        to {
            opacity: 0;
            margin-bottom: 0;
            grid-template-rows: 0fr;
            transform: translateY(-100%) scale(0.6);
        }
    }
`;
