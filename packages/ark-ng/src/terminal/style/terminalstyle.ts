import { Injectable } from '@angular/core';
import { style } from './terminal.css';
import { BaseStyle } from 'ark-ng/base';

const classes = {
    root: () => ['ark-terminal ark-component'],
    welcomeMessage: 'ark-terminal-welcome-message',
    commandList: 'ark-terminal-command-list',
    command: 'ark-terminal-command',
    commandValue: 'ark-terminal-command-value',
    commandResponse: 'ark-terminal-command-response',
    prompt: 'ark-terminal-prompt',
    promptLabel: 'ark-terminal-prompt-label',
    promptValue: 'ark-terminal-prompt-value'
};

@Injectable()
export class TerminalStyle extends BaseStyle {
    name = 'terminal';

    style = style;

    classes = classes;
}

/**
 *
 * Terminal is a text based user interface.
 *
 * [Live Demo](https://www.primeng.org/terminal)
 *
 * @module terminalstyle
 *
 */
export enum TerminalClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-terminal',
    /**
     * Class name of the welcome message element
     */
    welcomeMessage = 'ark-terminal-welcome-message',
    /**
     * Class name of the command list element
     */
    commandList = 'ark-terminal-command-list',
    /**
     * Class name of the command element
     */
    command = 'ark-terminal-command',
    /**
     * Class name of the command value element
     */
    commandValue = 'ark-terminal-command-value',
    /**
     * Class name of the command response element
     */
    commandResponse = 'ark-terminal-command-response',
    /**
     * Class name of the prompt element
     */
    prompt = 'ark-terminal-prompt',
    /**
     * Class name of the prompt label element
     */
    promptLabel = 'ark-terminal-prompt-label',
    /**
     * Class name of the prompt value element
     */
    promptValue = 'ark-terminal-prompt-value'
}

export interface TerminalStyle extends BaseStyle {}
