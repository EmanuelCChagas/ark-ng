import { Injectable } from '@angular/core';
import { style } from './editor.css';
import { BaseStyle } from 'ark-ng/base';

const classes = {
    root: ({ instance }) => [
        'ark-editor',
        {
            'ark-invalid': instance.invalid()
        }
    ],
    toolbar: 'ark-editor-toolbar',
    content: 'ark-editor-content'
};

@Injectable()
export class EditorStyle extends BaseStyle {
    name = 'editor';

    style = style;

    classes = classes;
}

/**
 *
 * Editor groups a collection of contents in tabs.
 *
 * [Live Demo](https://www.primeng.org/editor/)
 *
 * @module editorstyle
 *
 */
export enum EditorClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-editor',
    /**
     * Class name of the toolbar element
     */
    toolbar = 'ark-editor-toolbar',
    /**
     * Class name of the content element
     */
    content = 'ark-editor-content'
}

export interface EditorStyle extends BaseStyle {}
