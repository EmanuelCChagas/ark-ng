export const style = /*css*/ `
    .ark-menubar {
        display: flex;
        align-items: center;
        background: dt('menubar.background');
        border: 1px solid dt('menubar.border.color');
        border-radius: dt('menubar.border.radius');
        color: dt('menubar.color');
        padding: dt('menubar.padding');
        gap: dt('menubar.gap');
    }

    .ark-menubar-start,
    .ark-megamenu-end {
        display: flex;
        align-items: center;
    }

    .ark-menubar-root-list,
    .ark-menubar-submenu {
        display: flex;
        margin: 0;
        padding: 0;
        list-style: none;
        outline: 0 none;
    }

    .ark-menubar-root-list {
        align-items: center;
        flex-wrap: wrap;
        gap: dt('menubar.gap');
    }

    .ark-menubar-root-list > .ark-menubar-item > .ark-menubar-item-content {
        border-radius: dt('menubar.base.item.border.radius');
    }

    .ark-menubar-root-list > .ark-menubar-item > .ark-menubar-item-content > .ark-menubar-item-link {
        padding: dt('menubar.base.item.padding');
    }

    .ark-menubar-item-content {
        transition:
            background dt('menubar.transition.duration'),
            color dt('menubar.transition.duration');
        border-radius: dt('menubar.item.border.radius');
        color: dt('menubar.item.color');
    }

    .ark-menubar-item-link {
        cursor: pointer;
        display: flex;
        align-items: center;
        text-decoration: none;
        overflow: hidden;
        position: relative;
        color: inherit;
        padding: dt('menubar.item.padding');
        gap: dt('menubar.item.gap');
        user-select: none;
        outline: 0 none;
    }

    .ark-menubar-item-label {
        line-height: 1;
    }

    .ark-menubar-item-icon {
        color: dt('menubar.item.icon.color');
    }

    .ark-menubar-submenu-icon {
        color: dt('menubar.submenu.icon.color');
        margin-left: auto;
        font-size: dt('menubar.submenu.icon.size');
        width: dt('menubar.submenu.icon.size');
        height: dt('menubar.submenu.icon.size');
    }

    .ark-menubar-submenu .ark-menubar-submenu-icon:dir(rtl) {
        margin-left: 0;
        margin-right: auto;
    }

    .ark-menubar-item.ark-focus > .ark-menubar-item-content {
        color: dt('menubar.item.focus.color');
        background: dt('menubar.item.focus.background');
    }

    .ark-menubar-item.ark-focus > .ark-menubar-item-content .ark-menubar-item-icon {
        color: dt('menubar.item.icon.focus.color');
    }

    .ark-menubar-item.ark-focus > .ark-menubar-item-content .ark-menubar-submenu-icon {
        color: dt('menubar.submenu.icon.focus.color');
    }

    .ark-menubar-item:not(.ark-disabled) > .ark-menubar-item-content:hover {
        color: dt('menubar.item.focus.color');
        background: dt('menubar.item.focus.background');
    }

    .ark-menubar-item:not(.ark-disabled) > .ark-menubar-item-content:hover .ark-menubar-item-icon {
        color: dt('menubar.item.icon.focus.color');
    }

    .ark-menubar-item:not(.ark-disabled) > .ark-menubar-item-content:hover .ark-menubar-submenu-icon {
        color: dt('menubar.submenu.icon.focus.color');
    }

    .ark-menubar-item-active > .ark-menubar-item-content {
        color: dt('menubar.item.active.color');
        background: dt('menubar.item.active.background');
    }

    .ark-menubar-item-active > .ark-menubar-item-content .ark-menubar-item-icon {
        color: dt('menubar.item.icon.active.color');
    }

    .ark-menubar-item-active > .ark-menubar-item-content .ark-menubar-submenu-icon {
        color: dt('menubar.submenu.icon.active.color');
    }

    .ark-menubar-submenu {
        display: none;
        position: absolute;
        min-width: 12.5rem;
        z-index: 1;
        background: dt('menubar.submenu.background');
        border: 1px solid dt('menubar.submenu.border.color');
        border-radius: dt('menubar.submenu.border.radius');
        box-shadow: dt('menubar.submenu.shadow');
        color: dt('menubar.submenu.color');
        flex-direction: column;
        padding: dt('menubar.submenu.padding');
        gap: dt('menubar.submenu.gap');
    }

    .ark-menubar-submenu .ark-menubar-separator {
        border-block-start: 1px solid dt('menubar.separator.border.color');
    }

    .ark-menubar-submenu .ark-menubar-item {
        position: relative;
    }

    .ark-menubar-submenu > .ark-menubar-item-active > .ark-menubar-submenu {
        display: block;
        left: 100%;
        top: 0;
    }

    .ark-menubar-end {
        margin-left: auto;
        align-self: center;
    }

    .ark-menubar-end:dir(rtl) {
        margin-left: 0;
        margin-right: auto;
    }

    .ark-menubar-button {
        display: none;
        justify-content: center;
        align-items: center;
        cursor: pointer;
        width: dt('menubar.mobile.button.size');
        height: dt('menubar.mobile.button.size');
        position: relative;
        color: dt('menubar.mobile.button.color');
        border: 0 none;
        background: transparent;
        border-radius: dt('menubar.mobile.button.border.radius');
        transition:
            background dt('menubar.transition.duration'),
            color dt('menubar.transition.duration'),
            outline-color dt('menubar.transition.duration');
        outline-color: transparent;
    }

    .ark-menubar-button:hover {
        color: dt('menubar.mobile.button.hover.color');
        background: dt('menubar.mobile.button.hover.background');
    }

    .ark-menubar-button:focus-visible {
        box-shadow: dt('menubar.mobile.button.focus.ring.shadow');
        outline: dt('menubar.mobile.button.focus.ring.width') dt('menubar.mobile.button.focus.ring.style') dt('menubar.mobile.button.focus.ring.color');
        outline-offset: dt('menubar.mobile.button.focus.ring.offset');
    }

    .ark-menubar-mobile {
        position: relative;
    }

    .ark-menubar-mobile .ark-menubar-button {
        display: flex;
    }

    .ark-menubar-mobile .ark-menubar-root-list {
        position: absolute;
        display: none;
        width: 100%;
        flex-direction: column;
        top: 100%;
        left: 0;
        z-index: 1;
        padding: dt('menubar.submenu.padding');
        background: dt('menubar.submenu.background');
        border: 1px solid dt('menubar.submenu.border.color');
        box-shadow: dt('menubar.submenu.shadow');
        border-radius: dt('menubar.submenu.border.radius');
        gap: dt('menubar.submenu.gap');
    }

    .ark-menubar-mobile .ark-menubar-root-list:dir(rtl) {
        left: auto;
        right: 0;
    }

    .ark-menubar-mobile .ark-menubar-root-list > .ark-menubar-item > .ark-menubar-item-content > .ark-menubar-item-link {
        padding: dt('menubar.item.padding');
    }

    .ark-menubar-mobile-active .ark-menubar-root-list {
        display: flex;
    }

    .ark-menubar-mobile .ark-menubar-root-list .ark-menubar-item {
        width: 100%;
        position: static;
    }

    .ark-menubar-mobile .ark-menubar-root-list .ark-menubar-separator {
        border-block-start: 1px solid dt('menubar.separator.border.color');
    }

    .ark-menubar-mobile .ark-menubar-root-list > .ark-menubar-item > .ark-menubar-item-content .ark-menubar-submenu-icon {
        margin-left: auto;
        transition: transform 0.2s;
    }

    .ark-menubar-mobile .ark-menubar-root-list > .ark-menubar-item > .ark-menubar-item-content .ark-menubar-submenu-icon:dir(rtl),
    .ark-menubar-mobile .ark-menubar-submenu-icon:dir(rtl) {
        margin-left: 0;
        margin-right: auto;
    }

    .ark-menubar-mobile .ark-menubar-root-list > .ark-menubar-item-active > .ark-menubar-item-content .ark-menubar-submenu-icon {
        transform: rotate(-180deg);
    }

    .ark-menubar-mobile .ark-menubar-submenu .ark-menubar-submenu-icon {
        transition: transform 0.2s;
        transform: rotate(90deg);
    }

    .ark-menubar-mobile .ark-menubar-item-active > .ark-menubar-item-content .ark-menubar-submenu-icon {
        transform: rotate(-90deg);
    }

    .ark-menubar-mobile .ark-menubar-submenu {
        width: 100%;
        position: static;
        box-shadow: none;
        border: 0 none;
        padding-inline-start: dt('menubar.submenu.mobile.indent');
        padding-inline-end: 0;
    }
`;
