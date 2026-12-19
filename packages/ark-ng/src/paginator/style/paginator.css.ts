export const style = /*css*/ `
    .ark-paginator {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-wrap: wrap;
        background: dt('paginator.background');
        color: dt('paginator.color');
        padding: dt('paginator.padding');
        border-radius: dt('paginator.border.radius');
        gap: dt('paginator.gap');
    }

    .ark-paginator-content {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-wrap: wrap;
        gap: dt('paginator.gap');
    }

    .ark-paginator-content-start {
        margin-inline-end: auto;
    }

    .ark-paginator-content-end {
        margin-inline-start: auto;
    }

    .ark-paginator-page,
    .ark-paginator-next,
    .ark-paginator-last,
    .ark-paginator-first,
    .ark-paginator-prev {
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        line-height: 1;
        user-select: none;
        overflow: hidden;
        position: relative;
        background: dt('paginator.nav.button.background');
        border: 0 none;
        color: dt('paginator.nav.button.color');
        min-width: dt('paginator.nav.button.width');
        height: dt('paginator.nav.button.height');
        transition:
            background dt('paginator.transition.duration'),
            color dt('paginator.transition.duration'),
            outline-color dt('paginator.transition.duration'),
            box-shadow dt('paginator.transition.duration');
        border-radius: dt('paginator.nav.button.border.radius');
        padding: 0;
        margin: 0;
    }

    .ark-paginator-page:focus-visible,
    .ark-paginator-next:focus-visible,
    .ark-paginator-last:focus-visible,
    .ark-paginator-first:focus-visible,
    .ark-paginator-prev:focus-visible {
        box-shadow: dt('paginator.nav.button.focus.ring.shadow');
        outline: dt('paginator.nav.button.focus.ring.width') dt('paginator.nav.button.focus.ring.style') dt('paginator.nav.button.focus.ring.color');
        outline-offset: dt('paginator.nav.button.focus.ring.offset');
    }

    .ark-paginator-page:not(.ark-disabled):not(.ark-paginator-page-selected):hover,
    .ark-paginator-first:not(.ark-disabled):hover,
    .ark-paginator-prev:not(.ark-disabled):hover,
    .ark-paginator-next:not(.ark-disabled):hover,
    .ark-paginator-last:not(.ark-disabled):hover {
        background: dt('paginator.nav.button.hover.background');
        color: dt('paginator.nav.button.hover.color');
    }

    .ark-paginator-page.ark-paginator-page-selected {
        background: dt('paginator.nav.button.selected.background');
        color: dt('paginator.nav.button.selected.color');
    }

    .ark-paginator-current {
        color: dt('paginator.current.page.report.color');
    }

    .ark-paginator-pages {
        display: flex;
        align-items: center;
        gap: dt('paginator.gap');
    }

    .ark-paginator-jtp-input .ark-inputtext {
        max-width: dt('paginator.jump.to.page.input.max.width');
    }

    .ark-paginator-first:dir(rtl),
    .ark-paginator-prev:dir(rtl),
    .ark-paginator-next:dir(rtl),
    .ark-paginator-last:dir(rtl) {
        transform: rotate(180deg);
    }
`;
