import { Injectable } from '@angular/core';
import { style } from './timeline.css';
import { BaseStyle } from 'ark-ng/base';

const classes = {
    root: ({ instance }) => ['ark-timeline ark-component', 'ark-timeline-' + instance.align, 'ark-timeline-' + instance.layout],
    event: 'ark-timeline-event',
    eventOpposite: 'ark-timeline-event-opposite',
    eventSeparator: 'ark-timeline-event-separator',
    eventMarker: 'ark-timeline-event-marker',
    eventConnector: 'ark-timeline-event-connector',
    eventContent: 'ark-timeline-event-content'
};

@Injectable()
export class TimelineStyle extends BaseStyle {
    name = 'timeline';

    style = style;

    classes = classes;
}

/**
 *
 * Timeline visualizes a series of chained events.
 *
 * [Live Demo](https://primeng.org/timeline)
 *
 * @module timelinestyle
 *
 */
export enum TimelineClasses {
    /**
     * Class name of the root element
     */
    root = 'ark-timeline',
    /**
     * Class name of the event element
     */
    event = 'ark-timeline-event',
    /**
     * Class name of the event opposite element
     */
    eventOpposite = 'ark-timeline-event-opposite',
    /**
     * Class name of the event separator element
     */
    eventSeparator = 'ark-timeline-event-separator',
    /**
     * Class name of the event marker element
     */
    eventMarker = 'ark-timeline-event-marker',
    /**
     * Class name of the event connector element
     */
    eventConnector = 'ark-timeline-event-connector',
    /**
     * Class name of the event content element
     */
    eventContent = 'ark-timeline-event-content'
}

export interface TimelineStyle extends BaseStyle {}
