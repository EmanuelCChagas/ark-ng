export const style = /*css*/ `
    .ark-panel {
        display: block;
        border: 1px solid dt('panel.border.color');
        border-radius: dt('panel.border.radius');
        background: dt('panel.background');
        color: dt('panel.color');
    }

    .ark-panel-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: dt('panel.header.padding');
        background: dt('panel.header.background');
        color: dt('panel.header.color');
        border-style: solid;
        border-width: dt('panel.header.border.width');
        border-color: dt('panel.header.border.color');
        border-radius: dt('panel.header.border.radius');
    }

    .ark-panel-toggleable .ark-panel-header {
        padding: dt('panel.toggleable.header.padding');
    }

    .ark-panel-title {
        line-height: 1;
        font-weight: dt('panel.title.font.weight');
    }

    .ark-panel-content-container {
        display: grid;
        grid-template-rows: 1fr;
    }

    .ark-panel-content-wrapper {
        min-height: 0;
    }

    .ark-panel-content {
        padding: dt('panel.content.padding');
    }

    .ark-panel-footer {
        padding: dt('panel.footer.padding');
    }
`;
