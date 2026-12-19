export const style = /*css*/ `
    *,
    ::before,
    ::after {
        box-sizing: border-box;
    }

    .ark-collapsible-enter-active {
        animation: ark-animate-collapsible-expand 0.2s ease-out;
        overflow: hidden;
    }

    .ark-collapsible-leave-active {
        animation: ark-animate-collapsible-collapse 0.2s ease-out;
        overflow: hidden;
    }

    @keyframes ark-animate-collapsible-expand {
        from {
            grid-template-rows: 0fr;
        }
        to {
            grid-template-rows: 1fr;
        }
    }

    @keyframes ark-animate-collapsible-collapse {
        from {
            grid-template-rows: 1fr;
        }
        to {
            grid-template-rows: 0fr;
        }
    }

    .ark-disabled,
    .ark-disabled * {
        cursor: default;
        pointer-events: none;
        user-select: none;
    }

    .ark-disabled,
    .ark-component:disabled {
        opacity: dt('disabled.opacity');
    }

    .pi {
        font-size: dt('icon.size');
    }

    .ark-icon {
        width: dt('icon.size');
        height: dt('icon.size');
    }

    .ark-overlay-mask {
        background: var(--px-mask-background, dt('mask.background'));
        color: dt('mask.color');
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
    }

    .ark-overlay-mask-enter-active {
        animation: ark-animate-overlay-mask-enter dt('mask.transition.duration') forwards;
    }

    .ark-overlay-mask-leave-active {
        animation: ark-animate-overlay-mask-leave dt('mask.transition.duration') forwards;
    }

    @keyframes ark-animate-overlay-mask-enter {
        from {
            background: transparent;
        }
        to {
            background: var(--px-mask-background, dt('mask.background'));
        }
    }
    @keyframes ark-animate-overlay-mask-leave {
        from {
            background: var(--px-mask-background, dt('mask.background'));
        }
        to {
            background: transparent;
        }
    }

    .ark-anchored-overlay-enter-active {
        animation: ark-animate-anchored-overlay-enter 300ms cubic-bezier(.19,1,.22,1);
    }

    .ark-anchored-overlay-leave-active {
        animation: ark-animate-anchored-overlay-leave 300ms cubic-bezier(.19,1,.22,1);
    }

    @keyframes ark-animate-anchored-overlay-enter {
        from {
            opacity: 0;
            transform: scale(0.93);
        }
    }

    @keyframes ark-animate-anchored-overlay-leave {
        to {
            opacity: 0;
            transform: scale(0.93);
        }
    }
`;
