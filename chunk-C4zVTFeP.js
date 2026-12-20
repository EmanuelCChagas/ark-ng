import{$a as hS,$i as Ph,Aa as Zy,Ai as I,Ba as bm,Bo as xm,Ca as Xw,Ci as F_,Cn as I0,Co as tT,Ea as Ym,Fn as S0,Fo as wm,Fr as ce,Gi as Mm,Gr as Zf,Ha as cT,Hr as Qf,Ir as te,Is as ge,Ji as Om,Jo as zw,Ko as zT,Lo as xS,Ls as he,Ma as _l,Ms as br,Na as aI,Ni as Im,Oo as vf,Pa as aT,Pr as Te,Qa as hC,Si as FT,Sr as se,Ti as Gb,Tn as Ie,Ua as c_,Uo as yf,Vi as L_,Vo as yS,Vs as m,Wo as yl,Xi as P,Ya as fm,Yo as $e,Zo as A,Zr as re,Zs as xu,_ as Ht$1,_a as Vm,_i as Di$1,aa as Sm,ai as Af,ar as st,b as q,ba as Wb,bi as Es,br as Ge,ca as Tl,co as lT,dt as pt$1,eo as ht$1,es as E,fi as Cl,fo as nT,ia as Sl,ji as IS,jo as wT,l as ha,lo as lm,ma as Uf,mo as oH,ni as $i,nr as q9,oa as T,oi as B,pi as Cm,qi as Nm,sa as TT,u as ta,ut as dt$1,va as WT,vi as ES,wi as GT,ws as Ve,x as ys,xo as sh,xr as Oe,y as ps,yi as Ei$1,yr as Ce,ys as Qt$1}from"./main-YKVHQFDT.js";import{t as ve}from"./chunk-C3LWyvml.js";import{n as le$1,t as Y}from"./chunk-CzE3k3jB.js";import{o as rt,s as ta$1}from"./chunk-DmzuOfK-.js";import{n as za,t as va$1}from"./chunk-DI4RYcpO.js";import{i as q$1,t as We}from"./chunk-CMVKuj3C.js";var dt=(()=>{class i{static ɵfac=function(t){return new(t||i)};static ɵcmp=zw({type:i,selectors:[[`accessibility-doc`]],decls:125,vars:0,consts:[[1,`doc-tablewrapper`],[1,`doc-table`]],template:function(t,n){t&1&&(Es(0,`div`)(1,`app-docsectiontext`)(2,`h3`),FT(3,`Screen Reader`),Cl(),Es(4,`p`),FT(5,` MegaMenu component uses the `),Es(6,`i`),FT(7,`menubar`),Cl(),FT(8,` role along with `),Es(9,`i`),FT(10,`aria-orientation`),Cl(),FT(11,` and the value to describe the component can either be provided with `),Es(12,`i`),FT(13,`aria-labelledby`),Cl(),FT(14,` or `),Es(15,`i`),FT(16,`aria-label`),Cl(),FT(17,` props. Each list item has a `),Es(18,`i`),FT(19,`presentation`),Cl(),FT(20,` role whereas anchor elements have a `),Es(21,`i`),FT(22,`menuitem`),Cl(),FT(23,` role with `),Es(24,`i`),FT(25,`aria-label`),Cl(),FT(26,` referring to the label of the item and `),Es(27,`i`),FT(28,`aria-disabled`),Cl(),FT(29,` defined if the item is disabled. A submenu within a MegaMenu uses the `),Es(30,`i`),FT(31,`menu`),Cl(),FT(32,` role with an `),Es(33,`i`),FT(34,`aria-labelledby`),Cl(),FT(35,` defined as the id of the submenu root menuitem label. In addition, root menuitems that open a submenu have `),Es(36,`i`),FT(37,`aria-haspopup`),Cl(),FT(38,`, `),Es(39,`i`),FT(40,`aria-expanded`),Cl(),FT(41,` and `),Es(42,`i`),FT(43,`aria-controls`),Cl(),FT(44,` to define the relation between the item and the submenu. `),Cl(),Es(45,`h3`),FT(46,`Keyboard Support`),Cl(),Es(47,`div`,0)(48,`table`,1)(49,`thead`)(50,`tr`)(51,`th`),FT(52,`Key`),Cl(),Es(53,`th`),FT(54,`Function`),Cl()()(),Es(55,`tbody`)(56,`tr`)(57,`td`)(58,`i`),FT(59,`tab`),Cl()(),Es(60,`td`),FT(61,`Add focus to the first item if focus moves in to the menu. If the focus is already within the menu, focus moves to the next focusable item in the page tab sequence.`),Cl()(),Es(62,`tr`)(63,`td`)(64,`i`),FT(65,`shift`),Cl(),FT(66,` + `),Es(67,`i`),FT(68,`tab`),Cl()(),Es(69,`td`),FT(70,`Add focus to the last item if focus moves in to the menu. If the focus is already within the menu, focus moves to the previous focusable item in the page tab sequence.`),Cl()(),Es(71,`tr`)(72,`td`)(73,`i`),FT(74,`enter`),Cl()(),Es(75,`td`),FT(76,`If menuitem has a submenu, toggles the visibility of the submenu otherwise activates the menuitem and closes all open overlays.`),Cl()(),Es(77,`tr`)(78,`td`)(79,`i`),FT(80,`space`),Cl()(),Es(81,`td`),FT(82,`If menuitem has a submenu, toggles the visibility of the submenu otherwise activates the menuitem and closes all open overlays.`),Cl()(),Es(83,`tr`)(84,`td`)(85,`i`),FT(86,`escape`),Cl()(),Es(87,`td`),FT(88,`If focus is inside a popup submenu, closes the submenu and moves focus to the root item of the closed submenu.`),Cl()(),Es(89,`tr`)(90,`td`)(91,`i`),FT(92,`down arrow`),Cl()(),Es(93,`td`),FT(94,`If focus is on a root element, open a submenu and moves focus to the first element in the submenu otherwise moves focus to the next menuitem within the submenu.`),Cl()(),Es(95,`tr`)(96,`td`)(97,`i`),FT(98,`up arrow`),Cl()(),Es(99,`td`),FT(100,`If focus is on a root element, opens a submenu and moves focus to the last element in the submenu otherwise moves focus to the previous menuitem within the submenu.`),Cl()(),Es(101,`tr`)(102,`td`)(103,`i`),FT(104,`right arrow`),Cl()(),Es(105,`td`),FT(106,`If focus is on a root element, moves focus to the next menuitem. If the focus in inside a submenu, moves focus to the first menuitem of the next menu group.`),Cl()(),Es(107,`tr`)(108,`td`)(109,`i`),FT(110,`left arrow`),Cl()(),Es(111,`td`),FT(112,`If focus is on a root element, moves focus to the previous menuitem. If the focus in inside a submenu, moves focus to the first menuitem of the previous menu group.`),Cl()(),Es(113,`tr`)(114,`td`)(115,`i`),FT(116,`home`),Cl()(),Es(117,`td`),FT(118,`Moves focus to the first menuitem within the submenu.`),Cl()(),Es(119,`tr`)(120,`td`)(121,`i`),FT(122,`end`),Cl()(),Es(123,`td`),FT(124,`Moves focus to the last menuitem within the submenu.`),Cl()()()()()()())},dependencies:[q$1],encapsulation:2})}return i})();var pt=`
    .ark-megamenu {
        position: relative;
        display: flex;
        align-items: center;
        background: dt('megamenu.background');
        border: 1px solid dt('megamenu.border.color');
        border-radius: dt('megamenu.border.radius');
        color: dt('megamenu.color');
        gap: dt('megamenu.gap');
    }

    .ark-megamenu-start,
    .ark-megamenu-end {
        display: flex;
        align-items: center;
    }

    .ark-megamenu-root-list {
        margin: 0;
        padding: 0;
        list-style: none;
        outline: 0 none;
        align-items: center;
        display: flex;
        flex-wrap: wrap;
        gap: dt('megamenu.gap');
    }

    .ark-megamenu-root-list > .ark-megamenu-item > .ark-megamenu-item-content {
        border-radius: dt('megamenu.base.item.border.radius');
    }

    .ark-megamenu-root-list > .ark-megamenu-item > .ark-megamenu-item-content > .ark-megamenu-item-link {
        padding: dt('megamenu.base.item.padding');
    }

    .ark-megamenu-item-content {
        transition:
            background dt('megamenu.transition.duration'),
            color dt('megamenu.transition.duration');
        border-radius: dt('megamenu.item.border.radius');
        color: dt('megamenu.item.color');
    }

    .ark-megamenu-item-link {
        cursor: pointer;
        display: flex;
        align-items: center;
        text-decoration: none;
        overflow: hidden;
        position: relative;
        color: inherit;
        padding: dt('megamenu.item.padding');
        gap: dt('megamenu.item.gap');
        user-select: none;
        outline: 0 none;
    }

    .ark-megamenu-item-label {
        line-height: 1;
    }

    .ark-megamenu-item-icon {
        color: dt('megamenu.item.icon.color');
    }

    .ark-megamenu-submenu-icon {
        color: dt('megamenu.submenu.icon.color');
        font-size: dt('megamenu.submenu.icon.size');
        width: dt('megamenu.submenu.icon.size');
        height: dt('megamenu.submenu.icon.size');
    }

    .ark-megamenu-item.ark-focus > .ark-megamenu-item-content {
        color: dt('megamenu.item.focus.color');
        background: dt('megamenu.item.focus.background');
    }

    .ark-megamenu-item.ark-focus > .ark-megamenu-item-content .ark-megamenu-item-icon {
        color: dt('megamenu.item.icon.focus.color');
    }

    .ark-megamenu-item.ark-focus > .ark-megamenu-item-content .ark-megamenu-submenu-icon {
        color: dt('megamenu.submenu.icon.focus.color');
    }

    .ark-megamenu-item:not(.ark-disabled) > .ark-megamenu-item-content:hover {
        color: dt('megamenu.item.focus.color');
        background: dt('megamenu.item.focus.background');
    }

    .ark-megamenu-item:not(.ark-disabled) > .ark-megamenu-item-content:hover .ark-megamenu-item-icon {
        color: dt('megamenu.item.icon.focus.color');
    }

    .ark-megamenu-item:not(.ark-disabled) > .ark-megamenu-item-content:hover .ark-megamenu-submenu-icon {
        color: dt('megamenu.submenu.icon.focus.color');
    }

    .ark-megamenu-item-active > .ark-megamenu-item-content {
        color: dt('megamenu.item.active.color');
        background: dt('megamenu.item.active.background');
    }

    .ark-megamenu-item-active > .ark-megamenu-item-content .ark-megamenu-item-icon {
        color: dt('megamenu.item.icon.active.color');
    }

    .ark-megamenu-item-active > .ark-megamenu-item-content .ark-megamenu-submenu-icon {
        color: dt('megamenu.submenu.icon.active.color');
    }

    .ark-megamenu-overlay {
        display: none;
        position: absolute;
        width: auto;
        z-index: 1;
        left: 0;
        min-width: 100%;
        padding: dt('megamenu.overlay.padding');
        background: dt('megamenu.overlay.background');
        color: dt('megamenu.overlay.color');
        border: 1px solid dt('megamenu.overlay.border.color');
        border-radius: dt('megamenu.overlay.border.radius');
        box-shadow: dt('megamenu.overlay.shadow');
    }

    .ark-megamenu-overlay:dir(rtl) {
        left: auto;
        right: 0;
    }

    .ark-megamenu-root-list > .ark-megamenu-item-active > .ark-megamenu-overlay {
        display: block;
    }

    .ark-megamenu-submenu {
        margin: 0;
        list-style: none;
        padding: dt('megamenu.submenu.padding');
        min-width: 12.5rem;
        display: flex;
        flex-direction: column;
        gap: dt('megamenu.submenu.gap');
    }

    .ark-megamenu-submenu-label {
        padding: dt('megamenu.submenu.label.padding');
        color: dt('megamenu.submenu.label.color');
        font-weight: dt('megamenu.submenu.label.font.weight');
        background: dt('megamenu.submenu.label.background');
    }

    .ark-megamenu-separator {
        border-block-start: 1px solid dt('megamenu.separator.border.color');
    }

    .ark-megamenu-horizontal {
        align-items: center;
        padding: dt('megamenu.horizontal.orientation.padding');
    }

    .ark-megamenu-horizontal .ark-megamenu-root-list {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: dt('megamenu.horizontal.orientation.gap');
    }

    .ark-megamenu-horizontal .ark-megamenu-end {
        margin-left: auto;
        align-self: center;
    }

    .ark-megamenu-horizontal .ark-megamenu-end:dir(rtl) {
        margin-left: 0;
        margin-right: auto;
    }

    .ark-megamenu-vertical {
        display: inline-flex;
        min-width: 12.5rem;
        flex-direction: column;
        align-items: stretch;
        padding: dt('megamenu.vertical.orientation.padding');
    }

    .ark-megamenu-vertical .ark-megamenu-root-list {
        align-items: stretch;
        flex-direction: column;
        gap: dt('megamenu.vertical.orientation.gap');
    }

    .ark-megamenu-vertical .ark-megamenu-root-list > .ark-megamenu-item-active > .ark-megamenu-overlay {
        left: 100%;
        top: 0;
    }

    .ark-megamenu-vertical .ark-megamenu-root-list > .ark-megamenu-item-active > .ark-megamenu-overlay:dir(rtl) {
        left: auto;
        right: 100%;
    }

    .ark-megamenu-vertical .ark-megamenu-root-list > .ark-megamenu-item > .ark-megamenu-item-content .ark-megamenu-submenu-icon {
        margin-left: auto;
    }

    .ark-megamenu-vertical .ark-megamenu-root-list > .ark-megamenu-item > .ark-megamenu-item-content .ark-megamenu-submenu-icon:dir(rtl) {
        margin-left: 0;
        margin-right: auto;
        transform: rotate(180deg);
    }

    .ark-megamenu-grid {
        display: flex;
    }

    .ark-megamenu-col-2,
    .ark-megamenu-col-3,
    .ark-megamenu-col-4,
    .ark-megamenu-col-6,
    .ark-megamenu-col-12 {
        flex: 0 0 auto;
        padding: dt('megamenu.overlay.gap');
    }

    .ark-megamenu-col-2 {
        width: 16.6667%;
    }

    .ark-megamenu-col-3 {
        width: 25%;
    }

    .ark-megamenu-col-4 {
        width: 33.3333%;
    }

    .ark-megamenu-col-6 {
        width: 50%;
    }

    .ark-megamenu-col-12 {
        width: 100%;
    }

    .ark-megamenu-button {
        display: none;
        justify-content: center;
        align-items: center;
        cursor: pointer;
        width: dt('megamenu.mobile.button.size');
        height: dt('megamenu.mobile.button.size');
        position: relative;
        color: dt('megamenu.mobile.button.color');
        border: 0 none;
        background: transparent;
        border-radius: dt('megamenu.mobile.button.border.radius');
        transition:
            background dt('megamenu.transition.duration'),
            color dt('megamenu.transition.duration'),
            outline-color dt('megamenu.transition.duration'),
            box-shadow dt('megamenu.transition.duration');
        outline-color: transparent;
    }

    .ark-megamenu-button:hover {
        color: dt('megamenu.mobile.button.hover.color');
        background: dt('megamenu.mobile.button.hover.background');
    }

    .ark-megamenu-button:focus-visible {
        box-shadow: dt('megamenu.mobile.button.focus.ring.shadow');
        outline: dt('megamenu.mobile.button.focus.ring.width') dt('megamenu.mobile.button.focus.ring.style') dt('megamenu.mobile.button.focus.ring.color');
        outline-offset: dt('megamenu.mobile.button.focus.ring.offset');
    }

    .ark-megamenu-mobile {
        display: flex;
    }

    .ark-megamenu-mobile .ark-megamenu-button {
        display: flex;
    }

    .ark-megamenu-mobile .ark-megamenu-root-list {
        position: absolute;
        display: none;
        flex-direction: column;
        top: 100%;
        left: 0;
        z-index: 1;
        width: 100%;
        padding: dt('megamenu.submenu.padding');
        gap: dt('megamenu.submenu.gap');
        background: dt('megamenu.overlay.background');
        border: 1px solid dt('megamenu.overlay.border.color');
        box-shadow: dt('megamenu.overlay.shadow');
    }

    .ark-megamenu-mobile .ark-megamenu-root-list:dir(rtl) {
        left: auto;
        right: 0;
    }

    .ark-megamenu-mobile-active .ark-megamenu-root-list {
        display: block;
    }

    .ark-megamenu-mobile .ark-megamenu-root-list .ark-megamenu-item {
        width: 100%;
        position: static;
    }

    .ark-megamenu-mobile .ark-megamenu-overlay {
        position: static;
        border: 0 none;
        border-radius: 0;
        box-shadow: none;
    }

    .ark-megamenu-mobile .ark-megamenu-grid {
        flex-wrap: wrap;
        overflow: auto;
        max-height: 90%;
    }

    .ark-megamenu-mobile .ark-megamenu-root-list > .ark-megamenu-item > .ark-megamenu-item-content .ark-megamenu-submenu-icon {
        margin-left: auto;
        transition: transform 0.2s;
    }

    .ark-megamenu-mobile .ark-megamenu-root-list > .ark-megamenu-item > .ark-megamenu-item-content .ark-megamenu-submenu-icon:dir(rtl) {
        margin-left: 0;
        margin-right: auto;
    }

    .ark-megamenu-mobile .ark-megamenu-root-list > .ark-megamenu-item-active > .ark-megamenu-item-content .ark-megamenu-submenu-icon {
        transform: rotate(-180deg);
    }
`;var Lt={rootList:({instance:i})=>({"max-height":i.scrollHeight,overflow:`auto`})};var wt={root:({instance:i})=>[`ark-megamenu ark-component`,{"ark-megamenu-mobile":i.queryMatches(),"ark-megamenu-mobile-active":i.mobileActive,"ark-megamenu-horizontal":i.orientation===`horizontal`,"ark-megamenu-vertical":i.orientation===`vertical`}],start:`ark-megamenu-start`,button:`ark-megamenu-button`,rootList:`ark-megamenu-root-list`,submenuLabel:({instance:i,processedItem:u})=>[`ark-megamenu-submenu-label`,{"ark-disabled":i.isItemDisabled(u)}],item:({instance:i,processedItem:u})=>[`ark-megamenu-item`,i.getItemProp(u,`styleClass`),i.getItemProp(u,`class`),{"ark-megamenu-item-active":i.isItemActive(u),"ark-focus":i.isItemFocused(u),"ark-disabled":i.isItemDisabled(u)}],itemContent:`ark-megamenu-item-content`,itemLink:`ark-megamenu-item-link`,itemIcon:`ark-megamenu-item-icon`,itemLabel:`ark-megamenu-item-label`,submenuIcon:`ark-megamenu-submenu-icon`,overlay:`ark-megamenu-overlay`,grid:`ark-megamenu-grid`,column:({instance:i,processedItem:u})=>{let e=i.isItemGroup(u)?u.items.length:0,t;if(i.megaMenu.queryMatches())t=`ark-megamenu-col-12`;else switch(e){case 2:t=`ark-megamenu-col-6`;break;case 3:t=`ark-megamenu-col-4`;break;case 4:t=`ark-megamenu-col-3`;break;case 6:t=`ark-megamenu-col-2`;break;default:t=`ark-megamenu-col-12`}return t},submenu:`ark-megamenu-submenu`,separator:`ark-megamenu-separator`,end:`ark-megamenu-end`};var le=(()=>{class i extends re{name=`megamenu`;style=pt;classes=wt;inlineStyles=Lt;static ɵfac=(()=>{let e;return function(n){return(e||(e=sh(i)))(n||i)}})();static ɵprov=B({token:i,factory:i.ɵfac})}return i})();var ft=i=>({processedItem:i});var Pt=()=>({exact:!1});var At=i=>({$implicit:i});function Dt(i,u){if(i&1&&(Es(0,`li`,5),FT(1),Cl()),i&2){let e=nT();wT(e.getItemProp(e.submenu,`style`)),TT(e.cn(e.cx(`submenuLabel`),e.getItemProp(e.submenu,`class`))),wm(`arkBind`,e.ptm(`submenuLabel`)),hC(),Sl(` `,e.getItemLabel(e.submenu),` `)}}function Bt(i,u){if(i&1&&bm(0,`li`,8),i&2){let e=nT().$implicit,t=nT();wT(t.getItemProp(e,`style`)),TT(t.cn(t.cx(`separator`),t.getItemProp(e,`class`))),wm(`arkBind`,t.ptm(`separator`)),Cm(`id`,t.getItemId(e))}}function Vt(i,u){if(i&1&&bm(0,`span`,19),i&2){let e=nT(4),t=e.$implicit,n=e.index,a=nT();TT(a.cn(a.cx(`itemIcon`),a.getItemProp(t,`icon`),a.getItemProp(t,`iconClass`))),wm(`ngStyle`,a.getItemProp(t,`iconStyle`))(`arkBind`,a.getPTOptions(t,n,`itemIcon`)),Cm(`tabindex`,-1)}}function Ft(i,u){if(i&1&&(Es(0,`span`,19),FT(1),Cl()),i&2){let e=nT(4),t=e.$implicit,n=e.index,a=nT();TT(a.cn(a.cx(`itemLabel`),a.getItemProp(t,`labelClass`))),wm(`ngStyle`,a.getItemProp(t,`labelStyle`))(`arkBind`,a.getPTOptions(t,n,`itemLabel`)),hC(),Sl(` `,a.getItemLabel(t),` `)}}function Ot(i,u){if(i&1&&bm(0,`span`,20),i&2){let e=nT(4),t=e.$implicit,n=e.index,a=nT();TT(a.cn(a.cx(`itemLabel`),a.getItemProp(t,`labelClass`))),wm(`ngStyle`,a.getItemProp(t,`labelStyle`))(`innerHTML`,a.getItemLabel(t),aI)(`arkBind`,a.getPTOptions(t,n,`itemLabel`))}}function Kt(i,u){if(i&1&&bm(0,`ark-badge`,21),i&2){let e=nT(4).$implicit,t=nT();TT(t.getItemProp(e,`badgeStyleClass`)),wm(`value`,t.getItemProp(e,`badge`))(`unstyled`,t.unstyled())}}function Rt(i,u){if(i&1&&(Af(),bm(0,`svg`,25)),i&2){let e=nT(6),t=e.$implicit,n=e.index,a=nT();TT(a.cx(`submenuIcon`)),wm(`arkBind`,a.getPTOptions(t,n,`submenuIcon`)),Cm(`aria-hidden`,!0)}}function zt(i,u){if(i&1&&(Af(),bm(0,`svg`,27)),i&2){let e=nT(7),t=e.$implicit,n=e.index,a=nT();TT(a.cx(`submenuIcon`)),wm(`arkBind`,a.getPTOptions(t,n,`submenuIcon`)),Cm(`aria-hidden`,!0)}}function Ht(i,u){if(i&1&&fm(0,zt,1,4,`svg`,26),i&2){let e=nT(7);wm(`ngIf`,e.orientation===`vertical`)}}function $t(i,u){if(i&1&&(Tl(0),Gb(1,Rt,1,4,`svg`,23)(2,Ht,1,1,`svg`,24),_l()),i&2){let e=nT(6);hC(),Wb(e.orientation===`horizontal`||e.mobileActive?1:2)}}function qt(i,u){}function Nt(i,u){i&1&&fm(0,qt,0,0,`ng-template`,28),i&2&&Im(`aria-hidden`,!0)}function Gt(i,u){if(i&1&&(Tl(0),fm(1,$t,3,1,`ng-container`,11)(2,Nt,1,1,null,22),_l()),i&2){let e=nT(5);hC(),wm(`ngIf`,!e.megaMenu.submenuIconTemplate&&!e.megaMenu._submenuIconTemplate),hC(),wm(`ngTemplateOutlet`,e.megaMenu.submenuIconTemplate||e.megaMenu._submenuIconTemplate)}}function Ut(i,u){if(i&1&&(Es(0,`a`,15),fm(1,Vt,1,5,`span`,16)(2,Ft,2,5,`span`,17)(3,Ot,1,5,`ng-template`,null,1,c_)(5,Kt,1,4,`ark-badge`,18)(6,Gt,3,2,`ng-container`,11),Cl()),i&2){let e=lT(4),t=nT(3),n=t.$implicit,a=t.index,o=nT();TT(o.cn(o.cx(`itemLink`),o.getItemProp(n,`linkClass`))),wm(`target`,o.getItemProp(n,`target`))(`ngStyle`,o.getItemProp(n,`linkStyle`))(`arkBind`,o.getPTOptions(n,a,`itemLink`)),Cm(`href`,o.getItemProp(n,`url`),Ph)(`data-automationid`,o.getItemProp(n,`automationId`))(`title`,o.getItemProp(n,`title`))(`tabindex`,-1),hC(),wm(`ngIf`,o.getItemProp(n,`icon`)),hC(),wm(`ngIf`,o.getItemProp(n,`escape`))(`ngIfElse`,e),hC(3),wm(`ngIf`,o.getItemProp(n,`badge`)),hC(),wm(`ngIf`,o.isItemGroup(n))}}function Qt(i,u){if(i&1&&bm(0,`span`,19),i&2){let e=nT(4),t=e.$implicit,n=e.index,a=nT();TT(a.cn(a.cx(`itemIcon`),a.getItemProp(t,`icon`),a.getItemProp(t,`iconClass`))),wm(`ngStyle`,a.getItemProp(t,`iconStyle`))(`arkBind`,a.getPTOptions(t,n,`itemIcon`)),Cm(`tabindex`,-1)}}function Zt(i,u){if(i&1&&(Es(0,`span`,19),FT(1),Cl()),i&2){let e=nT(4),t=e.$implicit,n=e.index,a=nT();TT(a.cn(a.cx(`itemLabel`),a.getItemProp(t,`labelClass`))),wm(`ngStyle`,a.getItemProp(t,`labelStyle`))(`arkBind`,a.getPTOptions(t,n,`itemLabel`)),hC(),Ym(a.getItemLabel(t))}}function jt(i,u){if(i&1&&bm(0,`span`,20),i&2){let e=nT(4),t=e.$implicit,n=e.index,a=nT();TT(a.cn(a.cx(`itemLabel`),a.getItemProp(t,`labelClass`))),wm(`ngStyle`,a.getItemProp(t,`labelStyle`))(`innerHTML`,a.getItemLabel(t),aI)(`arkBind`,a.getPTOptions(t,n,`itemLabel`))}}function Wt(i,u){if(i&1&&bm(0,`ark-badge`,31),i&2){let e=nT(4).$implicit,t=nT();wm(`styleClass`,t.getItemProp(e,`badgeStyleClass`))(`value`,t.getItemProp(e,`badge`))(`unstyled`,t.unstyled())}}function Jt(i,u){if(i&1&&(Af(),bm(0,`svg`,25)),i&2){let e=nT(6),t=e.$implicit,n=e.index,a=nT();TT(a.cx(`submenuIcon`)),wm(`arkBind`,a.getPTOptions(t,n,`submenuIcon`)),Cm(`aria-hidden`,!0)}}function Xt(i,u){if(i&1&&(Af(),bm(0,`svg`,27)),i&2){let e=nT(6),t=e.$implicit,n=e.index,a=nT();TT(a.cx(`submenuIcon`)),wm(`arkBind`,a.getPTOptions(t,n,`submenuIcon`)),Cm(`aria-hidden`,!0)}}function Yt(i,u){if(i&1&&(Tl(0),fm(1,Jt,1,4,`svg`,32)(2,Xt,1,4,`svg`,26),_l()),i&2){let e=nT(6);hC(),wm(`ngIf`,e.orientation===`horizontal`),hC(),wm(`ngIf`,e.orientation===`vertical`)}}function ei(i,u){}function ti(i,u){i&1&&fm(0,ei,0,0,`ng-template`,28),i&2&&Im(`aria-hidden`,!0)}function ii(i,u){if(i&1&&(Tl(0),fm(1,Yt,3,2,`ng-container`,11)(2,ti,1,1,null,22),_l()),i&2){let e=nT(5);hC(),wm(`ngIf`,!e.megaMenu.submenuIconTemplate&&!e.megaMenu._submenuIconTemplate),hC(),wm(`ngTemplateOutlet`,e.megaMenu.submenuIconTemplate||e.megaMenu._submenuIconTemplate)}}function ni(i,u){if(i&1&&(Es(0,`a`,29),fm(1,Qt,1,5,`span`,16)(2,Zt,2,5,`span`,17)(3,jt,1,5,`ng-template`,null,2,c_)(5,Wt,1,3,`ark-badge`,30)(6,ii,3,2,`ng-container`,11),Cl()),i&2){let e=lT(4),t=nT(3),n=t.$implicit,a=t.index,o=nT();TT(o.cn(o.cx(`itemLink`),o.getItemProp(n,`linkClass`))),wm(`routerLink`,o.getItemProp(n,`routerLink`))(`queryParams`,o.getItemProp(n,`queryParams`))(`routerLinkActive`,`ark-megamenu-item-link-active`)(`routerLinkActiveOptions`,o.getItemProp(n,`routerLinkActiveOptions`)||zT(23,Pt))(`target`,o.getItemProp(n,`target`))(`ngStyle`,o.getItemProp(n,`linkStyle`))(`fragment`,o.getItemProp(n,`fragment`))(`queryParamsHandling`,o.getItemProp(n,`queryParamsHandling`))(`preserveFragment`,o.getItemProp(n,`preserveFragment`))(`skipLocationChange`,o.getItemProp(n,`skipLocationChange`))(`replaceUrl`,o.getItemProp(n,`replaceUrl`))(`state`,o.getItemProp(n,`state`))(`arkBind`,o.getPTOptions(n,a,`itemLink`)),Cm(`data-automationid`,o.getItemProp(n,`automationId`))(`title`,o.getItemProp(n,`title`))(`tabindex`,-1),hC(),wm(`ngIf`,o.getItemProp(n,`icon`)),hC(),wm(`ngIf`,o.getItemProp(n,`escape`))(`ngIfElse`,e),hC(3),wm(`ngIf`,o.getItemProp(n,`badge`)),hC(),wm(`ngIf`,o.isItemGroup(n))}}function ai(i,u){if(i&1&&(Tl(0),fm(1,Ut,7,14,`a`,13)(2,ni,7,24,`a`,14),_l()),i&2){let e=nT(2).$implicit,t=nT();hC(),wm(`ngIf`,!t.getItemProp(e,`routerLink`)),hC(),wm(`ngIf`,t.getItemProp(e,`routerLink`))}}function oi(i,u){}function ri(i,u){i&1&&fm(0,oi,0,0,`ng-template`)}function mi(i,u){if(i&1&&(Tl(0),fm(1,ri,1,0,null,33),_l()),i&2){let e=nT(2).$implicit,t=nT();hC(),wm(`ngTemplateOutlet`,t.itemTemplate)(`ngTemplateOutletContext`,WT(2,At,e.item))}}function si(i,u){if(i&1){let e=tT();Es(0,`ul`,37),Nm(`itemClick`,function(n){yf(e);let a=nT(5);return vf(a.itemClick.emit(n))})(`itemMouseEnter`,function(n){yf(e);let a=nT(5);return vf(a.onItemMouseEnter(n))}),Cl()}if(i&2){let e=u.$implicit,t=nT(5);wm(`id`,t.getSubListId(e))(`submenu`,e)(`items`,e.items)(`itemTemplate`,t.itemTemplate)(`mobileActive`,t.mobileActive)(`menuId`,t.menuId)(`focusedItemId`,t.focusedItemId)(`level`,t.level+1)(`root`,!1)(`pt`,t.pt())(`unstyled`,t.unstyled())}}function li(i,u){if(i&1&&(Es(0,`div`,34),fm(1,si,1,11,`ul`,36),Cl()),i&2){let e=u.$implicit,t=nT(3).$implicit,n=nT();TT(n.cx(`column`,WT(4,ft,t))),wm(`arkBind`,n.ptm(`column`)),hC(),wm(`ngForOf`,e)}}function ci(i,u){if(i&1&&(Es(0,`div`,34)(1,`div`,34),fm(2,li,2,6,`div`,35),Cl()()),i&2){let e=nT(2).$implicit,t=nT();TT(t.cx(`overlay`)),wm(`arkBind`,t.ptm(`overlay`)),hC(),TT(t.cx(`grid`)),wm(`arkBind`,t.ptm(`grid`)),hC(),wm(`ngForOf`,e.items)}}function ui(i,u){if(i&1){let e=tT();Es(0,`li`,9,0)(2,`div`,10),Nm(`click`,function(n){yf(e);let a=nT().$implicit,o=nT();return vf(o.onItemClick(n,a))})(`mouseenter`,function(n){yf(e);let a=nT().$implicit,o=nT();return vf(o.onItemMouseEnter({$event:n,processedItem:a}))}),fm(3,ai,3,2,`ng-container`,11)(4,mi,2,4,`ng-container`,11),Cl(),fm(5,ci,3,7,`div`,12),Cl()}if(i&2){let e=nT(),t=e.$implicit,n=e.index,a=nT();TT(a.cn(a.cx(`item`,WT(23,ft,t)),a.getItemProp(t,`styleClass`))),wm(`ngStyle`,a.getItemProp(t,`style`))(`tooltipOptions`,a.getItemProp(t,`tooltipOptions`))(`arkBind`,a.getPTOptions(t,n,`item`))(`arkTooltipUnstyled`,a.unstyled()),Cm(`id`,a.getItemId(t))(`data-ark-active`,a.isItemActive(t))(`data-ark-focused`,a.isItemFocused(t))(`data-ark-disabled`,a.isItemDisabled(t))(`aria-label`,a.getItemLabel(t))(`aria-disabled`,a.isItemDisabled(t)||void 0)(`aria-haspopup`,a.isItemGroup(t)&&!a.getItemProp(t,`to`)?`menu`:void 0)(`aria-expanded`,a.isItemGroup(t)?a.isItemActive(t):void 0)(`aria-level`,a.level+1)(`aria-setsize`,a.getAriaSetSize())(`aria-posinset`,a.getAriaPosInset(n)),hC(2),TT(a.cx(`itemContent`)),wm(`arkBind`,a.getPTOptions(t,n,`itemContent`)),hC(),wm(`ngIf`,!a.itemTemplate),hC(),wm(`ngIf`,a.itemTemplate),hC(),wm(`ngIf`,a.isItemVisible(t)&&a.isItemGroup(t))}}function di(i,u){if(i&1&&fm(0,Bt,1,6,`li`,6)(1,ui,6,25,`li`,7),i&2){let e=u.$implicit,t=nT();wm(`ngIf`,t.isItemVisible(e)&&t.getItemProp(e,`separator`)),hC(),wm(`ngIf`,t.isItemVisible(e)&&!t.getItemProp(e,`separator`))}}var pi=[`start`];var gi=[`end`];var fi=[`menuicon`];var bi=[`submenuicon`];var _i=[`item`];var hi=[`button`];var Ii=[`buttonicon`];var xi=[`menubutton`];var ki=[`rootmenu`];function vi(i,u){i&1&&Sm(0)}function yi(i,u){if(i&1&&(Es(0,`div`,6),fm(1,vi,1,0,`ng-container`,4),Cl()),i&2){let e=nT();TT(e.cx(`start`)),wm(`arkBind`,e.ptm(`start`)),hC(),wm(`ngTemplateOutlet`,e.startTemplate||e._startTemplate)}}function Mi(i,u){if(i&1&&(Af(),bm(0,`svg`,10)),i&2){let e=nT(3);wm(`arkBind`,e.ptm(`buttonIcon`))}}function Si(i,u){}function Ti(i,u){i&1&&fm(0,Si,0,0,`ng-template`)}function Ci(i,u){if(i&1){let e=tT();Es(0,`a`,8,1),Nm(`click`,function(n){yf(e);let a=nT(2);return vf(a.menuButtonClick(n))})(`keydown`,function(n){yf(e);let a=nT(2);return vf(a.menuButtonKeydown(n))}),fm(2,Mi,1,1,`svg`,9)(3,Ti,1,0,null,4),Cl()}if(i&2){let e=nT(2);TT(e.cx(`button`)),wm(`arkBind`,e.ptm(`button`)),Cm(`aria-haspopup`,!!(e.model.length&&e.model.length>0))(`aria-expanded`,e.mobileActive)(`aria-controls`,e.id)(`aria-label`,e.config.translation.aria.navigation),hC(2),wm(`ngIf`,!e.buttonIconTemplate&&!e._buttonIconTemplate),hC(),wm(`ngTemplateOutlet`,e.buttonIconTemplate||e._buttonIconTemplate)}}function Li(i,u){if(i&1&&(Tl(0),fm(1,Ci,4,9,`a`,7),_l()),i&2){let e=nT();hC(),wm(`ngIf`,e.model&&e.model.length>0)}}function wi(i,u){i&1&&Sm(0)}function Ei(i,u){i&1&&Sm(0)}function Pi(i,u){if(i&1&&(Es(0,`div`,6),fm(1,Ei,1,0,`ng-container`,4),Cl()),i&2){let e=nT();TT(e.cx(`end`)),wm(`arkBind`,e.ptm(`end`)),hC(),wm(`ngTemplateOutlet`,e.endTemplate||e._endTemplate)}}var bt=new T(`MEGAMENU_INSTANCE`);var gt=new T(`MEGAMENU_SUB_INSTANCE`);var Ai=(()=>{class i extends ce{bindDirectiveInstance=I(Te,{self:!0});$pcMegaMenu=I(bt,{optional:!0,skipSelf:!0})??void 0;$pcMegaMenuSub=I(gt,{optional:!0,skipSelf:!0})??void 0;id;items;itemTemplate;menuId;ariaLabel;ariaLabelledBy;level=0;focusedItemId;disabled=!1;orientation;activeItem;submenu;queryMatches=!1;mobileActive=!1;scrollHeight;tabindex=0;root=!1;itemClick=new ht$1;itemMouseEnter=new ht$1;menuFocus=new ht$1;menuBlur=new ht$1;menuKeydown=new ht$1;menuMouseDown=new ht$1;megaMenu=I(Di$1(()=>y));_componentStyle=I(le);onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptm(this.root?`rootList`:`submenu`))}onItemClick(e,t){this.getItemProp(t,`command`,{originalEvent:e,item:t.item}),this.itemClick.emit({originalEvent:e,processedItem:t,isFocus:!0})}getItemProp(e,t,n=null){return e&&e.item?E(e.item[t],n):void 0}getItemId(e){return e.item&&e.item?.id?e.item.id:`${this.menuId}_${e.key}`}getSubListId(e){return`${this.getItemId(e)}_list`}getItemLabel(e){return this.getItemProp(e,`label`)}isSubmenuVisible(e){return this.submenu&&!this.root?this.isItemVisible(e):!0}isItemVisible(e){return this.getItemProp(e,`visible`)!==!1}isItemActive(e){return m(this.activeItem)?this.activeItem.key===e.key:!1}isItemDisabled(e){return this.getItemProp(e,`disabled`)}isItemFocused(e){return this.focusedItemId===this.getItemId(e)}isItemGroup(e){return m(e.items)}getAriaSetSize(){return this.items?.filter(e=>this.isItemVisible(e)&&!this.getItemProp(e,`separator`)).length}getAriaPosInset(e){return e-(this.items?.slice(0,e).filter(t=>this.isItemVisible(t)&&this.getItemProp(t,`separator`)).length||0)+1}onItemMouseEnter(e){let{event:t,processedItem:n}=e;this.itemMouseEnter.emit({originalEvent:t,processedItem:n})}getPTOptions(e,t,n){let a={context:{item:e.item,index:t,active:this.isItemActive(e),focused:this.isItemFocused(e),disabled:this.isItemDisabled(e)}};return this.ptm(n,a)}static ɵfac=(()=>{let e;return function(n){return(e||(e=sh(i)))(n||i)}})();static ɵcmp=zw({type:i,selectors:[[`ark-megaMenuSub`],[`ark-megamenu-sub`],[`ul`,`arkMegaMenuSub`,``]],hostVars:12,hostBindings:function(t,n){t&1&&Nm(`keydown`,function(o){return n.menuKeydown.emit(o)})(`focus`,function(o){return n.menuFocus.emit(o)})(`blur`,function(o){return n.menuBlur.emit(o)})(`mousedown`,function(o){return n.menuMouseDown.emit(o)}),t&2&&(Mm(`tabIndex`,n.tabindex),Cm(`role`,n.root?`menubar`:`menu`)(`id`,n.id)(`aria-orientation`,n.orientation)(`aria-activedescendant`,n.focusedItemId)(`data-arkc-section`,n.root?`rootlist`:`submenu`),wT(n.sx(`rootList`)),TT(n.root?n.cx(`rootList`):n.cx(`submenu`)),Vm(`display`,n.isSubmenuVisible(n.submenu)?null:`none`))},inputs:{id:`id`,items:`items`,itemTemplate:`itemTemplate`,menuId:`menuId`,ariaLabel:`ariaLabel`,ariaLabelledBy:`ariaLabelledBy`,level:[2,`level`,`level`,L_],focusedItemId:`focusedItemId`,disabled:[2,`disabled`,`disabled`,F_],orientation:`orientation`,activeItem:`activeItem`,submenu:`submenu`,queryMatches:[2,`queryMatches`,`queryMatches`,F_],mobileActive:[2,`mobileActive`,`mobileActive`,F_],scrollHeight:`scrollHeight`,tabindex:[2,`tabindex`,`tabindex`,L_],root:[2,`root`,`root`,F_]},outputs:{itemClick:`itemClick`,itemMouseEnter:`itemMouseEnter`,menuFocus:`menuFocus`,menuBlur:`menuBlur`,menuKeydown:`menuKeydown`,menuMouseDown:`menuMouseDown`},features:[GT([{provide:gt,useExisting:i},{provide:te,useExisting:i}]),Xw([Te]),lm],decls:2,vars:2,consts:[[`listItem`,``],[`htmlLabel`,``],[`htmlRouteLabel`,``],[`role`,`presentation`,3,`class`,`style`,`arkBind`,4,`ngIf`],[`ngFor`,``,3,`ngForOf`],[`role`,`presentation`,3,`arkBind`],[`role`,`separator`,3,`style`,`class`,`arkBind`,4,`ngIf`],[`role`,`menuitem`,`arkTooltip`,``,3,`ngStyle`,`class`,`tooltipOptions`,`arkBind`,`arkTooltipUnstyled`,4,`ngIf`],[`role`,`separator`,3,`arkBind`],[`role`,`menuitem`,`arkTooltip`,``,3,`ngStyle`,`tooltipOptions`,`arkBind`,`arkTooltipUnstyled`],[3,`click`,`mouseenter`,`arkBind`],[4,`ngIf`],[3,`class`,`arkBind`,4,`ngIf`],[`arkRipple`,``,3,`target`,`class`,`ngStyle`,`arkBind`,4,`ngIf`],[`arkRipple`,``,3,`routerLink`,`queryParams`,`routerLinkActive`,`routerLinkActiveOptions`,`target`,`class`,`ngStyle`,`fragment`,`queryParamsHandling`,`preserveFragment`,`skipLocationChange`,`replaceUrl`,`state`,`arkBind`,4,`ngIf`],[`arkRipple`,``,3,`target`,`ngStyle`,`arkBind`],[3,`class`,`ngStyle`,`arkBind`,4,`ngIf`],[3,`class`,`ngStyle`,`arkBind`,4,`ngIf`,`ngIfElse`],[3,`class`,`value`,`unstyled`,4,`ngIf`],[3,`ngStyle`,`arkBind`],[3,`ngStyle`,`innerHTML`,`arkBind`],[3,`value`,`unstyled`],[4,`ngTemplateOutlet`],[`data-ark-icon`,`angle-down`,3,`class`,`arkBind`],[`data-ark-icon`,`angle-right`,3,`class`,`arkBind`],[`data-ark-icon`,`angle-down`,3,`arkBind`],[`data-ark-icon`,`angle-right`,3,`class`,`arkBind`,4,`ngIf`],[`data-ark-icon`,`angle-right`,3,`arkBind`],[3,`aria-hidden`],[`arkRipple`,``,3,`routerLink`,`queryParams`,`routerLinkActive`,`routerLinkActiveOptions`,`target`,`ngStyle`,`fragment`,`queryParamsHandling`,`preserveFragment`,`skipLocationChange`,`replaceUrl`,`state`,`arkBind`],[3,`styleClass`,`value`,`unstyled`,4,`ngIf`],[3,`styleClass`,`value`,`unstyled`],[`data-ark-icon`,`angle-down`,3,`class`,`arkBind`,4,`ngIf`],[4,`ngTemplateOutlet`,`ngTemplateOutletContext`],[3,`arkBind`],[3,`class`,`arkBind`,4,`ngFor`,`ngForOf`],[`arkMegaMenuSub`,``,3,`id`,`submenu`,`items`,`itemTemplate`,`mobileActive`,`menuId`,`focusedItemId`,`level`,`root`,`pt`,`unstyled`,`itemClick`,`itemMouseEnter`,4,`ngFor`,`ngForOf`],[`arkMegaMenuSub`,``,3,`itemClick`,`itemMouseEnter`,`id`,`submenu`,`items`,`itemTemplate`,`mobileActive`,`menuId`,`focusedItemId`,`level`,`root`,`pt`,`unstyled`]],template:function(t,n){t&1&&fm(0,Dt,2,6,`li`,3)(1,di,2,2,`ng-template`,4),t&2&&(wm(`ngIf`,n.submenu),hC(),wm(`ngForOf`,n.items))},dependencies:[i,xS,Zy,yS,IS,ES,ys,Ht$1,ps,Oe,dt$1,pt$1,Te,I0,S0,Ce,se,Zf],encapsulation:2})}return i})();var y=(()=>{class i extends ce{componentName=`MegaMenu`;bindDirectiveInstance=I(Te,{self:!0});set model(e){this._model=e,this._processedItems=this.createProcessedItems(this._model||[])}get model(){return this._model}styleClass;orientation=`horizontal`;id;ariaLabel;ariaLabelledBy;breakpoint=`960px`;scrollHeight=`20rem`;disabled=!1;tabindex=0;startTemplate;endTemplate;menuIconTemplate;submenuIconTemplate;itemTemplate;buttonTemplate;buttonIconTemplate;templates;menubuttonViewChild;rootmenu;_startTemplate;_endTemplate;_menuIconTemplate;_submenuIconTemplate;_itemTemplate;_buttonTemplate;_buttonIconTemplate;outsideClickListener;resizeListener;dirty=!1;focused=!1;activeItem=$i(null);focusedItemInfo=$i({index:-1,level:0,parentKey:``,item:null});searchValue=``;searchTimeout;_processedItems;_model;_componentStyle=I(le);matchMediaListener;query;queryMatches=$i(!1);mobileActive=!1;get visibleItems(){let e=m(this.activeItem())?this.activeItem():null;return e?e.items.reduce((t,n)=>(n.forEach(a=>{a.items.forEach(o=>{t.push(o)})}),t),[]):this.processedItems}get processedItems(){return(!this._processedItems||!this._processedItems.length)&&(this._processedItems=this.createProcessedItems(this.model||[])),this._processedItems}get focusedItemId(){let e=this.focusedItemInfo();return e?.item&&e.item?.id?e.item.id:m(e.key)?`${this.id}_${e.key}`:null}constructor(){super(),Uf(()=>{let e=this.activeItem();m(e)?(this.bindOutsideClickListener(),this.bindResizeListener()):(this.unbindOutsideClickListener(),this.unbindResizeListener())})}onInit(){this.bindMatchMediaListener(),this.id=this.id||xu(`pn_id_`)}onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}onAfterContentInit(){this.templates?.forEach(e=>{switch(e.getType()){case`start`:this._startTemplate=e.template;break;case`end`:this._endTemplate=e.template;break;case`menuicon`:this._menuIconTemplate=e.template;break;case`submenuicon`:this._submenuIconTemplate=e.template;break;case`item`:this._itemTemplate=e.template;break;case`button`:this._buttonTemplate=e.template;break;case`buttonicon`:this._buttonIconTemplate=e.template;break;default:this._itemTemplate=e.template}})}bindMatchMediaListener(){if(oH(this.platformId)&&!this.matchMediaListener){let e=window.matchMedia(`(max-width: ${this.breakpoint})`);this.query=e,this.queryMatches.set(e.matches),this.matchMediaListener=()=>{this.queryMatches.set(e.matches),this.mobileActive=!1,this.cd.markForCheck()},e.addEventListener(`change`,this.matchMediaListener)}}unbindMatchMediaListener(){this.matchMediaListener&&(this.query.removeEventListener(`change`,this.matchMediaListener),this.matchMediaListener=null)}createProcessedItems(e,t=0,n={},a=``,o){let h=[];return e&&e.forEach((M,F)=>{let E=(a!==``?a+`_`:``)+(o!==void 0?o+`_`:``)+F,$={item:M,index:F,level:t,key:E,parent:n,parentKey:a,columnIndex:o!==void 0?o:n.columnIndex!==void 0?n.columnIndex:F};$.items=t===0&&M.items&&M.items.length>0?M.items.map((Tt,Ct)=>this.createProcessedItems(Tt,t+1,$,E,Ct)):this.createProcessedItems(M.items,t+1,$,E),h.push($)}),h}getItemProp(e,t){return e?E(e[t]):void 0}onItemClick(e){this.dirty=!0;let{originalEvent:t,processedItem:n}=e,a=this.isProcessedItemGroup(n),o=A(n.parent);if(this.isSelected(n)){let{index:M,key:F,parentKey:E,item:$}=n;this.activeItem.set(null),this.focusedItemInfo.set({index:M,key:F,parentKey:E,item:$}),this.dirty=!o,this.mobileActive||$e(this.rootmenu?.el?.nativeElement,{preventScroll:!0})}else a?this.onItemChange(e):this.hide(t)}onItemMouseEnter(e){!this.mobileActive&&this.dirty&&this.onItemChange(e)}menuButtonClick(e){this.toggle(e)}menuButtonKeydown(e){(e.code===`Enter`||e.code===`NumpadEnter`||e.code===`Space`)&&this.menuButtonClick(e)}toggle(e){this.mobileActive?(this.mobileActive=!1,br.clear(this.rootmenu?.el.nativeElement),this.hide()):(this.mobileActive=!0,br.set(`menu`,this.rootmenu?.el.nativeElement,this.config.zIndex.menu),setTimeout(()=>{this.show()},0)),this.bindOutsideClickListener(),e.preventDefault()}show(){this.focusedItemInfo.set({index:this.findFirstFocusedItemIndex(),level:0,parentKey:``}),$e(this.rootmenu?.el.nativeElement)}scrollInView(e=-1){let t=e!==-1?`${this.id}_${e}`:this.focusedItemId,n;t===null&&this.queryMatches()?n=this.menubuttonViewChild?.nativeElement:n=Qt$1(this.rootmenu?.el?.nativeElement,`li[id="${t}"]`),n&&n.scrollIntoView&&n.scrollIntoView({block:`nearest`,inline:`nearest`,behavior:`smooth`})}onItemChange(e){let{processedItem:t,isFocus:n}=e;if(A(t))return;let{index:a,key:o,parentKey:h,items:M,item:F}=t,E=m(M);E&&this.activeItem.set(t),this.focusedItemInfo.set({index:a,key:o,parentKey:h,item:F}),E&&(this.dirty=!0),n&&$e(this.rootmenu?.el?.nativeElement)}hide(e,t){this.mobileActive&&(this.mobileActive=!1,setTimeout(()=>{$e(this.menubuttonViewChild?.nativeElement),this.scrollInView()},100)),this.activeItem.set(null),this.focusedItemInfo.set({index:-1,key:``,parentKey:``,item:null}),t&&$e(this.rootmenu?.el?.nativeElement),this.dirty=!1}onMenuMouseDown(e){this.dirty=!0}onMenuFocus(e){this.focused=!0;let t=e.relatedTarget;if((!t||!this.el.nativeElement.contains(t))&&this.focusedItemInfo().index===-1&&A(this.activeItem())&&!this.dirty){let a=this.findFirstFocusedItemIndex(),o=this.findVisibleItem(a);this.focusedItemInfo.set({index:a,key:o.key,parentKey:o.parentKey,item:o.item})}}onMenuBlur(e){let t=e.relatedTarget;t&&this.el.nativeElement.contains(t)||setTimeout(()=>{let n=this.document.activeElement;n&&this.el.nativeElement.contains(n)||(this.focused=!1,this.focusedItemInfo.set({index:-1,level:0,parentKey:``,item:null}),this.searchValue=``,this.dirty=!1)})}onKeyDown(e){let t=e.metaKey||e.ctrlKey;switch(e.code){case`ArrowDown`:this.onArrowDownKey(e);break;case`ArrowUp`:this.onArrowUpKey(e);break;case`ArrowLeft`:this.onArrowLeftKey(e);break;case`ArrowRight`:this.onArrowRightKey(e);break;case`Home`:this.onHomeKey(e);break;case`End`:this.onEndKey(e);break;case`Space`:this.onSpaceKey(e);break;case`Enter`:this.onEnterKey(e);break;case`Escape`:this.onEscapeKey(e);break;case`Tab`:this.onTabKey(e);break;case`PageDown`:case`PageUp`:case`Backspace`:case`ShiftLeft`:case`ShiftRight`:break;default:!t&&ge(e.key)&&this.searchItems(e,e.key)}}findFirstFocusedItemIndex(){let e=this.findSelectedItemIndex();return e<0?this.findFirstItemIndex():e}findFirstItemIndex(){return this.visibleItems.findIndex(e=>this.isValidItem(e))}findSelectedItemIndex(){return this.visibleItems.findIndex(e=>this.isValidSelectedItem(e))}isProcessedItemGroup(e){return e&&m(e.items)}isSelected(e){return m(this.activeItem())?this.activeItem().key===e.key:!1}isValidSelectedItem(e){return this.isValidItem(e)&&this.isSelected(e)}isValidItem(e){return!!e&&!this.isItemDisabled(e.item)&&!this.isItemSeparator(e.item)}isItemDisabled(e){return this.getItemProp(e,`disabled`)}isItemSeparator(e){return this.getItemProp(e,`separator`)}isItemMatched(e){return this.isValidItem(e)&&this.getProccessedItemLabel(e).toLocaleLowerCase().startsWith(this.searchValue.toLocaleLowerCase())}isProccessedItemGroup(e){return e&&m(e.items)}searchItems(e,t){this.searchValue=(this.searchValue||``)+t;let n=-1,a=!1;return this.focusedItemInfo().index!==-1?(n=this.visibleItems.slice(this.focusedItemInfo().index).findIndex(o=>this.isItemMatched(o)),n=n===-1?this.visibleItems.slice(0,this.focusedItemInfo().index).findIndex(o=>this.isItemMatched(o)):n+this.focusedItemInfo().index):n=this.visibleItems.findIndex(o=>this.isItemMatched(o)),n!==-1&&(a=!0),n===-1&&this.focusedItemInfo().index===-1&&(n=this.findFirstFocusedItemIndex()),n!==-1&&this.changeFocusedItemInfo(e,n),this.searchTimeout&&clearTimeout(this.searchTimeout),this.searchTimeout=setTimeout(()=>{this.searchValue=``,this.searchTimeout=null},500),a}getProccessedItemLabel(e){return e?this.getItemLabel(e.item):void 0}getItemLabel(e){return this.getItemProp(e,`label`)}changeFocusedItemInfo(e,t){let n=this.findVisibleItem(t);if(m(n)){let{key:a,parentKey:o,item:h}=n;this.focusedItemInfo.set({index:t,key:a||``,parentKey:o,item:h})}this.scrollInView()}onArrowDownKey(e){if(this.orientation===`horizontal`)if(m(this.activeItem())&&this.activeItem().key===this.focusedItemInfo().key){let{key:n,item:a}=this.activeItem();this.focusedItemInfo.set({index:-1,key:``,parentKey:n,item:a})}else{let n=this.findVisibleItem(this.focusedItemInfo().index);if(this.isProccessedItemGroup(n)){let{parentKey:o,key:h,item:M}=n;this.onItemChange({originalEvent:e,processedItem:n}),this.focusedItemInfo.set({index:-1,key:h,parentKey:o,item:M}),this.searchValue=``}}let t=this.focusedItemInfo().index!==-1?this.findNextItemIndex(this.focusedItemInfo().index):this.findFirstFocusedItemIndex();this.changeFocusedItemInfo(e,t),e.preventDefault()}onArrowRightKey(e){let t=this.findVisibleItem(this.focusedItemInfo().index);if(this.isProccessedItemGroup(t)){if(this.orientation===`vertical`)if(m(this.activeItem())&&this.activeItem().key===t.key)this.focusedItemInfo.set({index:-1,key:``,parentKey:this.activeItem().key,item:t.item});else{let o=this.findVisibleItem(this.focusedItemInfo().index);this.isProccessedItemGroup(o)&&(this.onItemChange({originalEvent:e,processedItem:o}),this.focusedItemInfo.set({index:-1,key:o.key,parentKey:o.parentKey,item:o.item}),this.searchValue=``)}let a=this.focusedItemInfo().index!==-1?this.findNextItemIndex(this.focusedItemInfo().index):this.findFirstFocusedItemIndex();this.changeFocusedItemInfo(e,a)}else{let a=t.columnIndex+1,o=this.visibleItems.findIndex(h=>h.columnIndex===a);o!==-1&&this.changeFocusedItemInfo(e,o)}e.preventDefault()}onArrowUpKey(e){if(e.altKey&&this.orientation===`horizontal`){if(this.focusedItemInfo().index!==-1){let t=this.findVisibleItem(this.focusedItemInfo().index);!this.isProccessedItemGroup(t)&&m(this.activeItem)&&(this.focusedItemInfo().index===0?(this.focusedItemInfo.set({index:this.activeItem().index,key:this.activeItem().key,parentKey:this.activeItem().parentKey,item:t.item}),this.activeItem.set(null)):this.changeFocusedItemInfo(e,this.findFirstItemIndex()))}e.preventDefault()}else{let t=this.focusedItemInfo().index!==-1?this.findPrevItemIndex(this.focusedItemInfo().index):this.findLastFocusedItemIndex();this.changeFocusedItemInfo(e,t),e.preventDefault()}}onArrowLeftKey(e){let t=this.findVisibleItem(this.focusedItemInfo().index);if(this.isProccessedItemGroup(t)){if(this.orientation===`horizontal`){let a=this.focusedItemInfo().index!==-1?this.findPrevItemIndex(this.focusedItemInfo().index):this.findLastFocusedItemIndex();this.changeFocusedItemInfo(e,a)}}else{this.orientation===`vertical`&&m(this.activeItem())&&t.columnIndex===0&&(this.focusedItemInfo.set({index:this.activeItem().index,key:this.activeItem().key,parentKey:this.activeItem().parentKey,item:t.item}),this.activeItem.set(null));let a=t.columnIndex-1,o=this.visibleItems.findIndex(h=>h.columnIndex===a);o!==-1&&this.changeFocusedItemInfo(e,o)}e.preventDefault()}onHomeKey(e){this.changeFocusedItemInfo(e,this.findFirstItemIndex()),e.preventDefault()}onEndKey(e){this.changeFocusedItemInfo(e,this.findLastItemIndex()),e.preventDefault()}onSpaceKey(e){this.onEnterKey(e)}onEscapeKey(e){m(this.activeItem())&&(this.focusedItemInfo.set({index:this.activeItem().index,key:this.activeItem().key,item:this.activeItem().item}),this.activeItem.set(null)),e.preventDefault()}onTabKey(e){if(this.focusedItemInfo().index!==-1){let t=this.findVisibleItem(this.focusedItemInfo().index);!this.isProccessedItemGroup(t)&&this.onItemChange({originalEvent:e,processedItem:t})}this.hide()}onEnterKey(e){if(this.focusedItemInfo().index!==-1){let t=Qt$1(this.rootmenu?.el?.nativeElement,`li[id="${`${this.focusedItemId}`}"]`),n=t&&(Qt$1(t,`[data-arkc-section="itemlink"]`)||Qt$1(t,`a,button`));n?n.click():t&&t.click();let a=this.visibleItems[this.focusedItemInfo().index];!this.isProccessedItemGroup(a)&&this.changeFocusedItemInfo(e,this.findFirstFocusedItemIndex())}e.preventDefault()}findVisibleItem(e){return m(this.visibleItems)?this.visibleItems[e]:null}findLastFocusedItemIndex(){let e=this.findSelectedItemIndex();return e<0?this.findLastItemIndex():e}findLastItemIndex(){return he(this.visibleItems,e=>this.isValidItem(e))}findPrevItemIndex(e){let t=e>0?he(this.visibleItems.slice(0,e),n=>this.isValidItem(n)):-1;return t>-1?t:e}findNextItemIndex(e){let t=e<this.visibleItems.length-1?this.visibleItems.slice(e+1).findIndex(n=>this.isValidItem(n)):-1;return t>-1?t+e+1:e}bindResizeListener(){this.resizeListener||(this.resizeListener=e=>{Ve()||this.hide(e,!0),this.mobileActive=!1},window.addEventListener(`resize`,this.resizeListener))}bindOutsideClickListener(){oH(this.platformId)&&(this.outsideClickListener||(this.outsideClickListener=this.renderer.listen(this.document,`click`,e=>{this.el?.nativeElement!==e.target&&!this.el?.nativeElement.contains(e.target)&&this.hide()})))}unbindOutsideClickListener(){this.outsideClickListener&&(this.outsideClickListener(),this.outsideClickListener=null)}unbindResizeListener(){this.resizeListener&&(window.removeEventListener(`resize`,this.resizeListener),this.resizeListener=null)}onDestroy(){this.unbindOutsideClickListener(),this.unbindResizeListener(),this.unbindMatchMediaListener()}static ɵfac=function(t){return new(t||i)};static ɵcmp=zw({type:i,selectors:[[`ark-megaMenu`],[`ark-megamenu`],[`ark-mega-menu`]],contentQueries:function(t,n,a){if(t&1&&xm(a,pi,4)(a,gi,4)(a,fi,4)(a,bi,4)(a,_i,4)(a,hi,4)(a,Ii,4)(a,Qf,4),t&2){let o;aT(o=cT())&&(n.startTemplate=o.first),aT(o=cT())&&(n.endTemplate=o.first),aT(o=cT())&&(n.menuIconTemplate=o.first),aT(o=cT())&&(n.submenuIconTemplate=o.first),aT(o=cT())&&(n.itemTemplate=o.first),aT(o=cT())&&(n.buttonTemplate=o.first),aT(o=cT())&&(n.buttonIconTemplate=o.first),aT(o=cT())&&(n.templates=o)}},viewQuery:function(t,n){if(t&1&&Om(xi,5)(ki,5),t&2){let a;aT(a=cT())&&(n.menubuttonViewChild=a.first),aT(a=cT())&&(n.rootmenu=a.first)}},hostVars:3,hostBindings:function(t,n){t&2&&(Mm(`id`,n.id),TT(n.cn(n.cx(`root`),n.styleClass)))},inputs:{model:`model`,styleClass:`styleClass`,orientation:`orientation`,id:`id`,ariaLabel:`ariaLabel`,ariaLabelledBy:`ariaLabelledBy`,breakpoint:`breakpoint`,scrollHeight:`scrollHeight`,disabled:[2,`disabled`,`disabled`,F_],tabindex:[2,`tabindex`,`tabindex`,L_]},features:[GT([le,{provide:bt,useExisting:i},{provide:te,useExisting:i}]),Xw([Te]),lm],decls:6,vars:22,consts:[[`rootmenu`,``],[`menubutton`,``],[3,`class`,`arkBind`,4,`ngIf`],[4,`ngIf`],[4,`ngTemplateOutlet`],[`arkMegaMenuSub`,``,3,`itemClick`,`menuFocus`,`menuBlur`,`menuKeydown`,`menuMouseDown`,`itemMouseEnter`,`itemTemplate`,`items`,`menuId`,`root`,`orientation`,`ariaLabel`,`disabled`,`tabindex`,`activeItem`,`level`,`ariaLabelledBy`,`focusedItemId`,`mobileActive`,`queryMatches`,`scrollHeight`,`pt`,`unstyled`],[3,`arkBind`],[`role`,`button`,`tabindex`,`0`,3,`class`,`arkBind`,`click`,`keydown`,4,`ngIf`],[`role`,`button`,`tabindex`,`0`,3,`click`,`keydown`,`arkBind`],[`data-ark-icon`,`bars`,3,`arkBind`,4,`ngIf`],[`data-ark-icon`,`bars`,3,`arkBind`]],template:function(t,n){t&1&&(fm(0,yi,2,4,`div`,2)(1,Li,2,1,`ng-container`,3)(2,wi,1,0,`ng-container`,4),Es(3,`ul`,5,0),Nm(`itemClick`,function(o){return n.onItemClick(o)})(`menuFocus`,function(o){return n.onMenuFocus(o)})(`menuBlur`,function(o){return n.onMenuBlur(o)})(`menuKeydown`,function(o){return n.onKeyDown(o)})(`menuMouseDown`,function(o){return n.onMenuMouseDown(o)})(`itemMouseEnter`,function(o){return n.onItemMouseEnter(o)}),Cl(),fm(5,Pi,2,4,`div`,2)),t&2&&(wm(`ngIf`,n.startTemplate||n._startTemplate),hC(),wm(`ngIf`,!n.buttonTemplate&&!n._buttonTemplate),hC(),wm(`ngTemplateOutlet`,n.buttonTemplate||n._buttonTemplate),hC(),wm(`itemTemplate`,n.itemTemplate||n._itemTemplate)(`items`,n.processedItems)(`menuId`,n.id)(`root`,!0)(`orientation`,n.orientation)(`ariaLabel`,n.ariaLabel)(`disabled`,n.disabled)(`tabindex`,n.disabled?-1:n.tabindex)(`activeItem`,n.activeItem())(`level`,0)(`ariaLabelledBy`,n.ariaLabelledBy)(`focusedItemId`,n.focused?n.focusedItemId:void 0)(`mobileActive`,n.mobileActive)(`queryMatches`,n.queryMatches())(`scrollHeight`,n.scrollHeight)(`pt`,n.pt())(`unstyled`,n.unstyled()),Cm(`id`,n.id+`_list`),hC(2),wm(`ngIf`,n.endTemplate||n._endTemplate))},dependencies:[xS,yS,IS,ys,Ai,dt$1,Te,Ie,Ce,Zf],encapsulation:2})}return i})();var L=(()=>{class i{static ɵfac=function(t){return new(t||i)};static ɵmod=yl({type:i});static ɵinj=Ei$1({imports:[y,Zf,Zf]})}return i})();var _t=(()=>{class i{items;ngOnInit(){this.items=[{label:`Furniture`,icon:`pi pi-box`,items:[[{label:`Living Room`,items:[{label:`Accessories`},{label:`Armchair`},{label:`Coffee Table`},{label:`Couch`},{label:`TV Stand`}]}],[{label:`Kitchen`,items:[{label:`Bar stool`},{label:`Chair`},{label:`Table`}]},{label:`Bathroom`,items:[{label:`Accessories`}]}],[{label:`Bedroom`,items:[{label:`Bed`},{label:`Chaise lounge`},{label:`Cupboard`},{label:`Dresser`},{label:`Wardrobe`}]}],[{label:`Office`,items:[{label:`Bookcase`},{label:`Cabinet`},{label:`Chair`},{label:`Desk`},{label:`Executive Chair`}]}]]},{label:`Electronics`,icon:`pi pi-mobile`,items:[[{label:`Computer`,items:[{label:`Monitor`},{label:`Mouse`},{label:`Notebook`},{label:`Keyboard`},{label:`Printer`},{label:`Storage`}]}],[{label:`Home Theater`,items:[{label:`Projector`},{label:`Speakers`},{label:`TVs`}]}],[{label:`Gaming`,items:[{label:`Accessories`},{label:`Console`},{label:`PC`},{label:`Video Games`}]}],[{label:`Appliances`,items:[{label:`Coffee Machine`},{label:`Fridge`},{label:`Oven`},{label:`Vaccum Cleaner`},{label:`Washing Machine`}]}]]},{label:`Sports`,icon:`pi pi-clock`,items:[[{label:`Football`,items:[{label:`Kits`},{label:`Shoes`},{label:`Shorts`},{label:`Training`}]}],[{label:`Running`,items:[{label:`Accessories`},{label:`Shoes`},{label:`T-Shirts`},{label:`Shorts`}]}],[{label:`Swimming`,items:[{label:`Kickboard`},{label:`Nose Clip`},{label:`Swimsuits`},{label:`Paddles`}]}],[{label:`Tennis`,items:[{label:`Balls`},{label:`Rackets`},{label:`Shoes`},{label:`Training`}]}]]}]}static ɵfac=function(t){return new(t||i)};static ɵcmp=zw({type:i,selectors:[[`basic-doc`]],decls:9,vars:1,consts:[[1,`card`],[3,`model`]],template:function(t,n){t&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`MegaMenu requires a collection of menuitems as its `),Es(3,`i`),FT(4,`model`),Cl(),FT(5,`.`),Cl()(),Es(6,`div`,0),bm(7,`ark-megamenu`,1),Cl(),bm(8,`app-code`)),t&2&&(hC(7),wm(`model`,n.items))},dependencies:[L,y,za,va$1,q$1],encapsulation:2})}return i})();var ht=(()=>{class i{static ɵfac=function(t){return new(t||i)};static ɵcmp=zw({type:i,selectors:[[`command-doc`]],decls:7,vars:2,consts:[[`importCode`,``,3,`hideToggleCode`,`hideStackBlitz`]],template:function(t,n){t&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`The `),Es(3,`i`),FT(4,`command`),Cl(),FT(5,` property of a menuitem defines the callback to run when an item is activated by click or a key event.`),Cl()(),bm(6,`app-code`,0)),t&2&&(hC(6),wm(`hideToggleCode`,!0)(`hideStackBlitz`,!0))},dependencies:[za,va$1,q$1],encapsulation:2})}return i})();var It=(()=>{class i{code={typescript:`import { MegaMenuModule } from 'ark-ng/megamenu';`};static ɵfac=function(t){return new(t||i)};static ɵcmp=zw({type:i,selectors:[[`import-doc`]],decls:1,vars:2,consts:[[3,`code`,`hideToggleCode`]],template:function(t,n){t&1&&bm(0,`app-code`,0),t&2&&wm(`code`,n.code)(`hideToggleCode`,!0)},dependencies:[za,va$1],encapsulation:2})}return i})();var xt=(()=>{class i{items=[{label:`Furniture`,icon:`pi pi-box`,items:[[{label:`Living Room`,items:[{label:`Accessories`},{label:`Armchair`},{label:`Coffee Table`},{label:`Couch`},{label:`TV Stand`}]}],[{label:`Kitchen`,items:[{label:`Bar stool`},{label:`Chair`},{label:`Table`}]},{label:`Bathroom`,items:[{label:`Accessories`}]}]]},{label:`Electronics`,icon:`pi pi-mobile`,items:[[{label:`Computer`,items:[{label:`Monitor`},{label:`Mouse`},{label:`Notebook`},{label:`Keyboard`},{label:`Printer`},{label:`Storage`}]}],[{label:`Home Theater`,items:[{label:`Projector`},{label:`Speakers`},{label:`TVs`}]}]]},{label:`Sports`,icon:`pi pi-clock`,items:[[{label:`Football`,items:[{label:`Kits`},{label:`Shoes`},{label:`Shorts`},{label:`Training`}]}],[{label:`Running`,items:[{label:`Accessories`},{label:`Shoes`},{label:`T-Shirts`},{label:`Shorts`}]}]]}];docs=[{data:Y(`MegaMenu`),key:`MegaMenu`}];static ɵfac=function(t){return new(t||i)};static ɵcmp=zw({type:i,selectors:[[`megamenu-pt-viewer`]],decls:2,vars:2,consts:[[3,`docs`],[3,`model`]],template:function(t,n){t&1&&(Es(0,`app-docptviewer`,0),bm(1,`ark-megamenu`,1),Cl()),t&2&&(wm(`docs`,n.docs),hC(),wm(`model`,n.items))},dependencies:[xS,le$1,L,y],encapsulation:2})}return i})();var kt=(()=>{class i{docs=[{id:`pt.viewer`,label:`Viewer`,component:xt},{id:`pt.doc.megamenu`,label:`MegaMenu PT Options`,component:ve,data:Y(`MegaMenu`)}];static ɵfac=function(t){return new(t||i)};static ɵcmp=zw({type:i,selectors:[[`megamenu-pt-component`]],decls:5,vars:1,consts:[[1,`doc-main`],[1,`doc-intro`],[3,`docs`]],template:function(t,n){t&1&&(Es(0,`div`,0)(1,`div`,1)(2,`h1`),FT(3,`MegaMenu Pass Through`),Cl()(),bm(4,`app-docsection`,2),Cl()),t&2&&(hC(4),wm(`docs`,n.docs))},dependencies:[xS,We],encapsulation:2})}return i})();var vt=(()=>{class i{router;items;constructor(e){this.router=e}ngOnInit(){this.items=[{label:`Router`,icon:`pi pi-palette`,items:[[{label:`RouterLink`,items:[{label:`Theming`,routerLink:`/theming`},{label:`UI Kit`,routerLink:`/uikit`}]}]]},{label:`Programmatic`,icon:`pi pi-link`,command:()=>{this.router.navigate([`/installation`])}},{label:`External`,icon:`pi pi-home`,items:[[{label:`External`,items:[{label:`Angular`,url:`https://angular.dev/`},{label:`Vite.js`,url:`https://vitejs.dev/`}]}]]}]}static ɵfac=function(t){return new(t||i)(P(q))};static ɵcmp=zw({type:i,selectors:[[`router-doc`]],decls:6,vars:1,consts:[[1,`card`],[3,`model`]],template:function(t,n){t&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`Menu items support navigation via routerLink, programmatic routing using commands, or external URLs.`),Cl()(),Es(3,`div`,0),bm(4,`ark-megamenu`,1),Cl(),bm(5,`app-code`)),t&2&&(hC(4),wm(`model`,n.items))},dependencies:[L,y,za,va$1,q$1],encapsulation:2})}return i})();var Di=()=>({"border-radius":`3rem`,display:`flex`});function Bi(i,u){i&1&&(Af(),Es(0,`svg`,5),bm(1,`path`,6),Es(2,`mask`,7),bm(3,`path`,8),Cl(),Es(4,`g`,9),bm(5,`path`,10),Cl(),bm(6,`path`,11)(7,`path`,12)(8,`path`,13)(9,`path`,14)(10,`path`,15)(11,`path`,16)(12,`path`,17)(13,`path`,18)(14,`path`,19)(15,`path`,20),Cl())}function Vi(i,u){if(i&1&&(Es(0,`a`,24),bm(1,`i`,25),Es(2,`span`,26),FT(3),Cl()()),i&2){let e=nT().$implicit;hC(),wm(`ngClass`,e.icon),hC(2),Ym(e.label)}}function Fi(i,u){if(i&1&&(Es(0,`a`,27)(1,`span`,28),bm(2,`i`,25),Cl(),Es(3,`span`,29)(4,`span`,30),FT(5),Cl(),Es(6,`span`,31),FT(7),Cl()()()),i&2){let e=nT().$implicit;hC(2),wm(`ngClass`,e.icon+` text-lg`),hC(3),Ym(e.label),hC(2),Ym(e.subtext)}}function Oi(i,u){if(i&1&&(Es(0,`div`,32),bm(1,`img`,33),Es(2,`span`),FT(3),Cl(),bm(4,`ark-button`,34),Cl()),i&2){let e=nT().$implicit;hC(),wm(`src`,e.image),hC(2),Ym(e.subtext),hC(),wm(`label`,e.label)(`outlined`,!0)}}function Ki(i,u){if(i&1&&fm(0,Vi,4,2,`a`,21)(1,Fi,8,3,`a`,22)(2,Oi,5,4,`div`,23),i&2){let e=u.$implicit;wm(`ngIf`,e.root),hC(),wm(`ngIf`,!e.root&&!e.image),hC(),wm(`ngIf`,e.image)}}function Ri(i,u){i&1&&bm(0,`ark-avatar`,35)}var yt=(()=>{class i{items;ngOnInit(){this.items=[{label:`Company`,root:!0,items:[[{items:[{label:`Features`,icon:`pi pi-list`,subtext:`Subtext of item`},{label:`Customers`,icon:`pi pi-users`,subtext:`Subtext of item`},{label:`Case Studies`,icon:`pi pi-file`,subtext:`Subtext of item`}]}],[{items:[{label:`Solutions`,icon:`pi pi-shield`,subtext:`Subtext of item`},{label:`Faq`,icon:`pi pi-question`,subtext:`Subtext of item`},{label:`Library`,icon:`pi pi-search`,subtext:`Subtext of item`}]}],[{items:[{label:`Community`,icon:`pi pi-comments`,subtext:`Subtext of item`},{label:`Rewards`,icon:`pi pi-star`,subtext:`Subtext of item`},{label:`Investors`,icon:`pi pi-globe`,subtext:`Subtext of item`}]}],[{items:[{image:`https://primefaces.org/cdn/primeng/images/uikit/uikit-system.png`,label:`GET STARTED`,subtext:`Build spectacular apps in no time.`}]}]]},{label:`Resources`,root:!0},{label:`Contact`,root:!0}]}static ɵfac=function(t){return new(t||i)};static ɵcmp=zw({type:i,selectors:[[`template-doc`]],decls:15,vars:4,consts:[[`start`,``],[`item`,``],[`end`,``],[1,`card`],[1,`p-4`,`bg-surface-0`,`dark:bg-surface-900`,3,`model`],[`width`,`31`,`height`,`33`,`viewBox`,`0 0 31 33`,`fill`,`none`,`xmlns`,`http://www.w3.org/2000/svg`],[`d`,`M15.1934 0V0V0L0.0391235 5.38288L2.35052 25.3417L15.1934 32.427V32.427V32.427L28.0364 25.3417L30.3478 5.38288L15.1934 0Z`,`fill`,`var(--ark-primary-color)`],[`id`,`mask0_1_52`,`maskUnits`,`userSpaceOnUse`,`x`,`0`,`y`,`0`,`width`,`31`,`height`,`33`,2,`mask-type`,`luminance`],[`d`,`M15.1934 0V0V0L0.0391235 5.38288L2.35052 25.3417L15.1934 32.427V32.427V32.427L28.0364 25.3417L30.3478 5.38288L15.1934 0Z`,`fill`,`var(--ground-background)`],[`mask`,`url(#mask0_1_52)`],[`fill-rule`,`evenodd`,`clip-rule`,`evenodd`,`d`,`M15.1935 0V3.5994V3.58318V20.0075V20.0075V32.427V32.427L28.0364 25.3417L30.3478 5.38288L15.1935 0Z`,`fill`,`var(--ark-primary-color)`],[`d`,`M19.6399 15.3776L18.1861 15.0547L19.3169 16.6695V21.6755L23.1938 18.4458V12.9554L21.4169 13.6013L19.6399 15.3776Z`,`fill`,`var(--ground-background)`],[`d`,`M10.5936 15.3776L12.0474 15.0547L10.9166 16.6695V21.6755L7.03966 18.4458V12.9554L8.81661 13.6013L10.5936 15.3776Z`,`fill`,`var(--ground-background)`],[`fill-rule`,`evenodd`,`clip-rule`,`evenodd`,`d`,`M11.3853 16.9726L12.6739 15.0309L13.4793 15.5163H16.7008L17.5061 15.0309L18.7947 16.9726V24.254L17.8283 25.7103L16.7008 26.843H13.4793L12.3518 25.7103L11.3853 24.254V16.9726Z`,`fill`,`var(--ground-background)`],[`d`,`M19.3168 24.7437L21.4168 22.6444V20.5451L19.3168 22.3214V24.7437Z`,`fill`,`var(--ground-background)`],[`d`,`M10.9166 24.7437L8.81662 22.6444V20.5451L10.9166 22.3214V24.7437Z`,`fill`,`var(--ground-background)`],[`fill-rule`,`evenodd`,`clip-rule`,`evenodd`,`d`,`M13.0167 5.68861L11.7244 8.7568L13.8244 14.8932H14.7936V5.68861H13.0167ZM15.4397 5.68861V14.8932H16.5706L18.5091 8.7568L17.2167 5.68861H15.4397Z`,`fill`,`var(--ground-background)`],[`d`,`M13.8244 14.8932L6.87813 12.3094L5.90888 8.27235L11.8859 8.7568L13.9859 14.8932H13.8244Z`,`fill`,`var(--ground-background)`],[`d`,`M16.5706 14.8932L23.5169 12.3094L24.4861 8.27235L18.3476 8.7568L16.4091 14.8932H16.5706Z`,`fill`,`var(--ground-background)`],[`d`,`M18.8321 8.27235L22.2245 7.94938L19.9629 5.68861H17.7013L18.8321 8.27235Z`,`fill`,`var(--ground-background)`],[`d`,`M11.4013 8.27235L8.00893 7.94938L10.2705 5.68861H12.5321L11.4013 8.27235Z`,`fill`,`var(--ground-background)`],[`arkRipple`,``,`class`,`flex items-center cursor-pointer px-4 py-2 overflow-hidden relative font-semibold text-lg uppercase`,`style`,`border-radius: 2rem`,4,`ngIf`],[`class`,`flex items-center p-4 cursor-pointer mb-2 gap-2`,4,`ngIf`],[`class`,`flex flex-col items-start gap-4`,4,`ngIf`],[`arkRipple`,``,1,`flex`,`items-center`,`cursor-pointer`,`px-4`,`py-2`,`overflow-hidden`,`relative`,`font-semibold`,`text-lg`,`uppercase`,2,`border-radius`,`2rem`],[3,`ngClass`],[1,`ml-2`],[1,`flex`,`items-center`,`p-4`,`cursor-pointer`,`mb-2`,`gap-2`],[1,`inline-flex`,`items-center`,`justify-center`,`rounded-full`,`bg-primary`,`text-primary-contrast`,`w-12`,`h-12`],[1,`inline-flex`,`flex-col`,`gap-1`],[1,`font-medium`,`text-lg`,`text-surface-900`,`dark:text-surface-0`],[1,`whitespace-nowrap`],[1,`flex`,`flex-col`,`items-start`,`gap-4`],[`alt`,`megamenu-demo`,1,`w-full`,3,`src`],[3,`label`,`outlined`],[`image`,`https://primefaces.org/cdn/primeng/images/demo/avatar/amyelsner.png`,`shape`,`circle`]],template:function(t,n){t&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`Custom content can be placed between ark-megamenu tags. Megamenu should be `),Es(3,`i`),FT(4,`horizontal`),Cl(),FT(5,` for custom content.`),Cl()(),Es(6,`div`,3)(7,`ark-megamenu`,4),fm(8,Bi,16,0,`ng-template`,null,0,c_)(10,Ki,3,3,`ng-template`,null,1,c_)(12,Ri,1,0,`ng-template`,null,2,c_),Cl()(),bm(14,`app-code`)),t&2&&(hC(7),wT(zT(3,Di)),wm(`model`,n.items))},dependencies:[xS,hS,yS,L,y,q9,st,ha,ta,Ge,Oe,za,va$1,q$1],encapsulation:2})}return i})();var Mt=(()=>{class i{items;ngOnInit(){this.items=[{label:`Furniture`,icon:`pi pi-box`,items:[[{label:`Living Room`,items:[{label:`Accessories`},{label:`Armchair`},{label:`Coffee Table`},{label:`Couch`},{label:`TV Stand`}]}],[{label:`Kitchen`,items:[{label:`Bar stool`},{label:`Chair`},{label:`Table`}]},{label:`Bathroom`,items:[{label:`Accessories`}]}],[{label:`Bedroom`,items:[{label:`Bed`},{label:`Chaise lounge`},{label:`Cupboard`},{label:`Dresser`},{label:`Wardrobe`}]}],[{label:`Office`,items:[{label:`Bookcase`},{label:`Cabinet`},{label:`Chair`},{label:`Desk`},{label:`Executive Chair`}]}]]},{label:`Electronics`,icon:`pi pi-mobile`,items:[[{label:`Computer`,items:[{label:`Monitor`},{label:`Mouse`},{label:`Notebook`},{label:`Keyboard`},{label:`Printer`},{label:`Storage`}]}],[{label:`Home Theater`,items:[{label:`Projector`},{label:`Speakers`},{label:`TVs`}]}],[{label:`Gaming`,items:[{label:`Accessories`},{label:`Console`},{label:`PC`},{label:`Video Games`}]}],[{label:`Appliances`,items:[{label:`Coffee Machine`},{label:`Fridge`},{label:`Oven`},{label:`Vaccum Cleaner`},{label:`Washing Machine`}]}]]},{label:`Sports`,icon:`pi pi-clock`,items:[[{label:`Football`,items:[{label:`Kits`},{label:`Shoes`},{label:`Shorts`},{label:`Training`}]}],[{label:`Running`,items:[{label:`Accessories`},{label:`Shoes`},{label:`T-Shirts`},{label:`Shorts`}]}],[{label:`Swimming`,items:[{label:`Kickboard`},{label:`Nose Clip`},{label:`Swimsuits`},{label:`Paddles`}]}],[{label:`Tennis`,items:[{label:`Balls`},{label:`Rackets`},{label:`Shoes`},{label:`Training`}]}]]}]}static ɵfac=function(t){return new(t||i)};static ɵcmp=zw({type:i,selectors:[[`vertical-doc`]],decls:15,vars:1,consts:[[1,`card`],[`orientation`,`vertical`,3,`model`]],template:function(t,n){t&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`Layout of the MegaMenu is changed with the `),Es(3,`i`),FT(4,`orientation`),Cl(),FT(5,` property that accepts `),Es(6,`i`),FT(7,`horizontal`),Cl(),FT(8,` and `),Es(9,`i`),FT(10,`vertical`),Cl(),FT(11,` as options.`),Cl()(),Es(12,`div`,0),bm(13,`ark-megamenu`,1),Cl(),bm(14,`app-code`)),t&2&&(hC(13),wm(`model`,n.items))},dependencies:[L,y,za,va$1,q$1],encapsulation:2})}return i})();var zi=()=>[`MegaMenu`,`MegaMenuItem`];var va=[{path:``,component:(()=>{class i{ptComponent=kt;docs=[{id:`import`,label:`Import`,component:It},{id:`basic`,label:`Basic`,component:_t},{id:`vertical`,label:`Vertical`,component:Mt},{id:`template`,label:`Template`,component:yt},{id:`command`,label:`Command`,component:ht},{id:`router`,label:`Router`,component:vt},{id:`accessibility`,label:`Accessibility`,component:dt}];static ɵfac=function(t){return new(t||i)};static ɵcmp=zw({type:i,selectors:[[`ng-component`]],features:[GT([rt])],decls:1,vars:4,consts:[[`docTitle`,`Angular MegaMenu Component`,`header`,`MegaMenu`,`description`,`MegaMenu is navigation component that displays submenus together.`,`themeDocs`,`megamenu`,3,`docs`,`apiDocs`,`ptDocs`]],template:function(t,n){t&1&&bm(0,`app-doc`,0),t&2&&wm(`docs`,n.docs)(`apiDocs`,zT(3,zi))(`ptDocs`,n.ptComponent)},dependencies:[ta$1],styles:[`[_nghost-%COMP%]     .ark-megamenu-panel{z-index:3}`]})}return i})()}];export{va as default};