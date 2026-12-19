export const style = /*css*/ `
    .ark-drawer {
        display: flex;
        flex-direction: column;
        transform: translate3d(0px, 0px, 0px);
        position: relative;
        transition: transform 0.3s;
        background: dt('drawer.background');
        color: dt('drawer.color');
        border-style: solid;
        border-color: dt('drawer.border.color');
        box-shadow: dt('drawer.shadow');
    }

    .ark-drawer-content {
        overflow-y: auto;
        flex-grow: 1;
        padding: dt('drawer.content.padding');
    }

    .ark-drawer-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-shrink: 0;
        padding: dt('drawer.header.padding');
    }

    .ark-drawer-footer {
        padding: dt('drawer.footer.padding');
    }

    .ark-drawer-title {
        font-weight: dt('drawer.title.font.weight');
        font-size: dt('drawer.title.font.size');
    }

    .ark-drawer-full .ark-drawer {
        transition: none;
        transform: none;
        width: 100vw !important;
        height: 100vh !important;
        max-height: 100%;
        top: 0px !important;
        left: 0px !important;
        border-width: 1px;
    }

    .ark-drawer-left .ark-drawer-enter-active {
        animation: ark-animate-drawer-enter-left 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }
    .ark-drawer-left .ark-drawer-leave-active {
        animation: ark-animate-drawer-leave-left 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }

    .ark-drawer-right .ark-drawer-enter-active {
        animation: ark-animate-drawer-enter-right 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }
    .ark-drawer-right .ark-drawer-leave-active {
        animation: ark-animate-drawer-leave-right 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }

    .ark-drawer-top .ark-drawer-enter-active {
        animation: ark-animate-drawer-enter-top 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }
    .ark-drawer-top .ark-drawer-leave-active {
        animation: ark-animate-drawer-leave-top 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }

    .ark-drawer-bottom .ark-drawer-enter-active {
        animation: ark-animate-drawer-enter-bottom 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }
    .ark-drawer-bottom .ark-drawer-leave-active {
        animation: ark-animate-drawer-leave-bottom 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }

    .ark-drawer-full .ark-drawer-enter-active {
        animation: ark-animate-drawer-enter-full 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }
    .ark-drawer-full .ark-drawer-leave-active {
        animation: ark-animate-drawer-leave-full 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }
    
    .ark-drawer-left .ark-drawer {
        width: 20rem;
        height: 100%;
        border-inline-end-width: 1px;
    }

    .ark-drawer-right .ark-drawer {
        width: 20rem;
        height: 100%;
        border-inline-start-width: 1px;
    }

    .ark-drawer-top .ark-drawer {
        height: 10rem;
        width: 100%;
        border-block-end-width: 1px;
    }

    .ark-drawer-bottom .ark-drawer {
        height: 10rem;
        width: 100%;
        border-block-start-width: 1px;
    }

    .ark-drawer-left .ark-drawer-content,
    .ark-drawer-right .ark-drawer-content,
    .ark-drawer-top .ark-drawer-content,
    .ark-drawer-bottom .ark-drawer-content {
        width: 100%;
        height: 100%;
    }

    .ark-drawer-open {
        display: flex;
    }

    .ark-drawer-mask:dir(rtl) {
        flex-direction: row-reverse;
    }

    @keyframes ark-animate-drawer-enter-left {
        from {
            transform: translate3d(-100%, 0px, 0px);
        }
    }

    @keyframes ark-animate-drawer-leave-left {
        to {
            transform: translate3d(-100%, 0px, 0px);
        }
    }

    @keyframes ark-animate-drawer-enter-right {
        from {
            transform: translate3d(100%, 0px, 0px);
        }
    }

    @keyframes ark-animate-drawer-leave-right {
        to {
            transform: translate3d(100%, 0px, 0px);
        }
    }

    @keyframes ark-animate-drawer-enter-top {
        from {
            transform: translate3d(0px, -100%, 0px);
        }
    }

    @keyframes ark-animate-drawer-leave-top {
        to {
            transform: translate3d(0px, -100%, 0px);
        }
    }

    @keyframes ark-animate-drawer-enter-bottom {
        from {
            transform: translate3d(0px, 100%, 0px);
        }
    }

    @keyframes ark-animate-drawer-leave-bottom {
        to {
            transform: translate3d(0px, 100%, 0px);
        }
    }

    @keyframes ark-animate-drawer-enter-full {
        from {
            opacity: 0;
            transform: scale(0.93);
        }
    }

    @keyframes ark-animate-drawer-leave-full {
        to {
            opacity: 0;
            transform: scale(0.93);
        }
    }
`;
