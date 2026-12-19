import{$a as hS,Aa as _m,Ai as H,Bs as tt$1,Ci as Es,Di as GT,Do as um,Dr as y,Ei as F_,Es as br,Fi as Im,Fr as ce$1,Gr as Zf,Gs as xu,Ha as c_,Ho as zw,Hr as Qf,Io as yf,Ir as te,Ja as f_,Ji as Mm,Js as r,La as bl,Lr as ve,Ma as aT,Mi as I,No as xm,Oi as Gb,Oo as wT,Pi as Il,Po as yS,Pr as Te,Qa as hC,Qn as i2,Tr as vt$1,Ui as L_,Uo as $e$1,Va as cT,Vn as We$1,Wa as dm,Zi as Nf,Zr as re,_a as Wb,_o as qT,ba as Xw,ca as TT,co as mf,cr as t2,da as Ul,ea as PV,fa as V,fo as nT,ga as WT,gi as DS,go as pt$1,gs as Ue$1,hr as T$1,io as ih,ir as s2,jo as wm,ks as et$1,la as Tl,lo as ml,mi as Cm,mo as oH,mr as L,ms as Rt$1,ni as AS,oa as T,oi as Am,ps as Qt$1,qa as fI,so as lT,ti as $i,ua as Tt$1,us as Nt$1,wo as tT,wr as Qe$1,xi as Ei,xn as B3,xr as Oe,yi as ES,yo as qy,zo as zT}from"./main-F4VLWWUR.js";var Qe=`
    .ark-galleria {
        overflow: hidden;
        border-style: solid;
        border-width: dt('galleria.border.width');
        border-color: dt('galleria.border.color');
        border-radius: dt('galleria.border.radius');
    }

    .ark-galleria-content {
        display: flex;
        flex-direction: column;
    }

    .ark-galleria-items-container {
        display: flex;
        flex-direction: column;
        position: relative;
    }

    .ark-galleria-items {
        position: relative;
        display: flex;
        height: 100%;
    }

    .ark-galleria-nav-button {
        position: absolute !important;
        top: 50%;
        display: inline-flex;
        justify-content: center;
        align-items: center;
        overflow: hidden;
        background: dt('galleria.nav.button.background');
        color: dt('galleria.nav.button.color');
        width: dt('galleria.nav.button.size');
        height: dt('galleria.nav.button.size');
        transition:
            background dt('galleria.transition.duration'),
            color dt('galleria.transition.duration'),
            outline-color dt('galleria.transition.duration'),
            box-shadow dt('galleria.transition.duration');
        margin: calc(-1 * calc(dt('galleria.nav.button.size')) / 2) dt('galleria.nav.button.gutter') 0 dt('galleria.nav.button.gutter');
        padding: 0;
        user-select: none;
        border: 0 none;
        cursor: pointer;
        outline-color: transparent;
    }

    .ark-galleria-nav-button:not(.ark-disabled):hover {
        background: dt('galleria.nav.button.hover.background');
        color: dt('galleria.nav.button.hover.color');
    }

    .ark-galleria-nav-button:not(.ark-disabled):focus-visible {
        box-shadow: dt('galleria.nav.button.focus.ring.shadow');
        outline: dt('galleria.nav.button.focus.ring.width') dt('galleria.nav.button.focus.ring.style') dt('galleria.nav.button.focus.ring.color');
        outline-offset: dt('galleria.nav.button.focus.ring.offset');
    }

    .ark-galleria-next-icon,
    .ark-galleria-prev-icon {
        font-size: dt('galleria.nav.icon.size');
        width: dt('galleria.nav.icon.size');
        height: dt('galleria.nav.icon.size');
    }

    .ark-galleria-prev-button {
        border-radius: dt('galleria.nav.button.prev.border.radius');
        left: 0;
    }

    .ark-galleria-next-button {
        border-radius: dt('galleria.nav.button.next.border.radius');
        right: 0;
    }

    .ark-galleria-prev-button:dir(rtl) {
        left: auto;
        right: 0;
        transform: rotate(180deg);
    }

    .ark-galleria-next-button:dir(rtl) {
        right: auto;
        left: 0;
        transform: rotate(180deg);
    }

    .ark-galleria-item {
        display: flex;
        justify-content: center;
        align-items: center;
        height: 100%;
        width: 100%;
    }

    .ark-galleria-hover-navigators .ark-galleria-nav-button {
        pointer-events: none;
        opacity: 0;
        transition: opacity dt('galleria.transition.duration') ease-in-out;
    }

    .ark-galleria-hover-navigators .ark-galleria-items-container:hover .ark-galleria-nav-button {
        pointer-events: all;
        opacity: 1;
    }

    .ark-galleria-hover-navigators .ark-galleria-items-container:hover .ark-galleria-nav-button.ark-disabled {
        pointer-events: none;
    }

    .ark-galleria-caption {
        position: absolute;
        bottom: 0;
        left: 0;
        width: 100%;
        background: dt('galleria.caption.background');
        color: dt('galleria.caption.color');
        padding: dt('galleria.caption.padding');
    }

    .ark-galleria-thumbnails {
        display: flex;
        flex-direction: column;
        overflow: auto;
        flex-shrink: 0;
    }

    .ark-galleria-thumbnail-nav-button {
        align-self: center;
        flex: 0 0 auto;
        display: flex;
        justify-content: center;
        align-items: center;
        overflow: hidden;
        position: relative;
        margin: 0 dt('galleria.thumbnail.nav.button.gutter');
        padding: 0;
        border: none;
        user-select: none;
        cursor: pointer;
        background: transparent;
        color: dt('galleria.thumbnail.nav.button.color');
        width: dt('galleria.thumbnail.nav.button.size');
        height: dt('galleria.thumbnail.nav.button.size');
        transition:
            background dt('galleria.transition.duration'),
            color dt('galleria.transition.duration'),
            outline-color dt('galleria.transition.duration');
        outline-color: transparent;
        border-radius: dt('galleria.thumbnail.nav.button.border.radius');
    }

    .ark-galleria-thumbnail-nav-button:hover {
        background: dt('galleria.thumbnail.nav.button.hover.background');
        color: dt('galleria.thumbnail.nav.button.hover.color');
    }

    .ark-galleria-thumbnail-nav-button:focus-visible {
        box-shadow: dt('galleria.thumbnail.nav.button.focus.ring.shadow');
        outline: dt('galleria.thumbnail.nav.button.focus.ring.width') dt('galleria.thumbnail.nav.button.focus.ring.style') dt('galleria.thumbnail.nav.button.focus.ring.color');
        outline-offset: dt('galleria.thumbnail.nav.button.focus.ring.offset');
    }

    .ark-galleria-thumbnail-nav-button .ark-galleria-thumbnail-next-icon,
    .ark-galleria-thumbnail-nav-button .ark-galleria-thumbnail-prev-icon {
        font-size: dt('galleria.thumbnail.nav.button.icon.size');
        width: dt('galleria.thumbnail.nav.button.icon.size');
        height: dt('galleria.thumbnail.nav.button.icon.size');
    }

    .ark-galleria-thumbnails-content {
        display: flex;
        flex-direction: row;
        background: dt('galleria.thumbnails.content.background');
        padding: dt('galleria.thumbnails.content.padding');
    }

    .ark-galleria-thumbnails-viewport {
        overflow: hidden;
        width: 100%;
    }

    .ark-galleria:not(.ark-galleria-thumbnails-right):not(.ark-galleria-thumbnails-left) .ark-galleria-thumbnail-prev-button:dir(rtl),
    .ark-galleria:not(.ark-galleria-thumbnails-right):not(.ark-galleria-thumbnails-left) .ark-galleria-thumbnail-next-button:dir(rtl) {
        transform: rotate(180deg);
    }

    .ark-galleria-thumbnail-items {
        display: flex;
    }

    .ark-galleria-thumbnail-items:dir(rtl) {
        flex-direction: row-reverse;
    }

    .ark-galleria-thumbnail-item {
        overflow: auto;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        opacity: 0.5;
    }

    .ark-galleria-thumbnail {
        outline-color: transparent;
    }

    .ark-galleria-thumbnail-item:hover {
        opacity: 1;
        transition: opacity 0.3s;
    }

    .ark-galleria-thumbnail-item-current {
        opacity: 1;
    }

    .ark-galleria-thumbnails-left .ark-galleria-content,
    .ark-galleria-thumbnails-right .ark-galleria-content {
        flex-direction: row;
    }

    .ark-galleria-thumbnails-left .ark-galleria-items-container,
    .ark-galleria-thumbnails-right .ark-galleria-items-container {
        flex-direction: row;
    }

    .ark-galleria-thumbnails-left .ark-galleria-items-container,
    .ark-galleria-thumbnails-top .ark-galleria-items-container {
        order: 2;
    }

    .ark-galleria-thumbnails-left .ark-galleria-thumbnails,
    .ark-galleria-thumbnails-top .ark-galleria-thumbnails {
        order: 1;
    }

    .ark-galleria-thumbnails-left .ark-galleria-thumbnails-content,
    .ark-galleria-thumbnails-right .ark-galleria-thumbnails-content {
        flex-direction: column;
        flex-grow: 1;
    }

    .ark-galleria-thumbnails-left .ark-galleria-thumbnail-items,
    .ark-galleria-thumbnails-right .ark-galleria-thumbnail-items {
        flex-direction: column;
        height: 100%;
    }

    .ark-galleria-indicator-list {
        display: flex;
        align-items: center;
        justify-content: center;
        padding: dt('galleria.indicator.list.padding');
        gap: dt('galleria.indicator.list.gap');
        margin: 0;
        list-style: none;
    }

    .ark-galleria-indicator-button {
        display: inline-flex;
        align-items: center;
        background: dt('galleria.indicator.button.background');
        width: dt('galleria.indicator.button.width');
        height: dt('galleria.indicator.button.height');
        transition:
            background dt('galleria.transition.duration'),
            color dt('galleria.transition.duration'),
            outline-color dt('galleria.transition.duration'),
            box-shadow dt('galleria.transition.duration');
        outline-color: transparent;
        border-radius: dt('galleria.indicator.button.border.radius');
        margin: 0;
        padding: 0;
        border: none;
        user-select: none;
        cursor: pointer;
    }

    .ark-galleria-indicator-button:hover {
        background: dt('galleria.indicator.button.hover.background');
    }

    .ark-galleria-indicator-button:focus-visible {
        box-shadow: dt('galleria.indicator.button.focus.ring.shadow');
        outline: dt('galleria.indicator.button.focus.ring.width') dt('galleria.indicator.button.focus.ring.style') dt('galleria.indicator.button.focus.ring.color');
        outline-offset: dt('galleria.indicator.button.focus.ring.offset');
    }

    .ark-galleria-indicator-active .ark-galleria-indicator-button {
        background: dt('galleria.indicator.button.active.background');
    }

    .ark-galleria-indicators-left .ark-galleria-items-container,
    .ark-galleria-indicators-right .ark-galleria-items-container {
        flex-direction: row;
        align-items: center;
    }

    .ark-galleria-indicators-left .ark-galleria-items,
    .ark-galleria-indicators-top .ark-galleria-items {
        order: 2;
    }

    .ark-galleria-indicators-left .ark-galleria-indicator-list,
    .ark-galleria-indicators-top .ark-galleria-indicator-list {
        order: 1;
    }

    .ark-galleria-indicators-left .ark-galleria-indicator-list,
    .ark-galleria-indicators-right .ark-galleria-indicator-list {
        flex-direction: column;
    }

    .ark-galleria-inset-indicators .ark-galleria-indicator-list {
        position: absolute;
        display: flex;
        z-index: 1;
        background: dt('galleria.inset.indicator.list.background');
    }

    .ark-galleria-inset-indicators .ark-galleria-indicator-button {
        background: dt('galleria.inset.indicator.button.background');
    }

    .ark-galleria-inset-indicators .ark-galleria-indicator-button:hover {
        background: dt('galleria.inset.indicator.button.hover.background');
    }

    .ark-galleria-inset-indicators .ark-galleria-indicator-active .ark-galleria-indicator-button {
        background: dt('galleria.inset.indicator.button.active.background');
    }

    .ark-galleria-inset-indicators.ark-galleria-indicators-top .ark-galleria-indicator-list {
        top: 0;
        left: 0;
        width: 100%;
        align-items: flex-start;
    }

    .ark-galleria-inset-indicators.ark-galleria-indicators-right .ark-galleria-indicator-list {
        right: 0;
        top: 0;
        height: 100%;
        align-items: flex-end;
    }

    .ark-galleria-inset-indicators.ark-galleria-indicators-bottom .ark-galleria-indicator-list {
        bottom: 0;
        left: 0;
        width: 100%;
        align-items: flex-end;
    }

    .ark-galleria-inset-indicators.ark-galleria-indicators-left .ark-galleria-indicator-list {
        left: 0;
        top: 0;
        height: 100%;
        align-items: flex-start;
    }

    .ark-galleria-mask {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .ark-galleria-close-button {
        position: absolute !important;
        top: 0;
        right: 0;
        display: flex;
        justify-content: center;
        align-items: center;
        overflow: hidden;
        margin: dt('galleria.close.button.gutter');
        background: dt('galleria.close.button.background');
        color: dt('galleria.close.button.color');
        width: dt('galleria.close.button.size');
        height: dt('galleria.close.button.size');
        padding: 0;
        border: none;
        user-select: none;
        cursor: pointer;
        border-radius: dt('galleria.close.button.border.radius');
        outline-color: transparent;
        transition:
            background dt('galleria.transition.duration'),
            color dt('galleria.transition.duration'),
            outline-color dt('galleria.transition.duration');
    }

    .ark-galleria-close-icon {
        font-size: dt('galleria.close.button.icon.size');
        width: dt('galleria.close.button.icon.size');
        height: dt('galleria.close.button.icon.size');
    }

    .ark-galleria-close-button:hover {
        background: dt('galleria.close.button.hover.background');
        color: dt('galleria.close.button.hover.color');
    }

    .ark-galleria-close-button:focus-visible {
        box-shadow: dt('galleria.close.button.focus.ring.shadow');
        outline: dt('galleria.close.button.focus.ring.width') dt('galleria.close.button.focus.ring.style') dt('galleria.close.button.focus.ring.color');
        outline-offset: dt('galleria.close.button.focus.ring.offset');
    }

    .ark-galleria-mask .ark-galleria-nav-button {
        position: fixed;
        top: 50%;
    }

       .ark-items-hidden .ark-galleria-thumbnail-item {
        visibility: hidden;
    }

    .ark-items-hidden .ark-galleria-thumbnail-item.ark-galleria-thumbnail-item-active {
        visibility: visible;
    }

    .ark-galleria-enter-active {
        animation: ark-animate-galleria-enter 300ms cubic-bezier(.19,1,.22,1);
    }

    .ark-galleria-leave-active {
        animation: ark-animate-galleria-leave 300ms cubic-bezier(.19,1,.22,1);
    }

    .ark-galleria-enter-active .ark-galleria-nav-button {
        opacity: 0;
    }

    @keyframes ark-animate-galleria-enter {
        from {
            opacity: 0;
            transform: scale(0.93);
        }
    }

    @keyframes ark-animate-galleria-leave {
        from {
            opacity: 1;
            transform: scale(1);
        }
        to {
            opacity: 0;
            transform: scale(0.93);
        }
    }
`;var $e={mask:`ark-galleria-mask ark-overlay-mask`,root:({instance:t})=>{let o=t.galleria.showThumbnails&&t.getPositionClass(`ark-galleria-thumbnails`,t.galleria.thumbnailsPosition),e=t.galleria.showIndicators&&t.getPositionClass(`ark-galleria-indicators`,t.galleria.indicatorsPosition);return[`ark-galleria ark-component`,{"ark-galleria-fullscreen":t.galleria.fullScreen,"ark-galleria-inset-indicators":t.galleria.showIndicatorsOnItem,"ark-galleria-hover-navigators":t.galleria.showItemNavigatorsOnHover&&!t.galleria.fullScreen},o,e]},closeButton:`ark-galleria-close-button`,closeIcon:`ark-galleria-close-icon`,header:`ark-galleria-header`,content:`ark-galleria-content`,footer:`ark-galleria-footer`,itemsContainer:`ark-galleria-items-container`,items:`ark-galleria-items`,prevButton:({instance:t})=>[`ark-galleria-prev-button ark-galleria-nav-button`,{"ark-disabled":t.isNavBackwardDisabled()}],prevIcon:`ark-galleria-prev-icon`,item:`ark-galleria-item`,nextButton:({instance:t})=>[`ark-galleria-next-button ark-galleria-nav-button`,{"ark-disabled":t.isNavForwardDisabled()}],nextIcon:`ark-galleria-next-icon`,caption:`ark-galleria-caption`,indicatorList:`ark-galleria-indicator-list`,indicator:({instance:t,index:o})=>[`ark-galleria-indicator`,{"ark-galleria-indicator-active":t.isIndicatorItemActive(o)}],indicatorButton:`ark-galleria-indicator-button`,thumbnails:`ark-galleria-thumbnails`,thumbnailContent:`ark-galleria-thumbnails-content`,thumbnailPrevButton:({instance:t})=>[`ark-galleria-thumbnail-prev-button ark-galleria-thumbnail-nav-button`,{"ark-disabled":t.isNavBackwardDisabled()}],thumbnailPrevIcon:`ark-galleria-thumbnail-prev-icon`,thumbnailsViewport:`ark-galleria-thumbnails-viewport`,thumbnailItems:`ark-galleria-thumbnail-items`,thumbnailItem:({instance:t,index:o,activeIndex:e})=>[`ark-galleria-thumbnail-item`,{"ark-galleria-thumbnail-item-current":e===o,"ark-galleria-thumbnail-item-active":t.isItemActive(o),"ark-galleria-thumbnail-item-start":t.firstItemAciveIndex()===o,"ark-galleria-thumbnail-item-end":t.lastItemActiveIndex()===o}],thumbnail:`ark-galleria-thumbnail`,thumbnailNextButton:({instance:t})=>[`ark-galleria-thumbnail-next-button  ark-galleria-thumbnail-nav-button`,{"ark-disabled":t.isNavForwardDisabled()}],thumbnailNextIcon:`ark-galleria-thumbnail-next-icon`};var C=(()=>{class t extends re{name=`galleria`;style=Qe;classes=$e;static ɵfac=(()=>{let e;return function(a){return(e||(e=ih(t)))(a||t)}})();static ɵprov=V({token:t,factory:t.ɵfac})}return t})();var je=[`header`];var qe=[`footer`];var Ke=[`indicator`];var Ze=[`caption`];var Ue=[`closeicon`];var We=[`previousthumbnailicon`];var Xe=[`nextthumbnailicon`];var Ye=[`itempreviousicon`];var Je=[`itemnexticon`];var et=[`item`];var tt=[`thumbnail`];var it=[`container`];function at(t,o){if(t&1){let e=tT();Es(0,`div`,6),Mm(`arkMotionOnBeforeEnter`,function(a){mf(e);let n=nT(3);return yf(n.onBeforeEnter(a))})(`arkMotionOnBeforeLeave`,function(){mf(e);let a=nT(3);return yf(a.onBeforeLeave())})(`arkMotionOnAfterLeave`,function(){mf(e);let a=nT(3);return yf(a.onAfterLeave())})(`maskHide`,function(){mf(e);let a=nT(3);return yf(a.onMaskHide())})(`activeItemChange`,function(a){mf(e);let n=nT(3);return yf(n.onActiveItemChange(a))}),Il()}if(t&2){let e=nT(3);Cm(`arkMotion`,e.visible)(`arkMotionAppear`,!0)(`arkMotionName`,`ark-galleria`)(`arkMotionOptions`,e.computedMotionOptions())(`value`,e.value)(`activeIndex`,e.activeIndex)(`numVisible`,e.numVisibleLimit||e.numVisible)(`ngStyle`,e.containerStyle)(`fullScreen`,e.fullScreen)(`pt`,e.pt())(`arkFocusTrapDisabled`,!e.fullScreen)(`unstyled`,e.unstyled())}}function nt(t,o){if(t&1){let e=tT();Es(0,`div`,4),Mm(`arkMotionOnAfterLeave`,function(){mf(e);let a=nT(2);return yf(a.onMaskAfterLeave())})(`click`,function(a){mf(e);let n=nT(2);return yf(n.onMaskHide(a))}),Gb(1,at,1,12,`div`,5),Il()}if(t&2){let e=nT(2);TT(e.maskClass),Cm(`arkBind`,e.ptm(`mask`))(`arkMotion`,e.maskVisible)(`arkMotionAppear`,!0)(`arkMotionEnterActiveClass`,e.fullScreen?`ark-overlay-mask-enter-active`:``)(`arkMotionLeaveActiveClass`,e.fullScreen?`ark-overlay-mask-leave-active`:``)(`arkMotionOptions`,e.computedMaskMotionOptions())(`ngClass`,e.cx(`mask`)),Im(`role`,e.fullScreen?`dialog`:`region`)(`aria-modal`,e.fullScreen?`true`:void 0),hC(),Wb(e.renderContent()?1:-1)}}function rt(t,o){if(t&1&&(Es(0,`div`,null,1),Gb(2,nt,2,12,`div`,3),Il()),t&2){let e=nT();hC(2),Wb(e.renderMask()?2:-1)}}function lt(t,o){if(t&1){let e=tT();Es(0,`div`,7),Mm(`activeItemChange`,function(a){mf(e);let n=nT();return yf(n.onActiveItemChange(a))}),Il()}if(t&2){let e=nT();Cm(`pt`,e.pt())(`unstyled`,e.unstyled())(`value`,e.value)(`activeIndex`,e.activeIndex)(`numVisible`,e.numVisibleLimit||e.numVisible)}}var ot=[`closeButton`];var st=()=>({});function ct(t,o){if(t&1&&(Nf(),wm(0,`svg`,10)),t&2){let e=nT(3);TT(e.cx(`closeIcon`)),Cm(`arkBind`,e.getPTOptions(`closeIcon`))}}function dt(t,o){}function ut(t,o){t&1&&dm(0,dt,0,0,`ng-template`)}function mt(t,o){if(t&1){let e=tT();Es(0,`button`,7),Mm(`click`,function(){mf(e);let a=nT(2);return yf(a.maskHide.emit())}),dm(1,ct,1,3,`svg`,8)(2,ut,1,0,null,9),Il()}if(t&2){let e=nT(2);TT(e.cx(`closeButton`)),Cm(`arkBind`,e.getPTOptions(`closeButton`)),Im(`aria-label`,e.closeAriaLabel()),hC(),Cm(`ngIf`,!e.galleria.closeIconTemplate&&!e.galleria._closeIconTemplate),hC(),Cm(`ngTemplateOutlet`,e.galleria.closeIconTemplate||e.galleria._closeIconTemplate)}}function ht(t,o){if(t&1&&wm(0,`div`,11),t&2){let e=nT(2);TT(e.cx(`header`)),Cm(`unstyled`,e.unstyled())(`templates`,e.galleria.templates)(`arkBind`,e.getPTOptions(`header`))}}function pt(t,o){if(t&1){let e=tT();Es(0,`div`,12),Mm(`onActiveIndexChange`,function(a){mf(e);let n=nT(2);return yf(n.onActiveIndexChange(a))})(`stopSlideShow`,function(){mf(e);let a=nT(2);return yf(a.stopSlideShow())}),Il()}if(t&2){let e=nT(2);Cm(`containerId`,e.id)(`value`,e.value)(`activeIndex`,e.activeIndex)(`templates`,e.galleria.templates)(`numVisible`,e.numVisible)(`responsiveOptions`,e.galleria.responsiveOptions)(`circular`,e.galleria.circular)(`isVertical`,e.isVertical())(`contentHeight`,e.galleria.verticalThumbnailViewPortHeight)(`showThumbnailNavigators`,e.galleria.showThumbnailNavigators)(`slideShowActive`,e.slideShowActive)(`pt`,e.pt())(`unstyled`,e.unstyled())}}function gt(t,o){if(t&1&&wm(0,`div`,13),t&2){let e=nT(2);TT(e.cx(`footer`)),Cm(`arkBind`,e.getPTOptions(`footer`))(`templates`,e.galleria.templates)(`unstyled`,e.unstyled())}}function vt(t,o){if(t&1){let e=tT();bl(0),dm(1,mt,3,6,`button`,1)(2,ht,1,5,`div`,2),Es(3,`div`,3)(4,`div`,4),Mm(`onActiveIndexChange`,function(a){mf(e);let n=nT();return yf(n.onActiveIndexChange(a))})(`startSlideShow`,function(){mf(e);let a=nT();return yf(a.startSlideShow())})(`stopSlideShow`,function(){mf(e);let a=nT();return yf(a.stopSlideShow())}),Il(),dm(5,pt,1,13,`div`,5),Il(),dm(6,gt,1,5,`div`,6),Tl()}if(t&2){let e=nT();hC(),Cm(`ngIf`,e.galleria.fullScreen),hC(),Cm(`ngIf`,e.galleria.templates&&(e.galleria.headerFacet||e.galleria.headerTemplate)),hC(),TT(e.cx(`content`)),Cm(`arkBind`,e.getPTOptions(`content`)),Im(`aria-live`,e.galleria.autoPlay?`polite`:`off`),hC(),TT(e.cx(`itemsContainer`)),Cm(`id`,e.id)(`value`,e.value)(`activeIndex`,e.activeIndex)(`circular`,e.galleria.circular)(`templates`,e.galleria.templates)(`showIndicators`,e.galleria.showIndicators)(`changeItemOnIndicatorHover`,e.galleria.changeItemOnIndicatorHover)(`indicatorFacet`,e.galleria.indicatorFacet)(`captionFacet`,e.galleria.captionFacet)(`showItemNavigators`,e.galleria.showItemNavigators)(`autoPlay`,e.galleria.autoPlay)(`slideShowActive`,e.slideShowActive)(`pt`,e.pt())(`unstyled`,e.unstyled()),hC(),Cm(`ngIf`,e.galleria.showThumbnails),hC(),Cm(`ngIf`,e.shouldRenderFooter())}}function ft(t,o){t&1&&_m(0)}function bt(t,o){if(t&1&&(bl(0),dm(1,ft,1,0,`ng-container`,1),Tl()),t&2){let e=nT();hC(),Cm(`ngTemplateOutlet`,e.contentTemplate)(`ngTemplateOutletContext`,e.context)}}var _t=t=>({index:t});function kt(t,o){if(t&1&&(Nf(),wm(0,`svg`,8)),t&2){let e=nT(2);TT(e.cx(`prevIcon`)),Cm(`arkBind`,e.ptm(`prevIcon`))}}function It(t,o){}function xt(t,o){t&1&&dm(0,It,0,0,`ng-template`)}function yt(t,o){if(t&1){let e=tT();Es(0,`button`,5),Mm(`click`,function(a){mf(e);let n=nT();return yf(n.navBackward(a))})(`focus`,function(){mf(e);let a=nT();return yf(a.onButtonFocus(`left`))})(`blur`,function(){mf(e);let a=nT();return yf(a.onButtonBlur(`left`))}),dm(1,kt,1,3,`svg`,6)(2,xt,1,0,null,7),Il()}if(t&2){let e=nT();TT(e.cx(`prevButton`)),Cm(`arkBind`,e.ptm(`prevButton`)),hC(),Cm(`ngIf`,!e.galleria.itemPreviousIconTemplate&&!e.galleria._itemPreviousIconTemplate),hC(),Cm(`ngTemplateOutlet`,e.galleria.itemPreviousIconTemplate||e.galleria._itemPreviousIconTemplate)}}function wt(t,o){if(t&1&&(Nf(),wm(0,`svg`,10)),t&2){let e=nT(2);TT(e.cx(`nextIcon`)),Cm(`arkBind`,e.ptm(`nextIcon`))}}function Tt(t,o){}function Ct(t,o){t&1&&dm(0,Tt,0,0,`ng-template`)}function St(t,o){if(t&1){let e=tT();Es(0,`button`,5),Mm(`click`,function(a){mf(e);let n=nT();return yf(n.navForward(a))})(`focus`,function(){mf(e);let a=nT();return yf(a.onButtonFocus(`right`))})(`blur`,function(){mf(e);let a=nT();return yf(a.onButtonBlur(`right`))}),dm(1,wt,1,3,`svg`,9)(2,Ct,1,0,null,7),Il()}if(t&2){let e=nT();TT(e.cx(`nextButton`)),Cm(`arkBind`,e.ptm(`nextButton`)),hC(),Cm(`ngIf`,!e.galleria.itemNextIconTemplate&&!e.galleria._itemNextIconTemplate),hC(),Cm(`ngTemplateOutlet`,e.galleria.itemNextIconTemplate||e.galleria._itemNextIconTemplate)}}function Vt(t,o){if(t&1&&wm(0,`div`,11),t&2){let e=nT();TT(e.cx(`caption`)),Cm(`arkBind`,e.ptm(`caption`))(`unstyled`,e.unstyled())(`item`,e.activeItem)(`templates`,e.templates)}}function Bt(t,o){if(t&1&&wm(0,`button`,16),t&2){let e=nT().index,i=nT(2);TT(i.cx(`indicatorButton`)),Cm(`arkBind`,i.ptm(`indicatorButton`,i.getIndicatorPTOptions(e)))}}function Mt(t,o){if(t&1&&(bl(0),wm(1,`div`,17),Tl()),t&2){let e=nT().index,i=nT(2);hC(),Cm(`index`,e)(`templates`,i.templates)(`arkBind`,i.ptm(`item`))(`unstyled`,i.unstyled())}}function At(t,o){if(t&1){let e=tT();Es(0,`li`,13),Mm(`click`,function(){let a=mf(e).index,n=nT(2);return yf(n.onIndicatorClick(a))})(`mouseenter`,function(){let a=mf(e).index,n=nT(2);return yf(n.onIndicatorMouseEnter(a))})(`keydown`,function(a){let n=mf(e).index,s=nT(2);return yf(s.onIndicatorKeyDown(a,n))}),dm(1,Bt,1,3,`button`,14)(2,Mt,2,4,`ng-container`,15),Il()}if(t&2){let e=o.index,i=nT(2);TT(i.cx(`indicator`,WT(10,_t,e))),Cm(`arkBind`,i.getIndicatorPTOptions(e))(`arkBind`,i.ptm(`indicator`,i.getIndicatorPTOptions(e))),Im(`aria-label`,i.ariaPageLabel(e+1))(`aria-selected`,i.activeIndex===e)(`aria-controls`,i.id+`_item_`+e)(`data-ark-active`,i.isIndicatorItemActive(e)),hC(),Cm(`ngIf`,!i.indicatorFacet&&!i.galleria.indicatorTemplate),hC(),Cm(`ngIf`,i.indicatorFacet||i.galleria.indicatorTemplate)}}function Ot(t,o){if(t&1&&(Es(0,`ul`,0),dm(1,At,3,12,`li`,12),Il()),t&2){let e=nT();TT(e.cx(`indicatorList`)),Cm(`arkBind`,e.ptm(`indicatorList`)),hC(),Cm(`ngForOf`,e.value)}}var Ft=[`itemsContainer`];var Nt=t=>({height:t});var Gt=(t,o)=>({index:t,activeIndex:o});function Pt(t,o){if(t&1&&(Nf(),wm(0,`svg`,11)),t&2){let e=nT(3);TT(e.cx(`thumbnailPrevIcon`)),Cm(`arkBind`,e.ptm(`thumbnailPrevIcon`))}}function Et(t,o){if(t&1&&(Nf(),wm(0,`svg`,12)),t&2){let e=nT(3);TT(e.cx(`thumbnailPrevIcon`)),Cm(`arkBind`,e.ptm(`thumbnailPrevIcon`))}}function Dt(t,o){if(t&1&&(bl(0),dm(1,Pt,1,3,`svg`,9)(2,Et,1,3,`svg`,10),Tl()),t&2){let e=nT(2);hC(),Cm(`ngIf`,!e.isVertical),hC(),Cm(`ngIf`,e.isVertical)}}function Lt(t,o){}function Ht(t,o){t&1&&dm(0,Lt,0,0,`ng-template`)}function Rt(t,o){if(t&1){let e=tT();Es(0,`button`,6),Mm(`click`,function(a){mf(e);let n=nT();return yf(n.navBackward(a))}),dm(1,Dt,3,2,`ng-container`,7)(2,Ht,1,0,null,8),Il()}if(t&2){let e=nT();TT(e.cx(`thumbnailPrevButton`)),Cm(`arkBind`,e.ptm(`thumbnailPrevButton`)),Im(`aria-label`,e.ariaPrevButtonLabel()),hC(),Cm(`ngIf`,!e.galleria.previousThumbnailIconTemplate&&!e.galleria._previousThumbnailIconTemplate),hC(),Cm(`ngTemplateOutlet`,e.galleria.previousThumbnailIconTemplate||e.galleria._previousThumbnailIconTemplate)}}function Qt(t,o){if(t&1){let e=tT();Es(0,`div`,13),Mm(`keydown`,function(a){let n=mf(e).index,s=nT();return yf(s.onThumbnailKeydown(a,n))}),Es(1,`div`,14),Mm(`click`,function(){let a=mf(e).index,n=nT();return yf(n.onItemClick(a))})(`touchend`,function(){let a=mf(e).index,n=nT();return yf(n.onItemClick(a))})(`keydown.enter`,function(){let a=mf(e).index,n=nT();return yf(n.onItemClick(a))}),wm(2,`div`,15),Il()()}if(t&2){let e=o.$implicit,i=o.index,a=nT();TT(a.cx(`thumbnailItem`,qT(16,Gt,i,a.activeIndex))),Cm(`arkBind`,a.ptm(`thumbnailItem`)),Im(`aria-selected`,a.activeIndex===i)(`aria-controls`,a.containerId+`_item_`+i)(`data-ark-active`,a.activeIndex===i),hC(),TT(a.cx(`thumbnail`)),Cm(`arkBind`,a.ptm(`thumbnail`)),Im(`tabindex`,a.activeIndex===i?0:-1)(`aria-current`,a.activeIndex===i?`page`:void 0)(`aria-label`,a.ariaPageLabel(i+1)),hC(),Cm(`arkBind`,a.ptm(`thumbnailItem`))(`item`,e)(`templates`,a.templates)(`unstyled`,a.unstyled())}}function zt(t,o){if(t&1&&(Nf(),wm(0,`svg`,18)),t&2){let e=nT(3);TT(e.cx(`thumbnailNextIcon`)),Cm(`arkBind`,e.ptm(`thumbnailNextIcon`))}}function $t(t,o){if(t&1&&(Nf(),wm(0,`svg`,19)),t&2){let e=nT(3);TT(e.cx(`thumbnailNextIcon`)),Cm(`arkBind`,e.ptm(`thumbnailNextIcon`))}}function jt(t,o){if(t&1&&(bl(0),dm(1,zt,1,3,`svg`,16)(2,$t,1,3,`svg`,17),Tl()),t&2){let e=nT(2);hC(),Cm(`ngIf`,!e.isVertical),hC(),Cm(`ngIf`,e.isVertical)}}function qt(t,o){}function Kt(t,o){t&1&&dm(0,qt,0,0,`ng-template`)}function Zt(t,o){if(t&1){let e=tT();Es(0,`button`,6),Mm(`click`,function(a){mf(e);let n=nT();return yf(n.navForward(a))}),dm(1,jt,3,2,`ng-container`,7)(2,Kt,1,0,null,8),Il()}if(t&2){let e=nT();TT(e.cx(`thumbnailNextButton`)),Cm(`arkBind`,e.ptm(`thumbnailNextButton`)),Im(`aria-label`,e.ariaNextButtonLabel()),hC(),Cm(`ngIf`,!e.galleria.nextThumbnailIconTemplate&&!e.galleria._nextThumbnailIconTemplate),hC(),Cm(`ngTemplateOutlet`,e.galleria.nextThumbnailIconTemplate||e.galleria._nextThumbnailIconTemplate)}}var K=new T(`GALLERIA_INSTANCE`);var Z=(()=>{class t extends ce$1{element;componentName=`Galleria`;bindDirectiveInstance=I(Te,{self:!0});$pcGalleria=I(K,{optional:!0,skipSelf:!0})??void 0;onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptm(`host`))}get activeIndex(){return this._activeIndex}set activeIndex(e){this._activeIndex=e}fullScreen=!1;id;value;numVisible=3;responsiveOptions;showItemNavigators=!1;showThumbnailNavigators=!0;showItemNavigatorsOnHover=!1;changeItemOnIndicatorHover=!1;circular=!1;autoPlay=!1;shouldStopAutoplayByClick=!0;transitionInterval=4e3;showThumbnails=!0;thumbnailsPosition=`bottom`;verticalThumbnailViewPortHeight=`300px`;showIndicators=!1;showIndicatorsOnItem=!1;indicatorsPosition=`bottom`;baseZIndex=0;maskClass;containerClass;containerStyle;showTransitionOptions=`150ms cubic-bezier(0, 0, 0.2, 1)`;hideTransitionOptions=`150ms cubic-bezier(0, 0, 0.2, 1)`;motionOptions=PV(void 0);computedMotionOptions=f_(()=>r(r({},this.ptm(`motion`)),this.motionOptions()));maskMotionOptions=PV(void 0);computedMaskMotionOptions=f_(()=>r(r({},this.ptm(`maskMotion`)),this.maskMotionOptions()));get visible(){return this._visible}set visible(e){this._visible=e,this._visible&&!this.maskVisible?(this.maskVisible=!0,this.renderMask.set(!0),this.renderContent.set(!0)):!this._visible&&this.maskVisible&&(this.maskVisible=!1)}renderMask=$i(!1);renderContent=$i(!1);activeIndexChange=new pt$1;visibleChange=new pt$1;container;_visible=!1;_activeIndex=0;headerTemplate;headerFacet;footerTemplate;footerFacet;indicatorTemplate;indicatorFacet;captionTemplate;captionFacet;_closeIconTemplate;closeIconTemplate;_previousThumbnailIconTemplate;previousThumbnailIconTemplate;_nextThumbnailIconTemplate;nextThumbnailIconTemplate;_itemPreviousIconTemplate;itemPreviousIconTemplate;_itemNextIconTemplate;itemNextIconTemplate;_itemTemplate;itemTemplate;_thumbnailTemplate;thumbnailTemplate;maskVisible=!1;numVisibleLimit=0;_componentStyle=I(C);mask;templates;constructor(e){super(),this.element=e}onAfterContentInit(){this.templates?.forEach(e=>{switch(e.getType()){case`header`:this.headerFacet=e.template;break;case`footer`:this.footerFacet=e.template;break;case`indicator`:this.indicatorFacet=e.template;break;case`closeicon`:this.closeIconTemplate=e.template;break;case`itemnexticon`:this.itemNextIconTemplate=e.template;break;case`itempreviousicon`:this.itemPreviousIconTemplate=e.template;break;case`previousthumbnailicon`:this.previousThumbnailIconTemplate=e.template;break;case`nextthumbnailicon`:this.nextThumbnailIconTemplate=e.template;break;case`caption`:this.captionFacet=e.template;break;case`item`:this.itemTemplate=e.template;break;case`thumbnail`:this.thumbnailTemplate=e.template}})}onChanges(e){e.value&&e.value.currentValue?.length<this.numVisible?this.numVisibleLimit=e.value.currentValue.length:this.numVisibleLimit=0}onMaskHide(e){(!e||e.target===e.currentTarget)&&(this.visible=!1,this.visibleChange.emit(!1))}onActiveItemChange(e){this.activeIndex!==e&&(this.activeIndex=e,this.activeIndexChange.emit(e))}onBeforeEnter(e){this.mask=e.element?.parentElement,this.enableModality(),setTimeout(()=>{let i=Qt$1(this.container?.nativeElement,`[data-arkc-section="closebutton"]`);i&&$e$1(i)},25)}onBeforeLeave(){this.mask&&(this.maskVisible=!1)}onAfterLeave(){this.disableModality(),this.renderContent.set(!1)}onMaskAfterLeave(){this.renderContent()||this.renderMask.set(!1)}enableModality(){T$1(),this.cd.markForCheck(),this.mask&&br.set(`modal`,this.mask,this.baseZIndex||this.config.zIndex.modal)}disableModality(){L(),this.cd.markForCheck(),this.mask&&br.clear(this.mask)}onDestroy(){this.fullScreen&&et$1(this.document.body,`ark-overflow-hidden`),this.mask&&this.disableModality()}static ɵfac=function(i){return new(i||t)(H(Tt$1))};static ɵcmp=zw({type:t,selectors:[[`ark-galleria`]],contentQueries:function(i,a,n){if(i&1&&Am(n,je,4)(n,qe,4)(n,Ke,4)(n,Ze,4)(n,Ue,4)(n,We,4)(n,Xe,4)(n,Ye,4)(n,Je,4)(n,et,4)(n,tt,4)(n,Qf,4),i&2){let s;aT(s=cT())&&(a.headerTemplate=s.first),aT(s=cT())&&(a.footerTemplate=s.first),aT(s=cT())&&(a.indicatorTemplate=s.first),aT(s=cT())&&(a.captionTemplate=s.first),aT(s=cT())&&(a._closeIconTemplate=s.first),aT(s=cT())&&(a._previousThumbnailIconTemplate=s.first),aT(s=cT())&&(a._nextThumbnailIconTemplate=s.first),aT(s=cT())&&(a._itemPreviousIconTemplate=s.first),aT(s=cT())&&(a._itemNextIconTemplate=s.first),aT(s=cT())&&(a._itemTemplate=s.first),aT(s=cT())&&(a._thumbnailTemplate=s.first),aT(s=cT())&&(a.templates=s)}},viewQuery:function(i,a){if(i&1&&xm(it,5),i&2){let n;aT(n=cT())&&(a.container=n.first)}},inputs:{activeIndex:`activeIndex`,fullScreen:[2,`fullScreen`,`fullScreen`,F_],id:`id`,value:`value`,numVisible:[2,`numVisible`,`numVisible`,L_],responsiveOptions:`responsiveOptions`,showItemNavigators:[2,`showItemNavigators`,`showItemNavigators`,F_],showThumbnailNavigators:[2,`showThumbnailNavigators`,`showThumbnailNavigators`,F_],showItemNavigatorsOnHover:[2,`showItemNavigatorsOnHover`,`showItemNavigatorsOnHover`,F_],changeItemOnIndicatorHover:[2,`changeItemOnIndicatorHover`,`changeItemOnIndicatorHover`,F_],circular:[2,`circular`,`circular`,F_],autoPlay:[2,`autoPlay`,`autoPlay`,F_],shouldStopAutoplayByClick:[2,`shouldStopAutoplayByClick`,`shouldStopAutoplayByClick`,F_],transitionInterval:[2,`transitionInterval`,`transitionInterval`,L_],showThumbnails:[2,`showThumbnails`,`showThumbnails`,F_],thumbnailsPosition:`thumbnailsPosition`,verticalThumbnailViewPortHeight:`verticalThumbnailViewPortHeight`,showIndicators:[2,`showIndicators`,`showIndicators`,F_],showIndicatorsOnItem:[2,`showIndicatorsOnItem`,`showIndicatorsOnItem`,F_],indicatorsPosition:`indicatorsPosition`,baseZIndex:[2,`baseZIndex`,`baseZIndex`,L_],maskClass:`maskClass`,containerClass:`containerClass`,containerStyle:`containerStyle`,showTransitionOptions:`showTransitionOptions`,hideTransitionOptions:`hideTransitionOptions`,motionOptions:[1,`motionOptions`],maskMotionOptions:[1,`maskMotionOptions`],visible:`visible`},outputs:{activeIndexChange:`activeIndexChange`,visibleChange:`visibleChange`},standalone:!1,features:[GT([C,{provide:K,useExisting:t},{provide:te,useExisting:t}]),Xw([Te]),um],decls:3,vars:2,consts:[[`windowed`,``],[`container`,``],[4,`ngIf`,`ngIfElse`],[3,`arkBind`,`arkMotion`,`arkMotionAppear`,`arkMotionEnterActiveClass`,`arkMotionLeaveActiveClass`,`arkMotionOptions`,`ngClass`,`class`],[3,`arkMotionOnAfterLeave`,`click`,`arkBind`,`arkMotion`,`arkMotionAppear`,`arkMotionEnterActiveClass`,`arkMotionLeaveActiveClass`,`arkMotionOptions`,`ngClass`],[`arkGalleriaContent`,``,`arkFocusTrap`,``,3,`arkMotion`,`arkMotionAppear`,`arkMotionName`,`arkMotionOptions`,`value`,`activeIndex`,`numVisible`,`ngStyle`,`fullScreen`,`pt`,`arkFocusTrapDisabled`,`unstyled`],[`arkGalleriaContent`,``,`arkFocusTrap`,``,3,`arkMotionOnBeforeEnter`,`arkMotionOnBeforeLeave`,`arkMotionOnAfterLeave`,`maskHide`,`activeItemChange`,`arkMotion`,`arkMotionAppear`,`arkMotionName`,`arkMotionOptions`,`value`,`activeIndex`,`numVisible`,`ngStyle`,`fullScreen`,`pt`,`arkFocusTrapDisabled`,`unstyled`],[`arkGalleriaContent`,``,3,`activeItemChange`,`pt`,`unstyled`,`value`,`activeIndex`,`numVisible`]],template:function(i,a){if(i&1&&dm(0,rt,3,1,`div`,2)(1,lt,1,5,`ng-template`,null,0,c_),i&2){let n=lT(2);Cm(`ngIf`,a.fullScreen)(`ngIfElse`,n)}},dependencies:()=>[hS,yS,DS,y,Te,Qe$1,Ut],encapsulation:2})}return t})();var Ut=(()=>{class t extends ce$1{galleria;differs;hostName=`Galleria`;bindDirectiveInstance=I(Te,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.getPTOptions(`root`))}get activeIndex(){return this._activeIndex}set activeIndex(e){this._activeIndex=e}value=[];numVisible;fullScreen;maskHide=new pt$1;activeItemChange=new pt$1;closeButton;_componentStyle=I(C);$pcGalleria=I(K,{optional:!0,skipSelf:!0})??void 0;id;_activeIndex=0;slideShowActive=!0;interval;styleClass;differ;constructor(e,i){super(),this.galleria=e,this.differs=i,this.id=this.galleria.id||xu(`pn_id_`),this.differ=this.differs.find(this.galleria).create()}handleFullscreenChange(e){document?.fullscreenElement===this.el.nativeElement?.children[0]?this.fullScreen=!0:this.fullScreen=!1}onDoCheck(){if(oH(this.galleria.platformId)){let e=this.differ.diff(this.galleria);e&&e.forEachItem.length>0&&this.cd.markForCheck()}}shouldRenderFooter(){return this.galleria.footerFacet&&this.galleria.templates&&this.galleria.templates.toArray().length>0||this.galleria.footerTemplate}startSlideShow(){oH(this.galleria.platformId)&&(this.interval=setInterval(()=>{let e=this.galleria.circular&&this.value.length-1===this.activeIndex?0:this.activeIndex+1;this.onActiveIndexChange(e),this.activeIndex=e},this.galleria.transitionInterval),this.slideShowActive=!0)}stopSlideShow(){this.galleria.autoPlay&&!this.galleria.shouldStopAutoplayByClick||(this.interval&&clearInterval(this.interval),this.slideShowActive=!1)}getPositionClass(e,i){let n=[`top`,`left`,`bottom`,`right`].find(s=>s===i);return n?`${e}-${n}`:``}isVertical(){return this.galleria.thumbnailsPosition===`left`||this.galleria.thumbnailsPosition===`right`}onActiveIndexChange(e){this.activeIndex!==e&&(this.activeIndex=e,this.activeItemChange.emit(this.activeIndex))}closeAriaLabel(){return this.config.translation.aria?this.config.translation.aria.close:void 0}getPTOptions(e){return this.ptm(e,{context:{pt:this.pt(),unstyled:this.unstyled()}})}static ɵfac=function(i){return new(i||t)(H(Z),H(Ul))};static ɵcmp=zw({type:t,selectors:[[`div`,`arkGalleriaContent`,``]],viewQuery:function(i,a){if(i&1&&xm(ot,5),i&2){let n;aT(n=cT())&&(a.closeButton=n.first)}},hostVars:7,hostBindings:function(i,a){i&1&&Mm(`fullscreenchange`,function(s){return a.handleFullscreenChange(s)},fI),i&2&&(Im(`id`,a.id)(`role`,`region`),wT(a.galleria.fullScreen?zT(6,st):a.galleria.containerStyle),TT(a.cn(a.cx(`root`))))},inputs:{activeIndex:`activeIndex`,value:`value`,numVisible:[2,`numVisible`,`numVisible`,L_],fullScreen:[2,`fullScreen`,`fullScreen`,F_]},outputs:{maskHide:`maskHide`,activeItemChange:`activeItemChange`},standalone:!1,features:[GT([C]),Xw([Te]),um],decls:1,vars:1,consts:[[4,`ngIf`],[`type`,`button`,3,`arkBind`,`class`,`click`,4,`ngIf`],[`arkGalleriaItemSlot`,``,`type`,`header`,3,`unstyled`,`templates`,`arkBind`,`class`,4,`ngIf`],[3,`arkBind`],[`arkGalleriaItem`,``,3,`onActiveIndexChange`,`startSlideShow`,`stopSlideShow`,`id`,`value`,`activeIndex`,`circular`,`templates`,`showIndicators`,`changeItemOnIndicatorHover`,`indicatorFacet`,`captionFacet`,`showItemNavigators`,`autoPlay`,`slideShowActive`,`pt`,`unstyled`],[`arkGalleriaThumbnails`,``,3,`containerId`,`value`,`activeIndex`,`templates`,`numVisible`,`responsiveOptions`,`circular`,`isVertical`,`contentHeight`,`showThumbnailNavigators`,`slideShowActive`,`pt`,`unstyled`,`onActiveIndexChange`,`stopSlideShow`,4,`ngIf`],[`arkGalleriaItemSlot`,``,`type`,`footer`,3,`arkBind`,`class`,`templates`,`unstyled`,4,`ngIf`],[`type`,`button`,3,`click`,`arkBind`],[`data-ark-icon`,`times`,3,`arkBind`,`class`,4,`ngIf`],[4,`ngTemplateOutlet`],[`data-ark-icon`,`times`,3,`arkBind`],[`arkGalleriaItemSlot`,``,`type`,`header`,3,`unstyled`,`templates`,`arkBind`],[`arkGalleriaThumbnails`,``,3,`onActiveIndexChange`,`stopSlideShow`,`containerId`,`value`,`activeIndex`,`templates`,`numVisible`,`responsiveOptions`,`circular`,`isVertical`,`contentHeight`,`showThumbnailNavigators`,`slideShowActive`,`pt`,`unstyled`],[`arkGalleriaItemSlot`,``,`type`,`footer`,3,`arkBind`,`templates`,`unstyled`]],template:function(i,a){i&1&&dm(0,vt,7,24,`ng-container`,0),i&2&&Cm(`ngIf`,a.value&&a.value.length>0)},dependencies:()=>[yS,ES,B3,Te,ce,Wt,Xt],encapsulation:2})}return t})();var ce=(()=>{class t extends ce$1{hostName=`Galleria`;templates;index;get item(){return this._item}shouldRender(){return this.contentTemplate||this.galleria._itemTemplate||this.galleria.itemTemplate||this.galleria.captionTemplate||this.galleria.captionTemplate||this.galleria.captionFacet||this.galleria.thumbnailTemplate||this.galleria._thumbnailTemplate||this.galleria.footerTemplate}galleria=I(Z);$pcGalleria=I(K,{optional:!0,skipSelf:!0})??void 0;set item(e){this._item=e,this.templates&&this.templates?.toArray().length>0?this.templates.forEach(i=>{if(i.getType()===this.type)switch(this.type){case`item`:case`caption`:case`thumbnail`:this.context={$implicit:this.item},this.contentTemplate=i.template;break;case`footer`:this.context={$implicit:this.item},this.contentTemplate=i.template}}):this.getContentTemplate()}getTemplateFromQueryList(e){return this.galleria.templates?.find(i=>i.getType()===e)?.template}getContentTemplate(){switch(this.type){case`item`:this.context={$implicit:this.item},this.contentTemplate=this.galleria._itemTemplate||this.getTemplateFromQueryList(`item`);break;case`caption`:this.context={$implicit:this.item},this.contentTemplate=this.galleria.captionTemplate||this.getTemplateFromQueryList(`caption`);break;case`thumbnail`:this.context={$implicit:this.item},this.contentTemplate=this.galleria._thumbnailTemplate||this.getTemplateFromQueryList(`thumbnail`);break;case`indicator`:this.context={$implicit:this.index},this.contentTemplate=this.galleria.indicatorTemplate||this.getTemplateFromQueryList(`indicator`);break;case`footer`:this.context={$implicit:this.item},this.contentTemplate=this.galleria.footerTemplate||this.getTemplateFromQueryList(`footer`);break;default:this.context={$implicit:this.item},this.contentTemplate=this.galleria._itemTemplate||this.getTemplateFromQueryList(`item`)}}type;contentTemplate;context;_item;onAfterContentInit(){this.templates&&this.templates.toArray().length>0?this.templates?.forEach(e=>{if(e.getType()===this.type)switch(this.type){case`item`:case`caption`:case`thumbnail`:this.context={$implicit:this.item},this.contentTemplate=e.template;break;case`indicator`:this.context={$implicit:this.index},this.contentTemplate=e.template;break;case`footer`:this.context={$implicit:this.item},this.contentTemplate=e.template;break;default:this.context={$implicit:this.item},this.contentTemplate=e.template}}):this.getContentTemplate()}static ɵfac=(()=>{let e;return function(a){return(e||(e=ih(t)))(a||t)}})();static ɵcmp=zw({type:t,selectors:[[`div`,`arkGalleriaItemSlot`,``]],inputs:{templates:`templates`,index:[2,`index`,`index`,L_],item:`item`,type:`type`},standalone:!1,features:[um],decls:1,vars:1,consts:[[4,`ngIf`],[4,`ngTemplateOutlet`,`ngTemplateOutletContext`]],template:function(i,a){i&1&&dm(0,bt,2,2,`ng-container`,0),i&2&&Cm(`ngIf`,a.shouldRender())},dependencies:[yS,ES],encapsulation:2})}return t})();var Wt=(()=>{class t extends ce$1{galleria;hostName=`Galleria`;bindDirectiveInstance=I(Te,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptm(`itemsContainer`))}id;circular=!1;value;showItemNavigators=!1;showIndicators=!0;slideShowActive=!0;changeItemOnIndicatorHover=!0;autoPlay=!1;templates;indicatorFacet;captionFacet;startSlideShow=new pt$1;stopSlideShow=new pt$1;onActiveIndexChange=new pt$1;_componentStyle=I(C);get activeIndex(){return this._activeIndex}set activeIndex(e){this._activeIndex=e}get activeItem(){return this.value&&this.value[this._activeIndex]}_activeIndex=0;leftButtonFocused=!1;rightButtonFocused=!1;constructor(e){super(),this.galleria=e}getIndicatorPTOptions(e){return this.ptm(`indicator`,{context:{highlighted:this.activeIndex===e}})}onChanges({autoPlay:e}){e?.currentValue&&this.startSlideShow.emit(),e&&e.currentValue===!1&&this.stopTheSlideShow()}next(){let e=this.activeIndex+1,i=this.circular&&this.value.length-1===this.activeIndex?0:e;this.onActiveIndexChange.emit(i)}prev(){let e=this.activeIndex!==0?this.activeIndex-1:0,i=this.circular&&this.activeIndex===0?this.value.length-1:e;this.onActiveIndexChange.emit(i)}onButtonFocus(e){e===`left`?this.leftButtonFocused=!0:this.rightButtonFocused=!0}onButtonBlur(e){e===`left`?this.leftButtonFocused=!1:this.rightButtonFocused=!1}stopTheSlideShow(){this.slideShowActive&&this.stopSlideShow&&this.stopSlideShow.emit()}navForward(e){this.stopTheSlideShow(),this.next(),e&&e.cancelable&&(e.stopPropagation(),e.preventDefault())}navBackward(e){this.stopTheSlideShow(),this.prev(),e&&e.cancelable&&(e.stopPropagation(),e.preventDefault())}onIndicatorClick(e){this.stopTheSlideShow(),this.onActiveIndexChange.emit(e)}onIndicatorMouseEnter(e){this.changeItemOnIndicatorHover&&(this.stopTheSlideShow(),this.onActiveIndexChange.emit(e))}onIndicatorKeyDown(e,i){switch(e.code){case`Enter`:case`Space`:this.stopTheSlideShow(),this.onActiveIndexChange.emit(i),e.preventDefault();break;case`ArrowDown`:case`ArrowUp`:e.preventDefault()}}isNavForwardDisabled(){return!this.circular&&this.activeIndex===this.value.length-1}isNavBackwardDisabled(){return!this.circular&&this.activeIndex===0}isIndicatorItemActive(e){return this.activeIndex===e}ariaSlideLabel(){return this.galleria.config.translation.aria?this.galleria.config.translation.aria.slide:void 0}ariaSlideNumber(e){return this.galleria.config.translation.aria?this.galleria.config.translation.aria.slideNumber?.replace(/{slideNumber}/g,e):void 0}ariaPageLabel(e){return this.galleria.config.translation.aria?this.galleria.config.translation.aria.pageLabel?.replace(/{page}/g,e):void 0}static ɵfac=function(i){return new(i||t)(H(Z))};static ɵcmp=zw({type:t,selectors:[[`div`,`arkGalleriaItem`,``]],inputs:{id:`id`,circular:[2,`circular`,`circular`,F_],value:`value`,showItemNavigators:[2,`showItemNavigators`,`showItemNavigators`,F_],showIndicators:[2,`showIndicators`,`showIndicators`,F_],slideShowActive:[2,`slideShowActive`,`slideShowActive`,F_],changeItemOnIndicatorHover:[2,`changeItemOnIndicatorHover`,`changeItemOnIndicatorHover`,F_],autoPlay:[2,`autoPlay`,`autoPlay`,F_],templates:`templates`,indicatorFacet:`indicatorFacet`,captionFacet:`captionFacet`,activeIndex:`activeIndex`},outputs:{startSlideShow:`startSlideShow`,stopSlideShow:`stopSlideShow`,onActiveIndexChange:`onActiveIndexChange`},standalone:!1,features:[GT([C]),Xw([Te]),um],decls:6,vars:16,consts:[[3,`arkBind`],[`type`,`button`,`role`,`navigation`,`data-arkc-group-section`,`itemnavigator`,3,`arkBind`,`class`,`click`,`focus`,`blur`,4,`ngIf`],[`arkGalleriaItemSlot`,``,`role`,`group`,3,`arkBind`,`unstyled`,`item`,`templates`,`id`],[`arkGalleriaItemSlot`,``,`type`,`caption`,3,`arkBind`,`unstyled`,`class`,`item`,`templates`,4,`ngIf`],[3,`arkBind`,`class`,4,`ngIf`],[`type`,`button`,`role`,`navigation`,`data-arkc-group-section`,`itemnavigator`,3,`click`,`focus`,`blur`,`arkBind`],[`data-ark-icon`,`chevron-left`,3,`arkBind`,`class`,4,`ngIf`],[4,`ngTemplateOutlet`],[`data-ark-icon`,`chevron-left`,3,`arkBind`],[`data-ark-icon`,`chevron-right`,3,`arkBind`,`class`,4,`ngIf`],[`data-ark-icon`,`chevron-right`,3,`arkBind`],[`arkGalleriaItemSlot`,``,`type`,`caption`,3,`arkBind`,`unstyled`,`item`,`templates`],[`tabindex`,`0`,3,`arkBind`,`class`,`click`,`mouseenter`,`keydown`,4,`ngFor`,`ngForOf`],[`tabindex`,`0`,3,`click`,`mouseenter`,`keydown`,`arkBind`],[`type`,`button`,`tabIndex`,`-1`,3,`arkBind`,`class`,4,`ngIf`],[4,`ngIf`],[`type`,`button`,`tabIndex`,`-1`,3,`arkBind`],[`arkGalleriaItemSlot`,``,`type`,`indicator`,3,`index`,`templates`,`arkBind`,`unstyled`]],template:function(i,a){i&1&&(Es(0,`div`,0),dm(1,yt,3,5,`button`,1),wm(2,`div`,2),dm(3,St,3,5,`button`,1)(4,Vt,1,6,`div`,3),Il(),dm(5,Ot,2,4,`ul`,4)),i&2&&(TT(a.cx(`items`)),Cm(`arkBind`,a.ptm(`items`)),hC(),Cm(`ngIf`,a.showItemNavigators),hC(),TT(a.cx(`item`)),Cm(`arkBind`,a.ptm(`item`))(`unstyled`,a.unstyled())(`item`,a.activeItem)(`templates`,a.templates)(`id`,a.id+`_item_`+a.activeIndex),Im(`aria-label`,a.ariaSlideNumber(a.activeIndex+1))(`aria-roledescription`,a.ariaSlideLabel()),hC(),Cm(`ngIf`,a.showItemNavigators),hC(),Cm(`ngIf`,a.captionFacet||a.galleria.captionTemplate),hC(),Cm(`ngIf`,a.showIndicators))},dependencies:[qy,yS,ES,i2,t2,Te,ce],encapsulation:2})}return t})();var Xt=(()=>{class t extends ce$1{galleria;hostName=`Galleria`;bindDirectiveInstance=I(Te,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptm(`thumbnails`))}containerId;value;isVertical=!1;slideShowActive=!1;circular=!1;responsiveOptions;contentHeight=`300px`;showThumbnailNavigators=!0;templates;onActiveIndexChange=new pt$1;stopSlideShow=new pt$1;itemsContainer;get numVisible(){return this._numVisible}set numVisible(e){this._numVisible=e,this._oldNumVisible=this.d_numVisible,this.d_numVisible=e}get activeIndex(){return this._activeIndex}set activeIndex(e){this._oldactiveIndex=this._activeIndex,this._activeIndex=e}index;startPos=null;thumbnailsStyle=null;sortedResponsiveOptions=null;totalShiftedItems=0;page=0;documentResizeListener;_numVisible=0;d_numVisible=0;_oldNumVisible=0;_activeIndex=0;_oldactiveIndex=0;_componentStyle=I(C);constructor(e){super(),this.galleria=e}onInit(){oH(this.platformId)&&(this.createStyle(),this.responsiveOptions&&this.bindDocumentListeners())}onAfterContentChecked(){let e=this.totalShiftedItems;(this._oldNumVisible!==this.d_numVisible||this._oldactiveIndex!==this._activeIndex)&&this.itemsContainer&&(this._activeIndex<=this.getMedianItemIndex()?e=0:this.value.length-this.d_numVisible+this.getMedianItemIndex()<this._activeIndex?e=this.d_numVisible-this.value.length:this.value.length-this.d_numVisible<this._activeIndex&&this.d_numVisible%2===0?e=this._activeIndex*-1+this.getMedianItemIndex()+1:e=this._activeIndex*-1+this.getMedianItemIndex(),e!==this.totalShiftedItems&&(this.totalShiftedItems=e),this.itemsContainer&&this.itemsContainer.nativeElement&&(this.itemsContainer.nativeElement.style.transform=this.isVertical?`translate3d(0, ${e*(100/this.d_numVisible)}%, 0)`:`translate3d(${e*(100/this.d_numVisible)}%, 0, 0)`),this._oldactiveIndex!==this._activeIndex&&(this.document.body.setAttribute(`data-ark-items-hidden`,`false`),!this.$unstyled()&&et$1(this.itemsContainer.nativeElement,`ark-items-hidden`),this.itemsContainer.nativeElement.style.transition=`transform 500ms ease 0s`),this._oldactiveIndex=this._activeIndex,this._oldNumVisible=this.d_numVisible)}onAfterViewInit(){oH(this.platformId)&&this.calculatePosition()}createStyle(){this.thumbnailsStyle||(this.thumbnailsStyle=this.document.createElement(`style`),Ue$1(this.thumbnailsStyle,`nonce`,this.galleria.config?.csp()?.nonce),this.document.body.appendChild(this.thumbnailsStyle));let e=`
            #${this.containerId} .ark-galleria-thumbnail-item {
                flex: 1 0 ${100/this.d_numVisible}%
            }
        `;if(this.responsiveOptions&&!this.$unstyled()){this.sortedResponsiveOptions=[...this.responsiveOptions],this.sortedResponsiveOptions.sort((i,a)=>{let n=i.breakpoint,s=a.breakpoint,B;return n==null&&s!=null?B=-1:n!=null&&s==null?B=1:n==null&&s==null?B=0:typeof n==`string`&&typeof s==`string`?B=n.localeCompare(s,void 0,{numeric:!0}):B=n<s?-1:n>s?1:0,-1*B});for(let i=0;i<this.sortedResponsiveOptions.length;i++){let a=this.sortedResponsiveOptions[i];e+=`
                    @media screen and (max-width: ${a.breakpoint}) {
                        #${this.containerId} .ark-galleria-thumbnail-item {
                            flex: 1 0 ${100/a.numVisible}%
                        }
                    }
                `}}this.thumbnailsStyle.innerHTML=e,Ue$1(this.thumbnailsStyle,`nonce`,this.galleria.config?.csp()?.nonce)}calculatePosition(){if(oH(this.platformId)&&this.itemsContainer&&this.sortedResponsiveOptions){let e=window.innerWidth,i={numVisible:this._numVisible};for(let a=0;a<this.sortedResponsiveOptions.length;a++){let n=this.sortedResponsiveOptions[a];parseInt(n.breakpoint,10)>=e&&(i=n)}this.d_numVisible!==i.numVisible&&(this.d_numVisible=i.numVisible,this.cd.markForCheck())}}getTabIndex(e){return this.isItemActive(e)?0:null}navForward(e){this.stopTheSlideShow();let i=this._activeIndex+1;i+this.totalShiftedItems>this.getMedianItemIndex()&&(-1*this.totalShiftedItems<this.getTotalPageNumber()-1||this.circular)&&this.step(-1);let a=this.circular&&this.value.length-1===this._activeIndex?0:i;this.onActiveIndexChange.emit(a),e.cancelable&&e.preventDefault()}navBackward(e){this.stopTheSlideShow();let i=this._activeIndex!==0?this._activeIndex-1:0,a=i+this.totalShiftedItems;this.d_numVisible-a-1>this.getMedianItemIndex()&&(-1*this.totalShiftedItems!==0||this.circular)&&this.step(1);let n=this.circular&&this._activeIndex===0?this.value.length-1:i;this.onActiveIndexChange.emit(n),e.cancelable&&e.preventDefault()}onItemClick(e){this.stopTheSlideShow();let i=e;if(i!==this._activeIndex){let a=i+this.totalShiftedItems,n=0;i<this._activeIndex?(n=this.d_numVisible-a-1-this.getMedianItemIndex(),n>0&&-1*this.totalShiftedItems!==0&&this.step(n)):(n=this.getMedianItemIndex()-a,n<0&&-1*this.totalShiftedItems<this.getTotalPageNumber()-1&&this.step(n)),this.activeIndex=i,this.onActiveIndexChange.emit(this.activeIndex)}}onThumbnailKeydown(e,i){switch((e.code===`Enter`||e.code===`Space`)&&(this.onItemClick(i),e.preventDefault()),e.code){case`ArrowRight`:this.onRightKey();break;case`ArrowLeft`:this.onLeftKey();break;case`Home`:this.onHomeKey(),e.preventDefault();break;case`End`:this.onEndKey(),e.preventDefault();break;case`ArrowUp`:case`ArrowDown`:e.preventDefault();break;case`Tab`:this.onTabKey()}}onRightKey(){let e=Rt$1(this.itemsContainer?.nativeElement,`[data-arkc-section="thumbnailitem"]`),i=this.findFocusedIndicatorIndex();this.changedFocusedIndicator(i,i+1===e.length?e.length-1:i+1)}onLeftKey(){let e=this.findFocusedIndicatorIndex();this.changedFocusedIndicator(e,e-1<=0?0:e-1)}onHomeKey(){let e=this.findFocusedIndicatorIndex();this.changedFocusedIndicator(e,0)}onEndKey(){let e=Rt$1(this.itemsContainer?.nativeElement,`[data-arkc-section="thumbnailitem"]`),i=this.findFocusedIndicatorIndex();this.changedFocusedIndicator(i,e.length-1)}onTabKey(){let e=[...Rt$1(this.itemsContainer?.nativeElement,`[data-arkc-section="thumbnailitem"]`)],i=e.findIndex(s=>Nt$1(s,`data-ark-active`)===!0),a=Qt$1(this.itemsContainer?.nativeElement,`[tabindex="0"]`),n=e.findIndex(s=>s===a?.parentElement);e[n].children[0].tabIndex=`-1`,e[i].children[0].tabIndex=`0`}findFocusedIndicatorIndex(){let e=[...Rt$1(this.itemsContainer?.nativeElement,`[data-arkc-section="thumbnailitem"]`)],i=Qt$1(this.itemsContainer?.nativeElement,`[data-arkc-section="thumbnailitem"] > [tabindex="0"]`);return e.findIndex(a=>a===i?.parentElement)}changedFocusedIndicator(e,i){let a=Rt$1(this.itemsContainer?.nativeElement,`[data-arkc-section="thumbnailitem"]`);a[e].children[0].tabIndex=`-1`,a[i].children[0].tabIndex=`0`,a[i].children[0].focus()}step(e){let i=this.totalShiftedItems+e;e<0&&-1*i+this.d_numVisible>this.value.length-1?i=this.d_numVisible-this.value.length:e>0&&i>0&&(i=0),this.circular&&(e<0&&this.value.length-1===this._activeIndex?i=0:e>0&&this._activeIndex===0&&(i=this.d_numVisible-this.value.length)),this.itemsContainer&&(this.document.body.setAttribute(`data-ark-items-hidden`,`false`),!this.$unstyled()&&et$1(this.itemsContainer.nativeElement,`ark-items-hidden`),this.itemsContainer.nativeElement.style.transform=this.isVertical?`translate3d(0, ${i*(100/this.d_numVisible)}%, 0)`:`translate3d(${i*(100/this.d_numVisible)}%, 0, 0)`,this.itemsContainer.nativeElement.style.transition=`transform 500ms ease 0s`),this.totalShiftedItems=i}stopTheSlideShow(){this.slideShowActive&&this.stopSlideShow&&this.stopSlideShow.emit()}changePageOnTouch(e,i){i<0?this.navForward(e):this.navBackward(e)}getTotalPageNumber(){return this.value.length>this.d_numVisible?this.value.length-this.d_numVisible+1:0}getMedianItemIndex(){let e=Math.floor(this.d_numVisible/2);return this.d_numVisible%2?e:e-1}onTransitionEnd(){this.itemsContainer&&this.itemsContainer.nativeElement&&(this.document.body.setAttribute(`data-ark-items-hidden`,`true`),!this.$unstyled()&&tt$1(this.itemsContainer.nativeElement,`ark-items-hidden`),this.itemsContainer.nativeElement.style.transition=``)}onTouchEnd(e){let i=e.changedTouches[0];this.isVertical?this.changePageOnTouch(e,i.pageY-this.startPos.y):this.changePageOnTouch(e,i.pageX-this.startPos.x)}onTouchMove(e){e.cancelable&&e.preventDefault()}onTouchStart(e){let i=e.changedTouches[0];this.startPos={x:i.pageX,y:i.pageY}}isNavBackwardDisabled(){return!this.circular&&this._activeIndex===0||this.value.length<=this.d_numVisible}isNavForwardDisabled(){return!this.circular&&this._activeIndex===this.value.length-1||this.value.length<=this.d_numVisible}firstItemAciveIndex(){return this.totalShiftedItems*-1}lastItemActiveIndex(){return this.firstItemAciveIndex()+this.d_numVisible-1}isItemActive(e){return this.firstItemAciveIndex()<=e&&this.lastItemActiveIndex()>=e}bindDocumentListeners(){if(oH(this.platformId)){let e=this.document.defaultView||`window`;this.documentResizeListener=this.renderer.listen(e,`resize`,()=>{this.calculatePosition()})}}unbindDocumentListeners(){this.documentResizeListener&&(this.documentResizeListener(),this.documentResizeListener=null)}onDestroy(){this.responsiveOptions&&this.unbindDocumentListeners(),this.thumbnailsStyle&&this.thumbnailsStyle.parentNode?.removeChild(this.thumbnailsStyle)}ariaPrevButtonLabel(){return this.galleria.config.translation.aria?this.galleria.config.translation.aria.prevPageLabel:void 0}ariaNextButtonLabel(){return this.galleria.config.translation.aria?this.galleria.config.translation.aria.nextPageLabel:void 0}ariaPageLabel(e){return this.galleria.config.translation.aria?this.galleria.config.translation.aria.pageLabel?.replace(/{page}/g,e):void 0}static ɵfac=function(i){return new(i||t)(H(Z))};static ɵcmp=zw({type:t,selectors:[[`div`,`arkGalleriaThumbnails`,``]],viewQuery:function(i,a){if(i&1&&xm(Ft,5),i&2){let n;aT(n=cT())&&(a.itemsContainer=n.first)}},hostVars:2,hostBindings:function(i,a){i&2&&TT(a.cx(`thumbnails`))},inputs:{containerId:`containerId`,value:`value`,isVertical:[2,`isVertical`,`isVertical`,F_],slideShowActive:[2,`slideShowActive`,`slideShowActive`,F_],circular:[2,`circular`,`circular`,F_],responsiveOptions:`responsiveOptions`,contentHeight:`contentHeight`,showThumbnailNavigators:`showThumbnailNavigators`,templates:`templates`,numVisible:`numVisible`,activeIndex:`activeIndex`},outputs:{onActiveIndexChange:`onActiveIndexChange`,stopSlideShow:`stopSlideShow`},standalone:!1,features:[GT([C]),Xw([Te]),um],decls:7,vars:15,consts:[[`itemsContainer`,``],[3,`arkBind`],[`type`,`button`,`arkRipple`,``,`data-arkc-group-section`,`thumbnailnavigator`,3,`arkBind`,`class`,`click`,4,`ngIf`],[3,`arkBind`,`ngStyle`],[`role`,`tablist`,3,`transitionend`,`touchstart`,`touchmove`,`arkBind`],[3,`arkBind`,`class`,`keydown`,4,`ngFor`,`ngForOf`],[`type`,`button`,`arkRipple`,``,`data-arkc-group-section`,`thumbnailnavigator`,3,`click`,`arkBind`],[4,`ngIf`],[4,`ngTemplateOutlet`],[`data-ark-icon`,`chevron-left`,3,`arkBind`,`class`,4,`ngIf`],[`data-ark-icon`,`chevron-up`,3,`arkBind`,`class`,4,`ngIf`],[`data-ark-icon`,`chevron-left`,3,`arkBind`],[`data-ark-icon`,`chevron-up`,3,`arkBind`],[3,`keydown`,`arkBind`],[3,`click`,`touchend`,`keydown.enter`,`arkBind`],[`arkGalleriaItemSlot`,``,`type`,`thumbnail`,3,`arkBind`,`item`,`templates`,`unstyled`],[`data-ark-icon`,`chevron-right`,3,`arkBind`,`class`,4,`ngIf`],[`data-ark-icon`,`chevron-down`,3,`arkBind`,`class`,4,`ngIf`],[`data-ark-icon`,`chevron-right`,3,`arkBind`],[`data-ark-icon`,`chevron-down`,3,`arkBind`]],template:function(i,a){i&1&&(Es(0,`div`,1),dm(1,Rt,3,6,`button`,2),Es(2,`div`,3)(3,`div`,4,0),Mm(`transitionend`,function(){return a.onTransitionEnd()})(`touchstart`,function(s){return a.onTouchStart(s)})(`touchmove`,function(s){return a.onTouchMove(s)}),dm(5,Qt,3,19,`div`,5),Il()(),dm(6,Zt,3,6,`button`,2),Il()),i&2&&(TT(a.cx(`thumbnailContent`)),Cm(`arkBind`,a.ptm(`thumbnailContent`)),hC(),Cm(`ngIf`,a.showThumbnailNavigators),hC(),TT(a.cx(`thumbnailsViewport`)),Cm(`arkBind`,a.ptm(`thumbnailsViewport`))(`ngStyle`,WT(13,Nt,a.isVertical?a.contentHeight:``)),hC(),TT(a.cx(`thumbnailItems`)),Cm(`arkBind`,a.ptm(`thumbnailItems`)),hC(2),Cm(`ngForOf`,a.value),hC(),Cm(`ngIf`,a.showThumbnailNavigators))},dependencies:[qy,yS,ES,DS,Oe,i2,s2,We$1,t2,Te,ce],encapsulation:2})}return t})();var Qi=(()=>{class t{static ɵfac=function(i){return new(i||t)};static ɵmod=ml({type:t});static ɵinj=Ei({imports:[AS,Zf,ve,vt$1,AS,Zf]})}return t})();export{Z as n,Qi as t};