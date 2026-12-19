export const style = /*css*/ `
    .ark-megamenu {
        position: relative;
        display: flex;
        align-items: center;
        background: dt('megamenu.background');
        border: 1px solid dt('megamenu.border.color');
        border-radius: dt('megamenu.border.radius');
        color: dt('megamenu.color');
        gap: dt('megamenu.gap');
    }

    .ark-megamenu-start,
    .ark-megamenu-end {
        display: flex;
        align-items: center;
    }

    .ark-megamenu-root-list {
        margin: 0;
        padding: 0;
        list-style: none;
        outline: 0 none;
        align-items: center;
        display: flex;
        flex-wrap: wrap;
        gap: dt('megamenu.gap');
    }

    .ark-megamenu-root-list > .ark-megamenu-item > .ark-megamenu-item-content {
        border-radius: dt('megamenu.base.item.border.radius');
    }

    .ark-megamenu-root-list > .ark-megamenu-item > .ark-megamenu-item-content > .ark-megamenu-item-link {
        padding: dt('megamenu.base.item.padding');
    }

    .ark-megamenu-item-content {
        transition:
            background dt('megamenu.transition.duration'),
            color dt('megamenu.transition.duration');
        border-radius: dt('megamenu.item.border.radius');
        color: dt('megamenu.item.color');
    }

    .ark-megamenu-item-link {
        cursor: pointer;
        display: flex;
        align-items: center;
        text-decoration: none;
        overflow: hidden;
        position: relative;
        color: inherit;
        padding: dt('megamenu.item.padding');
        gap: dt('megamenu.item.gap');
        user-select: none;
        outline: 0 none;
    }

    .ark-megamenu-item-label {
        line-height: 1;
    }

    .ark-megamenu-item-icon {
        color: dt('megamenu.item.icon.color');
    }

    .ark-megamenu-submenu-icon {
        color: dt('megamenu.submenu.icon.color');
        font-size: dt('megamenu.submenu.icon.size');
        width: dt('megamenu.submenu.icon.size');
        height: dt('megamenu.submenu.icon.size');
    }

    .ark-megamenu-item.ark-focus > .ark-megamenu-item-content {
        color: dt('megamenu.item.focus.color');
        background: dt('megamenu.item.focus.background');
    }

    .ark-megamenu-item.ark-focus > .ark-megamenu-item-content .ark-megamenu-item-icon {
        color: dt('megamenu.item.icon.focus.color');
    }

    .ark-megamenu-item.ark-focus > .ark-megamenu-item-content .ark-megamenu-submenu-icon {
        color: dt('megamenu.submenu.icon.focus.color');
    }

    .ark-megamenu-item:not(.ark-disabled) > .ark-megamenu-item-content:hover {
        color: dt('megamenu.item.focus.color');
        background: dt('megamenu.item.focus.background');
    }

    .ark-megamenu-item:not(.ark-disabled) > .ark-megamenu-item-content:hover .ark-megamenu-item-icon {
        color: dt('megamenu.item.icon.focus.color');
    }

    .ark-megamenu-item:not(.ark-disabled) > .ark-megamenu-item-content:hover .ark-megamenu-submenu-icon {
        color: dt('megamenu.submenu.icon.focus.color');
    }

    .ark-megamenu-item-active > .ark-megamenu-item-content {
        color: dt('megamenu.item.active.color');
        background: dt('megamenu.item.active.background');
    }

    .ark-megamenu-item-active > .ark-megamenu-item-content .ark-megamenu-item-icon {
        color: dt('megamenu.item.icon.active.color');
    }

    .ark-megamenu-item-active > .ark-megamenu-item-content .ark-megamenu-submenu-icon {
        color: dt('megamenu.submenu.icon.active.color');
    }

    .ark-megamenu-overlay {
        display: none;
        position: absolute;
        width: auto;
        z-index: 1;
        left: 0;
        min-width: 100%;
        padding: dt('megamenu.overlay.padding');
        background: dt('megamenu.overlay.background');
        color: dt('megamenu.overlay.color');
        border: 1px solid dt('megamenu.overlay.border.color');
        border-radius: dt('megamenu.overlay.border.radius');
        box-shadow: dt('megamenu.overlay.shadow');
    }

    .ark-megamenu-overlay:dir(rtl) {
        left: auto;
        right: 0;
    }

    .ark-megamenu-root-list > .ark-megamenu-item-active > .ark-megamenu-overlay {
        display: block;
    }

    .ark-megamenu-submenu {
        margin: 0;
        list-style: none;
        padding: dt('megamenu.submenu.padding');
        min-width: 12.5rem;
        display: flex;
        flex-direction: column;
        gap: dt('megamenu.submenu.gap');
    }

    .ark-megamenu-submenu-label {
        padding: dt('megamenu.submenu.label.padding');
        color: dt('megamenu.submenu.label.color');
        font-weight: dt('megamenu.submenu.label.font.weight');
        background: dt('megamenu.submenu.label.background');
    }

    .ark-megamenu-separator {
        border-block-start: 1px solid dt('megamenu.separator.border.color');
    }

    .ark-megamenu-horizontal {
        align-items: center;
        padding: dt('megamenu.horizontal.orientation.padding');
    }

    .ark-megamenu-horizontal .ark-megamenu-root-list {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: dt('megamenu.horizontal.orientation.gap');
    }

    .ark-megamenu-horizontal .ark-megamenu-end {
        margin-left: auto;
        align-self: center;
    }

    .ark-megamenu-horizontal .ark-megamenu-end:dir(rtl) {
        margin-left: 0;
        margin-right: auto;
    }

    .ark-megamenu-vertical {
        display: inline-flex;
        min-width: 12.5rem;
        flex-direction: column;
        align-items: stretch;
        padding: dt('megamenu.vertical.orientation.padding');
    }

    .ark-megamenu-vertical .ark-megamenu-root-list {
        align-items: stretch;
        flex-direction: column;
        gap: dt('megamenu.vertical.orientation.gap');
    }

    .ark-megamenu-vertical .ark-megamenu-root-list > .ark-megamenu-item-active > .ark-megamenu-overlay {
        left: 100%;
        top: 0;
    }

    .ark-megamenu-vertical .ark-megamenu-root-list > .ark-megamenu-item-active > .ark-megamenu-overlay:dir(rtl) {
        left: auto;
        right: 100%;
    }

    .ark-megamenu-vertical .ark-megamenu-root-list > .ark-megamenu-item > .ark-megamenu-item-content .ark-megamenu-submenu-icon {
        margin-left: auto;
    }

    .ark-megamenu-vertical .ark-megamenu-root-list > .ark-megamenu-item > .ark-megamenu-item-content .ark-megamenu-submenu-icon:dir(rtl) {
        margin-left: 0;
        margin-right: auto;
        transform: rotate(180deg);
    }

    .ark-megamenu-grid {
        display: flex;
    }

    .ark-megamenu-col-2,
    .ark-megamenu-col-3,
    .ark-megamenu-col-4,
    .ark-megamenu-col-6,
    .ark-megamenu-col-12 {
        flex: 0 0 auto;
        padding: dt('megamenu.overlay.gap');
    }

    .ark-megamenu-col-2 {
        width: 16.6667%;
    }

    .ark-megamenu-col-3 {
        width: 25%;
    }

    .ark-megamenu-col-4 {
        width: 33.3333%;
    }

    .ark-megamenu-col-6 {
        width: 50%;
    }

    .ark-megamenu-col-12 {
        width: 100%;
    }

    .ark-megamenu-button {
        display: none;
        justify-content: center;
        align-items: center;
        cursor: pointer;
        width: dt('megamenu.mobile.button.size');
        height: dt('megamenu.mobile.button.size');
        position: relative;
        color: dt('megamenu.mobile.button.color');
        border: 0 none;
        background: transparent;
        border-radius: dt('megamenu.mobile.button.border.radius');
        transition:
            background dt('megamenu.transition.duration'),
            color dt('megamenu.transition.duration'),
            outline-color dt('megamenu.transition.duration'),
            box-shadow dt('megamenu.transition.duration');
        outline-color: transparent;
    }

    .ark-megamenu-button:hover {
        color: dt('megamenu.mobile.button.hover.color');
        background: dt('megamenu.mobile.button.hover.background');
    }

    .ark-megamenu-button:focus-visible {
        box-shadow: dt('megamenu.mobile.button.focus.ring.shadow');
        outline: dt('megamenu.mobile.button.focus.ring.width') dt('megamenu.mobile.button.focus.ring.style') dt('megamenu.mobile.button.focus.ring.color');
        outline-offset: dt('megamenu.mobile.button.focus.ring.offset');
    }

    .ark-megamenu-mobile {
        display: flex;
    }

    .ark-megamenu-mobile .ark-megamenu-button {
        display: flex;
    }

    .ark-megamenu-mobile .ark-megamenu-root-list {
        position: absolute;
        display: none;
        flex-direction: column;
        top: 100%;
        left: 0;
        z-index: 1;
        width: 100%;
        padding: dt('megamenu.submenu.padding');
        gap: dt('megamenu.submenu.gap');
        background: dt('megamenu.overlay.background');
        border: 1px solid dt('megamenu.overlay.border.color');
        box-shadow: dt('megamenu.overlay.shadow');
    }

    .ark-megamenu-mobile .ark-megamenu-root-list:dir(rtl) {
        left: auto;
        right: 0;
    }

    .ark-megamenu-mobile-active .ark-megamenu-root-list {
        display: block;
    }

    .ark-megamenu-mobile .ark-megamenu-root-list .ark-megamenu-item {
        width: 100%;
        position: static;
    }

    .ark-megamenu-mobile .ark-megamenu-overlay {
        position: static;
        border: 0 none;
        border-radius: 0;
        box-shadow: none;
    }

    .ark-megamenu-mobile .ark-megamenu-grid {
        flex-wrap: wrap;
        overflow: auto;
        max-height: 90%;
    }

    .ark-megamenu-mobile .ark-megamenu-root-list > .ark-megamenu-item > .ark-megamenu-item-content .ark-megamenu-submenu-icon {
        margin-left: auto;
        transition: transform 0.2s;
    }

    .ark-megamenu-mobile .ark-megamenu-root-list > .ark-megamenu-item > .ark-megamenu-item-content .ark-megamenu-submenu-icon:dir(rtl) {
        margin-left: 0;
        margin-right: auto;
    }

    .ark-megamenu-mobile .ark-megamenu-root-list > .ark-megamenu-item-active > .ark-megamenu-item-content .ark-megamenu-submenu-icon {
        transform: rotate(-180deg);
    }
`;
