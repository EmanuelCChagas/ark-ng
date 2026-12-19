export const style = /*css*/ `
    .ark-selectbutton {
        display: inline-flex;
        user-select: none;
        vertical-align: bottom;
        outline-color: transparent;
        border-radius: dt('selectbutton.border.radius');
    }

    .ark-selectbutton .ark-togglebutton {
        border-radius: 0;
        border-width: 1px 1px 1px 0;
    }

    .ark-selectbutton .ark-togglebutton:focus-visible {
        position: relative;
        z-index: 1;
    }

    .ark-selectbutton .ark-togglebutton:first-child {
        border-inline-start-width: 1px;
        border-start-start-radius: dt('selectbutton.border.radius');
        border-end-start-radius: dt('selectbutton.border.radius');
    }

    .ark-selectbutton .ark-togglebutton:last-child {
        border-start-end-radius: dt('selectbutton.border.radius');
        border-end-end-radius: dt('selectbutton.border.radius');
    }

    .ark-selectbutton.ark-invalid {
        outline: 1px solid dt('selectbutton.invalid.border.color');
        outline-offset: 0;
    }

    .ark-selectbutton-fluid {
        width: 100%;
    }
    
    .ark-selectbutton-fluid .ark-togglebutton {
        flex: 1 1 0;
    }
`;
