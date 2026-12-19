export const style = /*css*/ `
    .ark-terminal {
        display: block;
        height: dt('terminal.height');
        overflow: auto;
        background: dt('terminal.background');
        color: dt('terminal.color');
        border: 1px solid dt('terminal.border.color');
        padding: dt('terminal.padding');
        border-radius: dt('terminal.border.radius');
    }

    .ark-terminal-prompt {
        display: flex;
        align-items: center;
    }

    .ark-terminal-prompt-value {
        flex: 1 1 auto;
        border: 0 none;
        background: transparent;
        color: inherit;
        padding: 0;
        outline: 0 none;
        font-family: inherit;
        font-feature-settings: inherit;
        font-size: 1rem;
    }

    .ark-terminal-prompt-label {
        margin-inline-end: dt('terminal.prompt.gap');
    }

    .ark-terminal-input::-ms-clear {
        display: none;
    }

    .ark-terminal-command-response {
        margin: dt('terminal.command.response.margin');
    }
`;
