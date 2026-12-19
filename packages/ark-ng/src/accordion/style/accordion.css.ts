export const style = /*css*/ `
    .ark-accordionpanel {
        display: flex;
        flex-direction: column;
        border-style: solid;
        border-width: dt('accordion.panel.border.width');
        border-color: dt('accordion.panel.border.color');
    }

    .ark-accordionheader {
        all: unset;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: dt('accordion.header.padding');
        color: dt('accordion.header.color');
        background: dt('accordion.header.background');
        border-style: solid;
        border-width: dt('accordion.header.border.width');
        border-color: dt('accordion.header.border.color');
        font-weight: dt('accordion.header.font.weight');
        border-radius: dt('accordion.header.border.radius');
        transition:
            background dt('accordion.transition.duration'),
            color dt('accordion.transition.duration'),
            outline-color dt('accordion.transition.duration'),
            box-shadow dt('accordion.transition.duration');
        outline-color: transparent;
    }

    .ark-accordionpanel:first-child > .ark-accordionheader {
        border-width: dt('accordion.header.first.border.width');
        border-start-start-radius: dt('accordion.header.first.top.border.radius');
        border-start-end-radius: dt('accordion.header.first.top.border.radius');
    }

    .ark-accordionpanel:last-child > .ark-accordionheader {
        border-end-start-radius: dt('accordion.header.last.bottom.border.radius');
        border-end-end-radius: dt('accordion.header.last.bottom.border.radius');
    }

    .ark-accordionpanel:last-child.ark-accordionpanel-active > .ark-accordionheader {
        border-end-start-radius: dt('accordion.header.last.active.bottom.border.radius');
        border-end-end-radius: dt('accordion.header.last.active.bottom.border.radius');
    }

    .ark-accordionheader-toggle-icon {
        color: dt('accordion.header.toggle.icon.color');
    }

    .ark-accordionpanel:not(.ark-disabled) .ark-accordionheader:focus-visible {
        box-shadow: dt('accordion.header.focus.ring.shadow');
        outline: dt('accordion.header.focus.ring.width') dt('accordion.header.focus.ring.style') dt('accordion.header.focus.ring.color');
        outline-offset: dt('accordion.header.focus.ring.offset');
    }

    .ark-accordionpanel:not(.ark-accordionpanel-active):not(.ark-disabled) > .ark-accordionheader:hover {
        background: dt('accordion.header.hover.background');
        color: dt('accordion.header.hover.color');
    }

    .ark-accordionpanel:not(.ark-accordionpanel-active):not(.ark-disabled) .ark-accordionheader:hover .ark-accordionheader-toggle-icon {
        color: dt('accordion.header.toggle.icon.hover.color');
    }

    .ark-accordionpanel:not(.ark-disabled).ark-accordionpanel-active > .ark-accordionheader {
        background: dt('accordion.header.active.background');
        color: dt('accordion.header.active.color');
    }

    .ark-accordionpanel:not(.ark-disabled).ark-accordionpanel-active > .ark-accordionheader .ark-accordionheader-toggle-icon {
        color: dt('accordion.header.toggle.icon.active.color');
    }

    .ark-accordionpanel:not(.ark-disabled).ark-accordionpanel-active > .ark-accordionheader:hover {
        background: dt('accordion.header.active.hover.background');
        color: dt('accordion.header.active.hover.color');
    }

    .ark-accordionpanel:not(.ark-disabled).ark-accordionpanel-active > .ark-accordionheader:hover .ark-accordionheader-toggle-icon {
        color: dt('accordion.header.toggle.icon.active.hover.color');
    }

    .ark-accordioncontent {
        display: grid;
        grid-template-rows: 1fr;
    }

    .ark-accordioncontent-wrapper {
        min-height: 0;
    }

    .ark-accordioncontent-content {
        border-style: solid;
        border-width: dt('accordion.content.border.width');
        border-color: dt('accordion.content.border.color');
        background-color: dt('accordion.content.background');
        color: dt('accordion.content.color');
        padding: dt('accordion.content.padding');
    }
`;
