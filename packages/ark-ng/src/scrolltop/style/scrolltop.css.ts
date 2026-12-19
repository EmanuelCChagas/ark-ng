export const style = /*css*/ `
    .ark-scrolltop.ark-button {
        position: fixed !important;
        inset-block-end: 20px;
        inset-inline-end: 20px;
    }

    .ark-scrolltop-sticky.ark-button {
        position: sticky !important;
        display: flex;
        margin-inline-start: auto;
    }

    .ark-scrolltop-enter-from {
        opacity: 0;
    }

    .ark-scrolltop-enter-active {
        transition: opacity 300ms;
    }

    .ark-scrolltop-leave-to {
        opacity: 0;
    }

    .ark-scrolltop-leave-active {
        transition: opacity 300ms;
    }
`;
