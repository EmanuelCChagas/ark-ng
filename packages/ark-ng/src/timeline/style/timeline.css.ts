export const style = /*css*/ `
    .ark-timeline {
        display: flex;
        flex-grow: 1;
        flex-direction: column;
        direction: ltr;
        list-style: none;
        margin: 0;
        padding: 0;
    }

    .ark-timeline-left .ark-timeline-event-opposite {
        text-align: right;
    }

    .ark-timeline-left .ark-timeline-event-content {
        text-align: left;
    }

    .ark-timeline-right .ark-timeline-event {
        flex-direction: row-reverse;
    }

    .ark-timeline-right .ark-timeline-event-opposite {
        text-align: left;
    }

    .ark-timeline-right .ark-timeline-event-content {
        text-align: right;
    }

    .ark-timeline-vertical.ark-timeline-alternate .ark-timeline-event:nth-child(even) {
        flex-direction: row-reverse;
    }

    .ark-timeline-vertical.ark-timeline-alternate .ark-timeline-event:nth-child(odd) .ark-timeline-event-opposite {
        text-align: right;
    }

    .ark-timeline-vertical.ark-timeline-alternate .ark-timeline-event:nth-child(odd) .ark-timeline-event-content {
        text-align: left;
    }

    .ark-timeline-vertical.ark-timeline-alternate .ark-timeline-event:nth-child(even) .ark-timeline-event-opposite {
        text-align: left;
    }

    .ark-timeline-vertical.ark-timeline-alternate .ark-timeline-event:nth-child(even) .ark-timeline-event-content {
        text-align: right;
    }

    .ark-timeline-vertical .ark-timeline-event-opposite,
    .ark-timeline-vertical .ark-timeline-event-content {
        padding: dt('timeline.vertical.event.content.padding');
    }

    .ark-timeline-vertical .ark-timeline-event-connector {
        width: dt('timeline.event.connector.size');
    }

    .ark-timeline-event {
        display: flex;
        position: relative;
        min-height: dt('timeline.event.min.height');
    }

    .ark-timeline-event:last-child {
        min-height: 0;
    }

    .ark-timeline-event-opposite {
        flex: 1;
    }

    .ark-timeline-event-content {
        flex: 1;
    }

    .ark-timeline-event-separator {
        flex: 0;
        display: flex;
        align-items: center;
        flex-direction: column;
    }

    .ark-timeline-event-marker {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        position: relative;
        align-self: baseline;
        border-width: dt('timeline.event.marker.border.width');
        border-style: solid;
        border-color: dt('timeline.event.marker.border.color');
        border-radius: dt('timeline.event.marker.border.radius');
        width: dt('timeline.event.marker.size');
        height: dt('timeline.event.marker.size');
        background: dt('timeline.event.marker.background');
    }

    .ark-timeline-event-marker::before {
        content: ' ';
        border-radius: dt('timeline.event.marker.content.border.radius');
        width: dt('timeline.event.marker.content.size');
        height: dt('timeline.event.marker.content.size');
        background: dt('timeline.event.marker.content.background');
    }

    .ark-timeline-event-marker::after {
        content: ' ';
        position: absolute;
        width: 100%;
        height: 100%;
        border-radius: dt('timeline.event.marker.border.radius');
        box-shadow: dt('timeline.event.marker.content.inset.shadow');
    }

    .ark-timeline-event-connector {
        flex-grow: 1;
        background: dt('timeline.event.connector.color');
    }

    .ark-timeline-horizontal {
        flex-direction: row;
    }

    .ark-timeline-horizontal .ark-timeline-event {
        flex-direction: column;
        flex: 1;
    }

    .ark-timeline-horizontal .ark-timeline-event:last-child {
        flex: 0;
    }

    .ark-timeline-horizontal .ark-timeline-event-separator {
        flex-direction: row;
    }

    .ark-timeline-horizontal .ark-timeline-event-connector {
        width: 100%;
        height: dt('timeline.event.connector.size');
    }

    .ark-timeline-horizontal .ark-timeline-event-opposite,
    .ark-timeline-horizontal .ark-timeline-event-content {
        padding: dt('timeline.horizontal.event.content.padding');
    }

    .ark-timeline-horizontal.ark-timeline-alternate .ark-timeline-event:nth-child(even) {
        flex-direction: column-reverse;
    }

    .ark-timeline-bottom .ark-timeline-event {
        flex-direction: column-reverse;
    }
`;
