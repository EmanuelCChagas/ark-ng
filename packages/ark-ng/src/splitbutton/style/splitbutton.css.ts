export const style = /*css*/ `
    .ark-splitbutton {
        display: inline-flex;
        position: relative;
        border-radius: dt('splitbutton.border.radius');
    }

    .ark-splitbutton-button.ark-button {
        border-start-end-radius: 0;
        border-end-end-radius: 0;
        border-inline-end: 0 none;
    }

    .ark-splitbutton-button.ark-button:focus-visible,
    .ark-splitbutton-dropdown.ark-button:focus-visible {
        z-index: 1;
    }

    .ark-splitbutton-button.ark-button:not(:disabled):hover,
    .ark-splitbutton-button.ark-button:not(:disabled):active {
        border-inline-end: 0 none;
    }

    .ark-splitbutton-dropdown.ark-button {
        border-start-start-radius: 0;
        border-end-start-radius: 0;
    }

    .ark-splitbutton .ark-menu {
        min-width: 100%;
    }

    .ark-splitbutton-fluid {
        display: flex;
    }

    .ark-splitbutton-rounded .ark-splitbutton-dropdown.ark-button {
        border-start-end-radius: dt('splitbutton.rounded.border.radius');
        border-end-end-radius: dt('splitbutton.rounded.border.radius');
    }

    .ark-splitbutton-rounded .ark-splitbutton-button.ark-button {
        border-start-start-radius: dt('splitbutton.rounded.border.radius');
        border-end-start-radius: dt('splitbutton.rounded.border.radius');
    }

    .ark-splitbutton-raised {
        box-shadow: dt('splitbutton.raised.shadow');
    }
`;
