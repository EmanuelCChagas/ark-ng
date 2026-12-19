export const style = /*css*/ `
    .ark-galleria {
        overflow: hidden;
        border-style: solid;
        border-width: dt('galleria.border.width');
        border-color: dt('galleria.border.color');
        border-radius: dt('galleria.border.radius');
    }

    .ark-galleria-content {
        display: flex;
        flex-direction: column;
    }

    .ark-galleria-items-container {
        display: flex;
        flex-direction: column;
        position: relative;
    }

    .ark-galleria-items {
        position: relative;
        display: flex;
        height: 100%;
    }

    .ark-galleria-nav-button {
        position: absolute !important;
        top: 50%;
        display: inline-flex;
        justify-content: center;
        align-items: center;
        overflow: hidden;
        background: dt('galleria.nav.button.background');
        color: dt('galleria.nav.button.color');
        width: dt('galleria.nav.button.size');
        height: dt('galleria.nav.button.size');
        transition:
            background dt('galleria.transition.duration'),
            color dt('galleria.transition.duration'),
            outline-color dt('galleria.transition.duration'),
            box-shadow dt('galleria.transition.duration');
        margin: calc(-1 * calc(dt('galleria.nav.button.size')) / 2) dt('galleria.nav.button.gutter') 0 dt('galleria.nav.button.gutter');
        padding: 0;
        user-select: none;
        border: 0 none;
        cursor: pointer;
        outline-color: transparent;
    }

    .ark-galleria-nav-button:not(.ark-disabled):hover {
        background: dt('galleria.nav.button.hover.background');
        color: dt('galleria.nav.button.hover.color');
    }

    .ark-galleria-nav-button:not(.ark-disabled):focus-visible {
        box-shadow: dt('galleria.nav.button.focus.ring.shadow');
        outline: dt('galleria.nav.button.focus.ring.width') dt('galleria.nav.button.focus.ring.style') dt('galleria.nav.button.focus.ring.color');
        outline-offset: dt('galleria.nav.button.focus.ring.offset');
    }

    .ark-galleria-next-icon,
    .ark-galleria-prev-icon {
        font-size: dt('galleria.nav.icon.size');
        width: dt('galleria.nav.icon.size');
        height: dt('galleria.nav.icon.size');
    }

    .ark-galleria-prev-button {
        border-radius: dt('galleria.nav.button.prev.border.radius');
        left: 0;
    }

    .ark-galleria-next-button {
        border-radius: dt('galleria.nav.button.next.border.radius');
        right: 0;
    }

    .ark-galleria-prev-button:dir(rtl) {
        left: auto;
        right: 0;
        transform: rotate(180deg);
    }

    .ark-galleria-next-button:dir(rtl) {
        right: auto;
        left: 0;
        transform: rotate(180deg);
    }

    .ark-galleria-item {
        display: flex;
        justify-content: center;
        align-items: center;
        height: 100%;
        width: 100%;
    }

    .ark-galleria-hover-navigators .ark-galleria-nav-button {
        pointer-events: none;
        opacity: 0;
        transition: opacity dt('galleria.transition.duration') ease-in-out;
    }

    .ark-galleria-hover-navigators .ark-galleria-items-container:hover .ark-galleria-nav-button {
        pointer-events: all;
        opacity: 1;
    }

    .ark-galleria-hover-navigators .ark-galleria-items-container:hover .ark-galleria-nav-button.ark-disabled {
        pointer-events: none;
    }

    .ark-galleria-caption {
        position: absolute;
        bottom: 0;
        left: 0;
        width: 100%;
        background: dt('galleria.caption.background');
        color: dt('galleria.caption.color');
        padding: dt('galleria.caption.padding');
    }

    .ark-galleria-thumbnails {
        display: flex;
        flex-direction: column;
        overflow: auto;
        flex-shrink: 0;
    }

    .ark-galleria-thumbnail-nav-button {
        align-self: center;
        flex: 0 0 auto;
        display: flex;
        justify-content: center;
        align-items: center;
        overflow: hidden;
        position: relative;
        margin: 0 dt('galleria.thumbnail.nav.button.gutter');
        padding: 0;
        border: none;
        user-select: none;
        cursor: pointer;
        background: transparent;
        color: dt('galleria.thumbnail.nav.button.color');
        width: dt('galleria.thumbnail.nav.button.size');
        height: dt('galleria.thumbnail.nav.button.size');
        transition:
            background dt('galleria.transition.duration'),
            color dt('galleria.transition.duration'),
            outline-color dt('galleria.transition.duration');
        outline-color: transparent;
        border-radius: dt('galleria.thumbnail.nav.button.border.radius');
    }

    .ark-galleria-thumbnail-nav-button:hover {
        background: dt('galleria.thumbnail.nav.button.hover.background');
        color: dt('galleria.thumbnail.nav.button.hover.color');
    }

    .ark-galleria-thumbnail-nav-button:focus-visible {
        box-shadow: dt('galleria.thumbnail.nav.button.focus.ring.shadow');
        outline: dt('galleria.thumbnail.nav.button.focus.ring.width') dt('galleria.thumbnail.nav.button.focus.ring.style') dt('galleria.thumbnail.nav.button.focus.ring.color');
        outline-offset: dt('galleria.thumbnail.nav.button.focus.ring.offset');
    }

    .ark-galleria-thumbnail-nav-button .ark-galleria-thumbnail-next-icon,
    .ark-galleria-thumbnail-nav-button .ark-galleria-thumbnail-prev-icon {
        font-size: dt('galleria.thumbnail.nav.button.icon.size');
        width: dt('galleria.thumbnail.nav.button.icon.size');
        height: dt('galleria.thumbnail.nav.button.icon.size');
    }

    .ark-galleria-thumbnails-content {
        display: flex;
        flex-direction: row;
        background: dt('galleria.thumbnails.content.background');
        padding: dt('galleria.thumbnails.content.padding');
    }

    .ark-galleria-thumbnails-viewport {
        overflow: hidden;
        width: 100%;
    }

    .ark-galleria:not(.ark-galleria-thumbnails-right):not(.ark-galleria-thumbnails-left) .ark-galleria-thumbnail-prev-button:dir(rtl),
    .ark-galleria:not(.ark-galleria-thumbnails-right):not(.ark-galleria-thumbnails-left) .ark-galleria-thumbnail-next-button:dir(rtl) {
        transform: rotate(180deg);
    }

    .ark-galleria-thumbnail-items {
        display: flex;
    }

    .ark-galleria-thumbnail-items:dir(rtl) {
        flex-direction: row-reverse;
    }

    .ark-galleria-thumbnail-item {
        overflow: auto;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        opacity: 0.5;
    }

    .ark-galleria-thumbnail {
        outline-color: transparent;
    }

    .ark-galleria-thumbnail-item:hover {
        opacity: 1;
        transition: opacity 0.3s;
    }

    .ark-galleria-thumbnail-item-current {
        opacity: 1;
    }

    .ark-galleria-thumbnails-left .ark-galleria-content,
    .ark-galleria-thumbnails-right .ark-galleria-content {
        flex-direction: row;
    }

    .ark-galleria-thumbnails-left .ark-galleria-items-container,
    .ark-galleria-thumbnails-right .ark-galleria-items-container {
        flex-direction: row;
    }

    .ark-galleria-thumbnails-left .ark-galleria-items-container,
    .ark-galleria-thumbnails-top .ark-galleria-items-container {
        order: 2;
    }

    .ark-galleria-thumbnails-left .ark-galleria-thumbnails,
    .ark-galleria-thumbnails-top .ark-galleria-thumbnails {
        order: 1;
    }

    .ark-galleria-thumbnails-left .ark-galleria-thumbnails-content,
    .ark-galleria-thumbnails-right .ark-galleria-thumbnails-content {
        flex-direction: column;
        flex-grow: 1;
    }

    .ark-galleria-thumbnails-left .ark-galleria-thumbnail-items,
    .ark-galleria-thumbnails-right .ark-galleria-thumbnail-items {
        flex-direction: column;
        height: 100%;
    }

    .ark-galleria-indicator-list {
        display: flex;
        align-items: center;
        justify-content: center;
        padding: dt('galleria.indicator.list.padding');
        gap: dt('galleria.indicator.list.gap');
        margin: 0;
        list-style: none;
    }

    .ark-galleria-indicator-button {
        display: inline-flex;
        align-items: center;
        background: dt('galleria.indicator.button.background');
        width: dt('galleria.indicator.button.width');
        height: dt('galleria.indicator.button.height');
        transition:
            background dt('galleria.transition.duration'),
            color dt('galleria.transition.duration'),
            outline-color dt('galleria.transition.duration'),
            box-shadow dt('galleria.transition.duration');
        outline-color: transparent;
        border-radius: dt('galleria.indicator.button.border.radius');
        margin: 0;
        padding: 0;
        border: none;
        user-select: none;
        cursor: pointer;
    }

    .ark-galleria-indicator-button:hover {
        background: dt('galleria.indicator.button.hover.background');
    }

    .ark-galleria-indicator-button:focus-visible {
        box-shadow: dt('galleria.indicator.button.focus.ring.shadow');
        outline: dt('galleria.indicator.button.focus.ring.width') dt('galleria.indicator.button.focus.ring.style') dt('galleria.indicator.button.focus.ring.color');
        outline-offset: dt('galleria.indicator.button.focus.ring.offset');
    }

    .ark-galleria-indicator-active .ark-galleria-indicator-button {
        background: dt('galleria.indicator.button.active.background');
    }

    .ark-galleria-indicators-left .ark-galleria-items-container,
    .ark-galleria-indicators-right .ark-galleria-items-container {
        flex-direction: row;
        align-items: center;
    }

    .ark-galleria-indicators-left .ark-galleria-items,
    .ark-galleria-indicators-top .ark-galleria-items {
        order: 2;
    }

    .ark-galleria-indicators-left .ark-galleria-indicator-list,
    .ark-galleria-indicators-top .ark-galleria-indicator-list {
        order: 1;
    }

    .ark-galleria-indicators-left .ark-galleria-indicator-list,
    .ark-galleria-indicators-right .ark-galleria-indicator-list {
        flex-direction: column;
    }

    .ark-galleria-inset-indicators .ark-galleria-indicator-list {
        position: absolute;
        display: flex;
        z-index: 1;
        background: dt('galleria.inset.indicator.list.background');
    }

    .ark-galleria-inset-indicators .ark-galleria-indicator-button {
        background: dt('galleria.inset.indicator.button.background');
    }

    .ark-galleria-inset-indicators .ark-galleria-indicator-button:hover {
        background: dt('galleria.inset.indicator.button.hover.background');
    }

    .ark-galleria-inset-indicators .ark-galleria-indicator-active .ark-galleria-indicator-button {
        background: dt('galleria.inset.indicator.button.active.background');
    }

    .ark-galleria-inset-indicators.ark-galleria-indicators-top .ark-galleria-indicator-list {
        top: 0;
        left: 0;
        width: 100%;
        align-items: flex-start;
    }

    .ark-galleria-inset-indicators.ark-galleria-indicators-right .ark-galleria-indicator-list {
        right: 0;
        top: 0;
        height: 100%;
        align-items: flex-end;
    }

    .ark-galleria-inset-indicators.ark-galleria-indicators-bottom .ark-galleria-indicator-list {
        bottom: 0;
        left: 0;
        width: 100%;
        align-items: flex-end;
    }

    .ark-galleria-inset-indicators.ark-galleria-indicators-left .ark-galleria-indicator-list {
        left: 0;
        top: 0;
        height: 100%;
        align-items: flex-start;
    }

    .ark-galleria-mask {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .ark-galleria-close-button {
        position: absolute !important;
        top: 0;
        right: 0;
        display: flex;
        justify-content: center;
        align-items: center;
        overflow: hidden;
        margin: dt('galleria.close.button.gutter');
        background: dt('galleria.close.button.background');
        color: dt('galleria.close.button.color');
        width: dt('galleria.close.button.size');
        height: dt('galleria.close.button.size');
        padding: 0;
        border: none;
        user-select: none;
        cursor: pointer;
        border-radius: dt('galleria.close.button.border.radius');
        outline-color: transparent;
        transition:
            background dt('galleria.transition.duration'),
            color dt('galleria.transition.duration'),
            outline-color dt('galleria.transition.duration');
    }

    .ark-galleria-close-icon {
        font-size: dt('galleria.close.button.icon.size');
        width: dt('galleria.close.button.icon.size');
        height: dt('galleria.close.button.icon.size');
    }

    .ark-galleria-close-button:hover {
        background: dt('galleria.close.button.hover.background');
        color: dt('galleria.close.button.hover.color');
    }

    .ark-galleria-close-button:focus-visible {
        box-shadow: dt('galleria.close.button.focus.ring.shadow');
        outline: dt('galleria.close.button.focus.ring.width') dt('galleria.close.button.focus.ring.style') dt('galleria.close.button.focus.ring.color');
        outline-offset: dt('galleria.close.button.focus.ring.offset');
    }

    .ark-galleria-mask .ark-galleria-nav-button {
        position: fixed;
        top: 50%;
    }

       .ark-items-hidden .ark-galleria-thumbnail-item {
        visibility: hidden;
    }

    .ark-items-hidden .ark-galleria-thumbnail-item.ark-galleria-thumbnail-item-active {
        visibility: visible;
    }

    .ark-galleria-enter-active {
        animation: ark-animate-galleria-enter 300ms cubic-bezier(.19,1,.22,1);
    }

    .ark-galleria-leave-active {
        animation: ark-animate-galleria-leave 300ms cubic-bezier(.19,1,.22,1);
    }

    .ark-galleria-enter-active .ark-galleria-nav-button {
        opacity: 0;
    }

    @keyframes ark-animate-galleria-enter {
        from {
            opacity: 0;
            transform: scale(0.93);
        }
    }

    @keyframes ark-animate-galleria-leave {
        from {
            opacity: 1;
            transform: scale(1);
        }
        to {
            opacity: 0;
            transform: scale(0.93);
        }
    }
`;
