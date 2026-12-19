import { Injectable } from '@angular/core';
import { style } from './panel.css';
import { BaseStyle } from 'ark-ng/base';

const classes = {
    root: ({ instance }) => [
        'ark-panel ark-component',
        {
            'ark-panel-toggleable': instance.toggleable,
            'ark-panel-expanded': !instance._collapsed && instance.toggleable,
            'ark-panel-collapsed': instance._collapsed && instance.toggleable
        }
    ],
    header: 'ark-panel-header',
    title: 'ark-panel-title',
    headerActions: ({ instance }) => [
        'ark-panel-header-actions',
        {
            'ark-panel-icons-start': instance.iconPos === 'start',
            'ark-panel-icons-end': instance.iconPos === 'end',
            'ark-panel-icons-center': instance.iconPos === 'center'
        }
    ],
    pcToggleButton: 'ark-panel-toggle-button',
    contentContainer: 'ark-panel-content-container',
    contentWrapper: 'ark-panel-content-wrapper',
    content: 'ark-panel-content',
    footer: 'ark-panel-footer'
};
@Injectable()
export class PanelStyle extends BaseStyle {
    name = 'panel';

    style = style;

    classes = classes;
}

/**
 *
 * Panel is a container with the optional content toggle feature.
 *
 * [Live Demo](https://www.primeng.org/panel/)
 *
 * @module panelstyle
 *
 */
export enum PanelClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-panel',
    /**
     * Class name of the header element
     */
    header = 'ark-panel-header',
    /**
     * Class name of the title element
     */
    title = 'ark-panel-title',
    /**
     * Class name of the header actions element
     */
    headerActions = 'ark-panel-header-actions',
    /**
     * Class name of the toggle button element
     */
    pcToggleButton = 'ark-panel-toggle-button',
    /**
     * Class name of the content container element
     */
    contentContainer = 'ark-panel-content-container',
    /**
     * Class name of the content wrapper element
     */
    contentWrapper = 'ark-panel-content-wrapper',
    /**
     * Class name of the content element
     */
    content = 'ark-panel-content',
    /**
     * Class name of the footer element
     */
    footer = 'ark-panel-footer'
}
