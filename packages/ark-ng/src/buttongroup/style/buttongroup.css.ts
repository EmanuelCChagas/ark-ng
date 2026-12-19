export const style = /*css*/ `
    .ark-buttongroup {
        display: inline-flex;
    }

    .ark-buttongroup .ark-button {
        margin: 0;
    }

    .ark-buttongroup .ark-button:not(:last-child),
    .ark-buttongroup .ark-button:not(:last-child):hover {
        border-inline-end: 0 none;
    }

    .ark-buttongroup .ark-button:not(:first-of-type):not(:last-of-type) {
        border-radius: 0;
    }

    .ark-buttongroup .ark-button:first-of-type:not(:only-of-type) {
        border-start-end-radius: 0;
        border-end-end-radius: 0;
    }

    .ark-buttongroup .ark-button:last-of-type:not(:only-of-type) {
        border-start-start-radius: 0;
        border-end-start-radius: 0;
    }

    .ark-buttongroup .ark-button:focus {
        position: relative;
        z-index: 1;
    }
`;
