export const style = /*css*/ `
    .ark-contextmenu {
        background: dt('contextmenu.background');
        color: dt('contextmenu.color');
        border: 1px solid dt('contextmenu.border.color');
        border-radius: dt('contextmenu.border.radius');
        box-shadow: dt('contextmenu.shadow');
        min-width: 12.5rem;
    }

    .ark-contextmenu-root-list,
    .ark-contextmenu-submenu {
        margin: 0;
        padding: dt('contextmenu.list.padding');
        list-style: none;
        outline: 0 none;
        display: flex;
        flex-direction: column;
        gap: dt('contextmenu.list.gap');
    }

    .ark-contextmenu-submenu {
        position: absolute;
        display: flex;
        flex-direction: column;
        min-width: 100%;
        z-index: 1;
        background: dt('contextmenu.background');
        color: dt('contextmenu.color');
        border: 1px solid dt('contextmenu.border.color');
        border-radius: dt('contextmenu.border.radius');
        box-shadow: dt('contextmenu.shadow');
    }

    .ark-contextmenu-item {
        position: relative;
    }

    .ark-contextmenu-item-content {
        transition:
            background dt('contextmenu.transition.duration'),
            color dt('contextmenu.transition.duration');
        border-radius: dt('contextmenu.item.border.radius');
        color: dt('contextmenu.item.color');
    }

    .ark-contextmenu-item-link {
        cursor: pointer;
        display: flex;
        align-items: center;
        text-decoration: none;
        overflow: hidden;
        position: relative;
        color: inherit;
        padding: dt('contextmenu.item.padding');
        gap: dt('contextmenu.item.gap');
        user-select: none;
    }

    .ark-contextmenu-item-label {
        line-height: 1;
    }

    .ark-contextmenu-item-icon {
        color: dt('contextmenu.item.icon.color');
    }

    .ark-contextmenu-submenu-icon {
        color: dt('contextmenu.submenu.icon.color');
        margin-left: auto;
        font-size: dt('contextmenu.submenu.icon.size');
        width: dt('contextmenu.submenu.icon.size');
        height: dt('contextmenu.submenu.icon.size');
    }

    .ark-contextmenu-submenu-icon:dir(rtl) {
        margin-left: 0;
        margin-right: auto;
    }

    .ark-contextmenu-item.ark-focus > .ark-contextmenu-item-content {
        color: dt('contextmenu.item.focus.color');
        background: dt('contextmenu.item.focus.background');
    }

    .ark-contextmenu-item.ark-focus > .ark-contextmenu-item-content .ark-contextmenu-item-icon {
        color: dt('contextmenu.item.icon.focus.color');
    }

    .ark-contextmenu-item.ark-focus > .ark-contextmenu-item-content .ark-contextmenu-submenu-icon {
        color: dt('contextmenu.submenu.icon.focus.color');
    }

    .ark-contextmenu-item:not(.ark-disabled) > .ark-contextmenu-item-content:hover {
        color: dt('contextmenu.item.focus.color');
        background: dt('contextmenu.item.focus.background');
    }

    .ark-contextmenu-item:not(.ark-disabled) > .ark-contextmenu-item-content:hover .ark-contextmenu-item-icon {
        color: dt('contextmenu.item.icon.focus.color');
    }

    .ark-contextmenu-item:not(.ark-disabled) > .ark-contextmenu-item-content:hover .ark-contextmenu-submenu-icon {
        color: dt('contextmenu.submenu.icon.focus.color');
    }

    .ark-contextmenu-item-active > .ark-contextmenu-item-content {
        color: dt('contextmenu.item.active.color');
        background: dt('contextmenu.item.active.background');
    }

    .ark-contextmenu-item-active > .ark-contextmenu-item-content .ark-contextmenu-item-icon {
        color: dt('contextmenu.item.icon.active.color');
    }

    .ark-contextmenu-item-active > .ark-contextmenu-item-content .ark-contextmenu-submenu-icon {
        color: dt('contextmenu.submenu.icon.active.color');
    }

    .ark-contextmenu-separator {
        border-block-start: 1px solid dt('contextmenu.separator.border.color');
    }

    .ark-contextmenu-mobile .ark-contextmenu-submenu {
        position: static;
        box-shadow: none;
        border: 0 none;
        padding-inline-start: dt('tieredmenu.submenu.mobile.indent');
        padding-inline-end: 0;
    }

    .ark-contextmenu-mobile .ark-contextmenu-submenu-icon {
        transition: transform 0.2s;
        transform: rotate(90deg);
    }

    .ark-contextmenu-mobile .ark-contextmenu-item-active > .ark-contextmenu-item-content .ark-contextmenu-submenu-icon {
        transform: rotate(-90deg);
    }
`;
