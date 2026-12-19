export const style = /*css*/ `
    .ark-skeleton {
        display: block;
        overflow: hidden;
        background: dt('skeleton.background');
        border-radius: dt('skeleton.border.radius');
    }

    .ark-skeleton::after {
        content: '';
        animation: ark-skeleton-animation 1.2s infinite;
        height: 100%;
        left: 0;
        position: absolute;
        right: 0;
        top: 0;
        transform: translateX(-100%);
        z-index: 1;
        background: linear-gradient(90deg, rgba(255, 255, 255, 0), dt('skeleton.animation.background'), rgba(255, 255, 255, 0));
    }

    [dir='rtl'] .ark-skeleton::after {
        animation-name: ark-skeleton-animation-rtl;
    }

    .ark-skeleton-circle {
        border-radius: 50%;
    }

    .ark-skeleton-animation-none::after {
        animation: none;
    }

    @keyframes ark-skeleton-animation {
        from {
            transform: translateX(-100%);
        }
        to {
            transform: translateX(100%);
        }
    }

    @keyframes ark-skeleton-animation-rtl {
        from {
            transform: translateX(100%);
        }
        to {
            transform: translateX(-100%);
        }
    }
`;
