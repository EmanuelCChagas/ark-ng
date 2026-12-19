export const style = /*css*/ `
    .ark-divider-horizontal {
        display: flex;
        width: 100%;
        position: relative;
        align-items: center;
        margin: dt('divider.horizontal.margin');
        padding: dt('divider.horizontal.padding');
    }

    .ark-divider-horizontal:before {
        position: absolute;
        display: block;
        inset-block-start: 50%;
        inset-inline-start: 0;
        width: 100%;
        content: '';
        border-block-start: 1px solid dt('divider.border.color');
    }

    .ark-divider-horizontal .ark-divider-content {
        padding: dt('divider.horizontal.content.padding');
    }

    .ark-divider-vertical {
        min-height: 100%;
        display: flex;
        position: relative;
        justify-content: center;
        margin: dt('divider.vertical.margin');
        padding: dt('divider.vertical.padding');
    }

    .ark-divider-vertical:before {
        position: absolute;
        display: block;
        inset-block-start: 0;
        inset-inline-start: 50%;
        height: 100%;
        content: '';
        border-inline-start: 1px solid dt('divider.border.color');
    }

    .ark-divider.ark-divider-vertical .ark-divider-content {
        padding: dt('divider.vertical.content.padding');
    }

    .ark-divider-content {
        z-index: 1;
        background: dt('divider.content.background');
        color: dt('divider.content.color');
    }

    .ark-divider-solid.ark-divider-horizontal:before {
        border-block-start-style: solid;
    }

    .ark-divider-solid.ark-divider-vertical:before {
        border-inline-start-style: solid;
    }

    .ark-divider-dashed.ark-divider-horizontal:before {
        border-block-start-style: dashed;
    }

    .ark-divider-dashed.ark-divider-vertical:before {
        border-inline-start-style: dashed;
    }

    .ark-divider-dotted.ark-divider-horizontal:before {
        border-block-start-style: dotted;
    }

    .ark-divider-dotted.ark-divider-vertical:before {
        border-inline-start-style: dotted;
    }

    .ark-divider-left:dir(rtl),
    .ark-divider-right:dir(rtl) {
        flex-direction: row-reverse;
    }
`;
