export const style = /*css*/ `
    .ark-iconfield {
        position: relative;
        display: block;
    }

    .ark-inputicon {
        position: absolute;
        top: 50%;
        margin-top: calc(-1 * (dt('icon.size') / 2));
        color: dt('iconfield.icon.color');
        line-height: 1;
        z-index: 1;
    }

    .ark-iconfield .ark-inputicon:first-child {
        inset-inline-start: dt('form.field.padding.x');
    }

    .ark-iconfield .ark-inputicon:last-child {
        inset-inline-end: dt('form.field.padding.x');
    }

    .ark-iconfield .ark-inputtext:not(:first-child),
    .ark-iconfield .ark-inputwrapper:not(:first-child) .ark-inputtext {
        padding-inline-start: calc((dt('form.field.padding.x') * 2) + dt('icon.size'));
    }

    .ark-iconfield .ark-inputtext:not(:last-child) {
        padding-inline-end: calc((dt('form.field.padding.x') * 2) + dt('icon.size'));
    }

    .ark-iconfield:has(.ark-inputfield-sm) .ark-inputicon {
        font-size: dt('form.field.sm.font.size');
        width: dt('form.field.sm.font.size');
        height: dt('form.field.sm.font.size');
        margin-top: calc(-1 * (dt('form.field.sm.font.size') / 2));
    }

    .ark-iconfield:has(.ark-inputfield-lg) .ark-inputicon {
        font-size: dt('form.field.lg.font.size');
        width: dt('form.field.lg.font.size');
        height: dt('form.field.lg.font.size');
        margin-top: calc(-1 * (dt('form.field.lg.font.size') / 2));
    }
`;
