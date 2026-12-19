export const style = /*css*/ `
    .ark-dock {
        position: absolute;
        z-index: 1;
        display: flex;
        justify-content: center;
        align-items: center;
        pointer-events: none;
    }

    .ark-dock-list-container {
        display: flex;
        pointer-events: auto;
        background: dt('dock.background');
        border: 1px solid dt('dock.border.color');
        padding: dt('dock.padding');
        border-radius: dt('dock.border.radius');
    }

    .ark-dock-list {
        margin: 0;
        padding: 0;
        list-style: none;
        display: flex;
        align-items: center;
        justify-content: center;
        outline: 0 none;
    }

    .ark-dock-item {
        transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
        will-change: transform;
        padding: dt('dock.item.padding');
        border-radius: dt('dock.item.border.radius');
    }

    .ark-dock-item.ark-focus {
        box-shadow: dt('dock.item.focus.ring.shadow');
        outline: dt('dock.item.focus.ring.width') dt('dock.item.focus.ring.style') dt('dock.item.focus.ring.color');
        outline-offset: dt('dock.item.focus.ring.offset');
    }

    .ark-dock-item-link {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        position: relative;
        overflow: hidden;
        cursor: default;
        width: dt('dock.item.size');
        height: dt('dock.item.size');
    }

    .ark-dock-top {
        left: 0;
        top: 0;
        width: 100%;
    }

    .ark-dock-bottom {
        left: 0;
        bottom: 0;
        width: 100%;
    }

    .ark-dock-right {
        right: 0;
        top: 0;
        height: 100%;
    }

    .ark-dock-right .ark-dock-list {
        flex-direction: column;
    }

    .ark-dock-left {
        left: 0;
        top: 0;
        height: 100%;
    }

    .ark-dock-left .ark-dock-list {
        flex-direction: column;
    }

    .ark-dock-mobile.ark-dock-top .ark-dock-list-container,
    .ark-dock-mobile.ark-dock-bottom .ark-dock-list-container {
        overflow-x: auto;
        width: 100%;
    }

    .ark-dock-mobile.ark-dock-top .ark-dock-list-container .ark-dock-list,
    .ark-dock-mobile.ark-dock-bottom .ark-dock-list-container .ark-dock-list {
        margin: 0 auto;
    }

    .ark-dock-mobile.ark-dock-left .ark-dock-list-container,
    .ark-dock-mobile.ark-dock-right .ark-dock-list-container {
        overflow-y: auto;
        height: 100%;
    }

    .ark-dock-mobile.ark-dock-left .ark-dock-list-container .ark-dock-list,
    .ark-dock-mobile.ark-dock-right .ark-dock-list-container .ark-dock-list {
        margin: auto 0;
    }

    .ark-dock-mobile .ark-dock-list .ark-dock-item {
        transform: none;
        margin: 0;
    }
`;
