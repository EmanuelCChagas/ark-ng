export const style = /*css*/ `
    .ark-rating {
        position: relative;
        display: inline-flex;
        align-items: center;
        gap: dt('rating.gap');
    }

    .ark-rating-option {
        display: inline-flex;
        align-items: center;
        cursor: pointer;
        outline-color: transparent;
        border-radius: 50%;
        transition:
            background dt('rating.transition.duration'),
            color dt('rating.transition.duration'),
            border-color dt('rating.transition.duration'),
            outline-color dt('rating.transition.duration'),
            box-shadow dt('rating.transition.duration');
    }

    .ark-rating-option.ark-focus-visible {
        box-shadow: dt('rating.focus.ring.shadow');
        outline: dt('rating.focus.ring.width') dt('rating.focus.ring.style') dt('rating.focus.ring.color');
        outline-offset: dt('rating.focus.ring.offset');
    }

    .ark-rating-icon {
        color: dt('rating.icon.color');
        transition:
            background dt('rating.transition.duration'),
            color dt('rating.transition.duration'),
            border-color dt('rating.transition.duration'),
            outline-color dt('rating.transition.duration'),
            box-shadow dt('rating.transition.duration');
        font-size: dt('rating.icon.size');
        width: dt('rating.icon.size');
        height: dt('rating.icon.size');
    }

    .ark-rating:not(.ark-disabled):not(.ark-readonly) .ark-rating-option:hover .ark-rating-icon {
        color: dt('rating.icon.hover.color');
    }

    .ark-rating-option-active .ark-rating-icon {
        color: dt('rating.icon.active.color');
    }

    .ark-rating-icon.ark-invalid {
        /* @todo */
        stroke: dt('rating.invalid.icon.color');
    }

    .ark-rating.ark-readonly .ark-rating-option {
        cursor: not-allowed;
    }
`;
