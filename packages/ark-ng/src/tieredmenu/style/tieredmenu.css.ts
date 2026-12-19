export const style = /*css*/ `
    .ark-tieredmenu {
        background: dt('tieredmenu.background');
        color: dt('tieredmenu.color');
        border: 1px solid dt('tieredmenu.border.color');
        border-radius: dt('tieredmenu.border.radius');
        min-width: 12.5rem;
    }
    

    .ark-tieredmenu-root-list,
    .ark-tieredmenu-submenu {
        margin: 0;
        padding: dt('tieredmenu.list.padding');
        list-style: none;
        outline: 0 none;
        display: flex;
        flex-direction: column;
        gap: dt('tieredmenu.list.gap');
    }

    .ark-tieredmenu-submenu {
        position: absolute;
        min-width: 100%;
        z-index: 1;
        background: dt('tieredmenu.background');
        color: dt('tieredmenu.color');
        border: 1px solid dt('tieredmenu.border.color');
        border-radius: dt('tieredmenu.border.radius');
        box-shadow: dt('tieredmenu.shadow');
    }

    .ark-tieredmenu-item {
        position: relative;
    }

    .ark-tieredmenu-item-content {
        transition:
            background dt('tieredmenu.transition.duration'),
            color dt('tieredmenu.transition.duration');
        border-radius: dt('tieredmenu.item.border.radius');
        color: dt('tieredmenu.item.color');
    }

    .ark-tieredmenu-item-link {
        cursor: pointer;
        display: flex;
        align-items: center;
        text-decoration: none;
        overflow: hidden;
        position: relative;
        color: inherit;
        padding: dt('tieredmenu.item.padding');
        gap: dt('tieredmenu.item.gap');
        user-select: none;
        outline: 0 none;
    }

    .ark-tieredmenu-item-label {
        line-height: 1;
    }

    .ark-tieredmenu-item-icon {
        color: dt('tieredmenu.item.icon.color');
    }

    .ark-tieredmenu-submenu-icon {
        color: dt('tieredmenu.submenu.icon.color');
        margin-left: auto;
        font-size: dt('tieredmenu.submenu.icon.size');
        width: dt('tieredmenu.submenu.icon.size');
        height: dt('tieredmenu.submenu.icon.size');
    }

    .ark-tieredmenu-submenu-icon:dir(rtl) {
        margin-left: 0;
        margin-right: auto;
    }

    .ark-tieredmenu-item.ark-focus > .ark-tieredmenu-item-content {
        color: dt('tieredmenu.item.focus.color');
        background: dt('tieredmenu.item.focus.background');
    }

    .ark-tieredmenu-item.ark-focus > .ark-tieredmenu-item-content .ark-tieredmenu-item-icon {
        color: dt('tieredmenu.item.icon.focus.color');
    }

    .ark-tieredmenu-item.ark-focus > .ark-tieredmenu-item-content .ark-tieredmenu-submenu-icon {
        color: dt('tieredmenu.submenu.icon.focus.color');
    }

    .ark-tieredmenu-item:not(.ark-disabled) > .ark-tieredmenu-item-content:hover {
        color: dt('tieredmenu.item.focus.color');
        background: dt('tieredmenu.item.focus.background');
    }

    .ark-tieredmenu-item:not(.ark-disabled) > .ark-tieredmenu-item-content:hover .ark-tieredmenu-item-icon {
        color: dt('tieredmenu.item.icon.focus.color');
    }

    .ark-tieredmenu-item:not(.ark-disabled) > .ark-tieredmenu-item-content:hover .ark-tieredmenu-submenu-icon {
        color: dt('tieredmenu.submenu.icon.focus.color');
    }

    .ark-tieredmenu-item-active > .ark-tieredmenu-item-content {
        color: dt('tieredmenu.item.active.color');
        background: dt('tieredmenu.item.active.background');
    }

    .ark-tieredmenu-item-active > .ark-tieredmenu-item-content .ark-tieredmenu-item-icon {
        color: dt('tieredmenu.item.icon.active.color');
    }

    .ark-tieredmenu-item-active > .ark-tieredmenu-item-content .ark-tieredmenu-submenu-icon {
        color: dt('tieredmenu.submenu.icon.active.color');
    }

    .ark-tieredmenu-separator {
        border-block-start: 1px solid dt('tieredmenu.separator.border.color');
    }

    .ark-tieredmenu-overlay {
        box-shadow: dt('tieredmenu.shadow');
        will-change: transform;
    }

    .ark-tieredmenu-mobile .ark-tieredmenu-submenu {
        position: static;
        box-shadow: none;
        border: 0 none;
        padding-inline-start: dt('tieredmenu.submenu.mobile.indent');
        padding-inline-end: 0;
    }

    .ark-tieredmenu-mobile .ark-tieredmenu-submenu:dir(rtl) {
        padding-inline-start: 0;
        padding-inline-end: dt('tieredmenu.submenu.mobile.indent');
    }

    .ark-tieredmenu-mobile .ark-tieredmenu-submenu-icon {
        transition: transform 0.2s;
        transform: rotate(90deg);
    }

    .ark-tieredmenu-mobile .ark-tieredmenu-item-active > .ark-tieredmenu-item-content .ark-tieredmenu-submenu-icon {
        transform: rotate(-90deg);
    }
`;
