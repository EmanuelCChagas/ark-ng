export const style = /*css*/ `
    .ark-panelmenu {
        display: flex;
        flex-direction: column;
        gap: dt('panelmenu.gap');
    }

    .ark-panelmenu-panel {
        background: dt('panelmenu.panel.background');
        border-width: dt('panelmenu.panel.border.width');
        border-style: solid;
        border-color: dt('panelmenu.panel.border.color');
        color: dt('panelmenu.panel.color');
        border-radius: dt('panelmenu.panel.border.radius');
        padding: dt('panelmenu.panel.padding');
    }

    .ark-panelmenu-panel:first-child {
        border-width: dt('panelmenu.panel.first.border.width');
        border-start-start-radius: dt('panelmenu.panel.first.top.border.radius');
        border-start-end-radius: dt('panelmenu.panel.first.top.border.radius');
    }

    .ark-panelmenu-panel:last-child {
        border-width: dt('panelmenu.panel.last.border.width');
        border-end-start-radius: dt('panelmenu.panel.last.bottom.border.radius');
        border-end-end-radius: dt('panelmenu.panel.last.bottom.border.radius');
    }

    .ark-panelmenu-header {
        outline: 0 none;
    }

    .ark-panelmenu-header-content {
        border-radius: dt('panelmenu.item.border.radius');
        transition:
            background dt('panelmenu.transition.duration'),
            color dt('panelmenu.transition.duration'),
            outline-color dt('panelmenu.transition.duration'),
            box-shadow dt('panelmenu.transition.duration');
        outline-color: transparent;
        color: dt('panelmenu.item.color');
    }

    .ark-panelmenu-header-link {
        display: flex;
        gap: dt('panelmenu.item.gap');
        padding: dt('panelmenu.item.padding');
        align-items: center;
        user-select: none;
        cursor: pointer;
        position: relative;
        text-decoration: none;
        color: inherit;
    }

    .ark-panelmenu-header-icon,
    .ark-panelmenu-item-icon {
        color: dt('panelmenu.item.icon.color');
    }

    .ark-panelmenu-submenu-icon {
        color: dt('panelmenu.submenu.icon.color');
    }

    .ark-panelmenu-submenu-icon:dir(rtl) {
        transform: rotate(180deg);
    }

    .ark-panelmenu-header:not(.ark-disabled):focus-visible .ark-panelmenu-header-content {
        background: dt('panelmenu.item.focus.background');
        color: dt('panelmenu.item.focus.color');
    }

    .ark-panelmenu-header:not(.ark-disabled):focus-visible .ark-panelmenu-header-content .ark-panelmenu-header-icon {
        color: dt('panelmenu.item.icon.focus.color');
    }

    .ark-panelmenu-header:not(.ark-disabled):focus-visible .ark-panelmenu-header-content .ark-panelmenu-submenu-icon {
        color: dt('panelmenu.submenu.icon.focus.color');
    }

    .ark-panelmenu-header:not(.ark-disabled) .ark-panelmenu-header-content:hover {
        background: dt('panelmenu.item.focus.background');
        color: dt('panelmenu.item.focus.color');
    }

    .ark-panelmenu-header:not(.ark-disabled) .ark-panelmenu-header-content:hover .ark-panelmenu-header-icon {
        color: dt('panelmenu.item.icon.focus.color');
    }

    .ark-panelmenu-header:not(.ark-disabled) .ark-panelmenu-header-content:hover .ark-panelmenu-submenu-icon {
        color: dt('panelmenu.submenu.icon.focus.color');
    }

    .ark-panelmenu-submenu {
        margin: 0;
        padding: 0 0 0 dt('panelmenu.submenu.indent');
        outline: 0;
        list-style: none;
    }

    .ark-panelmenu-submenu:dir(rtl) {
        padding: 0 dt('panelmenu.submenu.indent') 0 0;
    }

    .ark-panelmenu-item-link {
        display: flex;
        gap: dt('panelmenu.item.gap');
        padding: dt('panelmenu.item.padding');
        align-items: center;
        user-select: none;
        cursor: pointer;
        text-decoration: none;
        color: inherit;
        position: relative;
        overflow: hidden;
    }

    .ark-panelmenu-item-label {
        line-height: 1;
    }

    .ark-panelmenu-item-content {
        border-radius: dt('panelmenu.item.border.radius');
        transition:
            background dt('panelmenu.transition.duration'),
            color dt('panelmenu.transition.duration'),
            outline-color dt('panelmenu.transition.duration'),
            box-shadow dt('panelmenu.transition.duration');
        color: dt('panelmenu.item.color');
        outline-color: transparent;
    }

    .ark-panelmenu-item.ark-focus > .ark-panelmenu-item-content {
        background: dt('panelmenu.item.focus.background');
        color: dt('panelmenu.item.focus.color');
    }

    .ark-panelmenu-item.ark-focus > .ark-panelmenu-item-content .ark-panelmenu-item-icon {
        color: dt('panelmenu.item.focus.color');
    }

    .ark-panelmenu-item.ark-focus > .ark-panelmenu-item-content .ark-panelmenu-submenu-icon {
        color: dt('panelmenu.submenu.icon.focus.color');
    }

    .ark-panelmenu-item:not(.ark-disabled) > .ark-panelmenu-item-content:hover {
        background: dt('panelmenu.item.focus.background');
        color: dt('panelmenu.item.focus.color');
    }

    .ark-panelmenu-item:not(.ark-disabled) > .ark-panelmenu-item-content:hover .ark-panelmenu-item-icon {
        color: dt('panelmenu.item.icon.focus.color');
    }

    .ark-panelmenu-item:not(.ark-disabled) > .ark-panelmenu-item-content:hover .ark-panelmenu-submenu-icon {
        color: dt('panelmenu.submenu.icon.focus.color');
    }

    .ark-panelmenu-content-container {
        display: grid;
        grid-template-rows: 1fr;
    }

    .ark-panelmenu-content-wrapper {
        min-height: 0;
    }
`;
