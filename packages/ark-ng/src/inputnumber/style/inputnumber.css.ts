export const style = /*css*/ `
    .ark-inputnumber {
        display: inline-flex;
        position: relative;
    }

    .ark-inputnumber-button {
        display: flex;
        align-items: center;
        justify-content: center;
        flex: 0 0 auto;
        cursor: pointer;
        background: dt('inputnumber.button.background');
        color: dt('inputnumber.button.color');
        width: dt('inputnumber.button.width');
        transition:
            background dt('inputnumber.transition.duration'),
            color dt('inputnumber.transition.duration'),
            border-color dt('inputnumber.transition.duration'),
            outline-color dt('inputnumber.transition.duration');
    }

    .ark-inputnumber-button:disabled {
        cursor: auto;
    }

    .ark-inputnumber-button:not(:disabled):hover {
        background: dt('inputnumber.button.hover.background');
        color: dt('inputnumber.button.hover.color');
    }

    .ark-inputnumber-button:not(:disabled):active {
        background: dt('inputnumber.button.active.background');
        color: dt('inputnumber.button.active.color');
    }

    .ark-inputnumber-stacked .ark-inputnumber-button {
        position: relative;
        flex: 1 1 auto;
        border: 0 none;
    }

    .ark-inputnumber-stacked .ark-inputnumber-button-group {
        display: flex;
        flex-direction: column;
        position: absolute;
        inset-block-start: 1px;
        inset-inline-end: 1px;
        height: calc(100% - 2px);
        z-index: 1;
    }

    .ark-inputnumber-stacked .ark-inputnumber-increment-button {
        padding: 0;
        border-start-end-radius: calc(dt('inputnumber.button.border.radius') - 1px);
    }

    .ark-inputnumber-stacked .ark-inputnumber-decrement-button {
        padding: 0;
        border-end-end-radius: calc(dt('inputnumber.button.border.radius') - 1px);
    }

    .ark-inputnumber-stacked .ark-inputnumber-input {
        padding-inline-end: calc(dt('inputnumber.button.width') + dt('form.field.padding.x'));
    }

    .ark-inputnumber-horizontal .ark-inputnumber-button {
        border: 1px solid dt('inputnumber.button.border.color');
    }

    .ark-inputnumber-horizontal .ark-inputnumber-button:hover {
        border-color: dt('inputnumber.button.hover.border.color');
    }

    .ark-inputnumber-horizontal .ark-inputnumber-button:active {
        border-color: dt('inputnumber.button.active.border.color');
    }

    .ark-inputnumber-horizontal .ark-inputnumber-increment-button {
        order: 3;
        border-start-end-radius: dt('inputnumber.button.border.radius');
        border-end-end-radius: dt('inputnumber.button.border.radius');
        border-inline-start: 0 none;
    }

    .ark-inputnumber-horizontal .ark-inputnumber-input {
        order: 2;
        border-radius: 0;
    }

    .ark-inputnumber-horizontal .ark-inputnumber-decrement-button {
        order: 1;
        border-start-start-radius: dt('inputnumber.button.border.radius');
        border-end-start-radius: dt('inputnumber.button.border.radius');
        border-inline-end: 0 none;
    }

    .ark-floatlabel:has(.ark-inputnumber-horizontal) label {
        margin-inline-start: dt('inputnumber.button.width');
    }

    .ark-inputnumber-vertical {
        flex-direction: column;
    }

    .ark-inputnumber-vertical .ark-inputnumber-button {
        border: 1px solid dt('inputnumber.button.border.color');
        padding: dt('inputnumber.button.vertical.padding');
    }

    .ark-inputnumber-vertical .ark-inputnumber-button:hover {
        border-color: dt('inputnumber.button.hover.border.color');
    }

    .ark-inputnumber-vertical .ark-inputnumber-button:active {
        border-color: dt('inputnumber.button.active.border.color');
    }

    .ark-inputnumber-vertical .ark-inputnumber-increment-button {
        order: 1;
        border-start-start-radius: dt('inputnumber.button.border.radius');
        border-start-end-radius: dt('inputnumber.button.border.radius');
        width: 100%;
        border-block-end: 0 none;
    }

    .ark-inputnumber-vertical .ark-inputnumber-input {
        order: 2;
        border-radius: 0;
        text-align: center;
    }

    .ark-inputnumber-vertical .ark-inputnumber-decrement-button {
        order: 3;
        border-end-start-radius: dt('inputnumber.button.border.radius');
        border-end-end-radius: dt('inputnumber.button.border.radius');
        width: 100%;
        border-block-start: 0 none;
    }

    .ark-inputnumber-input {
        flex: 1 1 auto;
    }

    .ark-inputnumber-fluid {
        width: 100%;
    }

    .ark-inputnumber-fluid .ark-inputnumber-input {
        width: 1%;
    }

    .ark-inputnumber-fluid.ark-inputnumber-vertical .ark-inputnumber-input {
        width: 100%;
    }

    .ark-inputnumber:has(.ark-inputtext-sm) .ark-inputnumber-button .ark-icon {
        font-size: dt('form.field.sm.font.size');
        width: dt('form.field.sm.font.size');
        height: dt('form.field.sm.font.size');
    }

    .ark-inputnumber:has(.ark-inputtext-lg) .ark-inputnumber-button .ark-icon {
        font-size: dt('form.field.lg.font.size');
        width: dt('form.field.lg.font.size');
        height: dt('form.field.lg.font.size');
    }

    .ark-inputnumber-clear-icon {
        position: absolute;
        top: 50%;
        margin-top: -0.5rem;
        cursor: pointer;
        inset-inline-end: dt('form.field.padding.x');
        color: dt('form.field.icon.color');
    }

    .ark-inputnumber:has(.ark-inputnumber-clear-icon) .ark-inputnumber-input {
        padding-inline-end: calc((dt('form.field.padding.x') * 2) + dt('icon.size'));
    }

    .ark-inputnumber-stacked .ark-inputnumber-clear-icon {
        inset-inline-end: calc(dt('inputnumber.button.width') + dt('form.field.padding.x'));
    }

    .ark-inputnumber-stacked:has(.ark-inputnumber-clear-icon) .ark-inputnumber-input {
        padding-inline-end: calc(dt('inputnumber.button.width') + (dt('form.field.padding.x') * 2) + dt('icon.size'));
    }

    .ark-inputnumber-horizontal .ark-inputnumber-clear-icon {
        inset-inline-end: calc(dt('inputnumber.button.width') + dt('form.field.padding.x'));
    }
`;
