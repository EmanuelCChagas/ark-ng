export const style = /*css*/ `
    .ark-iftalabel {
        display: block;
        position: relative;
    }

    .ark-iftalabel label {
        position: absolute;
        pointer-events: none;
        top: dt('iftalabel.top');
        transition-property: all;
        transition-timing-function: ease;
        line-height: 1;
        font-size: dt('iftalabel.font.size');
        font-weight: dt('iftalabel.font.weight');
        inset-inline-start: dt('iftalabel.position.x');
        color: dt('iftalabel.color');
        transition-duration: dt('iftalabel.transition.duration');
    }

    .ark-iftalabel .ark-inputtext,
    .ark-iftalabel .ark-textarea,
    .ark-iftalabel .ark-select-label,
    .ark-iftalabel .ark-multiselect-label,
    .ark-iftalabel .ark-multiselect-label:has(.ark-chip),
    .ark-iftalabel .ark-autocomplete-input-multiple,
    .ark-iftalabel .ark-cascadeselect-label,
    .ark-iftalabel .ark-treeselect-label {
        padding-block-start: dt('iftalabel.input.padding.top');
        padding-block-end: dt('iftalabel.input.padding.bottom');
    }

    .ark-iftalabel:has(.ark-invalid) label {
        color: dt('iftalabel.invalid.color');
    }

    .ark-iftalabel:has(input:focus) label,
    .ark-iftalabel:has(input:-webkit-autofill) label,
    .ark-iftalabel:has(textarea:focus) label,
    .ark-iftalabel:has(.ark-inputwrapper-focus) label {
        color: dt('iftalabel.focus.color');
    }

    .ark-iftalabel .ark-inputicon {
        top: dt('iftalabel.input.padding.top');
        transform: translateY(25%);
        margin-top: 0;
    }
`;
