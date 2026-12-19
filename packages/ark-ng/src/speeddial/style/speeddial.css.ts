export const style = /*css*/ `
    .ark-speeddial {
        position: static;
        display: flex;
        gap: dt('speeddial.gap');
    }

    .ark-speeddial-button {
        z-index: 1;
    }

    .ark-speeddial-button.ark-speeddial-rotate {
        transition:
            transform 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,
            background dt('speeddial.transition.duration'),
            color dt('speeddial.transition.duration'),
            border-color dt('speeddial.transition.duration'),
            box-shadow dt('speeddial.transition.duration'),
            outline-color dt('speeddial.transition.duration');
        will-change: transform;
    }

    .ark-speeddial-list {
        margin: 0;
        padding: 0;
        list-style: none;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: inset-block-start 0s linear dt('speeddial.transition.duration');
        pointer-events: none;
        outline: 0 none;
        z-index: 2;
        gap: dt('speeddial.gap');
    }

    .ark-speeddial-item {
        transform: scale(0);
        opacity: 0;
        transition:
            transform 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,
            opacity 0.8s;
        will-change: transform;
    }

    .ark-speeddial-circle .ark-speeddial-item,
    .ark-speeddial-semi-circle .ark-speeddial-item,
    .ark-speeddial-quarter-circle .ark-speeddial-item {
        position: absolute;
    }

    .ark-speeddial-mask {
        position: absolute;
        border-radius: dt('content.border.radius');
    }

    .ark-speeddial-open .ark-speeddial-list {
        pointer-events: auto;
    }

    .ark-speeddial-open .ark-speeddial-item {
        transform: scale(1);
        opacity: 1;
    }

    .ark-speeddial-open .ark-speeddial-rotate {
        transform: rotate(45deg);
    }
`;
