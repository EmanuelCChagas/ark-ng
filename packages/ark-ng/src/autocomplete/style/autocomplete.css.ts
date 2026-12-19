export const style = /*css*/ `
    .ark-autocomplete {
        display: inline-flex;
    }

    .ark-autocomplete-loader {
        position: absolute;
        top: 50%;
        margin-top: -0.5rem;
        inset-inline-end: dt('autocomplete.padding.x');
    }

    .ark-autocomplete:has(.ark-autocomplete-dropdown) .ark-autocomplete-loader {
        inset-inline-end: calc(dt('autocomplete.dropdown.width') + dt('autocomplete.padding.x'));
    }

    .ark-autocomplete:has(.ark-autocomplete-dropdown) .ark-autocomplete-input {
        flex: 1 1 auto;
        width: 1%;
    }

    .ark-autocomplete:has(.ark-autocomplete-dropdown) .ark-autocomplete-input,
    .ark-autocomplete:has(.ark-autocomplete-dropdown) .ark-autocomplete-input-multiple {
        border-start-end-radius: 0;
        border-end-end-radius: 0;
    }

    .ark-autocomplete-dropdown {
        cursor: pointer;
        display: inline-flex;
        user-select: none;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        position: relative;
        width: dt('autocomplete.dropdown.width');
        border-start-end-radius: dt('autocomplete.dropdown.border.radius');
        border-end-end-radius: dt('autocomplete.dropdown.border.radius');
        background: dt('autocomplete.dropdown.background');
        border: 1px solid dt('autocomplete.dropdown.border.color');
        border-inline-start: 0 none;
        color: dt('autocomplete.dropdown.color');
        transition:
            background dt('autocomplete.transition.duration'),
            color dt('autocomplete.transition.duration'),
            border-color dt('autocomplete.transition.duration'),
            outline-color dt('autocomplete.transition.duration'),
            box-shadow dt('autocomplete.transition.duration');
        outline-color: transparent;
    }

    .ark-autocomplete-dropdown:not(:disabled):hover {
        background: dt('autocomplete.dropdown.hover.background');
        border-color: dt('autocomplete.dropdown.hover.border.color');
        color: dt('autocomplete.dropdown.hover.color');
    }

    .ark-autocomplete-dropdown:not(:disabled):active {
        background: dt('autocomplete.dropdown.active.background');
        border-color: dt('autocomplete.dropdown.active.border.color');
        color: dt('autocomplete.dropdown.active.color');
    }

    .ark-autocomplete-dropdown:focus-visible {
        box-shadow: dt('autocomplete.dropdown.focus.ring.shadow');
        outline: dt('autocomplete.dropdown.focus.ring.width') dt('autocomplete.dropdown.focus.ring.style') dt('autocomplete.dropdown.focus.ring.color');
        outline-offset: dt('autocomplete.dropdown.focus.ring.offset');
    }

    .ark-autocomplete-overlay {
        position: absolute;
        top: 0;
        left: 0;
        background: dt('autocomplete.overlay.background');
        color: dt('autocomplete.overlay.color');
        border: 1px solid dt('autocomplete.overlay.border.color');
        border-radius: dt('autocomplete.overlay.border.radius');
        box-shadow: dt('autocomplete.overlay.shadow');
        min-width: 100%;
    }

    .ark-autocomplete-list-container {
        overflow: auto;
    }

    .ark-autocomplete-list {
        margin: 0;
        list-style-type: none;
        display: flex;
        flex-direction: column;
        gap: dt('autocomplete.list.gap');
        padding: dt('autocomplete.list.padding');
    }

    .ark-autocomplete-option {
        cursor: pointer;
        white-space: nowrap;
        position: relative;
        overflow: hidden;
        display: flex;
        align-items: center;
        padding: dt('autocomplete.option.padding');
        border: 0 none;
        color: dt('autocomplete.option.color');
        background: transparent;
        transition:
            background dt('autocomplete.transition.duration'),
            color dt('autocomplete.transition.duration'),
            border-color dt('autocomplete.transition.duration');
        border-radius: dt('autocomplete.option.border.radius');
    }

    .ark-autocomplete-option:not(.ark-autocomplete-option-selected):not(.ark-disabled).ark-focus {
        background: dt('autocomplete.option.focus.background');
        color: dt('autocomplete.option.focus.color');
    }

    .ark-autocomplete-option:not(.ark-autocomplete-option-selected):not(.ark-disabled):hover {
        background: dt('autocomplete.option.focus.background');
        color: dt('autocomplete.option.focus.color');
    }

    .ark-autocomplete-option-selected {
        background: dt('autocomplete.option.selected.background');
        color: dt('autocomplete.option.selected.color');
    }

    .ark-autocomplete-option-selected.ark-focus {
        background: dt('autocomplete.option.selected.focus.background');
        color: dt('autocomplete.option.selected.focus.color');
    }

    .ark-autocomplete-option-group {
        margin: 0;
        padding: dt('autocomplete.option.group.padding');
        color: dt('autocomplete.option.group.color');
        background: dt('autocomplete.option.group.background');
        font-weight: dt('autocomplete.option.group.font.weight');
    }

    .ark-autocomplete-input-multiple {
        margin: 0;
        list-style-type: none;
        cursor: text;
        overflow: hidden;
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        padding: calc(dt('autocomplete.padding.y') / 2) dt('autocomplete.padding.x');
        gap: calc(dt('autocomplete.padding.y') / 2);
        color: dt('autocomplete.color');
        background: dt('autocomplete.background');
        border: 1px solid dt('autocomplete.border.color');
        border-radius: dt('autocomplete.border.radius');
        width: 100%;
        transition:
            background dt('autocomplete.transition.duration'),
            color dt('autocomplete.transition.duration'),
            border-color dt('autocomplete.transition.duration'),
            outline-color dt('autocomplete.transition.duration'),
            box-shadow dt('autocomplete.transition.duration');
        outline-color: transparent;
        box-shadow: dt('autocomplete.shadow');
    }

    .ark-autocomplete-input-multiple.ark-disabled {
        opacity: 1;
        background: dt('autocomplete.disabled.background');
        color: dt('autocomplete.disabled.color');
    }

    .ark-autocomplete-input-multiple:not(.ark-disabled):hover {
        border-color: dt('autocomplete.hover.border.color');
    }

    .ark-autocomplete.ark-focus .ark-autocomplete-input-multiple:not(.ark-disabled) {
        border-color: dt('autocomplete.focus.border.color');
        box-shadow: dt('autocomplete.focus.ring.shadow');
        outline: dt('autocomplete.focus.ring.width') dt('autocomplete.focus.ring.style') dt('autocomplete.focus.ring.color');
        outline-offset: dt('autocomplete.focus.ring.offset');
    }

    .ark-autocomplete.ark-invalid .ark-autocomplete-input-multiple {
        border-color: dt('autocomplete.invalid.border.color');
    }

    .ark-variant-filled.ark-autocomplete-input-multiple {
        background: dt('autocomplete.filled.background');
    }

    .ark-autocomplete-input-multiple.ark-variant-filled:not(.ark-disabled):hover {
        background: dt('autocomplete.filled.hover.background');
    }

    .ark-autocomplete.ark-focus .ark-autocomplete-input-multiple.ark-variant-filled:not(.ark-disabled) {
        background: dt('autocomplete.filled.focus.background');
    }

    .ark-autocomplete-chip.ark-chip {
        padding-block-start: calc(dt('autocomplete.padding.y') / 2);
        padding-block-end: calc(dt('autocomplete.padding.y') / 2);
        border-radius: dt('autocomplete.chip.border.radius');
    }

    .ark-autocomplete-input-multiple:has(.ark-autocomplete-chip) {
        padding-inline-start: calc(dt('autocomplete.padding.y') / 2);
        padding-inline-end: calc(dt('autocomplete.padding.y') / 2);
    }

    .ark-autocomplete-chip-item.ark-focus .ark-autocomplete-chip {
        background: dt('autocomplete.chip.focus.background');
        color: dt('autocomplete.chip.focus.color');
    }

    .ark-autocomplete-input-chip {
        flex: 1 1 auto;
        display: inline-flex;
        padding-block-start: calc(dt('autocomplete.padding.y') / 2);
        padding-block-end: calc(dt('autocomplete.padding.y') / 2);
    }

    .ark-autocomplete-input-chip input {
        border: 0 none;
        outline: 0 none;
        background: transparent;
        margin: 0;
        padding: 0;
        box-shadow: none;
        border-radius: 0;
        width: 100%;
        font-family: inherit;
        font-feature-settings: inherit;
        font-size: 1rem;
        color: inherit;
    }

    .ark-autocomplete-input-chip input::placeholder {
        color: dt('autocomplete.placeholder.color');
    }

    .ark-autocomplete.ark-invalid .ark-autocomplete-input-chip input::placeholder {
        color: dt('autocomplete.invalid.placeholder.color');
    }

    .ark-autocomplete-empty-message {
        padding: dt('autocomplete.empty.message.padding');
    }

    .ark-autocomplete-fluid {
        display: flex;
    }

    .ark-autocomplete-fluid:has(.ark-autocomplete-dropdown) .ark-autocomplete-input {
        width: 1%;
    }

    .ark-autocomplete:has(.ark-inputtext-sm) .ark-autocomplete-dropdown {
        width: dt('autocomplete.dropdown.sm.width');
    }

    .ark-autocomplete:has(.ark-inputtext-sm) .ark-autocomplete-dropdown .ark-icon {
        font-size: dt('form.field.sm.font.size');
        width: dt('form.field.sm.font.size');
        height: dt('form.field.sm.font.size');
    }

    .ark-autocomplete:has(.ark-inputtext-lg) .ark-autocomplete-dropdown {
        width: dt('autocomplete.dropdown.lg.width');
    }

    .ark-autocomplete:has(.ark-inputtext-lg) .ark-autocomplete-dropdown .ark-icon {
        font-size: dt('form.field.lg.font.size');
        width: dt('form.field.lg.font.size');
        height: dt('form.field.lg.font.size');
    }

    .ark-autocomplete-clear-icon {
        position: absolute;
        top: 50%;
        margin-top: -0.5rem;
        cursor: pointer;
        color: dt('form.field.icon.color');
        inset-inline-end: dt('autocomplete.padding.x');
    }

    .ark-autocomplete:has(.ark-autocomplete-dropdown) .ark-autocomplete-clear-icon {
        inset-inline-end: calc(dt('autocomplete.padding.x') + dt('autocomplete.dropdown.width'));
    }

    .ark-autocomplete:has(.ark-autocomplete-clear-icon) .ark-autocomplete-input {
        padding-inline-end: calc((dt('form.field.padding.x') * 2) + dt('icon.size'));
    }

    .ark-inputgroup .ark-autocomplete-dropdown {
        border-radius: 0;
    }

    .ark-inputgroup > .ark-autocomplete:last-child:has(.ark-autocomplete-dropdown) > .ark-autocomplete-input {
        border-start-end-radius: 0;
        border-end-end-radius: 0;
    }

    .ark-inputgroup > .ark-autocomplete:last-child .ark-autocomplete-dropdown {
        border-start-end-radius: dt('autocomplete.dropdown.border.radius');
        border-end-end-radius: dt('autocomplete.dropdown.border.radius');
    }
`;
