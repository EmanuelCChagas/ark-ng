export const style = /*css*/ `
    .ark-splitter {
        display: flex;
        flex-wrap: nowrap;
        border: 1px solid dt('splitter.border.color');
        background: dt('splitter.background');
        border-radius: dt('border.radius.md');
        color: dt('splitter.color');
    }

    .ark-splitter-vertical {
        flex-direction: column;
    }

    .ark-splitter-gutter {
        flex-grow: 0;
        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1;
        background: dt('splitter.gutter.background');
    }

    .ark-splitter-gutter-handle {
        border-radius: dt('splitter.handle.border.radius');
        background: dt('splitter.handle.background');
        transition:
            outline-color dt('splitter.transition.duration'),
            box-shadow dt('splitter.transition.duration');
        outline-color: transparent;
    }

    .ark-splitter-gutter-handle:focus-visible {
        box-shadow: dt('splitter.handle.focus.ring.shadow');
        outline: dt('splitter.handle.focus.ring.width') dt('splitter.handle.focus.ring.style') dt('splitter.handle.focus.ring.color');
        outline-offset: dt('splitter.handle.focus.ring.offset');
    }

    .ark-splitter-horizontal.ark-splitter-resizing {
        cursor: col-resize;
        user-select: none;
    }

    .ark-splitter-vertical.ark-splitter-resizing {
        cursor: row-resize;
        user-select: none;
    }

    .ark-splitter-horizontal > .ark-splitter-gutter > .ark-splitter-gutter-handle {
        height: dt('splitter.handle.size');
        width: 100%;
    }

    .ark-splitter-vertical > .ark-splitter-gutter > .ark-splitter-gutter-handle {
        width: dt('splitter.handle.size');
        height: 100%;
    }

    .ark-splitter-horizontal > .ark-splitter-gutter {
        cursor: col-resize;
    }

    .ark-splitter-vertical > .ark-splitter-gutter {
        cursor: row-resize;
    }

    .ark-splitterpanel {
        flex-grow: 1;
        overflow: hidden;
    }

    .ark-splitterpanel-nested {
        display: flex;
    }

    .ark-splitterpanel .ark-splitter {
        flex-grow: 1;
        min-width: 0;
        min-height: 0;
        border: 0 none;
    }
`;
