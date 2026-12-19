export const style = /*css*/ `
    .ark-listbox {
        display: block;
        background: dt('listbox.background');
        color: dt('listbox.color');
        border: 1px solid dt('listbox.border.color');
        border-radius: dt('listbox.border.radius');
        transition:
            background dt('listbox.transition.duration'),
            color dt('listbox.transition.duration'),
            border-color dt('listbox.transition.duration'),
            box-shadow dt('listbox.transition.duration'),
            outline-color dt('listbox.transition.duration');
        outline-color: transparent;
        box-shadow: dt('listbox.shadow');
    }

    .ark-listbox.ark-disabled {
        opacity: 1;
        background: dt('listbox.disabled.background');
        color: dt('listbox.disabled.color');
    }

    .ark-listbox.ark-disabled .ark-listbox-option {
        color: dt('listbox.disabled.color');
    }

    .ark-listbox.ark-invalid {
        border-color: dt('listbox.invalid.border.color');
    }

    .ark-listbox-header {
        padding: dt('listbox.list.header.padding');
    }

    .ark-listbox-filter {
        width: 100%;
    }

    .ark-listbox-list-container {
        overflow: auto;
    }

    .ark-listbox-list {
        list-style-type: none;
        margin: 0;
        padding: dt('listbox.list.padding');
        outline: 0 none;
        display: flex;
        flex-direction: column;
        gap: dt('listbox.list.gap');
    }

    .ark-listbox-option {
        display: flex;
        align-items: center;
        cursor: pointer;
        position: relative;
        overflow: hidden;
        padding: dt('listbox.option.padding');
        border: 0 none;
        border-radius: dt('listbox.option.border.radius');
        color: dt('listbox.option.color');
        transition:
            background dt('listbox.transition.duration'),
            color dt('listbox.transition.duration'),
            border-color dt('listbox.transition.duration'),
            box-shadow dt('listbox.transition.duration'),
            outline-color dt('listbox.transition.duration');
    }

    .ark-listbox-striped li:nth-child(even of .ark-listbox-option) {
        background: dt('listbox.option.striped.background');
    }

    .ark-listbox .ark-listbox-list .ark-listbox-option.ark-listbox-option-selected {
        background: dt('listbox.option.selected.background');
        color: dt('listbox.option.selected.color');
    }

    .ark-listbox:not(.ark-disabled) .ark-listbox-option.ark-listbox-option-selected.ark-focus {
        background: dt('listbox.option.selected.focus.background');
        color: dt('listbox.option.selected.focus.color');
    }

    .ark-listbox:not(.ark-disabled) .ark-listbox-option:not(.ark-listbox-option-selected):not(.ark-disabled).ark-focus {
        background: dt('listbox.option.focus.background');
        color: dt('listbox.option.focus.color');
    }

    .ark-listbox:not(.ark-disabled) .ark-listbox-option:not(.ark-listbox-option-selected):not(.ark-disabled):hover {
        background: dt('listbox.option.focus.background');
        color: dt('listbox.option.focus.color');
    }

    .ark-listbox-option-blank-icon {
        flex-shrink: 0;
    }

    .ark-listbox-option-check-icon {
        position: relative;
        flex-shrink: 0;
        margin-inline-start: dt('listbox.checkmark.gutter.start');
        margin-inline-end: dt('listbox.checkmark.gutter.end');
        color: dt('listbox.checkmark.color');
    }

    .ark-listbox-option-group {
        margin: 0;
        padding: dt('listbox.option.group.padding');
        color: dt('listbox.option.group.color');
        background: dt('listbox.option.group.background');
        font-weight: dt('listbox.option.group.font.weight');
    }

    .ark-listbox-empty-message {
        padding: dt('listbox.empty.message.padding');
    }

    .ark-listbox-fluid {
        width: 100%;
    }
`;
