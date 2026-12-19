export const style = /*css*/ `
    .ark-dialog {
        max-height: 90%;
        transform: scale(1);
        border-radius: dt('dialog.border.radius');
        box-shadow: dt('dialog.shadow');
        background: dt('dialog.background');
        border: 1px solid dt('dialog.border.color');
        color: dt('dialog.color');
        will-change: transform;
    }

    .ark-dialog-content {
        overflow-y: auto;
        padding: dt('dialog.content.padding');
        flex-grow: 1;
    }

    .ark-dialog-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-shrink: 0;
        padding: dt('dialog.header.padding');
    }

    .ark-dialog-title {
        font-weight: dt('dialog.title.font.weight');
        font-size: dt('dialog.title.font.size');
    }

    .ark-dialog-footer {
        flex-shrink: 0;
        padding: dt('dialog.footer.padding');
        display: flex;
        justify-content: flex-end;
        gap: dt('dialog.footer.gap');
    }

    .ark-dialog-header-actions {
        display: flex;
        align-items: center;
        gap: dt('dialog.header.gap');
    }

    .ark-dialog-top .ark-dialog,
    .ark-dialog-bottom .ark-dialog,
    .ark-dialog-left .ark-dialog,
    .ark-dialog-right .ark-dialog,
    .ark-dialog-topleft .ark-dialog,
    .ark-dialog-topright .ark-dialog,
    .ark-dialog-bottomleft .ark-dialog,
    .ark-dialog-bottomright .ark-dialog {
        margin: 1rem;
    }

    .ark-dialog-maximized {
        width: 100vw !important;
        height: 100vh !important;
        top: 0px !important;
        left: 0px !important;
        max-height: 100%;
        height: 100%;
        border-radius: 0;
    }

    .ark-dialog .ark-resizable-handle {
        position: absolute;
        font-size: 0.1px;
        display: block;
        cursor: se-resize;
        width: 12px;
        height: 12px;
        right: 1px;
        bottom: 1px;
    }

    .ark-dialog-enter-active {
        animation: ark-animate-dialog-enter 300ms cubic-bezier(.19,1,.22,1);
    }

    .ark-dialog-leave-active {
        animation: ark-animate-dialog-leave 300ms cubic-bezier(.19,1,.22,1);
    }

    @keyframes ark-animate-dialog-enter {
        from {
            opacity: 0;
            transform: scale(0.93);
        }
    }

    @keyframes ark-animate-dialog-leave {
        to {
            opacity: 0;
            transform: scale(0.93);
        }
    }
`;
