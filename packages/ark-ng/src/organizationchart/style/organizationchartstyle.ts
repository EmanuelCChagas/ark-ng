import { Injectable } from '@angular/core';
import { style } from './organizationchart.css';
import { BaseStyle } from 'ark-ng/base';

const classes = {
    root: ({ instance }) => ['ark-organizationchart ark-component', { 'ark-organizationchart-preservespace': instance.preserveSpace }],
    table: 'ark-organizationchart-table',
    node: ({ instance }) => [
        'ark-organizationchart-node',
        { 'ark-organizationchart-node': true, 'ark-organizationchart-node-selectable': instance.chart.selectionMode && instance.node.selectable !== false, 'ark-organizationchart-node-selected': instance.isSelected() }
    ],
    nodeToggleButton: 'ark-organizationchart-node-toggle-button',
    nodeToggleButtonIcon: 'ark-organizationchart-node-toggle-button-icon',
    connectors: 'ark-organizationchart-connectors',
    connectorDown: 'ark-organizationchart-connector-down',
    connectorLeft: ({ first }) => ['ark-organizationchart-connector-left', { 'ark-organizationchart-connector-top': !first }],
    connectorRight: ({ last }) => ['ark-organizationchart-connector-right', { 'ark-organizationchart-connector-top': !last }],
    nodeChildren: 'ark-organizationchart-node-children'
};

@Injectable()
export class OrganizationChartStyle extends BaseStyle {
    name = 'organizationchart';

    style = style;

    classes = classes;
}

/**
 *
 * OrganizationChart visualizes hierarchical organization data.
 *
 * [Live Demo](https://www.primeng.org/organizationchart)
 *
 * @module organizationchartstyle
 *
 */
export enum OrganizationChartClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-organizationchart',
    /**
     * Class name of the table element
     */
    table = 'ark-organizationchart-table',
    /**
     * Class name of the node element
     */
    node = 'ark-organizationchart-node',
    /**
     * Class name of the node toggle button element
     */
    nodeToggleButton = 'ark-organizationchart-node-toggle-button',
    /**
     * Class name of the node toggle button icon element
     */
    nodeToggleButtonIcon = 'ark-organizationchart-node-toggle-button-icon',
    /**
     * Class name of the connectors element
     */
    connectors = 'ark-organizationchart-connectors',
    /**
     * Class name of the connector down element
     */
    connectorDown = 'ark-organizationchart-connector-down',
    /**
     * Class name of the connector left element
     */
    connectorLeft = 'ark-organizationchart-connector-left',
    /**
     * Class name of the connector right element
     */
    connectorRight = 'ark-organizationchart-connector-right',
    /**
     * Class name of the node children element
     */
    nodeChildren = 'ark-organizationchart-node-children'
}

export interface OrganizationChartStyle extends BaseStyle {}
