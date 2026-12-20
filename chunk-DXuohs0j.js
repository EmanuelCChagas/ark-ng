import{$i as Ph,Aa as Zy,Ai as I,Ba as bm,Bo as xm,Ca as Xw,Ci as F_,Cn as I0,Co as tT,Di as Gv,Ea as Ym,Fn as S0,Fo as wm,Fr as ce,Gr as Zf,Ha as cT,Ho as ye,Hr as Qf,Ir as te,Is as ge,Ji as Om,Jo as zw,Ki as Mn,Ko as zT,Lo as xS,Lr as ve,Ls as he,Ma as _l,Ms as br,Na as aI,Oo as vf,Pa as aT,Pr as Te,Qa as hC,Si as FT,Sr as se,Tn as Ie,Ua as c_,Uo as yf,Vi as L_,Vo as yS,Vs as m,Wo as yl,Xi as P,Ya as fm,Yo as $e,Zo as A,Zr as re,Zs as xu,_ as Ht$1,_o as qT,aa as Sm,ai as Af,bi as Es,ca as Tl,co as lT,di as Ca,dt as pt$1,ec as r,eo as ht$1,es as E,fi as Cl,fo as nT,ho as oT,ia as Sl,ji as IS,jo as wT,ka as Zv,ko as vy,li as Be,lo as lm,ma as Uf,mo as oH,ni as $i,oa as T,oi as B,pi as Cm,qi as Nm,ro as iT,sa as TT,tc as s,ua as Tt$1,ut as dt$1,vi as ES,wi as GT,ws as Ve,x as ys,xi as FD,xo as sh,xr as Oe,y as ps,yi as Ei,yr as Ce,ys as Qt$1}from"./main-YKVHQFDT.js";var it=`
    .ark-menubar {
        display: flex;
        align-items: center;
        background: dt('menubar.background');
        border: 1px solid dt('menubar.border.color');
        border-radius: dt('menubar.border.radius');
        color: dt('menubar.color');
        padding: dt('menubar.padding');
        gap: dt('menubar.gap');
    }

    .ark-menubar-start,
    .ark-megamenu-end {
        display: flex;
        align-items: center;
    }

    .ark-menubar-root-list,
    .ark-menubar-submenu {
        display: flex;
        margin: 0;
        padding: 0;
        list-style: none;
        outline: 0 none;
    }

    .ark-menubar-root-list {
        align-items: center;
        flex-wrap: wrap;
        gap: dt('menubar.gap');
    }

    .ark-menubar-root-list > .ark-menubar-item > .ark-menubar-item-content {
        border-radius: dt('menubar.base.item.border.radius');
    }

    .ark-menubar-root-list > .ark-menubar-item > .ark-menubar-item-content > .ark-menubar-item-link {
        padding: dt('menubar.base.item.padding');
    }

    .ark-menubar-item-content {
        transition:
            background dt('menubar.transition.duration'),
            color dt('menubar.transition.duration');
        border-radius: dt('menubar.item.border.radius');
        color: dt('menubar.item.color');
    }

    .ark-menubar-item-link {
        cursor: pointer;
        display: flex;
        align-items: center;
        text-decoration: none;
        overflow: hidden;
        position: relative;
        color: inherit;
        padding: dt('menubar.item.padding');
        gap: dt('menubar.item.gap');
        user-select: none;
        outline: 0 none;
    }

    .ark-menubar-item-label {
        line-height: 1;
    }

    .ark-menubar-item-icon {
        color: dt('menubar.item.icon.color');
    }

    .ark-menubar-submenu-icon {
        color: dt('menubar.submenu.icon.color');
        margin-left: auto;
        font-size: dt('menubar.submenu.icon.size');
        width: dt('menubar.submenu.icon.size');
        height: dt('menubar.submenu.icon.size');
    }

    .ark-menubar-submenu .ark-menubar-submenu-icon:dir(rtl) {
        margin-left: 0;
        margin-right: auto;
    }

    .ark-menubar-item.ark-focus > .ark-menubar-item-content {
        color: dt('menubar.item.focus.color');
        background: dt('menubar.item.focus.background');
    }

    .ark-menubar-item.ark-focus > .ark-menubar-item-content .ark-menubar-item-icon {
        color: dt('menubar.item.icon.focus.color');
    }

    .ark-menubar-item.ark-focus > .ark-menubar-item-content .ark-menubar-submenu-icon {
        color: dt('menubar.submenu.icon.focus.color');
    }

    .ark-menubar-item:not(.ark-disabled) > .ark-menubar-item-content:hover {
        color: dt('menubar.item.focus.color');
        background: dt('menubar.item.focus.background');
    }

    .ark-menubar-item:not(.ark-disabled) > .ark-menubar-item-content:hover .ark-menubar-item-icon {
        color: dt('menubar.item.icon.focus.color');
    }

    .ark-menubar-item:not(.ark-disabled) > .ark-menubar-item-content:hover .ark-menubar-submenu-icon {
        color: dt('menubar.submenu.icon.focus.color');
    }

    .ark-menubar-item-active > .ark-menubar-item-content {
        color: dt('menubar.item.active.color');
        background: dt('menubar.item.active.background');
    }

    .ark-menubar-item-active > .ark-menubar-item-content .ark-menubar-item-icon {
        color: dt('menubar.item.icon.active.color');
    }

    .ark-menubar-item-active > .ark-menubar-item-content .ark-menubar-submenu-icon {
        color: dt('menubar.submenu.icon.active.color');
    }

    .ark-menubar-submenu {
        display: none;
        position: absolute;
        min-width: 12.5rem;
        z-index: 1;
        background: dt('menubar.submenu.background');
        border: 1px solid dt('menubar.submenu.border.color');
        border-radius: dt('menubar.submenu.border.radius');
        box-shadow: dt('menubar.submenu.shadow');
        color: dt('menubar.submenu.color');
        flex-direction: column;
        padding: dt('menubar.submenu.padding');
        gap: dt('menubar.submenu.gap');
    }

    .ark-menubar-submenu .ark-menubar-separator {
        border-block-start: 1px solid dt('menubar.separator.border.color');
    }

    .ark-menubar-submenu .ark-menubar-item {
        position: relative;
    }

    .ark-menubar-submenu > .ark-menubar-item-active > .ark-menubar-submenu {
        display: block;
        left: 100%;
        top: 0;
    }

    .ark-menubar-end {
        margin-left: auto;
        align-self: center;
    }

    .ark-menubar-end:dir(rtl) {
        margin-left: 0;
        margin-right: auto;
    }

    .ark-menubar-button {
        display: none;
        justify-content: center;
        align-items: center;
        cursor: pointer;
        width: dt('menubar.mobile.button.size');
        height: dt('menubar.mobile.button.size');
        position: relative;
        color: dt('menubar.mobile.button.color');
        border: 0 none;
        background: transparent;
        border-radius: dt('menubar.mobile.button.border.radius');
        transition:
            background dt('menubar.transition.duration'),
            color dt('menubar.transition.duration'),
            outline-color dt('menubar.transition.duration');
        outline-color: transparent;
    }

    .ark-menubar-button:hover {
        color: dt('menubar.mobile.button.hover.color');
        background: dt('menubar.mobile.button.hover.background');
    }

    .ark-menubar-button:focus-visible {
        box-shadow: dt('menubar.mobile.button.focus.ring.shadow');
        outline: dt('menubar.mobile.button.focus.ring.width') dt('menubar.mobile.button.focus.ring.style') dt('menubar.mobile.button.focus.ring.color');
        outline-offset: dt('menubar.mobile.button.focus.ring.offset');
    }

    .ark-menubar-mobile {
        position: relative;
    }

    .ark-menubar-mobile .ark-menubar-button {
        display: flex;
    }

    .ark-menubar-mobile .ark-menubar-root-list {
        position: absolute;
        display: none;
        width: 100%;
        flex-direction: column;
        top: 100%;
        left: 0;
        z-index: 1;
        padding: dt('menubar.submenu.padding');
        background: dt('menubar.submenu.background');
        border: 1px solid dt('menubar.submenu.border.color');
        box-shadow: dt('menubar.submenu.shadow');
        border-radius: dt('menubar.submenu.border.radius');
        gap: dt('menubar.submenu.gap');
    }

    .ark-menubar-mobile .ark-menubar-root-list:dir(rtl) {
        left: auto;
        right: 0;
    }

    .ark-menubar-mobile .ark-menubar-root-list > .ark-menubar-item > .ark-menubar-item-content > .ark-menubar-item-link {
        padding: dt('menubar.item.padding');
    }

    .ark-menubar-mobile-active .ark-menubar-root-list {
        display: flex;
    }

    .ark-menubar-mobile .ark-menubar-root-list .ark-menubar-item {
        width: 100%;
        position: static;
    }

    .ark-menubar-mobile .ark-menubar-root-list .ark-menubar-separator {
        border-block-start: 1px solid dt('menubar.separator.border.color');
    }

    .ark-menubar-mobile .ark-menubar-root-list > .ark-menubar-item > .ark-menubar-item-content .ark-menubar-submenu-icon {
        margin-left: auto;
        transition: transform 0.2s;
    }

    .ark-menubar-mobile .ark-menubar-root-list > .ark-menubar-item > .ark-menubar-item-content .ark-menubar-submenu-icon:dir(rtl),
    .ark-menubar-mobile .ark-menubar-submenu-icon:dir(rtl) {
        margin-left: 0;
        margin-right: auto;
    }

    .ark-menubar-mobile .ark-menubar-root-list > .ark-menubar-item-active > .ark-menubar-item-content .ark-menubar-submenu-icon {
        transform: rotate(-180deg);
    }

    .ark-menubar-mobile .ark-menubar-submenu .ark-menubar-submenu-icon {
        transition: transform 0.2s;
        transform: rotate(90deg);
    }

    .ark-menubar-mobile .ark-menubar-item-active > .ark-menubar-item-content .ark-menubar-submenu-icon {
        transform: rotate(-90deg);
    }

    .ark-menubar-mobile .ark-menubar-submenu {
        width: 100%;
        position: static;
        box-shadow: none;
        border: 0 none;
        padding-inline-start: dt('menubar.submenu.mobile.indent');
        padding-inline-end: 0;
    }
`;var st={submenu:({instance:r,processedItem:m})=>({display:r.isItemActive(m)?`flex`:`none`})};var mt={root:({instance:r})=>[`ark-menubar ark-component`,{"ark-menubar-mobile":r.queryMatches(),"ark-menubar-mobile-active":r.mobileActive}],start:`ark-menubar-start`,button:`ark-menubar-button`,rootList:`ark-menubar-root-list`,item:({instance:r,processedItem:m})=>[`ark-menubar-item`,{"ark-menubar-item-active":r.isItemActive(m),"ark-focus":r.isItemFocused(m),"ark-disabled":r.isItemDisabled(m)}],itemContent:`ark-menubar-item-content`,itemLink:`ark-menubar-item-link`,itemIcon:`ark-menubar-item-icon`,itemLabel:`ark-menubar-item-label`,submenuIcon:`ark-menubar-submenu-icon`,submenu:`ark-menubar-submenu`,separator:`ark-menubar-separator`,end:`ark-menubar-end`};var W=(()=>{class r extends re{name=`menubar`;style=it;classes=mt;inlineStyles=st;static ɵfac=(()=>{let e;return function(n){return(e||(e=sh(r)))(n||r)}})();static ɵprov=B({token:r,factory:r.ɵfac})}return r})();var at=(r,m)=>({instance:r,processedItem:m});var ut=()=>({exact:!1});var lt=(r,m)=>({$implicit:r,root:m});function ct(r,m){if(r&1&&bm(0,`li`,6),r&2){let e=nT().$implicit,t=nT();wT(t.getItemProp(e,`style`)),TT(t.cn(t.cx(`separator`),e?.styleClass)),wm(`arkBind`,t.ptm(`separator`)),Cm(`id`,t.getItemId(e))}}function dt(r,m){if(r&1&&bm(0,`span`,17),r&2){let e=nT(4),t=e.$implicit,n=e.index,i=nT();TT(i.cn(i.cx(`itemIcon`),i.getItemProp(t,`icon`),i.getItemProp(t,`iconClass`))),wm(`ngStyle`,i.getItemProp(t,`iconStyle`))(`arkBind`,i.getPTOptions(t,n,`itemIcon`)),Cm(`tabindex`,-1)}}function pt(r,m){if(r&1&&(Es(0,`span`,18),FT(1),Cl()),r&2){let e=nT(4),t=e.$implicit,n=e.index,i=nT();TT(i.cn(i.cx(`itemLabel`),i.getItemProp(t,`labelClass`))),wm(`ngStyle`,i.getItemProp(t,`labelStyle`))(`id`,i.getItemLabelId(t))(`arkBind`,i.getPTOptions(t,n,`itemLabel`)),hC(),Sl(` `,i.getItemLabel(t),` `)}}function bt(r,m){if(r&1&&bm(0,`span`,19),r&2){let e=nT(4),t=e.$implicit,n=e.index,i=nT();TT(i.cn(i.cx(`itemLabel`),i.getItemProp(t,`labelClass`))),wm(`ngStyle`,i.getItemProp(t,`labelStyle`))(`innerHTML`,i.getItemLabel(t),aI)(`id`,i.getItemLabelId(t))(`arkBind`,i.getPTOptions(t,n,`itemLabel`))}}function _t(r,m){if(r&1&&bm(0,`ark-badge`,20),r&2){let e=nT(4),t=e.$implicit,n=e.index,i=nT();TT(i.getItemProp(t,`badgeStyleClass`)),wm(`value`,i.getItemProp(t,`badge`))(`pt`,i.getPTOptions(t,n,`pcBadge`))(`unstyled`,i.unstyled())}}function It(r,m){if(r&1&&(Af(),bm(0,`svg`,24)),r&2){let e=nT(6),t=e.$implicit,n=e.index,i=nT();TT(i.cx(`submenuIcon`)),wm(`arkBind`,i.getPTOptions(t,n,`submenuIcon`))}}function ft(r,m){if(r&1&&(Af(),bm(0,`svg`,25)),r&2){let e=nT(6),t=e.$implicit,n=e.index,i=nT();TT(i.cx(`submenuIcon`)),wm(`arkBind`,i.getPTOptions(t,n,`submenuIcon`))}}function gt(r,m){if(r&1&&(Tl(0),fm(1,It,1,3,`svg`,22)(2,ft,1,3,`svg`,23),_l()),r&2){let e=nT(6);hC(),wm(`ngIf`,e.root),hC(),wm(`ngIf`,!e.root)}}function ht(r,m){}function kt(r,m){r&1&&fm(0,ht,0,0,`ng-template`)}function xt(r,m){if(r&1&&(Tl(0),fm(1,gt,3,2,`ng-container`,9)(2,kt,1,0,null,21),_l()),r&2){let e=nT(5);hC(),wm(`ngIf`,!e.submenuiconTemplate),hC(),wm(`ngTemplateOutlet`,e.submenuiconTemplate)}}function yt(r,m){if(r&1&&(Es(0,`a`,13),fm(1,dt,1,5,`span`,14)(2,pt,2,6,`span`,15)(3,bt,1,6,`ng-template`,null,1,c_)(5,_t,1,5,`ark-badge`,16)(6,xt,3,2,`ng-container`,9),Cl()),r&2){let e=lT(4),t=nT(3),n=t.$implicit,i=t.index,a=nT();TT(a.cn(a.cx(`itemLink`),a.getItemProp(n,`linkClass`))),wm(`ngStyle`,a.getItemProp(n,`linkStyle`))(`arkBind`,a.getPTOptions(n,i,`itemLink`)),Cm(`href`,a.getItemProp(n,`url`),Ph)(`data-automationid`,a.getItemProp(n,`automationId`))(`title`,a.getItemProp(n,`title`))(`target`,a.getItemProp(n,`target`))(`tabindex`,-1),hC(),wm(`ngIf`,a.getItemProp(n,`icon`)),hC(),wm(`ngIf`,a.getItemProp(n,`escape`))(`ngIfElse`,e),hC(3),wm(`ngIf`,a.getItemProp(n,`badge`)),hC(),wm(`ngIf`,a.isItemGroup(n))}}function vt(r,m){if(r&1&&bm(0,`span`,17),r&2){let e=nT(4),t=e.$implicit,n=e.index,i=nT();TT(i.cn(i.cx(`itemIcon`),i.getItemProp(t,`icon`),i.getItemProp(t,`iconClass`))),wm(`ngStyle`,i.getItemProp(t,`iconStyle`))(`arkBind`,i.getPTOptions(t,n,`itemIcon`)),Cm(`tabindex`,-1)}}function Tt(r,m){if(r&1&&(Es(0,`span`,17),FT(1),Cl()),r&2){let e=nT(4),t=e.$implicit,n=e.index,i=nT();TT(i.cn(i.cx(`itemLabel`),i.getItemProp(t,`labelClass`))),wm(`ngStyle`,i.getItemProp(t,`labelStyle`))(`arkBind`,i.getPTOptions(t,n,`itemLabel`)),hC(),Ym(i.getItemLabel(t))}}function Mt(r,m){if(r&1&&bm(0,`span`,28),r&2){let e=nT(4),t=e.$implicit,n=e.index,i=nT();TT(i.cn(i.cx(`itemLabel`),i.getItemProp(t,`labelClass`))),wm(`ngStyle`,i.getItemProp(t,`labelStyle`))(`innerHTML`,i.getItemLabel(t),aI)(`arkBind`,i.getPTOptions(t,n,`itemLabel`))}}function Ct(r,m){if(r&1&&bm(0,`ark-badge`,20),r&2){let e=nT(4),t=e.$implicit,n=e.index,i=nT();TT(i.getItemProp(t,`badgeStyleClass`)),wm(`value`,i.getItemProp(t,`badge`))(`pt`,i.getPTOptions(t,n,`pcBadge`))(`unstyled`,i.unstyled())}}function St(r,m){if(r&1&&(Af(),bm(0,`svg`,24)),r&2){let e=nT(6),t=e.$implicit,n=e.index,i=nT();TT(i.cx(`submenuIcon`)),wm(`arkBind`,i.getPTOptions(t,n,`submenuIcon`))}}function Pt(r,m){if(r&1&&(Af(),bm(0,`svg`,25)),r&2){let e=nT(6),t=e.$implicit,n=e.index,i=nT();TT(i.cx(`submenuIcon`)),wm(`arkBind`,i.getPTOptions(t,n,`submenuIcon`))}}function Lt(r,m){if(r&1&&(Tl(0),fm(1,St,1,3,`svg`,22)(2,Pt,1,3,`svg`,23),_l()),r&2){let e=nT(6);hC(),wm(`ngIf`,e.root),hC(),wm(`ngIf`,!e.root)}}function wt(r,m){}function Et(r,m){r&1&&fm(0,wt,0,0,`ng-template`)}function Bt(r,m){if(r&1&&(Tl(0),fm(1,Lt,3,2,`ng-container`,9)(2,Et,1,0,null,21),_l()),r&2){let e=nT(5);hC(),wm(`ngIf`,!e.submenuiconTemplate),hC(),wm(`ngTemplateOutlet`,e.submenuiconTemplate)}}function Ft(r,m){if(r&1&&(Es(0,`a`,26),fm(1,vt,1,5,`span`,14)(2,Tt,2,5,`span`,27)(3,Mt,1,5,`ng-template`,null,2,c_)(5,Ct,1,5,`ark-badge`,16)(6,Bt,3,2,`ng-container`,9),Cl()),r&2){let e=lT(4),t=nT(3),n=t.$implicit,i=t.index,a=nT();TT(a.cn(a.cx(`itemLink`),a.getItemProp(n,`linkClass`))),wm(`routerLink`,a.getItemProp(n,`routerLink`))(`queryParams`,a.getItemProp(n,`queryParams`))(`routerLinkActive`,`ark-menubar-item-link-active`)(`routerLinkActiveOptions`,a.getItemProp(n,`routerLinkActiveOptions`)||zT(23,ut))(`target`,a.getItemProp(n,`target`))(`ngStyle`,a.getItemProp(n,`linkStyle`))(`fragment`,a.getItemProp(n,`fragment`))(`queryParamsHandling`,a.getItemProp(n,`queryParamsHandling`))(`preserveFragment`,a.getItemProp(n,`preserveFragment`))(`skipLocationChange`,a.getItemProp(n,`skipLocationChange`))(`replaceUrl`,a.getItemProp(n,`replaceUrl`))(`state`,a.getItemProp(n,`state`))(`arkBind`,a.getPTOptions(n,i,`itemLink`)),Cm(`data-automationid`,a.getItemProp(n,`automationId`))(`title`,a.getItemProp(n,`title`))(`tabindex`,-1),hC(),wm(`ngIf`,a.getItemProp(n,`icon`)),hC(),wm(`ngIf`,a.getItemProp(n,`escape`))(`ngIfElse`,e),hC(3),wm(`ngIf`,a.getItemProp(n,`badge`)),hC(),wm(`ngIf`,a.isItemGroup(n))}}function Dt(r,m){if(r&1&&(Tl(0),fm(1,yt,7,14,`a`,11)(2,Ft,7,24,`a`,12),_l()),r&2){let e=nT(2).$implicit,t=nT();hC(),wm(`ngIf`,!t.getItemProp(e,`routerLink`)),hC(),wm(`ngIf`,t.getItemProp(e,`routerLink`))}}function At(r,m){}function Kt(r,m){r&1&&fm(0,At,0,0,`ng-template`)}function Vt(r,m){if(r&1&&(Tl(0),fm(1,Kt,1,0,null,29),_l()),r&2){let e=nT(2).$implicit,t=nT();hC(),wm(`ngTemplateOutlet`,t.itemTemplate)(`ngTemplateOutletContext`,qT(2,lt,e.item,t.root))}}function Ot(r,m){if(r&1){let e=tT();Es(0,`ul`,30),Nm(`itemClick`,function(n){yf(e);let i=nT(3);return vf(i.itemClick.emit(n))})(`itemMouseEnter`,function(n){yf(e);let i=nT(3);return vf(i.onItemMouseEnter(n))}),Cl()}if(r&2){let e=nT(2).$implicit,t=nT();wm(`itemTemplate`,t.itemTemplate)(`items`,e.items)(`mobileActive`,t.mobileActive)(`autoDisplay`,t.autoDisplay)(`menuId`,t.menuId)(`activeItemPath`,t.activeItemPath)(`focusedItemId`,t.focusedItemId)(`level`,t.level+1)(`inlineStyles`,t.sx(`submenu`,!0,qT(13,at,t,e)))(`pt`,t.pt())(`arkBind`,t.ptm(`submenu`))(`unstyled`,t.unstyled()),Cm(`aria-labelledby`,t.getItemLabelId(e))}}function $t(r,m){if(r&1){let e=tT();Es(0,`li`,7,0)(2,`div`,8),Nm(`click`,function(n){yf(e);let i=nT().$implicit,a=nT();return vf(a.onItemClick(n,i))})(`mouseenter`,function(n){yf(e);let i=nT().$implicit,a=nT();return vf(a.onItemMouseEnter({$event:n,processedItem:i}))}),fm(3,Dt,3,2,`ng-container`,9)(4,Vt,2,5,`ng-container`,9),Cl(),fm(5,Ot,1,16,`ul`,10),Cl()}if(r&2){let e=nT(),t=e.$implicit,n=e.index,i=nT();wT(i.getItemProp(t,`style`)),TT(i.cn(i.cx(`item`,qT(23,at,i,t)),i.getItemProp(t,`styleClass`))),wm(`arkBind`,i.getPTOptions(t,n,`item`))(`tooltipOptions`,i.getItemProp(t,`tooltipOptions`))(`arkTooltipUnstyled`,i.unstyled()),Cm(`id`,i.getItemId(t))(`data-ark-highlight`,i.isItemActive(t))(`data-ark-focused`,i.isItemFocused(t))(`data-ark-disabled`,i.isItemDisabled(t))(`aria-label`,i.getItemLabel(t))(`aria-disabled`,i.isItemDisabled(t)||void 0)(`aria-haspopup`,i.isItemGroup(t)&&!i.getItemProp(t,`to`)?`menu`:void 0)(`aria-expanded`,i.isItemGroup(t)?i.isItemActive(t):void 0)(`aria-setsize`,i.getAriaSetSize())(`aria-posinset`,i.getAriaPosInset(n)),hC(2),TT(i.cx(`itemContent`)),wm(`arkBind`,i.getPTOptions(t,n,`itemContent`)),hC(),wm(`ngIf`,!i.itemTemplate),hC(),wm(`ngIf`,i.itemTemplate),hC(),wm(`ngIf`,i.isItemVisible(t)&&i.isItemGroup(t))}}function Rt(r,m){if(r&1&&fm(0,ct,1,6,`li`,4)(1,$t,6,26,`li`,5),r&2){let e=m.$implicit,t=nT();wm(`ngIf`,t.isItemVisible(e)&&t.getItemProp(e,`separator`)),hC(),wm(`ngIf`,t.isItemVisible(e)&&!t.getItemProp(e,`separator`))}}var Ht=[`start`];var Nt=[`end`];var zt=[`item`];var qt=[`menuicon`];var Zt=[`submenuicon`];var jt=[`menubutton`];var Gt=[`rootmenu`];var Ut=[`*`];function Qt(r,m){r&1&&Sm(0)}function Wt(r,m){if(r&1&&(Es(0,`div`,7),fm(1,Qt,1,0,`ng-container`,8),Cl()),r&2){let e=nT();TT(e.cx(`start`)),wm(`arkBind`,e.ptm(`start`)),hC(),wm(`ngTemplateOutlet`,e.startTemplate||e._startTemplate)}}function Jt(r,m){if(r&1&&(Af(),bm(0,`svg`,11)),r&2){let e=nT(2);wm(`arkBind`,e.ptm(`buttonIcon`))}}function Xt(r,m){}function Yt(r,m){r&1&&fm(0,Xt,0,0,`ng-template`)}function en(r,m){if(r&1){let e=tT();Es(0,`a`,9,2),Nm(`click`,function(n){yf(e);let i=nT();return vf(i.menuButtonClick(n))})(`keydown`,function(n){yf(e);let i=nT();return vf(i.menuButtonKeydown(n))}),fm(2,Jt,1,1,`svg`,10)(3,Yt,1,0,null,8),Cl()}if(r&2){let e=nT();TT(e.cx(`button`)),wm(`arkBind`,e.ptm(`button`)),Cm(`aria-haspopup`,!!(e.model.length&&e.model.length>0))(`aria-expanded`,e.mobileActive)(`aria-controls`,e.id)(`aria-label`,e.config.translation.aria.navigation),hC(2),wm(`ngIf`,!e.menuIconTemplate&&!e._menuIconTemplate),hC(),wm(`ngTemplateOutlet`,e.menuIconTemplate||e._menuIconTemplate)}}function tn(r,m){r&1&&Sm(0)}function nn(r,m){if(r&1&&(Es(0,`div`,7),fm(1,tn,1,0,`ng-container`,8),Cl()),r&2){let e=nT();TT(e.cx(`end`)),wm(`arkBind`,e.ptm(`end`)),hC(),wm(`ngTemplateOutlet`,e.endTemplate||e._endTemplate)}}function rn(r,m){if(r&1&&(Es(0,`div`),iT(1),Cl()),r&2){let e=nT();TT(e.cx(`end`))}}var rt=new T(`MENUBAR_INSTANCE`);var _e=(()=>{class r{autoHide;autoHideDelay;mouseLeaves=new ye;mouseLeft$=this.mouseLeaves.pipe(Zv(()=>Gv(this.autoHideDelay)),Ca(e=>this.autoHide&&e));static ɵfac=function(t){return new(t||r)};static ɵprov=B({token:r,factory:r.ɵfac})}return r})();var an=(()=>{class r extends ce{items;itemTemplate;root=!1;autoZIndex=!0;baseZIndex=0;mobileActive;autoDisplay;menuId;ariaLabel;ariaLabelledBy;level=0;focusedItemId;activeItemPath;inlineStyles;submenuiconTemplate;itemClick=new ht$1;itemMouseEnter=new ht$1;menuFocus=new ht$1;menuBlur=new ht$1;menuKeydown=new ht$1;mouseLeaveSubscriber;menubarService=I(_e);_componentStyle=I(W);hostName=`Menubar`;onInit(){this.mouseLeaveSubscriber=this.menubarService.mouseLeft$.subscribe(()=>{this.cd.markForCheck()})}onItemClick(e,t){this.getItemProp(t,`command`,{originalEvent:e,item:t.item}),this.itemClick.emit({originalEvent:e,processedItem:t,isFocus:!0})}getItemProp(e,t,n=null){return e&&e.item?E(e.item[t],n):void 0}getItemId(e){return e.item&&e.item?.id?e.item.id:`${this.menuId}_${e.key}`}getItemLabelId(e){return`${this.menuId}_${e.key}_label`}getItemLabel(e){return this.getItemProp(e,`label`)}isItemVisible(e){return this.getItemProp(e,`visible`)!==!1}isItemActive(e){return this.activeItemPath?this.activeItemPath.some(t=>t.key===e.key):!1}isItemDisabled(e){return this.getItemProp(e,`disabled`)}isItemFocused(e){return this.focusedItemId===this.getItemId(e)}isItemGroup(e){return m(e.items)}getAriaSetSize(){return this.items.filter(e=>this.isItemVisible(e)&&!this.getItemProp(e,`separator`)).length}getAriaPosInset(e){return e-this.items.slice(0,e).filter(t=>this.isItemVisible(t)&&this.getItemProp(t,`separator`)).length+1}onItemMouseEnter(e){if(this.autoDisplay){let{event:t,processedItem:n}=e;this.itemMouseEnter.emit({originalEvent:t,processedItem:n})}}getPTOptions(e,t,n){return this.ptm(n,{context:{item:e.item,index:t,active:this.isItemActive(e),focused:this.isItemFocused(e),disabled:this.isItemDisabled(e),level:this.level}})}onDestroy(){this.mouseLeaveSubscriber?.unsubscribe()}static ɵfac=(()=>{let e;return function(n){return(e||(e=sh(r)))(n||r)}})();static ɵcmp=zw({type:r,selectors:[[`ark-menubarSub`],[`ark-menubarsub`],[``,`arkMenubarSub`,``]],hostVars:7,hostBindings:function(t,n){t&2&&(Cm(`id`,n.root?n.menuId:null)(`aria-activedescendant`,n.focusedItemId)(`role`,`menubar`),wT(n.inlineStyles),TT(n.level===0?n.cx(`rootList`):n.cx(`submenu`)))},inputs:{items:`items`,itemTemplate:`itemTemplate`,root:[2,`root`,`root`,F_],autoZIndex:[2,`autoZIndex`,`autoZIndex`,F_],baseZIndex:[2,`baseZIndex`,`baseZIndex`,L_],mobileActive:[2,`mobileActive`,`mobileActive`,F_],autoDisplay:[2,`autoDisplay`,`autoDisplay`,F_],menuId:`menuId`,ariaLabel:`ariaLabel`,ariaLabelledBy:`ariaLabelledBy`,level:[2,`level`,`level`,L_],focusedItemId:`focusedItemId`,activeItemPath:`activeItemPath`,inlineStyles:`inlineStyles`,submenuiconTemplate:`submenuiconTemplate`},outputs:{itemClick:`itemClick`,itemMouseEnter:`itemMouseEnter`,menuFocus:`menuFocus`,menuBlur:`menuBlur`,menuKeydown:`menuKeydown`},features:[lm],decls:1,vars:1,consts:[[`listItem`,``],[`htmlLabel`,``],[`htmlRouteLabel`,``],[`ngFor`,``,3,`ngForOf`],[`role`,`separator`,3,`style`,`class`,`arkBind`,4,`ngIf`],[`role`,`menuitem`,`arkTooltip`,``,3,`style`,`class`,`arkBind`,`tooltipOptions`,`arkTooltipUnstyled`,4,`ngIf`],[`role`,`separator`,3,`arkBind`],[`role`,`menuitem`,`arkTooltip`,``,3,`arkBind`,`tooltipOptions`,`arkTooltipUnstyled`],[3,`click`,`mouseenter`,`arkBind`],[4,`ngIf`],[`arkMenubarSub`,``,3,`itemTemplate`,`items`,`mobileActive`,`autoDisplay`,`menuId`,`activeItemPath`,`focusedItemId`,`level`,`inlineStyles`,`pt`,`arkBind`,`unstyled`,`itemClick`,`itemMouseEnter`,4,`ngIf`],[`arkRipple`,``,3,`class`,`ngStyle`,`arkBind`,4,`ngIf`],[`arkRipple`,``,3,`routerLink`,`queryParams`,`routerLinkActive`,`routerLinkActiveOptions`,`target`,`class`,`ngStyle`,`fragment`,`queryParamsHandling`,`preserveFragment`,`skipLocationChange`,`replaceUrl`,`state`,`arkBind`,4,`ngIf`],[`arkRipple`,``,3,`ngStyle`,`arkBind`],[3,`class`,`ngStyle`,`arkBind`,4,`ngIf`],[3,`class`,`ngStyle`,`id`,`arkBind`,4,`ngIf`,`ngIfElse`],[3,`class`,`value`,`pt`,`unstyled`,4,`ngIf`],[3,`ngStyle`,`arkBind`],[3,`ngStyle`,`id`,`arkBind`],[3,`ngStyle`,`innerHTML`,`id`,`arkBind`],[3,`value`,`pt`,`unstyled`],[4,`ngTemplateOutlet`],[`data-ark-icon`,`angle-down`,3,`class`,`arkBind`,4,`ngIf`],[`data-ark-icon`,`angle-right`,3,`class`,`arkBind`,4,`ngIf`],[`data-ark-icon`,`angle-down`,3,`arkBind`],[`data-ark-icon`,`angle-right`,3,`arkBind`],[`arkRipple`,``,3,`routerLink`,`queryParams`,`routerLinkActive`,`routerLinkActiveOptions`,`target`,`ngStyle`,`fragment`,`queryParamsHandling`,`preserveFragment`,`skipLocationChange`,`replaceUrl`,`state`,`arkBind`],[3,`class`,`ngStyle`,`arkBind`,4,`ngIf`,`ngIfElse`],[3,`ngStyle`,`innerHTML`,`arkBind`],[4,`ngTemplateOutlet`,`ngTemplateOutletContext`],[`arkMenubarSub`,``,3,`itemClick`,`itemMouseEnter`,`itemTemplate`,`items`,`mobileActive`,`autoDisplay`,`menuId`,`activeItemPath`,`focusedItemId`,`level`,`inlineStyles`,`pt`,`arkBind`,`unstyled`]],template:function(t,n){t&1&&fm(0,Rt,2,2,`ng-template`,3),t&2&&wm(`ngForOf`,n.items)},dependencies:[r,xS,Zy,yS,IS,ES,ys,Ht$1,ps,Oe,dt$1,pt$1,Te,I0,S0,Ce,se,Zf,ve],encapsulation:2})}return r})();var on=(()=>{class r$1 extends ce{document;platformId;el;renderer;cd;menubarService;componentName=`Menubar`;$pcMenubar=I(rt,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=I(Te,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}set model(e){this._model=e,this._processedItems=this.createProcessedItems(this._model||[])}get model(){return this._model}styleClass;autoZIndex=!0;baseZIndex=0;autoDisplay=!0;autoHide;breakpoint=`960px`;autoHideDelay=100;id;ariaLabel;ariaLabelledBy;onFocus=new ht$1;onBlur=new ht$1;menubutton;rootmenu;mobileActive;matchMediaListener;query;queryMatches=$i(!1);outsideClickListener;resizeListener;mouseLeaveSubscriber;dirty=!1;focused=!1;activeItemPath=$i([]);number=$i(0);focusedItemInfo=$i({index:-1,level:0,parentKey:``,item:null});searchValue=``;searchTimeout;_processedItems;_componentStyle=I(W);_model;get visibleItems(){let e=this.activeItemPath().find(t=>t.key===this.focusedItemInfo().parentKey);return e?e.items:this.processedItems}get processedItems(){return(!this._processedItems||!this._processedItems.length)&&(this._processedItems=this.createProcessedItems(this.model||[])),this._processedItems}get focusedItemId(){let e=this.focusedItemInfo();return e.item&&e.item?.id?e.item.id:e.index!==-1?`${this.id}${m(e.parentKey)?`_`+e.parentKey:``}_${e.index}`:null}constructor(e,t,n,i,a,g){super(),this.document=e,this.platformId=t,this.el=n,this.renderer=i,this.cd=a,this.menubarService=g,Uf(()=>{let _=this.activeItemPath();m(_)?(this.bindOutsideClickListener(),this.bindResizeListener()):(this.unbindOutsideClickListener(),this.unbindResizeListener())})}onInit(){this.bindMatchMediaListener(),this.menubarService.autoHide=this.autoHide,this.menubarService.autoHideDelay=this.autoHideDelay,this.mouseLeaveSubscriber=this.menubarService.mouseLeft$.subscribe(()=>{this.hide()}),this.id=this.id||xu(`pn_id_`)}startTemplate;endTemplate;itemTemplate;menuIconTemplate;submenuIconTemplate;templates;_startTemplate;_endTemplate;_itemTemplate;_menuIconTemplate;_submenuIconTemplate;onAfterContentInit(){this.templates?.forEach(e=>{switch(e.getType()){case`start`:this._startTemplate=e.template;break;case`end`:this._endTemplate=e.template;break;case`menuicon`:this._menuIconTemplate=e.template;break;case`submenuicon`:this._submenuIconTemplate=e.template;break;case`item`:this._itemTemplate=e.template;break;default:this._itemTemplate=e.template}})}createProcessedItems(e,t=0,n={},i=``){let a=[];return e&&e.forEach((g,_)=>{let f=(i!==``?i+`_`:``)+_,T={item:g,index:_,level:t,key:f,parent:n,parentKey:i};T.items=this.createProcessedItems(g.items,t+1,T,f),a.push(T)}),a}bindMatchMediaListener(){if(oH(this.platformId)&&!this.matchMediaListener){let e=window.matchMedia(`(max-width: ${this.breakpoint})`);this.query=e,this.queryMatches.set(e.matches),this.matchMediaListener=()=>{this.queryMatches.set(e.matches),this.mobileActive=!1,this.cd.markForCheck()},e.addEventListener(`change`,this.matchMediaListener)}}unbindMatchMediaListener(){this.matchMediaListener&&(this.query.removeEventListener(`change`,this.matchMediaListener),this.matchMediaListener=null)}getItemProp(e,t){return e?E(e[t]):void 0}menuButtonClick(e){this.toggle(e)}menuButtonKeydown(e){(e.code===`Enter`||e.code===`Space`)&&this.menuButtonClick(e)}onItemClick(e){this.dirty=!0;let{originalEvent:t,processedItem:n}=e,i=this.isProcessedItemGroup(n),a=A(n.parent);if(this.isSelected(n)){let{index:_,key:f,level:T,parentKey:J,item:H}=n;this.activeItemPath.set(this.activeItemPath().filter(D=>f!==D.key&&f.startsWith(D.key))),this.focusedItemInfo.set({index:_,level:T,parentKey:J,item:H}),this.dirty=!a,$e(this.rootmenu?.el.nativeElement)}else if(i)this.onItemChange(e);else{let _=a?n:this.activeItemPath().find(f=>f.parentKey===``);this.hide(t),this.changeFocusedItemIndex(t,_?_.index:-1),this.mobileActive=!1,$e(this.rootmenu?.el.nativeElement)}}onItemMouseEnter(e){Ve()?this.onItemChange({event:e,processedItem:e.processedItem,focus:this.autoDisplay},`hover`):this.dirty&&this.onItemChange(e,`hover`)}onMouseLeave(e){let t=this.menubarService.autoHide,n=this.menubarService.autoHideDelay;t&&setTimeout(()=>{this.menubarService.mouseLeaves.next(!0)},n)}changeFocusedItemIndex(e,t){let n=this.findVisibleItem(t);if(this.focusedItemInfo().index!==t){let i=this.focusedItemInfo();this.focusedItemInfo.set(s(r({},i),{item:n.item,index:t})),this.scrollInView()}}scrollInView(e=-1){let t=e!==-1?`${this.id}_${e}`:this.focusedItemId,n=Qt$1(this.rootmenu?.el.nativeElement,`li[id="${t}"]`);n&&n.scrollIntoView&&n.scrollIntoView({block:`nearest`,inline:`nearest`})}onItemChange(e,t){let{processedItem:n,isFocus:i}=e;if(A(n))return;let{index:a,key:g,level:_,parentKey:f,items:T,item:J}=n,H=m(T),D=this.activeItemPath().filter(Ie=>Ie.parentKey!==f&&Ie.parentKey!==g);H&&D.push(n),this.focusedItemInfo.set({index:a,level:_,parentKey:f,item:J}),H&&(this.dirty=!0),i&&$e(this.rootmenu?.el.nativeElement),!(t===`hover`&&this.queryMatches())&&this.activeItemPath.set(D)}toggle(e){this.mobileActive?(this.mobileActive=!1,br.clear(this.rootmenu?.el.nativeElement),this.hide()):(this.mobileActive=!0,br.set(`menu`,this.rootmenu?.el.nativeElement,this.config.zIndex.menu),setTimeout(()=>{this.show()},0)),this.bindOutsideClickListener(),e.preventDefault()}hide(e,t){this.mobileActive&&setTimeout(()=>{$e(this.menubutton?.nativeElement)},0),this.activeItemPath.set([]),this.focusedItemInfo.set({index:-1,level:0,parentKey:``,item:null}),t&&$e(this.rootmenu?.el.nativeElement),this.dirty=!1}show(){let e=this.findVisibleItem(this.findFirstFocusedItemIndex());this.focusedItemInfo.set({index:this.findFirstFocusedItemIndex(),level:0,parentKey:``,item:e?.item}),$e(this.rootmenu?.el.nativeElement)}onMenuMouseDown(e){this.dirty=!0}onMenuFocus(e){this.focused=!0;let t=e.relatedTarget;if((!t||!this.el.nativeElement.contains(t))&&this.focusedItemInfo().index===-1&&!this.activeItemPath().length&&!this.dirty){let i=this.findVisibleItem(this.findFirstFocusedItemIndex());this.focusedItemInfo.set({index:this.findFirstFocusedItemIndex(),level:0,parentKey:``,item:i?.item})}this.onFocus.emit(e)}onMenuBlur(e){let t=e.relatedTarget;t&&this.el.nativeElement.contains(t)||setTimeout(()=>{let n=this.document.activeElement;n&&this.el.nativeElement.contains(n)||(this.focused=!1,this.focusedItemInfo.set({index:-1,level:0,parentKey:``,item:null}),this.searchValue=``,this.dirty=!1,this.onBlur.emit(e))})}onKeyDown(e){let t=e.metaKey||e.ctrlKey;switch(e.code){case`ArrowDown`:this.onArrowDownKey(e);break;case`ArrowUp`:this.onArrowUpKey(e);break;case`ArrowLeft`:this.onArrowLeftKey(e);break;case`ArrowRight`:this.onArrowRightKey(e);break;case`Home`:this.onHomeKey(e);break;case`End`:this.onEndKey(e);break;case`Space`:this.onSpaceKey(e);break;case`Enter`:this.onEnterKey(e);break;case`Escape`:this.onEscapeKey(e);break;case`Tab`:this.onTabKey(e);break;case`PageDown`:case`PageUp`:case`Backspace`:case`ShiftLeft`:case`ShiftRight`:break;default:!t&&ge(e.key)&&this.searchItems(e,e.key)}}findVisibleItem(e){return m(this.visibleItems)?this.visibleItems[e]:null}findFirstFocusedItemIndex(){let e=this.findSelectedItemIndex();return e<0?this.findFirstItemIndex():e}findFirstItemIndex(){return this.visibleItems.findIndex(e=>this.isValidItem(e))}findSelectedItemIndex(){return this.visibleItems.findIndex(e=>this.isValidSelectedItem(e))}isProcessedItemGroup(e){return e&&m(e.items)}isSelected(e){return this.activeItemPath().some(t=>t.key===e.key)}isValidSelectedItem(e){return this.isValidItem(e)&&this.isSelected(e)}isValidItem(e){return!!e&&!this.isItemDisabled(e.item)&&!this.isItemSeparator(e.item)}isItemDisabled(e){return this.getItemProp(e,`disabled`)}isItemSeparator(e){return this.getItemProp(e,`separator`)}isItemMatched(e){return this.isValidItem(e)&&this.getProccessedItemLabel(e).toLocaleLowerCase().startsWith(this.searchValue.toLocaleLowerCase())}isProccessedItemGroup(e){return e&&m(e.items)}searchItems(e,t){this.searchValue=(this.searchValue||``)+t;let n=-1,i=!1;return this.focusedItemInfo().index!==-1?(n=this.visibleItems.slice(this.focusedItemInfo().index).findIndex(a=>this.isItemMatched(a)),n=n===-1?this.visibleItems.slice(0,this.focusedItemInfo().index).findIndex(a=>this.isItemMatched(a)):n+this.focusedItemInfo().index):n=this.visibleItems.findIndex(a=>this.isItemMatched(a)),n!==-1&&(i=!0),n===-1&&this.focusedItemInfo().index===-1&&(n=this.findFirstFocusedItemIndex()),n!==-1&&this.changeFocusedItemIndex(e,n),this.searchTimeout&&clearTimeout(this.searchTimeout),this.searchTimeout=setTimeout(()=>{this.searchValue=``,this.searchTimeout=null},500),i}getProccessedItemLabel(e){return e?this.getItemLabel(e.item):void 0}getItemLabel(e){return this.getItemProp(e,`label`)}onArrowDownKey(e){let t=this.visibleItems[this.focusedItemInfo().index];if(t?A(t.parent):null)this.isProccessedItemGroup(t)&&(this.onItemChange({originalEvent:e,processedItem:t}),this.focusedItemInfo.set({index:-1,parentKey:t.key,item:t.item}),this.onArrowRightKey(e));else{let i=this.focusedItemInfo().index!==-1?this.findNextItemIndex(this.focusedItemInfo().index):this.findFirstFocusedItemIndex();this.changeFocusedItemIndex(e,i),e.preventDefault()}}onArrowRightKey(e){let t=this.visibleItems[this.focusedItemInfo().index];if(t?this.activeItemPath().find(i=>i.key===t.parentKey):null)this.isProccessedItemGroup(t)&&(this.onItemChange({originalEvent:e,processedItem:t}),this.focusedItemInfo.set({index:-1,parentKey:t.key,item:t.item}),this.onArrowDownKey(e));else{let i=this.focusedItemInfo().index!==-1?this.findNextItemIndex(this.focusedItemInfo().index):this.findFirstFocusedItemIndex();this.changeFocusedItemIndex(e,i),e.preventDefault()}}onArrowUpKey(e){let t=this.visibleItems[this.focusedItemInfo().index];if(A(t.parent)){if(this.isProccessedItemGroup(t)){this.onItemChange({originalEvent:e,processedItem:t}),this.focusedItemInfo.set({index:-1,parentKey:t.key,item:t.item});let a=this.findLastItemIndex();this.changeFocusedItemIndex(e,a)}}else{let i=this.activeItemPath().find(a=>a.key===t.parentKey);if(this.focusedItemInfo().index===0){this.focusedItemInfo.set({index:-1,parentKey:i?i.parentKey:``,item:t.item}),this.searchValue=``,this.onArrowLeftKey(e);let a=this.activeItemPath().filter(g=>g.parentKey!==this.focusedItemInfo().parentKey);this.activeItemPath.set(a)}else{let a=this.focusedItemInfo().index!==-1?this.findPrevItemIndex(this.focusedItemInfo().index):this.findLastFocusedItemIndex();this.changeFocusedItemIndex(e,a)}}e.preventDefault()}onArrowLeftKey(e){let t=this.visibleItems[this.focusedItemInfo().index],n=t?this.activeItemPath().find(i=>i.key===t.parentKey):null;if(n){this.onItemChange({originalEvent:e,processedItem:n});let i=this.activeItemPath().filter(a=>a.parentKey!==this.focusedItemInfo().parentKey);this.activeItemPath.set(i),e.preventDefault()}else{let i=this.focusedItemInfo().index!==-1?this.findPrevItemIndex(this.focusedItemInfo().index):this.findLastFocusedItemIndex();this.changeFocusedItemIndex(e,i),e.preventDefault()}}onHomeKey(e){this.changeFocusedItemIndex(e,this.findFirstItemIndex()),e.preventDefault()}onEndKey(e){this.changeFocusedItemIndex(e,this.findLastItemIndex()),e.preventDefault()}onSpaceKey(e){this.onEnterKey(e)}onEscapeKey(e){this.hide(e,!0),this.focusedItemInfo().index=this.findFirstFocusedItemIndex(),e.preventDefault()}onTabKey(e){if(this.focusedItemInfo().index!==-1){let t=this.visibleItems[this.focusedItemInfo().index];!this.isProccessedItemGroup(t)&&this.onItemChange({originalEvent:e,processedItem:t})}this.hide()}onEnterKey(e){if(this.focusedItemInfo().index!==-1){let t=Qt$1(this.rootmenu?.el.nativeElement,`li[id="${`${this.focusedItemId}`}"]`),n=t&&(Qt$1(t,`[data-arkc-section="itemlink"]`)||Qt$1(t,`a,button`));n?n.click():t&&t.click()}e.preventDefault()}findLastFocusedItemIndex(){let e=this.findSelectedItemIndex();return e<0?this.findLastItemIndex():e}findLastItemIndex(){return he(this.visibleItems,e=>this.isValidItem(e))}findPrevItemIndex(e){let t=e>0?he(this.visibleItems.slice(0,e),n=>this.isValidItem(n)):-1;return t>-1?t:e}findNextItemIndex(e){let t=e<this.visibleItems.length-1?this.visibleItems.slice(e+1).findIndex(n=>this.isValidItem(n)):-1;return t>-1?t+e+1:e}bindResizeListener(){oH(this.platformId)&&(this.resizeListener||(this.resizeListener=this.renderer.listen(this.document.defaultView,`resize`,e=>{Ve()||this.hide(e,!0),this.mobileActive=!1})))}bindOutsideClickListener(){oH(this.platformId)&&(this.outsideClickListener||(this.outsideClickListener=this.renderer.listen(this.document,`click`,e=>{let t=this.rootmenu?.el.nativeElement!==e.target&&!this.rootmenu?.el.nativeElement?.contains(e.target),n=this.mobileActive&&this.menubutton?.nativeElement!==e.target&&!this.menubutton?.nativeElement?.contains(e.target);t&&(n?this.mobileActive=!1:this.hide())})))}unbindOutsideClickListener(){this.outsideClickListener&&(this.outsideClickListener(),this.outsideClickListener=null)}unbindResizeListener(){this.resizeListener&&(this.resizeListener(),this.resizeListener=null)}onDestroy(){this.mouseLeaveSubscriber?.unsubscribe(),this.unbindOutsideClickListener(),this.unbindResizeListener(),this.unbindMatchMediaListener()}static ɵfac=function(t){return new(t||r$1)(P(Be),P(FD),P(Tt$1),P(Mn),P(vy),P(_e))};static ɵcmp=zw({type:r$1,selectors:[[`ark-menubar`]],contentQueries:function(t,n,i){if(t&1&&xm(i,Ht,4)(i,Nt,4)(i,zt,4)(i,qt,4)(i,Zt,4)(i,Qf,4),t&2){let a;aT(a=cT())&&(n.startTemplate=a.first),aT(a=cT())&&(n.endTemplate=a.first),aT(a=cT())&&(n.itemTemplate=a.first),aT(a=cT())&&(n.menuIconTemplate=a.first),aT(a=cT())&&(n.submenuIconTemplate=a.first),aT(a=cT())&&(n.templates=a)}},viewQuery:function(t,n){if(t&1&&Om(jt,5)(Gt,5),t&2){let i;aT(i=cT())&&(n.menubutton=i.first),aT(i=cT())&&(n.rootmenu=i.first)}},hostVars:2,hostBindings:function(t,n){t&2&&TT(n.cn(n.cx(`root`),n.styleClass))},inputs:{model:`model`,styleClass:`styleClass`,autoZIndex:[2,`autoZIndex`,`autoZIndex`,F_],baseZIndex:[2,`baseZIndex`,`baseZIndex`,L_],autoDisplay:[2,`autoDisplay`,`autoDisplay`,F_],autoHide:[2,`autoHide`,`autoHide`,F_],breakpoint:`breakpoint`,autoHideDelay:[2,`autoHideDelay`,`autoHideDelay`,L_],id:`id`,ariaLabel:`ariaLabel`,ariaLabelledBy:`ariaLabelledBy`},outputs:{onFocus:`onFocus`,onBlur:`onBlur`},features:[GT([_e,W,{provide:rt,useExisting:r$1},{provide:te,useExisting:r$1}]),Xw([Te]),lm],ngContentSelectors:Ut,decls:7,vars:20,consts:[[`rootmenu`,``],[`legacy`,``],[`menubutton`,``],[3,`class`,`arkBind`,4,`ngIf`],[`tabindex`,`0`,`role`,`button`,3,`class`,`arkBind`,`click`,`keydown`,4,`ngIf`],[`arkMenubarSub`,``,`tabindex`,`0`,3,`itemClick`,`mousedown`,`focus`,`blur`,`keydown`,`itemMouseEnter`,`mouseleave`,`items`,`itemTemplate`,`menuId`,`root`,`baseZIndex`,`autoZIndex`,`mobileActive`,`autoDisplay`,`focusedItemId`,`submenuiconTemplate`,`activeItemPath`,`pt`,`arkBind`,`unstyled`],[3,`class`,`arkBind`,4,`ngIf`,`ngIfElse`],[3,`arkBind`],[4,`ngTemplateOutlet`],[`tabindex`,`0`,`role`,`button`,3,`click`,`keydown`,`arkBind`],[`data-ark-icon`,`bars`,3,`arkBind`,4,`ngIf`],[`data-ark-icon`,`bars`,3,`arkBind`]],template:function(t,n){if(t&1&&(oT(),fm(0,Wt,2,4,`div`,3)(1,en,4,9,`a`,4),Es(2,`ul`,5,0),Nm(`itemClick`,function(a){return n.onItemClick(a)})(`mousedown`,function(a){return n.onMenuMouseDown(a)})(`focus`,function(a){return n.onMenuFocus(a)})(`blur`,function(a){return n.onMenuBlur(a)})(`keydown`,function(a){return n.onKeyDown(a)})(`itemMouseEnter`,function(a){return n.onItemMouseEnter(a)})(`mouseleave`,function(a){return n.onMouseLeave(a)}),Cl(),fm(4,nn,2,4,`div`,6)(5,rn,2,2,`ng-template`,null,1,c_)),t&2){let i=lT(6);wm(`ngIf`,n.startTemplate||n._startTemplate),hC(),wm(`ngIf`,n.model&&n.model.length>0),hC(),wm(`items`,n.processedItems)(`itemTemplate`,n.itemTemplate)(`menuId`,n.id)(`root`,!0)(`baseZIndex`,n.baseZIndex)(`autoZIndex`,n.autoZIndex)(`mobileActive`,n.mobileActive)(`autoDisplay`,n.autoDisplay)(`focusedItemId`,n.focused?n.focusedItemId:void 0)(`submenuiconTemplate`,n.submenuIconTemplate||n._submenuIconTemplate)(`activeItemPath`,n.activeItemPath())(`pt`,n.pt())(`arkBind`,n.ptm(`rootList`))(`unstyled`,n.unstyled()),Cm(`aria-label`,n.ariaLabel)(`aria-labelledby`,n.ariaLabelledBy),hC(2),wm(`ngIf`,n.endTemplate||n._endTemplate)(`ngIfElse`,i)}},dependencies:[xS,yS,IS,ys,an,dt$1,Te,Ie,Ce,Zf,ve],encapsulation:2})}return r$1})();var Nn=(()=>{class r{static ɵfac=function(t){return new(t||r)};static ɵmod=yl({type:r});static ɵinj=Ei({imports:[on,Zf,Zf]})}return r})();export{on as n,Nn as t};