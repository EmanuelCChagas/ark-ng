export const style = /*css*/ `
    .ark-inputgroup,
    .ark-inputgroup .ark-iconfield,
    .ark-inputgroup .ark-floatlabel,
    .ark-inputgroup .ark-iftalabel {
        display: flex;
        align-items: stretch;
        width: 100%;
    }

    .ark-inputgroup .ark-floatlabel .ark-inputwrapper,
    .ark-inputgroup .ark-iftalabel .ark-inputwrapper {
        display: inline-flex;
    }

    .ark-inputgroup .ark-inputtext,
    .ark-inputgroup .ark-inputwrapper {
        flex: 1 1 auto;
        width: 1%;
    }

    .ark-inputgroupaddon {
        display: flex;
        align-items: center;
        justify-content: center;
        padding: dt('inputgroup.addon.padding');
        background: dt('inputgroup.addon.background');
        color: dt('inputgroup.addon.color');
        border-block-start: 1px solid dt('inputgroup.addon.border.color');
        border-block-end: 1px solid dt('inputgroup.addon.border.color');
        min-width: dt('inputgroup.addon.min.width');
    }

    .ark-inputgroupaddon:first-child,
    .ark-inputgroupaddon + .ark-inputgroupaddon {
        border-inline-start: 1px solid dt('inputgroup.addon.border.color');
    }

    .ark-inputgroupaddon:last-child {
        border-inline-end: 1px solid dt('inputgroup.addon.border.color');
    }

    .ark-inputgroupaddon:has(.ark-button) {
        padding: 0;
        overflow: hidden;
    }

    .ark-inputgroupaddon .ark-button {
        border-radius: 0;
    }

    .ark-inputgroup > .ark-component,
    .ark-inputgroup > .ark-inputwrapper > .ark-component,
    .ark-inputgroup > .ark-iconfield > .ark-component,
    .ark-inputgroup > .ark-floatlabel > .ark-component,
    .ark-inputgroup > .ark-floatlabel > .ark-inputwrapper > .ark-component,
    .ark-inputgroup > .ark-iftalabel > .ark-component,
    .ark-inputgroup > .ark-iftalabel > .ark-inputwrapper > .ark-component {
        border-radius: 0;
        margin: 0;
    }

    .ark-inputgroupaddon:first-child,
    .ark-inputgroup > .ark-component:first-child,
    .ark-inputgroup > .ark-inputwrapper:first-child > .ark-component,
    .ark-inputgroup > .ark-iconfield:first-child > .ark-component,
    .ark-inputgroup > .ark-floatlabel:first-child > .ark-component,
    .ark-inputgroup > .ark-floatlabel:first-child > .ark-inputwrapper > .ark-component,
    .ark-inputgroup > .ark-iftalabel:first-child > .ark-component,
    .ark-inputgroup > .ark-iftalabel:first-child > .ark-inputwrapper > .ark-component {
        border-start-start-radius: dt('inputgroup.addon.border.radius');
        border-end-start-radius: dt('inputgroup.addon.border.radius');
    }

    .ark-inputgroupaddon:last-child,
    .ark-inputgroup > .ark-component:last-child,
    .ark-inputgroup > .ark-inputwrapper:last-child > .ark-component,
    .ark-inputgroup > .ark-iconfield:last-child > .ark-component,
    .ark-inputgroup > .ark-floatlabel:last-child > .ark-component,
    .ark-inputgroup > .ark-floatlabel:last-child > .ark-inputwrapper > .ark-component,
    .ark-inputgroup > .ark-iftalabel:last-child > .ark-component,
    .ark-inputgroup > .ark-iftalabel:last-child > .ark-inputwrapper > .ark-component {
        border-start-end-radius: dt('inputgroup.addon.border.radius');
        border-end-end-radius: dt('inputgroup.addon.border.radius');
    }

    .ark-inputgroup .ark-component:focus,
    .ark-inputgroup .ark-component.ark-focus,
    .ark-inputgroup .ark-inputwrapper-focus,
    .ark-inputgroup .ark-component:focus ~ label,
    .ark-inputgroup .ark-component.ark-focus ~ label,
    .ark-inputgroup .ark-inputwrapper-focus ~ label,
    .ark-inputgroup .ark-floatlabel .ark-inputwrapper ~ label,
    .ark-inputgroup .ark-iftalabel .ark-inputwrapper ~ label {
        z-index: 1;
    }

    .ark-inputgroup > .ark-button:not(.ark-button-icon-only) {
        width: auto;
    }

    .ark-inputgroup .ark-iconfield + .ark-iconfield .ark-inputtext {
        border-inline-start: 0;
    }
`;
