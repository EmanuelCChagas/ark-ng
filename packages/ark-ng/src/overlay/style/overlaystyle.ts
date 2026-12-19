import { Injectable } from '@angular/core';
import { BaseStyle } from 'ark-ng/base';

const inlineStyles = {
    root: () => ({ position: 'absolute', top: '0' })
};

const style = /*css*/ `
.ark-overlay-modal {
    display: flex;
    align-items: center;
    justify-content: center;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
}

.ark-overlay-content {
    transform-origin: inherit;
    will-change: transform;
}

/* Github Issue #18560 */
.ark-component-overlay.ark-component {
    position: relative;
}

.ark-overlay-modal > .ark-overlay-content {
    z-index: 1;
    width: 90%;
}

/* Position */
/* top */
.ark-overlay-top {
    align-items: flex-start;
}
.ark-overlay-top-start {
    align-items: flex-start;
    justify-content: flex-start;
}
.ark-overlay-top-end {
    align-items: flex-start;
    justify-content: flex-end;
}

/* bottom */
.ark-overlay-bottom {
    align-items: flex-end;
}
.ark-overlay-bottom-start {
    align-items: flex-end;
    justify-content: flex-start;
}
.ark-overlay-bottom-end {
    align-items: flex-end;
    justify-content: flex-end;
}

/* left */
.ark-overlay-left {
    justify-content: flex-start;
}
.ark-overlay-left-start {
    justify-content: flex-start;
    align-items: flex-start;
}
.ark-overlay-left-end {
    justify-content: flex-start;
    align-items: flex-end;
}

/* right */
.ark-overlay-right {
    justify-content: flex-end;
}
.ark-overlay-right-start {
    justify-content: flex-end;
    align-items: flex-start;
}
.ark-overlay-right-end {
    justify-content: flex-end;
    align-items: flex-end;
}

.ark-overlay-content ~ .ark-overlay-content {
    display: none;
}
`;

const classes = {
    host: 'ark-overlay-host',
    root: ({ instance }: { instance: any }) => [
        'ark-overlay ark-component',
        {
            'ark-overlay-modal ark-overlay-mask ark-overlay-mask-enter-active': instance.modal,
            'ark-overlay-center': instance.modal && instance.overlayResponsiveDirection === 'center',
            'ark-overlay-top': instance.modal && instance.overlayResponsiveDirection === 'top',
            'ark-overlay-top-start': instance.modal && instance.overlayResponsiveDirection === 'top-start',
            'ark-overlay-top-end': instance.modal && instance.overlayResponsiveDirection === 'top-end',
            'ark-overlay-bottom': instance.modal && instance.overlayResponsiveDirection === 'bottom',
            'ark-overlay-bottom-start': instance.modal && instance.overlayResponsiveDirection === 'bottom-start',
            'ark-overlay-bottom-end': instance.modal && instance.overlayResponsiveDirection === 'bottom-end',
            'ark-overlay-left': instance.modal && instance.overlayResponsiveDirection === 'left',
            'ark-overlay-left-start': instance.modal && instance.overlayResponsiveDirection === 'left-start',
            'ark-overlay-left-end': instance.modal && instance.overlayResponsiveDirection === 'left-end',
            'ark-overlay-right': instance.modal && instance.overlayResponsiveDirection === 'right',
            'ark-overlay-right-start': instance.modal && instance.overlayResponsiveDirection === 'right-start',
            'ark-overlay-right-end': instance.modal && instance.overlayResponsiveDirection === 'right-end'
        }
    ],
    content: 'ark-overlay-content'
};

@Injectable()
export class OverlayStyle extends BaseStyle {
    name = 'overlay';

    style = style;

    classes = classes;

    inlineStyles = inlineStyles;
}
