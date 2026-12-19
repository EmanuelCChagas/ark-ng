export const style = /*css*/ `
    .ark-password {
        display: inline-flex;
        position: relative;
    }

    .ark-password .ark-password-overlay {
        min-width: 100%;
    }

    .ark-password-meter {
        height: dt('password.meter.height');
        background: dt('password.meter.background');
        border-radius: dt('password.meter.border.radius');
    }

    .ark-password-meter-label {
        height: 100%;
        width: 0;
        transition: width 1s ease-in-out;
        border-radius: dt('password.meter.border.radius');
    }

    .ark-password-meter-weak {
        background: dt('password.strength.weak.background');
    }

    .ark-password-meter-medium {
        background: dt('password.strength.medium.background');
    }

    .ark-password-meter-strong {
        background: dt('password.strength.strong.background');
    }

    .ark-password-fluid {
        display: flex;
    }

    .ark-password-fluid .ark-password-input {
        width: 100%;
    }

    .ark-password-input::-ms-reveal,
    .ark-password-input::-ms-clear {
        display: none;
    }

    .ark-password-overlay {
        padding: dt('password.overlay.padding');
        background: dt('password.overlay.background');
        color: dt('password.overlay.color');
        border: 1px solid dt('password.overlay.border.color');
        box-shadow: dt('password.overlay.shadow');
        border-radius: dt('password.overlay.border.radius');
    }

    .ark-password-content {
        display: flex;
        flex-direction: column;
        gap: dt('password.content.gap');
    }

    .ark-password-toggle-mask-icon {
        inset-inline-end: dt('form.field.padding.x');
        color: dt('password.icon.color');
        position: absolute;
        top: 50%;
        margin: 0;
        margin-top: calc(-1 * calc(dt('icon.size') / 2));
        width: dt('icon.size');
        height: dt('icon.size');
        background: transparent;
        border: 0;
        padding: 0;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
    }

    button.ark-password-toggle-mask-icon:disabled {
        cursor: default;
        opacity: dt('disabled.opacity');
    }

    button.ark-password-toggle-mask-icon > * {
        position: static;
        margin: 0;
        inset: auto;
    }

    .ark-password-clear-icon {
        position: absolute;
        top: 50%;
        margin-top: -0.5rem;
        cursor: pointer;
        inset-inline-end: dt('form.field.padding.x');
        color: dt('form.field.icon.color');
    }

    .ark-password:has(.ark-password-toggle-mask-icon) .ark-password-input {
        padding-inline-end: calc((dt('form.field.padding.x') * 2) + dt('icon.size'));
    }

    .ark-password:has(.ark-password-toggle-mask-icon) .ark-password-clear-icon {
        inset-inline-end: calc((dt('form.field.padding.x') * 2) + dt('icon.size'));
    }

    .ark-password:has(.ark-password-clear-icon) .ark-password-input {
        padding-inline-end: calc((dt('form.field.padding.x') * 2) + dt('icon.size'));
    }

    .ark-password:has(.ark-password-clear-icon):has(.ark-password-toggle-mask-icon)  .ark-password-input {
        padding-inline-end: calc((dt('form.field.padding.x') * 3) + calc(dt('icon.size') * 2));
    }

`;
