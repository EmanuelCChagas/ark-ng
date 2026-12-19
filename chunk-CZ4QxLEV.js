import{$a as hS,Aa as _m,Ai as H,Ar as Eo,As as ge,Ci as Es,Di as GT,Do as um,Ea as Zm,Ei as F_,Es as br,Fi as Im,Fr as ce,Fs as m,Gi as Lh,Go as A,Gs as xu,Ha as c_,Hi as LV,Ho as zw,Hr as Nf$1,In as S0,Io as yf,Ir as te,Ja as f_,Ji as Mm,Jo as E,Jr as jf,Js as r,Kn as b2,La as bl,Ln as S1,Lr as ve,Ma as aT,Mi as I,No as xm,Oi as Gb,On as J2,Oo as wT,Pi as Il,Pn as P3,Po as yS,Pr as Te,Qa as hC,Rs as rt$1,Si as Em,Ti as FT,Tr as vt,Ts as be,Ui as L_,Uo as $e,Ur as Of,Va as cT,Vn as We$1,Vr as Kf,Wa as dm,Wi as Lb,Ya as fm,Yi as Mn$1,Ys as s,Zi as Nf,_ as Ht$1,_a as Wb,_o as qT,_r as x,_s as Ut$1,b as q,ba as Xw,ca as TT,co as mf,dt as pt$1,ea as PV,ei as $f,er as je,fa as V,fo as nT,ga as WT,gi as DS,go as pt,gs as Ue$1,ha as Vm,hi as Cs,io as ih,ja as aI,jo as wm,jr as mo,js as he,ka as _l,la as Tl,li as Be,lo as ml,mi as Cm,mo as oH,ni as AS,oa as T,oi as Am,ps as Qt$1,qr as Zr,qs as zt$1,ri as Ae,rs as K,so as lT,ta as Pb,ti as $i$1,ua as Tt,ut as dt,vi as Di$1,vs as Ve,wi as FD,wo as tT,wr as Qe$1,x as ys,xi as Ei$1,xn as B3,xr as Oe,y as ps,yi as ES,yo as qy,ys as We,zn as U9,zo as zT}from"./main-X6BOAOFE.js";import{n as We$2,t as De}from"./chunk-CALzUJM2.js";var rt=(()=>{class t{activeTab=$i$1(0);currentHeader=$i$1(``);static ɵfac=function(i){return new(i||t)};static ɵprov=V({token:t,factory:t.ɵfac})}return t})();var zt=`
    .ark-tieredmenu {
        background: dt('tieredmenu.background');
        color: dt('tieredmenu.color');
        border: 1px solid dt('tieredmenu.border.color');
        border-radius: dt('tieredmenu.border.radius');
        min-width: 12.5rem;
    }
    

    .ark-tieredmenu-root-list,
    .ark-tieredmenu-submenu {
        margin: 0;
        padding: dt('tieredmenu.list.padding');
        list-style: none;
        outline: 0 none;
        display: flex;
        flex-direction: column;
        gap: dt('tieredmenu.list.gap');
    }

    .ark-tieredmenu-submenu {
        position: absolute;
        min-width: 100%;
        z-index: 1;
        background: dt('tieredmenu.background');
        color: dt('tieredmenu.color');
        border: 1px solid dt('tieredmenu.border.color');
        border-radius: dt('tieredmenu.border.radius');
        box-shadow: dt('tieredmenu.shadow');
    }

    .ark-tieredmenu-item {
        position: relative;
    }

    .ark-tieredmenu-item-content {
        transition:
            background dt('tieredmenu.transition.duration'),
            color dt('tieredmenu.transition.duration');
        border-radius: dt('tieredmenu.item.border.radius');
        color: dt('tieredmenu.item.color');
    }

    .ark-tieredmenu-item-link {
        cursor: pointer;
        display: flex;
        align-items: center;
        text-decoration: none;
        overflow: hidden;
        position: relative;
        color: inherit;
        padding: dt('tieredmenu.item.padding');
        gap: dt('tieredmenu.item.gap');
        user-select: none;
        outline: 0 none;
    }

    .ark-tieredmenu-item-label {
        line-height: 1;
    }

    .ark-tieredmenu-item-icon {
        color: dt('tieredmenu.item.icon.color');
    }

    .ark-tieredmenu-submenu-icon {
        color: dt('tieredmenu.submenu.icon.color');
        margin-left: auto;
        font-size: dt('tieredmenu.submenu.icon.size');
        width: dt('tieredmenu.submenu.icon.size');
        height: dt('tieredmenu.submenu.icon.size');
    }

    .ark-tieredmenu-submenu-icon:dir(rtl) {
        margin-left: 0;
        margin-right: auto;
    }

    .ark-tieredmenu-item.ark-focus > .ark-tieredmenu-item-content {
        color: dt('tieredmenu.item.focus.color');
        background: dt('tieredmenu.item.focus.background');
    }

    .ark-tieredmenu-item.ark-focus > .ark-tieredmenu-item-content .ark-tieredmenu-item-icon {
        color: dt('tieredmenu.item.icon.focus.color');
    }

    .ark-tieredmenu-item.ark-focus > .ark-tieredmenu-item-content .ark-tieredmenu-submenu-icon {
        color: dt('tieredmenu.submenu.icon.focus.color');
    }

    .ark-tieredmenu-item:not(.ark-disabled) > .ark-tieredmenu-item-content:hover {
        color: dt('tieredmenu.item.focus.color');
        background: dt('tieredmenu.item.focus.background');
    }

    .ark-tieredmenu-item:not(.ark-disabled) > .ark-tieredmenu-item-content:hover .ark-tieredmenu-item-icon {
        color: dt('tieredmenu.item.icon.focus.color');
    }

    .ark-tieredmenu-item:not(.ark-disabled) > .ark-tieredmenu-item-content:hover .ark-tieredmenu-submenu-icon {
        color: dt('tieredmenu.submenu.icon.focus.color');
    }

    .ark-tieredmenu-item-active > .ark-tieredmenu-item-content {
        color: dt('tieredmenu.item.active.color');
        background: dt('tieredmenu.item.active.background');
    }

    .ark-tieredmenu-item-active > .ark-tieredmenu-item-content .ark-tieredmenu-item-icon {
        color: dt('tieredmenu.item.icon.active.color');
    }

    .ark-tieredmenu-item-active > .ark-tieredmenu-item-content .ark-tieredmenu-submenu-icon {
        color: dt('tieredmenu.submenu.icon.active.color');
    }

    .ark-tieredmenu-separator {
        border-block-start: 1px solid dt('tieredmenu.separator.border.color');
    }

    .ark-tieredmenu-overlay {
        box-shadow: dt('tieredmenu.shadow');
        will-change: transform;
    }

    .ark-tieredmenu-mobile .ark-tieredmenu-submenu {
        position: static;
        box-shadow: none;
        border: 0 none;
        padding-inline-start: dt('tieredmenu.submenu.mobile.indent');
        padding-inline-end: 0;
    }

    .ark-tieredmenu-mobile .ark-tieredmenu-submenu:dir(rtl) {
        padding-inline-start: 0;
        padding-inline-end: dt('tieredmenu.submenu.mobile.indent');
    }

    .ark-tieredmenu-mobile .ark-tieredmenu-submenu-icon {
        transition: transform 0.2s;
        transform: rotate(90deg);
    }

    .ark-tieredmenu-mobile .ark-tieredmenu-item-active > .ark-tieredmenu-item-content .ark-tieredmenu-submenu-icon {
        transform: rotate(-90deg);
    }
`;var Xt={submenu:({instance:t,processedItem:a})=>({display:t.isItemActive(a)?`flex`:`none`})};var Jt={root:({instance:t})=>[`ark-tieredmenu ark-component`,{"ark-tieredmenu-overlay":t.popup,"ark-tieredmenu-mobile":t.queryMatches()}],start:`ark-tieredmenu-start`,rootList:`ark-tieredmenu-root-list`,item:({instance:t,processedItem:a})=>[`ark-tieredmenu-item`,{"ark-tieredmenu-item-active":t.isItemActive(a),"ark-focus":t.isItemFocused(a),"ark-disabled":t.isItemDisabled(a)}],itemContent:`ark-tieredmenu-item-content`,itemLink:`ark-tieredmenu-item-link`,itemIcon:`ark-tieredmenu-item-icon`,itemLabel:`ark-tieredmenu-item-label`,itemBadge:`ark-menuitem-badge`,submenuIcon:`ark-tieredmenu-submenu-icon`,submenu:`ark-tieredmenu-submenu`,separator:`ark-tieredmenu-separator`,end:`ark-tieredmenu-end`};var Ge=(()=>{class t extends Zr{name=`tieredmenu`;style=zt;classes=Jt;inlineStyles=Xt;static ɵfac=(()=>{let e;return function(n){return(e||(e=ih(t)))(n||t)}})();static ɵprov=V({token:t,factory:t.ɵfac})}return t})();var ii=[`sublist`];var ni=t=>({processedItem:t});var oi=()=>({exact:!1});var ri=(t,a)=>({$implicit:t,hasSubmenu:a});function ai(t,a){if(t&1&&wm(0,`li`,8),t&2){let e=nT().$implicit,i=nT(2);wT(i.getItemProp(e,`style`)),TT(i.cn(i.cx(`separator`),i.getItemProp(e,`class`),i.getItemProp(e,`styleClass`))),Cm(`arkBind`,i._ptm(`separator`)),Im(`id`,i.getItemId(e))}}function si(t,a){if(t&1&&wm(0,`span`,19),t&2){let e=nT(4),i=e.$implicit,n=e.index,o=nT(2);TT(o.cn(o.cx(`itemIcon`),o.getItemProp(i,`icon`),o.getItemProp(i,`iconClass`))),Cm(`ngStyle`,o.getItemProp(i,`iconStyle`))(`arkBind`,o.getPTOptions(i,n,`itemIcon`)),Im(`tabindex`,-1)}}function li(t,a){if(t&1&&(Es(0,`span`,19),FT(1),Il()),t&2){let e=nT(4),i=e.$implicit,n=e.index,o=nT(2);TT(o.cn(o.cx(`itemLabel`),o.getItemProp(i,`labelClass`))),Cm(`ngStyle`,o.getItemProp(i,`labelStyle`))(`arkBind`,o.getPTOptions(i,n,`itemLabel`)),hC(),_l(` `,o.getItemLabel(i),` `)}}function ci(t,a){if(t&1&&wm(0,`span`,20),t&2){let e=nT(4),i=e.$implicit,n=e.index,o=nT(2);TT(o.cn(o.cx(`itemLabel`),o.getItemProp(i,`labelClass`))),Cm(`ngStyle`,o.getItemProp(i,`labelStyle`))(`innerHTML`,o.getItemLabel(i),aI)(`arkBind`,o.getPTOptions(i,n,`itemLabel`))}}function di(t,a){if(t&1&&(Es(0,`span`),FT(1),Il()),t&2){let e=nT(4).$implicit,i=nT(2);TT(i.cn(i.cx(`itemBadge`),i.getItemProp(e,`badgeStyleClass`))),hC(),Zm(i.getItemProp(e,`badge`))}}function mi(t,a){if(t&1&&(Nf(),wm(0,`svg`,23)),t&2){let e=nT(5),i=e.$implicit,n=e.index,o=nT(2);TT(o.cx(`submenuIcon`)),Cm(`arkBind`,o.getPTOptions(i,n,`submenuIcon`)),Im(`aria-hidden`,!0)}}function ui(t,a){}function pi(t,a){t&1&&dm(0,ui,0,0,`ng-template`,24),t&2&&Em(`aria-hidden`,!0)}function _i(t,a){if(t&1&&(bl(0),dm(1,mi,1,4,`svg`,21)(2,pi,1,1,null,22),Tl()),t&2){let e=nT(6);hC(),Cm(`ngIf`,!e.tieredMenu.submenuIconTemplate&&!e.tieredMenu._submenuIconTemplate),hC(),Cm(`ngTemplateOutlet`,e.tieredMenu.submenuIconTemplate||e.tieredMenu._submenuIconTemplate)}}function fi(t,a){if(t&1&&(Es(0,`a`,15),dm(1,si,1,5,`span`,16)(2,li,2,5,`span`,17)(3,ci,1,5,`ng-template`,null,2,c_)(5,di,2,3,`span`,18)(6,_i,3,2,`ng-container`,11),Il()),t&2){let e=lT(4),i=nT(3),n=i.$implicit,o=i.index,l=nT(2);TT(l.cn(l.cx(`itemLink`),l.getItemProp(n,`linkClass`))),Cm(`target`,l.getItemProp(n,`target`))(`ngStyle`,l.getItemProp(n,`linkStyle`))(`arkBind`,l.getPTOptions(n,o,`itemLink`)),Im(`href`,l.getItemProp(n,`url`),Lh)(`data-automationid`,l.getItemProp(n,`automationId`))(`title`,l.getItemProp(n,`title`))(`tabindex`,-1),hC(),Cm(`ngIf`,l.getItemProp(n,`icon`)),hC(),Cm(`ngIf`,l.getItemProp(n,`escape`))(`ngIfElse`,e),hC(3),Cm(`ngIf`,l.getItemProp(n,`badge`)),hC(),Cm(`ngIf`,l.isItemGroup(n))}}function hi(t,a){if(t&1&&wm(0,`span`,19),t&2){let e=nT(4),i=e.$implicit,n=e.index,o=nT(2);TT(o.cn(o.cx(`itemIcon`),o.getItemProp(i,`icon`),o.getItemProp(i,`iconClass`))),Cm(`ngStyle`,o.getItemProp(i,`iconStyle`))(`arkBind`,o.getPTOptions(i,n,`itemIcon`)),Im(`aria-hidden`,!0)(`tabindex`,-1)}}function gi(t,a){if(t&1&&(Es(0,`span`,19),FT(1),Il()),t&2){let e=nT(4),i=e.$implicit,n=e.index,o=nT(2);TT(o.cn(o.cx(`itemLabel`),o.getItemProp(i,`labelClass`))),Cm(`ngStyle`,o.getItemProp(i,`labelStyle`))(`arkBind`,o.getPTOptions(i,n,`itemLabel`)),hC(),_l(` `,o.getItemLabel(i),` `)}}function bi(t,a){if(t&1&&wm(0,`span`,20),t&2){let e=nT(4),i=e.$implicit,n=e.index,o=nT(2);TT(o.cn(o.cx(`itemLabel`),o.getItemProp(i,`labelClass`))),Cm(`ngStyle`,o.getItemProp(i,`labelStyle`))(`innerHTML`,o.getItemLabel(i),aI)(`arkBind`,o.getPTOptions(i,n,`itemLabel`))}}function ki(t,a){if(t&1&&(Es(0,`span`),FT(1),Il()),t&2){let e=nT(4).$implicit,i=nT(2);TT(i.cn(i.cx(`itemBadge`),i.getItemProp(e,`badgeStyleClass`))),hC(),Zm(i.getItemProp(e,`badge`))}}function Ii(t,a){if(t&1&&(Nf(),wm(0,`svg`,23)),t&2){let e=nT(5),i=e.$implicit,n=e.index,o=nT(2);TT(o.cx(`submenuIcon`)),Cm(`arkBind`,o.getPTOptions(i,n,`submenuIcon`)),Im(`aria-hidden`,!0)}}function yi(t,a){}function xi(t,a){t&1&&dm(0,yi,0,0,`ng-template`,24),t&2&&Em(`aria-hidden`,!0)}function vi(t,a){if(t&1&&(bl(0),dm(1,Ii,1,4,`svg`,21)(2,xi,1,1,null,22),Tl()),t&2){let e=nT(6);hC(),Cm(`ngIf`,!e.tieredMenu.submenuIconTemplate&&!e.tieredMenu._submenuIconTemplate),hC(),Cm(`ngTemplateOutlet`,e.tieredMenu.submenuIconTemplate||e.tieredMenu._submenuIconTemplate)}}function Ti(t,a){if(t&1&&(Es(0,`a`,25),dm(1,hi,1,6,`span`,16)(2,gi,2,5,`span`,17)(3,bi,1,5,`ng-template`,null,2,c_)(5,ki,2,3,`span`,18)(6,vi,3,2,`ng-container`,11),Il()),t&2){let e=lT(4),i=nT(3),n=i.$implicit,o=i.index,l=nT(2);TT(l.cn(l.cx(`itemLink`),l.getItemProp(n,`linkClass`))),Cm(`routerLink`,l.getItemProp(n,`routerLink`))(`queryParams`,l.getItemProp(n,`queryParams`))(`routerLinkActive`,`ark-tieredmenu-item-link-active`)(`routerLinkActiveOptions`,l.getItemProp(n,`routerLinkActiveOptions`)||zT(23,oi))(`target`,l.getItemProp(n,`target`))(`ngStyle`,l.getItemProp(n,`linkStyle`))(`fragment`,l.getItemProp(n,`fragment`))(`queryParamsHandling`,l.getItemProp(n,`queryParamsHandling`))(`preserveFragment`,l.getItemProp(n,`preserveFragment`))(`skipLocationChange`,l.getItemProp(n,`skipLocationChange`))(`replaceUrl`,l.getItemProp(n,`replaceUrl`))(`state`,l.getItemProp(n,`state`))(`arkBind`,l.getPTOptions(n,o,`itemLink`)),Im(`data-automationid`,l.getItemProp(n,`automationId`))(`title`,l.getItemProp(n,`title`))(`tabindex`,-1),hC(),Cm(`ngIf`,l.getItemProp(n,`icon`)),hC(),Cm(`ngIf`,l.getItemProp(n,`escape`))(`ngIfElse`,e),hC(3),Cm(`ngIf`,l.getItemProp(n,`badge`)),hC(),Cm(`ngIf`,l.isItemGroup(n))}}function Ci(t,a){if(t&1&&(bl(0),dm(1,fi,7,14,`a`,13)(2,Ti,7,24,`a`,14),Tl()),t&2){let e=nT(2).$implicit,i=nT(2);hC(),Cm(`ngIf`,!i.getItemProp(e,`routerLink`)),hC(),Cm(`ngIf`,i.getItemProp(e,`routerLink`))}}function wi(t,a){}function Mi(t,a){t&1&&dm(0,wi,0,0,`ng-template`)}function Si(t,a){if(t&1&&(bl(0),dm(1,Mi,1,0,null,26),Tl()),t&2){let e=nT(2).$implicit,i=nT(2);hC(),Cm(`ngTemplateOutlet`,i.itemTemplate)(`ngTemplateOutletContext`,qT(2,ri,e.item,i.getItemProp(e,`items`)))}}function Di(t,a){if(t&1){let e=tT();Es(0,`ark-tieredmenusub`,27),Mm(`itemClick`,function(n){mf(e);let o=nT(4);return yf(o.itemClick.emit(n))})(`itemMouseEnter`,function(n){mf(e);let o=nT(4);return yf(o.onItemMouseEnter(n))}),Il()}if(t&2){let e=nT(2).$implicit,i=nT(2);Cm(`items`,e.items)(`itemTemplate`,i.itemTemplate)(`autoDisplay`,i.autoDisplay)(`menuId`,i.menuId)(`visible`,i.isItemActive(e)&&i.isItemGroup(e))(`activeItemPath`,i.activeItemPath())(`focusedItemId`,i.focusedItemId)(`ariaLabelledBy`,i.getItemId(e))(`level`,i.level+1)(`pt`,i.pt())(`motionOptions`,i.motionOptions)(`unstyled`,i.unstyled())}}function Oi(t,a){if(t&1){let e=tT();Es(0,`li`,9,1)(2,`div`,10),Mm(`click`,function(n){mf(e);let o=nT().$implicit,l=nT(2);return yf(l.onItemClick(n,o))})(`mouseenter`,function(n){mf(e);let o=nT().$implicit,l=nT(2);return yf(l.onItemMouseEnter({$event:n,processedItem:o}))}),dm(3,Ci,3,2,`ng-container`,11)(4,Si,2,5,`ng-container`,11),Il(),dm(5,Di,1,12,`ark-tieredmenusub`,12),Il()}if(t&2){let e=nT(),i=e.$implicit,n=e.index,o=nT(2);TT(o.cn(o.cx(`item`,WT(23,ni,i)),o.getItemProp(i,`styleClass`))),Cm(`ngStyle`,o.getItemProp(i,`style`))(`arkBind`,o.getPTOptions(i,n,`item`))(`arkTooltip`,o.getItemProp(i,`tooltip`))(`tooltipOptions`,o.getItemProp(i,`tooltipOptions`))(`arkTooltipUnstyled`,o.unstyled()),Im(`id`,o.getItemId(i))(`data-ark-highlight`,o.isItemActive(i))(`data-ark-focused`,o.isItemFocused(i))(`data-ark-disabled`,o.isItemDisabled(i))(`aria-label`,o.getItemLabel(i))(`aria-disabled`,o.isItemDisabled(i)||void 0)(`aria-haspopup`,o.isItemGroup(i)&&!o.getItemProp(i,`to`)?`menu`:void 0)(`aria-expanded`,o.isItemGroup(i)?o.isItemActive(i):void 0)(`aria-setsize`,o.getAriaSetSize())(`aria-posinset`,o.getAriaPosInset(n)),hC(2),TT(o.cx(`itemContent`)),Cm(`arkBind`,o.getPTOptions(i,n,`itemContent`)),hC(),Cm(`ngIf`,!o.itemTemplate),hC(),Cm(`ngIf`,o.itemTemplate),hC(),Cm(`ngIf`,o.isItemVisible(i)&&o.isItemGroup(i))}}function Ai(t,a){if(t&1&&dm(0,ai,1,6,`li`,6)(1,Oi,6,25,`li`,7),t&2){let e=a.$implicit,i=nT(2);Cm(`ngIf`,i.isItemVisible(e)&&i.getItemProp(e,`separator`)),hC(),Cm(`ngIf`,i.isItemVisible(e)&&!i.getItemProp(e,`separator`))}}function Ei(t,a){if(t&1){let e=tT();Es(0,`ul`,4,0),Mm(`keydown`,function(n){mf(e);let o=nT();return yf(o.menuKeydown.emit(n))})(`focus`,function(n){mf(e);let o=nT();return yf(o.menuFocus.emit(n))})(`blur`,function(n){mf(e);let o=nT();return yf(o.menuBlur.emit(n))})(`arkMotionOnBeforeEnter`,function(n){mf(e);let o=nT();return yf(o.onBeforeEnter(n))})(`arkMotionOnAfterLeave`,function(){mf(e);let n=nT();return yf(n.onAfterLeave())}),dm(2,Ai,2,2,`ng-template`,5),Il()}if(t&2){let e=nT();wT(e.inlineStyles),TT(e.root?e.cx(`rootList`):e.cx(`submenu`)),Cm(`id`,e.menuId+`_list`)(`tabindex`,e.tabindex)(`arkBind`,e._ptm(e.root?`rootList`:`submenu`))(`arkMotion`,e.root?!0:e.visible)(`arkMotionDisabled`,e.root)(`arkMotionAppear`,!0)(`arkMotionName`,`ark-anchored-overlay`)(`arkMotionOptions`,e.motionOptions),Im(`aria-label`,e.ariaLabel)(`aria-labelledBy`,e.ariaLabelledBy)(`aria-activedescendant`,e.focusedItemId)(`aria-orientation`,`vertical`),hC(2),Cm(`ngForOf`,e.items)}}var Pi=[`submenuicon`];var Bi=[`item`];var Li=[`rootmenu`];var Ni=[`container`];function Vi(t,a){if(t&1){let e=tT();Es(0,`div`,3,0),Mm(`click`,function(n){mf(e);let o=nT();return yf(o.onOverlayClick(n))})(`arkMotionOnBeforeEnter`,function(n){mf(e);let o=nT();return yf(o.onOverlayBeforeEnter(n))})(`arkMotionOnAfterEnter`,function(){mf(e);let n=nT();return yf(n.onOverlayAfterEnter())})(`arkMotionOnAfterLeave`,function(){mf(e);let n=nT();return yf(n.onOverlayAfterLeave())}),Es(2,`ark-tieredMenuSub`,4,1),Mm(`itemClick`,function(n){mf(e);let o=nT();return yf(o.onItemClick(n))})(`menuFocus`,function(n){mf(e);let o=nT();return yf(o.onMenuFocus(n))})(`menuBlur`,function(n){mf(e);let o=nT();return yf(o.onMenuBlur(n))})(`menuKeydown`,function(n){mf(e);let o=nT();return yf(o.onKeyDown(n))})(`itemMouseEnter`,function(n){mf(e);let o=nT();return yf(o.onItemMouseEnter(n))}),Il()()}if(t&2){let e=nT();TT(e.cn(e.cx(`root`),e.styleClass)),Cm(`id`,e.id)(`ngStyle`,e.style)(`arkBind`,e.ptm(`root`))(`arkMotion`,e.visible||!e.popup)(`arkMotionName`,`ark-anchored-overlay`)(`arkMotionAppear`,!0)(`arkMotionDisabled`,!e.popup)(`arkMotionOptions`,e.computedMotionOptions()),hC(2),Cm(`root`,!0)(`visible`,!0)(`items`,e.processedItems)(`itemTemplate`,e.itemTemplate||e._itemTemplate)(`menuId`,e.id)(`tabindex`,e.disabled?-1:e.tabindex)(`ariaLabel`,e.ariaLabel)(`ariaLabelledBy`,e.ariaLabelledBy)(`baseZIndex`,e.baseZIndex)(`autoZIndex`,e.autoZIndex)(`autoDisplay`,e.autoDisplay)(`popup`,e.popup)(`focusedItemId`,e.focused?e.focusedItemId:void 0)(`activeItemPath`,e.activeItemPath())(`pt`,e.pt())(`unstyled`,e.unstyled())(`motionOptions`,e.computedMotionOptions())}}var Kt=new T(`TIEREDMENU_INSTANCE`);var Ht=new T(`TIEREDMENUSUB_INSTANCE`);var Fi=(()=>{class t extends ce{el;renderer;tieredMenu;get visible(){return this._visible}set visible(e){this._visible=e,(this._visible||this.root)&&this.render.set(!0)}items;itemTemplate;root=!1;autoDisplay;autoZIndex=!0;baseZIndex=0;popup;menuId;ariaLabel;ariaLabelledBy;level=0;focusedItemId;activeItemPath=PV([]);motionOptions;tabindex=0;inlineStyles;itemClick=new pt;itemMouseEnter=new pt;menuFocus=new pt;menuBlur=new pt;menuKeydown=new pt;sublistViewChild;render=$i$1(!1);_componentStyle=I(Ge);bindDirectiveInstance=I(Te,{self:!0});$pcTieredMenu=I(Kt,{optional:!0,skipSelf:!0})??void 0;$pcTieredMenuSub=I(Ht,{optional:!0,skipSelf:!0})??void 0;_visible=!1;onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}constructor(e,i,n){super(),this.el=e,this.renderer=i,this.tieredMenu=n}positionSubmenu(e){oH(this.tieredMenu.platformId)&&e&&We(e,this.level)}getItemProp(e,i,n=null){return e&&e.item?E(e.item[i],n):void 0}getItemId(e){return e.item?.id??`${this.menuId}_${e.key}`}getItemKey(e){return this.getItemId(e)}getItemLabel(e){return this.getItemProp(e,`label`)}getAriaSetSize(){return this.items.filter(e=>this.isItemVisible(e)&&!this.getItemProp(e,`separator`)).length}getAriaPosInset(e){return e-this.items.slice(0,e).filter(i=>{let n=this.isItemVisible(i),o=n&&this.getItemProp(i,`separator`);return!n||o}).length+1}isItemVisible(e){return this.getItemProp(e,`visible`)!==!1}isItemActive(e){return this.activeItemPath()?this.activeItemPath().some(i=>i.key===e.key):!1}isItemDisabled(e){return this.getItemProp(e,`disabled`)}isItemFocused(e){return this.focusedItemId===this.getItemId(e)}isItemGroup(e){return m(e.items)}_ptm(e,i){return this.$pcTieredMenu?this.$pcTieredMenu.ptm(e,i):this.ptm(e,i)}getPTOptions(e,i,n){return this._ptm(n,{context:{item:e.item,index:i,active:this.isItemActive(e),focused:this.isItemFocused(e),disabled:this.isItemDisabled(e)}})}onItemMouseEnter(e){if(this.autoDisplay){let{event:i,processedItem:n}=e;this.itemMouseEnter.emit({originalEvent:i,processedItem:n})}}onItemClick(e,i){this.getItemProp(i,`command`,{originalEvent:e,item:i.item}),this.itemClick.emit({originalEvent:e,processedItem:i,isFocus:!0})}onBeforeEnter(e){this.positionSubmenu(e.element)}onAfterLeave(){this.render.set(!1)}static ɵfac=function(i){return new(i||t)(H(Tt),H(Mn$1),H(Di$1(()=>Ue)))};static ɵcmp=zw({type:t,selectors:[[`ark-tieredMenuSub`],[`ark-tieredmenusub`]],viewQuery:function(i,n){if(i&1&&xm(ii,5),i&2){let o;aT(o=cT())&&(n.sublistViewChild=o.first)}},inputs:{visible:`visible`,items:`items`,itemTemplate:`itemTemplate`,root:[2,`root`,`root`,F_],autoDisplay:[2,`autoDisplay`,`autoDisplay`,F_],autoZIndex:[2,`autoZIndex`,`autoZIndex`,F_],baseZIndex:[2,`baseZIndex`,`baseZIndex`,L_],popup:[2,`popup`,`popup`,F_],menuId:`menuId`,ariaLabel:`ariaLabel`,ariaLabelledBy:`ariaLabelledBy`,level:[2,`level`,`level`,L_],focusedItemId:`focusedItemId`,activeItemPath:[1,`activeItemPath`],motionOptions:`motionOptions`,tabindex:[2,`tabindex`,`tabindex`,L_],inlineStyles:`inlineStyles`},outputs:{itemClick:`itemClick`,itemMouseEnter:`itemMouseEnter`,menuFocus:`menuFocus`,menuBlur:`menuBlur`,menuKeydown:`menuKeydown`},features:[GT([{provide:Ht,useExisting:Di$1(()=>t)},{provide:te,useExisting:Di$1(()=>t)}]),Xw([Te]),um],decls:1,vars:1,consts:[[`sublist`,``],[`listItem`,``],[`htmlLabel`,``],[`role`,`menu`,3,`class`,`id`,`tabindex`,`arkBind`,`style`,`arkMotion`,`arkMotionDisabled`,`arkMotionAppear`,`arkMotionName`,`arkMotionOptions`],[`role`,`menu`,3,`keydown`,`focus`,`blur`,`arkMotionOnBeforeEnter`,`arkMotionOnAfterLeave`,`id`,`tabindex`,`arkBind`,`arkMotion`,`arkMotionDisabled`,`arkMotionAppear`,`arkMotionName`,`arkMotionOptions`],[`ngFor`,``,3,`ngForOf`],[`role`,`separator`,3,`style`,`class`,`arkBind`,4,`ngIf`],[`role`,`menuitem`,3,`ngStyle`,`class`,`arkBind`,`arkTooltip`,`tooltipOptions`,`arkTooltipUnstyled`,4,`ngIf`],[`role`,`separator`,3,`arkBind`],[`role`,`menuitem`,3,`ngStyle`,`arkBind`,`arkTooltip`,`tooltipOptions`,`arkTooltipUnstyled`],[3,`click`,`mouseenter`,`arkBind`],[4,`ngIf`],[3,`items`,`itemTemplate`,`autoDisplay`,`menuId`,`visible`,`activeItemPath`,`focusedItemId`,`ariaLabelledBy`,`level`,`pt`,`motionOptions`,`unstyled`,`itemClick`,`itemMouseEnter`,4,`ngIf`],[`arkRipple`,``,3,`target`,`class`,`ngStyle`,`arkBind`,4,`ngIf`],[`arkRipple`,``,3,`routerLink`,`queryParams`,`routerLinkActive`,`routerLinkActiveOptions`,`target`,`class`,`ngStyle`,`fragment`,`queryParamsHandling`,`preserveFragment`,`skipLocationChange`,`replaceUrl`,`state`,`arkBind`,4,`ngIf`],[`arkRipple`,``,3,`target`,`ngStyle`,`arkBind`],[3,`class`,`ngStyle`,`arkBind`,4,`ngIf`],[3,`class`,`ngStyle`,`arkBind`,4,`ngIf`,`ngIfElse`],[3,`class`,4,`ngIf`],[3,`ngStyle`,`arkBind`],[3,`ngStyle`,`innerHTML`,`arkBind`],[`data-ark-icon`,`angle-right`,3,`class`,`arkBind`,4,`ngIf`],[4,`ngTemplateOutlet`],[`data-ark-icon`,`angle-right`,3,`arkBind`],[3,`aria-hidden`],[`arkRipple`,``,3,`routerLink`,`queryParams`,`routerLinkActive`,`routerLinkActiveOptions`,`target`,`ngStyle`,`fragment`,`queryParamsHandling`,`preserveFragment`,`skipLocationChange`,`replaceUrl`,`state`,`arkBind`],[4,`ngTemplateOutlet`,`ngTemplateOutletContext`],[3,`itemClick`,`itemMouseEnter`,`items`,`itemTemplate`,`autoDisplay`,`menuId`,`visible`,`activeItemPath`,`focusedItemId`,`ariaLabelledBy`,`level`,`pt`,`motionOptions`,`unstyled`]],template:function(i,n){i&1&&Gb(0,Ei,3,17,`ul`,3),i&2&&Wb(n.render()?0:-1)},dependencies:[t,AS,qy,yS,ES,DS,ys,Ht$1,ps,Oe,dt,pt$1,Te,S0,Kf,ve,vt,Qe$1],encapsulation:2})}return t})();var Ue=(()=>{class t extends ce{overlayService;componentName=`TieredMenu`;set model(e){this._model=e,this._processedItems=this.createProcessedItems(this._model||[])}get model(){return this._model}popup;style;styleClass;breakpoint=`960px`;autoZIndex=!0;baseZIndex=0;autoDisplay=!0;showTransitionOptions=`.12s cubic-bezier(0, 0, 0.2, 1)`;hideTransitionOptions=`.1s linear`;id;ariaLabel;ariaLabelledBy;disabled=!1;tabindex=0;appendTo=PV(void 0);motionOptions=PV(void 0);computedMotionOptions=f_(()=>r(r({},this.ptm(`motion`)),this.motionOptions()));onShow=new pt;onHide=new pt;rootmenu;containerViewChild;submenuIconTemplate;itemTemplate;templates;$appendTo=f_(()=>this.appendTo()||this.config.overlayAppendTo());render=$i$1(!1);container;outsideClickListener;resizeListener;scrollHandler;target;relatedTarget;visible;dirty=!1;focused=!1;activeItemPath=$i$1([]);number=$i$1(0);focusedItemInfo=$i$1({index:-1,level:0,parentKey:``,item:null});searchValue=``;searchTimeout;_processedItems;_model;_componentStyle=I(Ge);bindDirectiveInstance=I(Te,{self:!0});matchMediaListener;query;queryMatches=$i$1(!1);_submenuIconTemplate;_itemTemplate;get visibleItems(){let e=this.activeItemPath().find(i=>i.key===this.focusedItemInfo().parentKey);return e?e.items:this.processedItems}get processedItems(){return(!this._processedItems||!this._processedItems.length)&&(this._processedItems=this.createProcessedItems(this.model||[])),this._processedItems}get focusedItemId(){let e=this.focusedItemInfo();return e.item?.id?e.item.id:e.index!==-1?`${this.id}${m(e.parentKey)?`_`+e.parentKey:``}_${e.index}`:null}constructor(e){super(),this.overlayService=e,$f(()=>{let i=this.activeItemPath();m(i)?(this.bindOutsideClickListener(),this.bindResizeListener()):(this.unbindOutsideClickListener(),this.unbindResizeListener())})}onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}onInit(){this.bindMatchMediaListener(),this.id=this.id||xu(`pn_id_`)}onAfterContentInit(){this.templates?.forEach(e=>{switch(e.getType()){case`submenuicon`:this._submenuIconTemplate=e.template;break;case`item`:this._itemTemplate=e.template;break;default:this._itemTemplate=e.template}})}bindMatchMediaListener(){if(oH(this.platformId)&&!this.matchMediaListener){let e=window.matchMedia(`(max-width: ${this.breakpoint})`);this.query=e,this.queryMatches.set(e.matches),this.matchMediaListener=()=>{this.queryMatches.set(e.matches)},e.addEventListener(`change`,this.matchMediaListener)}}unbindMatchMediaListener(){this.matchMediaListener&&(this.query.removeEventListener(`change`,this.matchMediaListener),this.matchMediaListener=null)}createProcessedItems(e,i=0,n={},o=``){let l=[];return e&&e.forEach((Z,U)=>{let R=(o!==``?o+`_`:``)+U,J={item:Z,index:U,level:i,key:R,parent:n,parentKey:o};J.items=this.createProcessedItems(Z.items,i+1,J,R),l.push(J)}),l}getItemProp(e,i){return e?E(e[i]):void 0}getProccessedItemLabel(e){return e?this.getItemLabel(e.item):void 0}getItemLabel(e){return this.getItemProp(e,`label`)}isProcessedItemGroup(e){return e&&m(e.items)}isSelected(e){return this.activeItemPath().some(i=>i.key===e.key)}isValidSelectedItem(e){return this.isValidItem(e)&&this.isSelected(e)}isValidItem(e){return!!e&&!this.isItemDisabled(e.item)&&!this.isItemSeparator(e.item)&&this.isItemVisible(e.item)}isItemDisabled(e){return this.getItemProp(e,`disabled`)}isItemVisible(e){return this.getItemProp(e,`visible`)!==!1}isItemSeparator(e){return this.getItemProp(e,`separator`)}isItemMatched(e){return this.isValidItem(e)&&this.getProccessedItemLabel(e).toLocaleLowerCase().startsWith(this.searchValue.toLocaleLowerCase())}isProccessedItemGroup(e){return e&&m(e.items)}onOverlayClick(e){this.popup&&this.overlayService.add({originalEvent:e,target:this.el.nativeElement})}onItemClick(e){let{originalEvent:i,processedItem:n}=e,o=this.isProcessedItemGroup(n),l=A(n.parent);if(this.isSelected(n)){let{index:U,key:R,level:J,parentKey:je,item:De}=n;this.activeItemPath.set(this.activeItemPath().filter(ge=>R!==ge.key&&R.startsWith(ge.key))),this.focusedItemInfo.set({index:U,level:J,parentKey:je,item:De}),this.dirty=!0,$e(this.rootmenu?.sublistViewChild?.nativeElement)}else if(o)this.onItemChange(e);else{let U=l?n:this.activeItemPath().find(R=>R.parentKey===``);this.hide(i),this.changeFocusedItemIndex(i,U?.index??-1),$e(this.rootmenu?.sublistViewChild?.nativeElement)}}onItemMouseEnter(e){Ve()?this.onItemChange({event:e,processedItem:e.processedItem,focus:this.autoDisplay},`hover`):this.dirty&&this.onItemChange(e,`hover`)}onKeyDown(e){let i=e.metaKey||e.ctrlKey;switch(e.code){case`ArrowDown`:this.onArrowDownKey(e);break;case`ArrowUp`:this.onArrowUpKey(e);break;case`ArrowLeft`:this.onArrowLeftKey(e);break;case`ArrowRight`:this.onArrowRightKey(e);break;case`Home`:this.onHomeKey(e);break;case`End`:this.onEndKey(e);break;case`Space`:this.onSpaceKey(e);break;case`Enter`:this.onEnterKey(e);break;case`Escape`:this.onEscapeKey(e);break;case`Tab`:this.onTabKey(e);break;case`PageDown`:case`PageUp`:case`Backspace`:case`ShiftLeft`:case`ShiftRight`:break;default:!i&&ge(e.key)&&this.searchItems(e,e.key)}}onArrowDownKey(e){let i=this.focusedItemInfo().index!==-1?this.findNextItemIndex(this.focusedItemInfo().index):this.findFirstFocusedItemIndex();this.changeFocusedItemIndex(e,i),e.preventDefault()}onArrowRightKey(e){let i=this.visibleItems[this.focusedItemInfo().index],n=this.isProccessedItemGroup(i),o=i?.item;n&&(this.onItemChange({originalEvent:e,processedItem:i}),this.focusedItemInfo.set({index:-1,parentKey:i.key,item:o}),this.searchValue=``,this.onArrowDownKey(e)),e.preventDefault()}onArrowUpKey(e){if(e.altKey){if(this.focusedItemInfo().index!==-1){let i=this.visibleItems[this.focusedItemInfo().index];!this.isProccessedItemGroup(i)&&this.onItemChange({originalEvent:e,processedItem:i})}this.popup&&this.hide(e,!0),e.preventDefault()}else{let i=this.focusedItemInfo().index!==-1?this.findPrevItemIndex(this.focusedItemInfo().index):this.findLastFocusedItemIndex();this.changeFocusedItemIndex(e,i),e.preventDefault()}}onArrowLeftKey(e){let i=this.visibleItems[this.focusedItemInfo().index];if(!i){e.preventDefault();return}let n=this.activeItemPath().find(Z=>Z.key===i.parentKey);A(i.parent)||(this.focusedItemInfo.set({index:-1,parentKey:n?n.parentKey:``,item:i.item}),this.searchValue=``,this.onArrowDownKey(e));let l=this.activeItemPath().filter(Z=>Z.parentKey!==this.focusedItemInfo().parentKey);this.activeItemPath.set(l),e.preventDefault()}onHomeKey(e){this.changeFocusedItemIndex(e,this.findFirstItemIndex()),e.preventDefault()}onEndKey(e){this.changeFocusedItemIndex(e,this.findLastItemIndex()),e.preventDefault()}onSpaceKey(e){this.onEnterKey(e)}onEscapeKey(e){this.hide(e,!0),this.focusedItemInfo().index=this.findFirstFocusedItemIndex(),e.preventDefault()}onTabKey(e){if(this.focusedItemInfo().index!==-1){let i=this.visibleItems[this.focusedItemInfo().index];!this.isProccessedItemGroup(i)&&this.onItemChange({originalEvent:e,processedItem:i})}this.hide()}onEnterKey(e){if(this.focusedItemInfo().index!==-1){let i=Qt$1(this.rootmenu?.el?.nativeElement,`li[id="${`${this.focusedItemId}`}"]`),n=i&&(Qt$1(i,`[data-arkc-section="itemlink"]`)||Qt$1(i,`a,button`));if(n?n.click():i&&i.click(),!this.popup){let o=this.visibleItems[this.focusedItemInfo().index];!this.isProccessedItemGroup(o)&&(this.focusedItemInfo().index=this.findFirstFocusedItemIndex())}}e.preventDefault()}onItemChange(e,i){let{processedItem:n,isFocus:o}=e;if(A(n))return;let{index:l,key:Z,level:U,parentKey:R,items:J,item:je}=n,De=m(J),ge=this.activeItemPath().filter(dt=>dt.parentKey!==R&&dt.parentKey!==Z);De&&ge.push(n),this.focusedItemInfo.set({index:l,level:U,parentKey:R,item:je}),De&&(this.dirty=!0),o&&$e(this.rootmenu?.sublistViewChild?.nativeElement),!(i===`hover`&&this.queryMatches())&&this.activeItemPath.set(ge)}onMenuFocus(e){this.focused=!0,this.focusedItemInfo().index===-1&&this.popup}onMenuBlur(e){this.focused=!1,this.focusedItemInfo.set({index:-1,level:0,parentKey:``,item:null}),this.searchValue=``,this.dirty=!1}onOverlayBeforeEnter(e){this.popup&&(this.container=e.element,K(this.container,{position:`absolute`}),this.moveOnTop(),this.onShow.emit({}),this.$attrSelector&&this.container?.setAttribute(this.$attrSelector,``),this.appendOverlay(),this.alignOverlay())}onOverlayAfterEnter(){this.popup&&(this.bindOutsideClickListener(),this.bindResizeListener(),this.bindScrollListener(),this.scrollInView()),$e(this.rootmenu?.sublistViewChild?.nativeElement)}onOverlayAfterLeave(){this.restoreOverlayAppend(),this.onOverlayHide(),this.render.set(!1),this.onHide.emit({})}relativeAlign=!1;alignOverlay(){this.container&&this.target&&(this.relativeAlign?zt$1(this.container,this.target):Ut$1(this.container,this.target),rt$1(this.target)>rt$1(this.container)&&(this.container.style.minWidth=rt$1(this.target)+`px`))}appendOverlay(){this.$appendTo()&&this.$appendTo()!==`self`&&(this.$appendTo()===`body`?be(this.document.body,this.container):be(this.$appendTo(),this.container))}restoreOverlayAppend(){this.container&&this.$appendTo()!==`self`&&be(this.el.nativeElement,this.container)}moveOnTop(){this.autoZIndex&&br.set(`menu`,this.container,this.baseZIndex+this.config.zIndex.menu)}hide(e,i){this.popup&&(this.onHide.emit({}),this.visible=!1),this.activeItemPath.set([]),this.focusedItemInfo.set({index:-1,level:0,parentKey:``}),i&&$e(this.relatedTarget||this.target||this.rootmenu?.sublistViewChild?.nativeElement),this.dirty=!1}toggle(e){this.visible?this.hide(e,!0):this.show(e)}show(e,i){this.popup&&(this.visible=!0,this.target=this.target||e.currentTarget,this.relatedTarget=e.relatedTarget||null,this.relativeAlign=e?.relativeAlign||null),this.render.set(!0),this.focusedItemInfo.set({index:-1,level:0,parentKey:``}),i&&$e(this.rootmenu?.sublistViewChild?.nativeElement),this.cd.markForCheck()}searchItems(e,i){this.searchValue=(this.searchValue||``)+i;let n=-1,o=!1;return this.focusedItemInfo().index!==-1?(n=this.visibleItems.slice(this.focusedItemInfo().index).findIndex(l=>this.isItemMatched(l)),n=n===-1?this.visibleItems.slice(0,this.focusedItemInfo().index).findIndex(l=>this.isItemMatched(l)):n+this.focusedItemInfo().index):n=this.visibleItems.findIndex(l=>this.isItemMatched(l)),n!==-1&&(o=!0),n===-1&&this.focusedItemInfo().index===-1&&(n=this.findFirstFocusedItemIndex()),n!==-1&&this.changeFocusedItemIndex(e,n),this.searchTimeout&&clearTimeout(this.searchTimeout),this.searchTimeout=setTimeout(()=>{this.searchValue=``,this.searchTimeout=null},500),o}findLastFocusedItemIndex(){let e=this.findSelectedItemIndex();return e<0?this.findLastItemIndex():e}findLastItemIndex(){return he(this.visibleItems,e=>this.isValidItem(e))}findPrevItemIndex(e){let i=e>0?he(this.visibleItems.slice(0,e),n=>this.isValidItem(n)):-1;return i>-1?i:e}findNextItemIndex(e){let i=e<this.visibleItems.length-1?this.visibleItems.slice(e+1).findIndex(n=>this.isValidItem(n)):-1;return i>-1?i+e+1:e}findFirstFocusedItemIndex(){let e=this.findSelectedItemIndex();return e<0?this.findFirstItemIndex():e}findFirstItemIndex(){return this.visibleItems.findIndex(e=>this.isValidItem(e))}findSelectedItemIndex(){return this.visibleItems.findIndex(e=>this.isValidSelectedItem(e))}changeFocusedItemIndex(e,i){if(this.focusedItemInfo().index!==i){let n=this.focusedItemInfo();this.focusedItemInfo.set(s(r({},n),{item:this.visibleItems[i].item,index:i})),this.scrollInView()}}scrollInView(e=-1){let i=e!==-1?`${this.id}_${e}`:this.focusedItemId,n=Qt$1(this.rootmenu?.el?.nativeElement,`li[id="${i}"]`);n&&n.scrollIntoView&&n.scrollIntoView({block:`nearest`,inline:`nearest`})}bindScrollListener(){this.scrollHandler||(this.scrollHandler=new x(this.target,e=>{this.visible&&this.hide(e,!0)})),this.scrollHandler.bindScrollListener()}unbindScrollListener(){this.scrollHandler&&(this.scrollHandler.unbindScrollListener(),this.scrollHandler=null)}bindResizeListener(){oH(this.platformId)&&(this.resizeListener||(this.resizeListener=this.renderer.listen(this.document.defaultView,`resize`,e=>{Ve()||this.hide(e,!0)})))}bindOutsideClickListener(){oH(this.platformId)&&(this.outsideClickListener||(this.outsideClickListener=this.renderer.listen(this.document,`click`,e=>{let i=this.containerViewChild&&!this.containerViewChild.nativeElement.contains(e.target),n=this.popup?!(this.target&&(this.target===e.target||this.target.contains(e.target))):!0;i&&n&&this.hide()})))}unbindOutsideClickListener(){this.outsideClickListener&&(document.removeEventListener(`click`,this.outsideClickListener),this.outsideClickListener=null)}unbindResizeListener(){this.resizeListener&&(this.resizeListener(),this.resizeListener=null)}onOverlayHide(){this.unbindOutsideClickListener(),this.unbindResizeListener(),this.unbindScrollListener(),this.cd.destroyed||(this.target=null),this.container&&this.autoZIndex&&br.clear(this.container)}onDestroy(){this.popup&&(this.scrollHandler&&(this.scrollHandler.destroy(),this.scrollHandler=null),this.restoreOverlayAppend(),this.onOverlayHide()),this.unbindMatchMediaListener()}static ɵfac=function(i){return new(i||t)(H(Nf$1))};static ɵcmp=zw({type:t,selectors:[[`ark-tieredMenu`],[`ark-tieredmenu`],[`ark-tiered-menu`]],contentQueries:function(i,n,o){if(i&1&&Am(o,Pi,4)(o,Bi,4)(o,jf,4),i&2){let l;aT(l=cT())&&(n.submenuIconTemplate=l.first),aT(l=cT())&&(n.itemTemplate=l.first),aT(l=cT())&&(n.templates=l)}},viewQuery:function(i,n){if(i&1&&xm(Li,5)(Ni,5),i&2){let o;aT(o=cT())&&(n.rootmenu=o.first),aT(o=cT())&&(n.containerViewChild=o.first)}},inputs:{model:`model`,popup:[2,`popup`,`popup`,F_],style:`style`,styleClass:`styleClass`,breakpoint:`breakpoint`,autoZIndex:[2,`autoZIndex`,`autoZIndex`,F_],baseZIndex:[2,`baseZIndex`,`baseZIndex`,L_],autoDisplay:[2,`autoDisplay`,`autoDisplay`,F_],showTransitionOptions:`showTransitionOptions`,hideTransitionOptions:`hideTransitionOptions`,id:`id`,ariaLabel:`ariaLabel`,ariaLabelledBy:`ariaLabelledBy`,disabled:[2,`disabled`,`disabled`,F_],tabindex:[2,`tabindex`,`tabindex`,L_],appendTo:[1,`appendTo`],motionOptions:[1,`motionOptions`]},outputs:{onShow:`onShow`,onHide:`onHide`},features:[GT([Ge,{provide:Kt,useExisting:t},{provide:te,useExisting:t}]),Xw([Te]),um],decls:1,vars:1,consts:[[`container`,``],[`rootmenu`,``],[3,`id`,`class`,`ngStyle`,`arkBind`,`arkMotion`,`arkMotionName`,`arkMotionAppear`,`arkMotionDisabled`,`arkMotionOptions`],[3,`click`,`arkMotionOnBeforeEnter`,`arkMotionOnAfterEnter`,`arkMotionOnAfterLeave`,`id`,`ngStyle`,`arkBind`,`arkMotion`,`arkMotionName`,`arkMotionAppear`,`arkMotionDisabled`,`arkMotionOptions`],[3,`itemClick`,`menuFocus`,`menuBlur`,`menuKeydown`,`itemMouseEnter`,`root`,`visible`,`items`,`itemTemplate`,`menuId`,`tabindex`,`ariaLabel`,`ariaLabelledBy`,`baseZIndex`,`autoZIndex`,`autoDisplay`,`popup`,`focusedItemId`,`activeItemPath`,`pt`,`unstyled`,`motionOptions`]],template:function(i,n){i&1&&Gb(0,Vi,4,27,`div`,2),i&2&&Wb(n.render()||!n.popup?0:-1)},dependencies:[AS,DS,Fi,ys,dt,Te,Kf,ve,vt,Qe$1],encapsulation:2})}return t})();var xo=(()=>{class t{static ɵfac=function(i){return new(i||t)};static ɵmod=ml({type:t});static ɵinj=Ei$1({imports:[Ue,Kf,Kf]})}return t})();var Zt=`
    .ark-splitbutton {
        display: inline-flex;
        position: relative;
        border-radius: dt('splitbutton.border.radius');
    }

    .ark-splitbutton-button.ark-button {
        border-start-end-radius: 0;
        border-end-end-radius: 0;
        border-inline-end: 0 none;
    }

    .ark-splitbutton-button.ark-button:focus-visible,
    .ark-splitbutton-dropdown.ark-button:focus-visible {
        z-index: 1;
    }

    .ark-splitbutton-button.ark-button:not(:disabled):hover,
    .ark-splitbutton-button.ark-button:not(:disabled):active {
        border-inline-end: 0 none;
    }

    .ark-splitbutton-dropdown.ark-button {
        border-start-start-radius: 0;
        border-end-start-radius: 0;
    }

    .ark-splitbutton .ark-menu {
        min-width: 100%;
    }

    .ark-splitbutton-fluid {
        display: flex;
    }

    .ark-splitbutton-rounded .ark-splitbutton-dropdown.ark-button {
        border-start-end-radius: dt('splitbutton.rounded.border.radius');
        border-end-end-radius: dt('splitbutton.rounded.border.radius');
    }

    .ark-splitbutton-rounded .ark-splitbutton-button.ark-button {
        border-start-start-radius: dt('splitbutton.rounded.border.radius');
        border-end-start-radius: dt('splitbutton.rounded.border.radius');
    }

    .ark-splitbutton-raised {
        box-shadow: dt('splitbutton.raised.shadow');
    }
`;var $i={root:({instance:t})=>[`ark-splitbutton ark-component`,{"ark-splitbutton-raised":t.raised,"ark-splitbutton-rounded":t.rounded,"ark-splitbutton-outlined":t.outlined,"ark-splitbutton-text":t.text,[`ark-splitbutton-${t.size===`small`?`sm`:`lg`}`]:t.size}],pcButton:`ark-splitbutton-button`,pcDropdown:`ark-splitbutton-dropdown ark-button-icon-only`};var st=(()=>{class t extends Zr{name=`splitbutton`;style=Zt;classes=$i;static ɵfac=(()=>{let e;return function(n){return(e||(e=ih(t)))(n||t)}})();static ɵprov=V({token:t,factory:t.ɵfac})}return t})();var Ri=[`content`];var zi=[`dropdownicon`];var Hi=[`defaultbtn`];var Ki=[`menu`];function Zi(t,a){t&1&&_m(0)}function Gi(t,a){if(t&1){let e=tT();bl(0),Es(1,`button`,8),Mm(`click`,function(n){mf(e);let o=nT();return yf(o.onDefaultButtonClick(n))}),dm(2,Zi,1,0,`ng-container`,9),Il(),Tl()}if(t&2){let e=nT();hC(),TT(e.cx(`pcButton`)),Cm(`severity`,e.severity)(`text`,e.text)(`outlined`,e.outlined)(`size`,e.size)(`icon`,e.icon)(`iconPos`,e.iconPos)(`disabled`,e.disabled)(`arkAutoFocus`,e.autofocus)(`arkTooltip`,e.tooltip)(`arkTooltipUnstyled`,e.unstyled())(`tooltipOptions`,e.tooltipOptions)(`pt`,e.ptm(`pcButton`))(`unstyled`,e.unstyled()),Im(`tabindex`,e.tabindex)(`aria-label`,e.buttonProps?.ariaLabel||e.label),hC(),Cm(`ngTemplateOutlet`,e.contentTemplate||e._contentTemplate)}}function Ui(t,a){if(t&1){let e=tT();Es(0,`button`,10,2),Mm(`click`,function(n){mf(e);let o=nT();return yf(o.onDefaultButtonClick(n))}),Il()}if(t&2){let e=nT();TT(e.cx(`pcButton`)),Cm(`severity`,e.severity)(`text`,e.text)(`outlined`,e.outlined)(`size`,e.size)(`icon`,e.icon)(`iconPos`,e.iconPos)(`label`,e.label)(`disabled`,e.buttonDisabled)(`arkAutoFocus`,e.autofocus)(`arkTooltip`,e.tooltip)(`arkTooltipUnstyled`,e.unstyled())(`tooltipOptions`,e.tooltipOptions)(`pt`,e.ptm(`pcButton`))(`unstyled`,e.unstyled()),Im(`tabindex`,e.tabindex)(`aria-label`,e.buttonProps?.ariaLabel)}}function qi(t,a){if(t&1&&wm(0,`span`),t&2){let e=nT();TT(e.dropdownIcon)}}function Qi(t,a){t&1&&(Nf(),wm(0,`svg`,12))}function ji(t,a){}function Wi(t,a){t&1&&dm(0,ji,0,0,`ng-template`)}function Yi(t,a){if(t&1&&(bl(0),dm(1,Qi,1,0,`svg`,11)(2,Wi,1,0,null,9),Tl()),t&2){let e=nT();hC(),Cm(`ngIf`,!e.dropdownIconTemplate&&!e._dropdownIconTemplate),hC(),Cm(`ngTemplateOutlet`,e.dropdownIconTemplate||e._dropdownIconTemplate)}}var Gt=new T(`SPLITBUTTON_INSTANCE`);var lt=(()=>{class t extends ce{componentName=`SplitButton`;$pcSplitButton=I(Gt,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=I(Te,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}model;severity;raised=!1;rounded=!1;text=!1;outlined=!1;size=null;plain=!1;icon;iconPos=`left`;label;tooltip;tooltipOptions;styleClass;menuStyle;menuStyleClass;dropdownIcon;appendTo=PV(`body`);dir;expandAriaLabel;showTransitionOptions=`.12s cubic-bezier(0, 0, 0.2, 1)`;hideTransitionOptions=`.1s linear`;motionOptions=PV(void 0);computedMotionOptions=f_(()=>r(r({},this.ptm(`motion`)),this.motionOptions()));buttonProps;menuButtonProps;autofocus;set disabled(e){this._disabled=e??!1,this.buttonDisabled=e??!1,this.menuButtonDisabled=e??!1}get disabled(){return this._disabled}tabindex;menuButtonDisabled=!1;buttonDisabled=!1;onClick=new pt;onMenuHide=new pt;onMenuShow=new pt;onDropdownClick=new pt;buttonViewChild;menu;contentTemplate;dropdownIconTemplate;templates;ariaId;isExpanded=$i$1(!1);_disabled;_componentStyle=I(st);_contentTemplate;_dropdownIconTemplate;$appendTo=f_(()=>this.appendTo()||this.config.overlayAppendTo());onInit(){this.ariaId=xu(`pn_id_`)}onAfterContentInit(){this.templates?.forEach(e=>{switch(e.getType()){case`content`:this._contentTemplate=e.template;break;case`dropdownicon`:this._dropdownIconTemplate=e.template;break;default:this._contentTemplate=e.template}})}onDefaultButtonClick(e){this.onClick?.emit(e),this.menu?.hide()}onDropdownButtonClick(e){this.onDropdownClick.emit(e),this.menu?.toggle({currentTarget:this.el?.nativeElement,relativeAlign:this.$appendTo()==`self`})}onDropdownButtonKeydown(e){(e.code===`ArrowDown`||e.code===`ArrowUp`)&&(this.onDropdownButtonClick(),e.preventDefault())}onHide(){this.isExpanded.set(!1),this.onMenuHide.emit()}onShow(){this.isExpanded.set(!0),this.onMenuShow.emit()}static ɵfac=(()=>{let e;return function(n){return(e||(e=ih(t)))(n||t)}})();static ɵcmp=zw({type:t,selectors:[[`ark-splitbutton`],[`ark-splitButton`],[`ark-split-button`]],contentQueries:function(i,n,o){if(i&1&&Am(o,Ri,4)(o,zi,4)(o,jf,4),i&2){let l;aT(l=cT())&&(n.contentTemplate=l.first),aT(l=cT())&&(n.dropdownIconTemplate=l.first),aT(l=cT())&&(n.templates=l)}},viewQuery:function(i,n){if(i&1&&xm(Hi,5)(Ki,5),i&2){let o;aT(o=cT())&&(n.buttonViewChild=o.first),aT(o=cT())&&(n.menu=o.first)}},hostVars:3,hostBindings:function(i,n){i&2&&(Im(`data-ark-severity`,n.severity),TT(n.cn(n.cx(`root`),n.styleClass)))},inputs:{model:`model`,severity:`severity`,raised:[2,`raised`,`raised`,F_],rounded:[2,`rounded`,`rounded`,F_],text:[2,`text`,`text`,F_],outlined:[2,`outlined`,`outlined`,F_],size:`size`,plain:[2,`plain`,`plain`,F_],icon:`icon`,iconPos:`iconPos`,label:`label`,tooltip:`tooltip`,tooltipOptions:`tooltipOptions`,styleClass:`styleClass`,menuStyle:`menuStyle`,menuStyleClass:`menuStyleClass`,dropdownIcon:`dropdownIcon`,appendTo:[1,`appendTo`],dir:`dir`,expandAriaLabel:`expandAriaLabel`,showTransitionOptions:`showTransitionOptions`,hideTransitionOptions:`hideTransitionOptions`,motionOptions:[1,`motionOptions`],buttonProps:`buttonProps`,menuButtonProps:`menuButtonProps`,autofocus:[2,`autofocus`,`autofocus`,F_],disabled:[2,`disabled`,`disabled`,F_],tabindex:[2,`tabindex`,`tabindex`,L_],menuButtonDisabled:[2,`menuButtonDisabled`,`menuButtonDisabled`,F_],buttonDisabled:[2,`buttonDisabled`,`buttonDisabled`,F_]},outputs:{onClick:`onClick`,onMenuHide:`onMenuHide`,onMenuShow:`onMenuShow`,onDropdownClick:`onDropdownClick`},features:[GT([st,{provide:Gt,useExisting:t},{provide:te,useExisting:t}]),Xw([Te]),um],decls:8,vars:27,consts:[[`defaultButton`,``],[`menu`,``],[`defaultbtn`,``],[4,`ngIf`,`ngIfElse`],[`type`,`button`,`arkButton`,``,`arkRipple`,``,3,`click`,`keydown`,`size`,`severity`,`text`,`outlined`,`disabled`,`pt`,`unstyled`],[3,`class`,4,`ngIf`],[4,`ngIf`],[3,`onHide`,`onShow`,`id`,`popup`,`model`,`styleClass`,`appendTo`,`motionOptions`,`pt`,`unstyled`],[`type`,`button`,`arkButton`,``,`arkRipple`,``,3,`click`,`severity`,`text`,`outlined`,`size`,`icon`,`iconPos`,`disabled`,`arkAutoFocus`,`arkTooltip`,`arkTooltipUnstyled`,`tooltipOptions`,`pt`,`unstyled`],[4,`ngTemplateOutlet`],[`type`,`button`,`arkButton`,``,`arkRipple`,``,3,`click`,`severity`,`text`,`outlined`,`size`,`icon`,`iconPos`,`label`,`disabled`,`arkAutoFocus`,`arkTooltip`,`arkTooltipUnstyled`,`tooltipOptions`,`pt`,`unstyled`],[`data-ark-icon`,`chevron-down`,4,`ngIf`],[`data-ark-icon`,`chevron-down`]],template:function(i,n){if(i&1&&(dm(0,Gi,3,18,`ng-container`,3)(1,Ui,2,18,`ng-template`,null,0,c_),Es(3,`button`,4),Mm(`click`,function(l){return n.onDropdownButtonClick(l)})(`keydown`,function(l){return n.onDropdownButtonKeydown(l)}),dm(4,qi,1,2,`span`,5)(5,Yi,3,2,`ng-container`,6),Il(),Es(6,`ark-tieredmenu`,7,1),Mm(`onHide`,function(){return n.onHide()})(`onShow`,function(){return n.onShow()}),Il()),i&2){let o=lT(2);Cm(`ngIf`,n.contentTemplate||n._contentTemplate)(`ngIfElse`,o),hC(3),TT(n.cx(`pcDropdown`)),Cm(`size`,n.size)(`severity`,n.severity)(`text`,n.text)(`outlined`,n.outlined)(`disabled`,n.menuButtonDisabled)(`pt`,n.ptm(`pcDropdown`))(`unstyled`,n.unstyled()),Im(`aria-label`,n.menuButtonProps?.ariaLabel||n.expandAriaLabel)(`aria-haspopup`,n.menuButtonProps?.ariaHasPopup||!0)(`aria-expanded`,n.menuButtonProps?.ariaExpanded||n.isExpanded())(`aria-controls`,n.menuButtonProps?.ariaControls||n.ariaId),hC(),Cm(`ngIf`,n.dropdownIcon),hC(),Cm(`ngIf`,!n.dropdownIcon),hC(),wT(n.menuStyle),Cm(`id`,n.ariaId)(`popup`,!0)(`model`,n.model)(`styleClass`,n.menuStyleClass)(`appendTo`,n.$appendTo())(`motionOptions`,n.computedMotionOptions())(`pt`,n.ptm(`pcMenu`))(`unstyled`,n.unstyled())}},dependencies:[AS,yS,ES,U9,Ue,S1,We$1,Oe,dt,pt$1,Kf],encapsulation:2})}return t})();var Ut=(()=>{class t{static ɵfac=function(i){return new(i||t)};static ɵmod=ml({type:t});static ɵinj=Ei$1({imports:[lt,Kf,Kf]})}return t})();var qt=`
    .ark-toast {
        width: dt('toast.width');
        white-space: pre-line;
        word-break: break-word;
    }

    .ark-toast-message {
        margin: 0 0 1rem 0;
        display: grid;
        grid-template-rows: 1fr;
    }

    .ark-toast-message-icon {
        flex-shrink: 0;
        font-size: dt('toast.icon.size');
        width: dt('toast.icon.size');
        height: dt('toast.icon.size');
    }

    .ark-toast-message-content {
        display: flex;
        align-items: flex-start;
        padding: dt('toast.content.padding');
        gap: dt('toast.content.gap');
        min-height: 0;
        overflow: hidden;
        transition: padding 250ms ease-in;
    }

    .ark-toast-message-text {
        flex: 1 1 auto;
        display: flex;
        flex-direction: column;
        gap: dt('toast.text.gap');
    }

    .ark-toast-summary {
        font-weight: dt('toast.summary.font.weight');
        font-size: dt('toast.summary.font.size');
    }

    .ark-toast-detail {
        font-weight: dt('toast.detail.font.weight');
        font-size: dt('toast.detail.font.size');
    }

    .ark-toast-close-button {
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        position: relative;
        cursor: pointer;
        background: transparent;
        transition:
            background dt('toast.transition.duration'),
            color dt('toast.transition.duration'),
            outline-color dt('toast.transition.duration'),
            box-shadow dt('toast.transition.duration');
        outline-color: transparent;
        color: inherit;
        width: dt('toast.close.button.width');
        height: dt('toast.close.button.height');
        border-radius: dt('toast.close.button.border.radius');
        margin: -25% 0 0 0;
        right: -25%;
        padding: 0;
        border: none;
        user-select: none;
    }

    .ark-toast-close-button:dir(rtl) {
        margin: -25% 0 0 auto;
        left: -25%;
        right: auto;
    }

    .ark-toast-message-info,
    .ark-toast-message-success,
    .ark-toast-message-warn,
    .ark-toast-message-error,
    .ark-toast-message-secondary,
    .ark-toast-message-contrast {
        border-width: dt('toast.border.width');
        border-style: solid;
        backdrop-filter: blur(dt('toast.blur'));
        border-radius: dt('toast.border.radius');
    }

    .ark-toast-close-icon {
        font-size: dt('toast.close.icon.size');
        width: dt('toast.close.icon.size');
        height: dt('toast.close.icon.size');
    }

    .ark-toast-close-button:focus-visible {
        outline-width: dt('focus.ring.width');
        outline-style: dt('focus.ring.style');
        outline-offset: dt('focus.ring.offset');
    }

    .ark-toast-message-info {
        background: dt('toast.info.background');
        border-color: dt('toast.info.border.color');
        color: dt('toast.info.color');
        box-shadow: dt('toast.info.shadow');
    }

    .ark-toast-message-info .ark-toast-detail {
        color: dt('toast.info.detail.color');
    }

    .ark-toast-message-info .ark-toast-close-button:focus-visible {
        outline-color: dt('toast.info.close.button.focus.ring.color');
        box-shadow: dt('toast.info.close.button.focus.ring.shadow');
    }

    .ark-toast-message-info .ark-toast-close-button:hover {
        background: dt('toast.info.close.button.hover.background');
    }

    .ark-toast-message-success {
        background: dt('toast.success.background');
        border-color: dt('toast.success.border.color');
        color: dt('toast.success.color');
        box-shadow: dt('toast.success.shadow');
    }

    .ark-toast-message-success .ark-toast-detail {
        color: dt('toast.success.detail.color');
    }

    .ark-toast-message-success .ark-toast-close-button:focus-visible {
        outline-color: dt('toast.success.close.button.focus.ring.color');
        box-shadow: dt('toast.success.close.button.focus.ring.shadow');
    }

    .ark-toast-message-success .ark-toast-close-button:hover {
        background: dt('toast.success.close.button.hover.background');
    }

    .ark-toast-message-warn {
        background: dt('toast.warn.background');
        border-color: dt('toast.warn.border.color');
        color: dt('toast.warn.color');
        box-shadow: dt('toast.warn.shadow');
    }

    .ark-toast-message-warn .ark-toast-detail {
        color: dt('toast.warn.detail.color');
    }

    .ark-toast-message-warn .ark-toast-close-button:focus-visible {
        outline-color: dt('toast.warn.close.button.focus.ring.color');
        box-shadow: dt('toast.warn.close.button.focus.ring.shadow');
    }

    .ark-toast-message-warn .ark-toast-close-button:hover {
        background: dt('toast.warn.close.button.hover.background');
    }

    .ark-toast-message-error {
        background: dt('toast.error.background');
        border-color: dt('toast.error.border.color');
        color: dt('toast.error.color');
        box-shadow: dt('toast.error.shadow');
    }

    .ark-toast-message-error .ark-toast-detail {
        color: dt('toast.error.detail.color');
    }

    .ark-toast-message-error .ark-toast-close-button:focus-visible {
        outline-color: dt('toast.error.close.button.focus.ring.color');
        box-shadow: dt('toast.error.close.button.focus.ring.shadow');
    }

    .ark-toast-message-error .ark-toast-close-button:hover {
        background: dt('toast.error.close.button.hover.background');
    }

    .ark-toast-message-secondary {
        background: dt('toast.secondary.background');
        border-color: dt('toast.secondary.border.color');
        color: dt('toast.secondary.color');
        box-shadow: dt('toast.secondary.shadow');
    }

    .ark-toast-message-secondary .ark-toast-detail {
        color: dt('toast.secondary.detail.color');
    }

    .ark-toast-message-secondary .ark-toast-close-button:focus-visible {
        outline-color: dt('toast.secondary.close.button.focus.ring.color');
        box-shadow: dt('toast.secondary.close.button.focus.ring.shadow');
    }

    .ark-toast-message-secondary .ark-toast-close-button:hover {
        background: dt('toast.secondary.close.button.hover.background');
    }

    .ark-toast-message-contrast {
        background: dt('toast.contrast.background');
        border-color: dt('toast.contrast.border.color');
        color: dt('toast.contrast.color');
        box-shadow: dt('toast.contrast.shadow');
    }
    
    .ark-toast-message-contrast .ark-toast-detail {
        color: dt('toast.contrast.detail.color');
    }

    .ark-toast-message-contrast .ark-toast-close-button:focus-visible {
        outline-color: dt('toast.contrast.close.button.focus.ring.color');
        box-shadow: dt('toast.contrast.close.button.focus.ring.shadow');
    }

    .ark-toast-message-contrast .ark-toast-close-button:hover {
        background: dt('toast.contrast.close.button.hover.background');
    }

    .ark-toast-top-center {
        transform: translateX(-50%);
    }

    .ark-toast-bottom-center {
        transform: translateX(-50%);
    }

    .ark-toast-center {
        min-width: 20vw;
        transform: translate(-50%, -50%);
    }

    .ark-toast-message-enter-active {
        animation: ark-animate-toast-enter 300ms ease-out;
    }

    .ark-toast-message-leave-active {
        animation: ark-animate-toast-leave 250ms ease-in;
    }

    .ark-toast-message-leave-to .ark-toast-message-content {
        padding-top: 0;
        padding-bottom: 0;
    }

    @keyframes ark-animate-toast-enter {
        from {
            opacity: 0;
            transform: scale(0.6);
        }
        to {
            opacity: 1;
            grid-template-rows: 1fr;
        }
    }

     @keyframes ark-animate-toast-leave {
        from {
            opacity: 1;
        }
        to {
            opacity: 0;
            margin-bottom: 0;
            grid-template-rows: 0fr;
            transform: translateY(-100%) scale(0.6);
        }
    }
`;var Ji={root:({instance:t})=>{let{_position:a}=t;return{position:`fixed`,top:a===`top-right`||a===`top-left`||a===`top-center`?`20px`:a===`center`?`50%`:null,right:(a===`top-right`||a===`bottom-right`)&&`20px`,bottom:(a===`bottom-left`||a===`bottom-right`||a===`bottom-center`)&&`20px`,left:a===`top-left`||a===`bottom-left`?`20px`:a===`center`||a===`top-center`||a===`bottom-center`?`50%`:null}}};var en={root:({instance:t})=>[`ark-toast ark-component`,`ark-toast-${t._position}`],message:({instance:t})=>({"ark-toast-message":!0,"ark-toast-message-info":t.message.severity===`info`||t.message.severity===void 0,"ark-toast-message-warn":t.message.severity===`warn`,"ark-toast-message-error":t.message.severity===`error`,"ark-toast-message-success":t.message.severity===`success`,"ark-toast-message-secondary":t.message.severity===`secondary`,"ark-toast-message-contrast":t.message.severity===`contrast`}),messageContent:`ark-toast-message-content`,messageIcon:({instance:t})=>({"ark-toast-message-icon":!0,[`pi ${t.message.icon}`]:!!t.message.icon}),messageText:`ark-toast-message-text`,summary:`ark-toast-summary`,detail:`ark-toast-detail`,closeButton:`ark-toast-close-button`,closeIcon:({instance:t})=>({"ark-toast-close-icon":!0,[`pi ${t.message.closeIcon}`]:!!t.message.closeIcon})};var Se=(()=>{class t extends Zr{name=`toast`;style=qt;classes=en;inlineStyles=Ji;static ɵfac=(()=>{let e;return function(n){return(e||(e=ih(t)))(n||t)}})();static ɵprov=V({token:t,factory:t.ɵfac})}return t})();var tn=(t,a)=>({$implicit:t,closeFn:a});var nn=t=>({$implicit:t});function on(t,a){t&1&&_m(0)}function rn(t,a){if(t&1&&dm(0,on,1,0,`ng-container`,3),t&2){let e=nT();Cm(`ngTemplateOutlet`,e.headlessTemplate)(`ngTemplateOutletContext`,qT(2,tn,e.message,e.onCloseIconClick))}}function an(t,a){if(t&1&&wm(0,`span`,4),t&2){let e=nT(3);TT(e.cn(e.cx(`messageIcon`),e.message?.icon)),Cm(`arkBind`,e.ptm(`messageIcon`))}}function sn(t,a){if(t&1&&(Nf(),wm(0,`svg`,11)),t&2){let e=nT(4);TT(e.cx(`messageIcon`)),Cm(`arkBind`,e.ptm(`messageIcon`)),Im(`aria-hidden`,!0)}}function ln(t,a){if(t&1&&(Nf(),wm(0,`svg`,12)),t&2){let e=nT(4);TT(e.cx(`messageIcon`)),Cm(`arkBind`,e.ptm(`messageIcon`)),Im(`aria-hidden`,!0)}}function cn(t,a){if(t&1&&(Nf(),wm(0,`svg`,13)),t&2){let e=nT(4);TT(e.cx(`messageIcon`)),Cm(`arkBind`,e.ptm(`messageIcon`)),Im(`aria-hidden`,!0)}}function dn(t,a){if(t&1&&(Nf(),wm(0,`svg`,14)),t&2){let e=nT(4);TT(e.cx(`messageIcon`)),Cm(`arkBind`,e.ptm(`messageIcon`)),Im(`aria-hidden`,!0)}}function mn(t,a){if(t&1&&(Nf(),wm(0,`svg`,12)),t&2){let e=nT(4);TT(e.cx(`messageIcon`)),Cm(`arkBind`,e.ptm(`messageIcon`)),Im(`aria-hidden`,!0)}}function un(t,a){if(t&1&&Gb(0,sn,1,4,`svg`,7)(1,ln,1,4,`svg`,8)(2,cn,1,4,`svg`,9)(3,dn,1,4,`svg`,10)(4,mn,1,4,`svg`,8),t&2){let e,i=nT(3);Wb((e=i.message.severity)===`success`?0:e===`info`?1:e===`error`?2:e===`warn`?3:4)}}function pn(t,a){if(t&1&&(bl(0),Gb(1,an,1,3,`span`,2)(2,un,5,1),Es(3,`div`,6)(4,`div`,6),FT(5),Il(),Es(6,`div`,6),FT(7),Il()(),Tl()),t&2){let e=nT(2);hC(),Wb(e.message.icon?1:2),hC(2),Cm(`arkBind`,e.ptm(`messageText`))(`ngClass`,e.cx(`messageText`)),Im(`data-ark`,e.dataP),hC(),Cm(`arkBind`,e.ptm(`summary`))(`ngClass`,e.cx(`summary`)),Im(`data-ark`,e.dataP),hC(),_l(` `,e.message.summary,` `),hC(),Cm(`arkBind`,e.ptm(`detail`))(`ngClass`,e.cx(`detail`)),Im(`data-ark`,e.dataP),hC(),Zm(e.message.detail)}}function _n(t,a){t&1&&_m(0)}function fn(t,a){if(t&1&&wm(0,`span`,4),t&2){let e=nT(4);TT(e.cn(e.cx(`closeIcon`),e.message?.closeIcon)),Cm(`arkBind`,e.ptm(`closeIcon`))}}function hn(t,a){if(t&1&&dm(0,fn,1,3,`span`,17),t&2){let e=nT(3);Cm(`ngIf`,e.message.closeIcon)}}function gn(t,a){if(t&1&&(Nf(),wm(0,`svg`,18)),t&2){let e=nT(3);TT(e.cx(`closeIcon`)),Cm(`arkBind`,e.ptm(`closeIcon`)),Im(`aria-hidden`,!0)}}function bn(t,a){if(t&1){let e=tT();Es(0,`div`)(1,`button`,15),Mm(`click`,function(n){mf(e);let o=nT(2);return yf(o.onCloseIconClick(n))})(`keydown.enter`,function(n){mf(e);let o=nT(2);return yf(o.onCloseIconClick(n))}),Gb(2,hn,1,1,`span`,2)(3,gn,1,4,`svg`,16),Il()()}if(t&2){let e=nT(2);hC(),Cm(`arkBind`,e.ptm(`closeButton`)),Im(`class`,e.cx(`closeButton`))(`aria-label`,e.closeAriaLabel)(`data-ark`,e.dataP),hC(),Wb(e.message.closeIcon?2:3)}}function kn(t,a){if(t&1&&(Es(0,`div`,4),dm(1,pn,8,12,`ng-container`,5)(2,_n,1,0,`ng-container`,3),Gb(3,bn,4,5,`div`),Il()),t&2){let e=nT();TT(e.cn(e.cx(`messageContent`),e.message?.contentStyleClass)),Cm(`arkBind`,e.ptm(`messageContent`)),hC(),Cm(`ngIf`,!e.template),hC(),Cm(`ngTemplateOutlet`,e.template)(`ngTemplateOutletContext`,WT(7,nn,e.message)),hC(),Wb(e.message?.closable!==!1?3:-1)}}var In=[`message`];var yn=[`headless`];function xn(t,a){if(t&1){let e=tT();Es(0,`ark-toastItem`,1),Mm(`onClose`,function(n){mf(e);let o=nT();return yf(o.onMessageClose(n))})(`onAnimationEnd`,function(){mf(e);let n=nT();return yf(n.onAnimationEnd())})(`onAnimationStart`,function(){mf(e);let n=nT();return yf(n.onAnimationStart())}),Il()}if(t&2){let e=a.$implicit,i=a.index,n=nT();Cm(`message`,e)(`index`,i)(`life`,n.life)(`clearAll`,n.clearAllTrigger())(`template`,n.template||n._template)(`headlessTemplate`,n.headlessTemplate||n._headlessTemplate)(`pt`,n.pt)(`unstyled`,n.unstyled())(`motionOptions`,n.computedMotionOptions())}}var Qt=new T(`TOAST_INSTANCE`);var vn=(()=>{class t extends ce{zone;message;index;life;template;headlessTemplate;showTransformOptions;hideTransformOptions;showTransitionOptions;hideTransitionOptions;motionOptions=PV();clearAll=PV(null);onAnimationStart=LV();onAnimationEnd=LV();onBeforeEnter(e){this.onAnimationStart.emit(e.element)}onAfterLeave(e){!this.visible()&&!this.isDestroyed&&(this.onClose.emit({index:this.index,message:this.message}),this.isDestroyed||this.onAnimationEnd.emit(e.element))}onClose=new pt;_componentStyle=I(Se);timeout;visible=$i$1(void 0);isDestroyed=!1;isClosing=!1;constructor(e){super(),this.zone=e,$f(()=>{this.clearAll()&&this.visible.set(!1)})}onAfterViewInit(){this.message?.sticky&&this.visible.set(!0),this.initTimeout()}initTimeout(){this.message?.sticky||(this.clearTimeout(),this.zone.runOutsideAngular(()=>{this.visible.set(!0),this.timeout=setTimeout(()=>{this.visible.set(!1)},this.message?.life||this.life||3e3)}))}clearTimeout(){this.timeout&&(clearTimeout(this.timeout),this.timeout=null)}onMouseEnter(){this.clearTimeout()}onMouseLeave(){this.isClosing||this.initTimeout()}onCloseIconClick=e=>{this.isClosing=!0,this.clearTimeout(),this.visible.set(!1),e.preventDefault()};get closeAriaLabel(){return this.config.translation.aria?this.config.translation.aria.close:void 0}onDestroy(){this.isDestroyed=!0,this.clearTimeout(),this.visible.set(!1)}get dataP(){return this.cn({[this.message?.severity]:this.message?.severity})}static ɵfac=function(i){return new(i||t)(H(Ae))};static ɵcmp=zw({type:t,selectors:[[`ark-toastItem`]],inputs:{message:`message`,index:[2,`index`,`index`,L_],life:[2,`life`,`life`,L_],template:`template`,headlessTemplate:`headlessTemplate`,showTransformOptions:`showTransformOptions`,hideTransformOptions:`hideTransformOptions`,showTransitionOptions:`showTransitionOptions`,hideTransitionOptions:`hideTransitionOptions`,motionOptions:[1,`motionOptions`],clearAll:[1,`clearAll`]},outputs:{onAnimationStart:`onAnimationStart`,onAnimationEnd:`onAnimationEnd`,onClose:`onClose`},features:[GT([Se]),um],decls:4,vars:10,consts:[[`container`,``],[`role`,`alert`,`aria-live`,`assertive`,`aria-atomic`,`true`,3,`arkMotionOnBeforeEnter`,`arkMotionOnAfterLeave`,`mouseenter`,`mouseleave`,`arkMotion`,`arkMotionAppear`,`arkMotionName`,`arkMotionOptions`,`arkBind`],[3,`arkBind`,`class`],[4,`ngTemplateOutlet`,`ngTemplateOutletContext`],[3,`arkBind`],[4,`ngIf`],[3,`arkBind`,`ngClass`],[`data-ark-icon`,`check`,3,`arkBind`,`class`],[`data-ark-icon`,`info-circle`,3,`arkBind`,`class`],[`data-ark-icon`,`times-circle`,3,`arkBind`,`class`],[`data-ark-icon`,`exclamation-triangle`,3,`arkBind`,`class`],[`data-ark-icon`,`check`,3,`arkBind`],[`data-ark-icon`,`info-circle`,3,`arkBind`],[`data-ark-icon`,`times-circle`,3,`arkBind`],[`data-ark-icon`,`exclamation-triangle`,3,`arkBind`],[`type`,`button`,`autofocus`,``,3,`click`,`keydown.enter`,`arkBind`],[`data-ark-icon`,`times`,3,`arkBind`,`class`],[3,`arkBind`,`class`,4,`ngIf`],[`data-ark-icon`,`times`,3,`arkBind`]],template:function(i,n){i&1&&(Es(0,`div`,1,0),Mm(`arkMotionOnBeforeEnter`,function(l){return n.onBeforeEnter(l)})(`arkMotionOnAfterLeave`,function(l){return n.onAfterLeave(l)})(`mouseenter`,function(){return n.onMouseEnter()})(`mouseleave`,function(){return n.onMouseLeave()}),Gb(2,rn,1,5,`ng-container`)(3,kn,4,9,`div`,2),Il()),i&2&&(TT(n.cn(n.cx(`message`),n.message?.styleClass)),Cm(`arkMotion`,n.visible())(`arkMotionAppear`,!0)(`arkMotionName`,`ark-toast-message`)(`arkMotionOptions`,n.motionOptions())(`arkBind`,n.ptm(`message`)),Im(`id`,n.message?.id)(`data-ark`,n.dataP),hC(2),Wb(n.headlessTemplate?2:3))},dependencies:[AS,hS,yS,ES,je,b2,J2,B3,P3,Kf,Te,vt,Qe$1],encapsulation:2})}return t})();var ct=(()=>{class t extends ce{componentName=`Toast`;$pcToast=I(Qt,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=I(Te,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}key;autoZIndex=!0;baseZIndex=0;life=3e3;styleClass;get position(){return this._position}set position(e){this._position=e,this.cd.markForCheck()}preventOpenDuplicates=!1;preventDuplicates=!1;showTransformOptions=`translateY(100%)`;hideTransformOptions=`translateY(-100%)`;showTransitionOptions=`300ms ease-out`;hideTransitionOptions=`250ms ease-in`;motionOptions=PV(void 0);computedMotionOptions=f_(()=>r(r({},this.ptm(`motion`)),this.motionOptions()));breakpoints;onClose=new pt;template;headlessTemplate;messageSubscription;clearSubscription;messages;messagesArchieve;_position=`top-right`;messageService=I(Of);_componentStyle=I(Se);styleElement;id=xu(`pn_id_`);templates;clearAllTrigger=$i$1(null);constructor(){super()}onInit(){this.messageSubscription=this.messageService.messageObserver.subscribe(e=>{if(e)if(Array.isArray(e)){let i=e.filter(n=>this.canAdd(n));this.add(i)}else this.canAdd(e)&&this.add([e])}),this.clearSubscription=this.messageService.clearObserver.subscribe(e=>{e?this.key===e&&this.clearAll():this.clearAll(),this.cd.markForCheck()})}clearAll(){this.clearAllTrigger.set({})}_template;_headlessTemplate;onAfterContentInit(){this.templates?.forEach(e=>{switch(e.getType()){case`message`:this._template=e.template;break;case`headless`:this._headlessTemplate=e.template;break;default:this._template=e.template}})}onAfterViewInit(){this.breakpoints&&this.createStyle()}add(e){this.messages=this.messages?[...this.messages,...e]:[...e],this.preventDuplicates&&(this.messagesArchieve=this.messagesArchieve?[...this.messagesArchieve,...e]:[...e]),this.cd.markForCheck()}canAdd(e){let i=this.key===e.key;return i&&this.preventOpenDuplicates&&(i=!this.containsMessage(this.messages,e)),i&&this.preventDuplicates&&(i=!this.containsMessage(this.messagesArchieve,e)),i}containsMessage(e,i){return e?e.find(n=>n.summary===i.summary&&n.detail==i.detail&&n.severity===i.severity)!=null:!1}onMessageClose(e){this.messages?.splice(e.index,1),this.onClose.emit({message:e.message}),this.onAnimationEnd(),this.cd.detectChanges()}onAnimationStart(){this.renderer.setAttribute(this.el?.nativeElement,this.id,``),this.autoZIndex&&this.el?.nativeElement.style.zIndex===``&&br.set(`modal`,this.el?.nativeElement,this.baseZIndex||this.config.zIndex.modal)}onAnimationEnd(){this.autoZIndex&&A(this.messages)&&br.clear(this.el?.nativeElement)}createStyle(){if(!this.styleElement){this.styleElement=this.renderer.createElement(`style`),this.styleElement.type=`text/css`,Ue$1(this.styleElement,`nonce`,this.config?.csp()?.nonce),this.renderer.appendChild(this.document.head,this.styleElement);let e=``;for(let i in this.breakpoints){let n=``;for(let o in this.breakpoints[i])n+=o+`:`+this.breakpoints[i][o]+` !important;`;e+=`
                    @media screen and (max-width: ${i}) {
                        .ark-toast[${this.id}] {
                           ${n}
                        }
                    }
                `}this.renderer.setProperty(this.styleElement,`innerHTML`,e),Ue$1(this.styleElement,`nonce`,this.config?.csp()?.nonce)}}destroyStyle(){this.styleElement&&(this.renderer.removeChild(this.document.head,this.styleElement),this.styleElement=null)}onDestroy(){this.messageSubscription&&this.messageSubscription.unsubscribe(),this.el&&this.autoZIndex&&br.clear(this.el.nativeElement),this.clearSubscription&&this.clearSubscription.unsubscribe(),this.destroyStyle()}get dataP(){return this.cn({[this.position]:this.position})}static ɵfac=function(i){return new(i||t)};static ɵcmp=zw({type:t,selectors:[[`ark-toast`]],contentQueries:function(i,n,o){if(i&1&&Am(o,In,5)(o,yn,5)(o,jf,4),i&2){let l;aT(l=cT())&&(n.template=l.first),aT(l=cT())&&(n.headlessTemplate=l.first),aT(l=cT())&&(n.templates=l)}},hostVars:5,hostBindings:function(i,n){i&2&&(Im(`data-ark`,n.dataP),wT(n.sx(`root`)),TT(n.cn(n.cx(`root`),n.styleClass)))},inputs:{key:`key`,autoZIndex:[2,`autoZIndex`,`autoZIndex`,F_],baseZIndex:[2,`baseZIndex`,`baseZIndex`,L_],life:[2,`life`,`life`,L_],styleClass:`styleClass`,position:`position`,preventOpenDuplicates:[2,`preventOpenDuplicates`,`preventOpenDuplicates`,F_],preventDuplicates:[2,`preventDuplicates`,`preventDuplicates`,F_],showTransformOptions:`showTransformOptions`,hideTransformOptions:`hideTransformOptions`,showTransitionOptions:`showTransitionOptions`,hideTransitionOptions:`hideTransitionOptions`,motionOptions:[1,`motionOptions`],breakpoints:`breakpoints`},outputs:{onClose:`onClose`},features:[GT([Se,{provide:Qt,useExisting:t},{provide:te,useExisting:t}]),Xw([Te]),um],decls:1,vars:1,consts:[[3,`message`,`index`,`life`,`clearAll`,`template`,`headlessTemplate`,`pt`,`unstyled`,`motionOptions`,`onClose`,`onAnimationEnd`,`onAnimationStart`,4,`ngFor`,`ngForOf`],[3,`onClose`,`onAnimationEnd`,`onAnimationStart`,`message`,`index`,`life`,`clearAll`,`template`,`headlessTemplate`,`pt`,`unstyled`,`motionOptions`]],template:function(i,n){i&1&&dm(0,xn,1,9,`ark-toastItem`,0),i&2&&Cm(`ngForOf`,n.messages)},dependencies:[AS,qy,vn,Kf],encapsulation:2})}return t})();var jt=(()=>{class t{static ɵfac=function(i){return new(i||t)};static ɵmod=ml({type:t});static ɵinj=Ei$1({imports:[ct,Kf,Kf]})}return t})();var Wt=(()=>{class t{componentName=PV(``);docType=PV(`component`);router=I(q);messageService=I(Of);document=I(Be);platformId=I(FD);markdownContent=``;menuItems=[];get baseUrl(){return oH(this.platformId)?new URL(`./`,this.document.baseURI).toString().replace(/\/$/,``):`https://emanuelcchagas.github.io/ark-ng`}get currentComponentName(){if(this.componentName())return this.componentName();let e=this.router.url.split(`/`).filter(Boolean);return e[e.length-1]?.split(`#`)[0]||``}get routePath(){let e=this.router.url.split(`#`)[0];return e.startsWith(`/`)?e.slice(1):e}get markdownLink(){return this.docType()===`page`?`${this.baseUrl}/llms/pages/${this.currentComponentName.toLowerCase()}.md`:`${this.baseUrl}/llms/components/${this.currentComponentName.toLowerCase()}.md`}get githubLink(){return this.docType()===`page`?`https://github.com/EmanuelCChagas/ark-ng/tree/main/apps/showcase/doc/${this.routePath||this.currentComponentName}/`:this.currentComponentName?`https://github.com/EmanuelCChagas/ark-ng/tree/main/apps/showcase/doc/${this.currentComponentName}/`:`https://github.com/EmanuelCChagas/ark-ng/tree/main/apps/showcase/`}get chatGPTLink(){let e=`Read ${this.markdownLink}, I want to ask questions about it.`;return`https://chatgpt.com/?hints=search&q=${encodeURIComponent(e)}`}get claudeLink(){let e=`Read ${this.markdownLink}, I want to ask questions about it.`;return`https://claude.ai/new?q=${encodeURIComponent(e)}`}ngOnInit(){this.menuItems=[{label:`Copy Markdown Link`,icon:`pi pi-link`,command:()=>this.copyMarkdownLink()},{label:`Open in GitHub`,icon:`pi pi-github`,command:()=>this.openGithub()},{label:`Open in ChatGPT`,icon:`pi pi-comments`,command:()=>this.openChatGPT()},{label:`Open in Claude`,icon:`pi pi-comment`,command:()=>this.openClaude()}],oH(this.platformId)&&setTimeout(()=>this.loadMarkdownContent(),500)}async loadMarkdownContent(){if(oH(this.platformId))try{let e=await fetch(this.markdownLink);e.ok&&(this.markdownContent=await e.text())}catch(e){console.error(`Failed to load markdown content:`,e)}}async copyMarkdown(){if(oH(this.platformId)){if(!this.markdownContent){this.messageService.add({severity:`warn`,summary:`Loading`,detail:`Markdown content is still loading. Please try again.`,life:2e3});return}try{await navigator.clipboard.writeText(this.markdownContent),this.messageService.add({severity:`success`,summary:`Copied`,detail:`Markdown content copied to clipboard`,life:2e3})}catch(e){console.error(`Failed to copy markdown:`,e),this.messageService.add({severity:`error`,summary:`Error`,detail:`Failed to copy markdown content`,life:3e3})}}}async copyMarkdownLink(){if(oH(this.platformId))try{await navigator.clipboard.writeText(this.markdownLink),this.messageService.add({severity:`success`,summary:`Link Copied`,detail:`Markdown link copied to clipboard`,life:2e3})}catch(e){console.error(`Failed to copy link:`,e),this.messageService.add({severity:`error`,summary:`Error`,detail:`Failed to copy link`,life:3e3})}}openGithub(){oH(this.platformId)&&window.open(this.githubLink,`_blank`,`noopener,noreferrer`)}openChatGPT(){oH(this.platformId)&&window.open(this.chatGPTLink,`_blank`,`noopener,noreferrer`)}openClaude(){oH(this.platformId)&&window.open(this.claudeLink,`_blank`,`noopener,noreferrer`)}static ɵfac=function(i){return new(i||t)};static ɵcmp=zw({type:t,selectors:[[`app-doccopymarkdown`]],inputs:{componentName:[1,`componentName`],docType:[1,`docType`]},features:[GT([Of])],decls:2,vars:2,consts:[[`position`,`top-right`],[`label`,`Copy Markdown`,`icon`,`pi pi-copy`,`severity`,`secondary`,`outlined`,``,`appendTo`,`body`,3,`onClick`,`model`,`menuStyleClass`]],template:function(i,n){i&1&&(wm(0,`ark-toast`,0),Es(1,`ark-splitbutton`,1),Mm(`onClick`,function(){return n.copyMarkdown()}),Il()),i&2&&(hC(),Cm(`model`,n.menuItems)(`menuStyleClass`,`min-w-56`))},dependencies:[AS,Ut,lt,jt,ct],encapsulation:2})}return t})();function Cn(t,a){if(t&1&&wm(0,`app-doccopymarkdown`,4),t&2){let e=nT();Cm(`componentName`,e.componentName)(`docType`,e.docType)}}var Yt=(()=>{class t{header;description;docs;componentName=``;docType=`component`;static ɵfac=function(i){return new(i||t)};static ɵcmp=zw({type:t,selectors:[[`app-docfeaturessection`]],hostVars:2,hostBindings:function(i,n){i&2&&Vm(`doc-tabpanel`,!0)},inputs:{header:`header`,description:`description`,docs:`docs`,componentName:`componentName`,docType:`docType`},decls:10,vars:5,consts:[[1,`doc-main`],[1,`doc-intro`],[1,`grid`,`grid-cols-[1fr_auto]`,`gap-2`,`items-start`],[1,`m-0`],[1,`flex`,`items-center`,`gap-4`,`relative`,`row-start-3`,`sm:row-start-1`,`sm:col-start-2`,3,`componentName`,`docType`],[1,`col-span-2`],[3,`docs`]],template:function(i,n){i&1&&(Es(0,`div`,0)(1,`div`,1)(2,`div`,2)(3,`h1`,3),FT(4),Il(),Gb(5,Cn,1,2,`app-doccopymarkdown`,4),Es(6,`p`,5),FT(7),Il()()(),wm(8,`app-docsection`,6),Il(),wm(9,`app-docsection-nav`,6)),i&2&&(hC(4),Zm(n.header),hC(),Wb(n.componentName||n.docType===`page`?5:-1),hC(2),Zm(n.description),hC(),Cm(`docs`,n.docs),hC(),Cm(`docs`,n.docs))},dependencies:[We$2,De,Wt],encapsulation:2})}return t})();var wn=()=>[DS,import(`./chunk-CeE1V1qB.js`).then(t=>t.AppDocApiSection)];var Mn=()=>[DS,import(`./chunk-8GbwsXDt.js`).then(t=>t.AppDocThemingSection)];var Sn=()=>[DS,import(`./chunk-oPKUbGiB.js`).then(t=>t.AppDocPtSection)];var qe=t=>({"doc-tabmenu-active":t});var Qe=t=>({display:t});function Dn(t,a){if(t&1){let e=tT();Es(0,`li`,2)(1,`button`,5),Mm(`click`,function(){mf(e);let n=nT();return yf(n.activateTab(0))}),FT(2,`FEATURES`),Il()()}if(t&2){let e=nT();Cm(`ngClass`,WT(1,qe,e.docService.activeTab()===0))}}function On(t,a){if(t&1){let e=tT();Es(0,`li`,2)(1,`button`,5),Mm(`click`,function(){mf(e);let n=nT();return yf(n.activateTab(1))}),FT(2,`API`),Il()()}if(t&2){let e=nT();Cm(`ngClass`,WT(1,qe,e.docService.activeTab()===1))}}function An(t,a){if(t&1){let e=tT();Es(0,`li`,2)(1,`button`,5),Mm(`click`,function(){mf(e);let n=nT();return yf(n.activateTab(2))}),FT(2,`THEMING`),Il()()}if(t&2){let e=nT();Cm(`ngClass`,WT(1,qe,e.docService.activeTab()===2))}}function En(t,a){if(t&1){let e=tT();Es(0,`li`,2)(1,`button`,5),Mm(`click`,function(){mf(e);let n=nT();return yf(n.activateTab(3))}),FT(2,`PASSTHROUGH`),Il()()}if(t&2){let e=nT();Cm(`ngClass`,WT(1,qe,e.docService.activeTab()===3))}}function Pn(t,a){if(t&1&&wm(0,`app-docfeaturessection`,4),t&2){let e=nT();Cm(`header`,e.header()??e._componentName())(`description`,e.description())(`docs`,e.docs())(`componentName`,e.isComponentDoc()?e._componentName():``)(`docType`,e.docType())(`ngStyle`,WT(6,Qe,e.docService.activeTab()===0?`flex`:`none`))}}function Bn(t,a){if(t&1&&wm(0,`app-docapisection`,6),t&2){let e=nT(2);Cm(`docs`,e.apiDocs())(`header`,e.header()??e._componentName())(`ngStyle`,WT(3,Qe,e.docService.activeTab()===1?`flex`:`none`))}}function Ln(t,a){if(t&1&&(fm(0,Bn,1,5),Lb(1,0,wn)),t&2){let e=nT();hC(),Pb(e.docService.activeTab()===1)}}function Nn(t,a){if(t&1&&wm(0,`app-docthemingsection`,7),t&2){let e=nT(2);Cm(`header`,e.header())(`docs`,e.themeDocs())(`componentName`,e._componentName())(`ngStyle`,WT(4,Qe,e.docService.activeTab()===2?`flex`:`none`))}}function Vn(t,a){if(t&1&&(fm(0,Nn,1,6),Lb(1,0,Mn)),t&2){let e=nT();hC(),Pb(e.docService.activeTab()===2)}}function Fn(t,a){if(t&1&&wm(0,`app-docptsection`,8),t&2){let e=nT(2);Cm(`ptComponent`,e.ptDocs())(`componentName`,e._componentName())(`ngStyle`,WT(3,Qe,e.docService.activeTab()===3?`flex`:`none`))}}function $n(t,a){if(t&1&&(fm(0,Fn,1,5),Lb(1,0,Sn)),t&2){let e=nT();hC(),Pb(e.docService.activeTab()===3)}}var ta=(()=>{class t{docTitle=PV(``);docs=PV();description=PV(``);apiDocs=PV();themeDocs=PV(``);header=PV(``);componentName=PV(``);docType=PV(`component`);_componentName=f_(()=>this.componentName()||this.themeDocs()||this.header());isComponentDoc=f_(()=>!!(this.docs()&&(this.apiDocs()||this.themeDocs()||this.ptDocs())));ptDocs=PV();docService=I(rt);activeTab=$i$1(0);router=I(q);titleService=I(Eo);metaService=I(mo);scrollListener;renderer=I(Mn$1);document=I(Be);ngOnInit(){this.navigate()}ngOnChanges(e){if(e.docTitle&&e.docTitle.currentValue){let i=String(e.docTitle.currentValue).replace(/PrimeNG/g,`ArkNG`);this.titleService.setTitle(i.includes(`ArkNG`)?i:`${i} - ArkNG`)}e.description&&e.description.currentValue&&this.metaService.updateTag({name:`description`,content:String(e.description.currentValue).replace(/PrimeNG/g,`ArkNG`)})}activateTab(e){this.docService.activeTab.set(e)}navigate(){this.router.url.includes(`#api`)&&this.activateTab(1),(this.router.url.toLowerCase().includes(`classes`)||this.router.url.toLowerCase().includes(`designtokens`))&&this.activateTab(2),this.router.url.includes(`#pt`)&&this.activateTab(3)}ngOnDestroy(){this.activateTab(0)}static ɵfac=function(i){return new(i||t)};static ɵcmp=zw({type:t,selectors:[[`app-doc`]],inputs:{docTitle:[1,`docTitle`],docs:[1,`docs`],description:[1,`description`],apiDocs:[1,`apiDocs`],themeDocs:[1,`themeDocs`],header:[1,`header`],componentName:[1,`componentName`],docType:[1,`docType`],ptDocs:[1,`ptDocs`]},features:[GT([rt]),Cs],decls:11,vars:8,consts:[[1,`doc-component`],[1,`doc-tabmenu`],[3,`ngClass`],[1,`doc-tabpanels`],[3,`header`,`description`,`docs`,`componentName`,`docType`,`ngStyle`],[`type`,`button`,3,`click`],[1,`doc-tabpanel`,3,`docs`,`header`,`ngStyle`],[1,`doc-tabpanel`,3,`header`,`docs`,`componentName`,`ngStyle`],[1,`doc-tabpanel`,3,`ptComponent`,`componentName`,`ngStyle`]],template:function(i,n){i&1&&(Es(0,`div`,0)(1,`ul`,1),Gb(2,Dn,3,3,`li`,2),Gb(3,On,3,3,`li`,2),Gb(4,An,3,3,`li`,2),Gb(5,En,3,3,`li`,2),Il(),Es(6,`div`,3),Gb(7,Pn,1,8,`app-docfeaturessection`,4),Gb(8,Ln,3,1),Gb(9,Vn,3,1),Gb(10,$n,3,1),Il()()),i&2&&(hC(2),Wb(n.isComponentDoc()?2:-1),hC(),Wb(n.apiDocs()?3:-1),hC(),Wb(n.themeDocs()?4:-1),hC(),Wb(n.ptDocs()?5:-1),hC(2),Wb(n.docs()?7:-1),hC(),Wb(n.apiDocs()?8:-1),hC(),Wb(n.themeDocs()?9:-1),hC(),Wb(n.ptDocs()?10:-1))},dependencies:[AS,hS,DS,Yt],encapsulation:2})}return t})();export{lt as a,xo as c,jt as i,Ut as n,rt as o,ct as r,ta as s,Ue as t};