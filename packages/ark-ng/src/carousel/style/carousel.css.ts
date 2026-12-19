export const style = /*css*/ `
    .ark-carousel {
        display: flex;
        flex-direction: column;
    }

    .ark-carousel-content-container {
        display: flex;
        flex-direction: column;
        overflow: auto;
    }

    .ark-carousel-content {
        display: flex;
        flex-direction: row;
        gap: dt('carousel.content.gap');
    }

    .ark-carousel-content:dir(rtl) {
        flex-direction: row-reverse;
    }

    .ark-carousel-viewport {
        overflow: hidden;
        width: 100%;
    }

    .ark-carousel-item-list {
        display: flex;
        flex-direction: row;
    }

    .ark-carousel-item-list:dir(rtl) {
        flex-direction: row-reverse;
    }

    .ark-carousel-prev-button,
    .ark-carousel-next-button {
        align-self: center;
        flex-shrink: 0;
    }

    .ark-carousel-indicator-list {
        display: flex;
        flex-direction: row;
        justify-content: center;
        flex-wrap: wrap;
        padding: dt('carousel.indicator.list.padding');
        gap: dt('carousel.indicator.list.gap');
        margin: 0;
        list-style: none;
    }

    .ark-carousel-indicator-button {
        display: flex;
        align-items: center;
        justify-content: center;
        background: dt('carousel.indicator.background');
        width: dt('carousel.indicator.width');
        height: dt('carousel.indicator.height');
        border: 0 none;
        transition:
            background dt('carousel.transition.duration'),
            color dt('carousel.transition.duration'),
            outline-color dt('carousel.transition.duration'),
            box-shadow dt('carousel.transition.duration');
        outline-color: transparent;
        border-radius: dt('carousel.indicator.border.radius');
        padding: 0;
        margin: 0;
        user-select: none;
        cursor: pointer;
    }

    .ark-carousel-indicator-button:focus-visible {
        box-shadow: dt('carousel.indicator.focus.ring.shadow');
        outline: dt('carousel.indicator.focus.ring.width') dt('carousel.indicator.focus.ring.style') dt('carousel.indicator.focus.ring.color');
        outline-offset: dt('carousel.indicator.focus.ring.offset');
    }

    .ark-carousel-indicator-button:hover {
        background: dt('carousel.indicator.hover.background');
    }

    .ark-carousel-indicator-active .ark-carousel-indicator-button {
        background: dt('carousel.indicator.active.background');
    }

    .ark-carousel-vertical .ark-carousel-content {
        flex-direction: column;
    }

    .ark-carousel-vertical .ark-carousel-item-list {
        flex-direction: column;
        height: 100%;
    }

    .ark-items-hidden .ark-carousel-item {
        visibility: hidden;
    }

    .ark-items-hidden .ark-carousel-item.ark-carousel-item-active {
        visibility: visible;
    }
`;
