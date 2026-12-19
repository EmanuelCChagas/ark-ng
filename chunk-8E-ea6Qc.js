import{Ci as Es,Cr as Ee$1,Di as GT,Do as um,Fi as Im,Fr as ce,Gs as xu,Ho as zw,Ir as te,Ja as f_,Ji as Mm,Js as r,La as bl,Lr as ve$1,Ma as aT,Mi as I,Oi as Gb,Pi as Il,Po as yS,Pr as Te$1,Qa as hC,Tr as vt,Uo as $e,Va as cT,Vn as We,Vr as Kf,Wa as dm,Xo as Er,Zi as Nf,_a as Wb,ao as jV,ba as Xw,ca as TT,ea as PV,fa as V,fo as nT,ga as WT,go as pt,ho as oT,io as ih,ir as s2,jo as wm,la as Tl,lo as ml,mi as Cm,ni as AS,no as iT,oa as T,oi as Am,oo as jm,ps as Qt,qr as Zr,ti as $i,us as Nt,vi as Di,xi as Ei,xr as Oe$1,yi as ES}from"./main-X6BOAOFE.js";var ye=`

    .ark-accordionpanel {
        display: flex;
        flex-direction: column;
        border-style: solid;
        border-width: dt('accordion.panel.border.width');
        border-color: dt('accordion.panel.border.color');
    }

    .ark-accordionheader {
        all: unset;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: dt('accordion.header.padding');
        color: dt('accordion.header.color');
        background: dt('accordion.header.background');
        border-style: solid;
        border-width: dt('accordion.header.border.width');
        border-color: dt('accordion.header.border.color');
        font-weight: dt('accordion.header.font.weight');
        border-radius: dt('accordion.header.border.radius');
        transition:
            background dt('accordion.transition.duration'),
            color dt('accordion.transition.duration'),
            outline-color dt('accordion.transition.duration'),
            box-shadow dt('accordion.transition.duration');
        outline-color: transparent;
    }

    .ark-accordionpanel:first-child > .ark-accordionheader {
        border-width: dt('accordion.header.first.border.width');
        border-start-start-radius: dt('accordion.header.first.top.border.radius');
        border-start-end-radius: dt('accordion.header.first.top.border.radius');
    }

    .ark-accordionpanel:last-child > .ark-accordionheader {
        border-end-start-radius: dt('accordion.header.last.bottom.border.radius');
        border-end-end-radius: dt('accordion.header.last.bottom.border.radius');
    }

    .ark-accordionpanel:last-child.ark-accordionpanel-active > .ark-accordionheader {
        border-end-start-radius: dt('accordion.header.last.active.bottom.border.radius');
        border-end-end-radius: dt('accordion.header.last.active.bottom.border.radius');
    }

    .ark-accordionheader-toggle-icon {
        color: dt('accordion.header.toggle.icon.color');
    }

    .ark-accordionpanel:not(.ark-disabled) .ark-accordionheader:focus-visible {
        box-shadow: dt('accordion.header.focus.ring.shadow');
        outline: dt('accordion.header.focus.ring.width') dt('accordion.header.focus.ring.style') dt('accordion.header.focus.ring.color');
        outline-offset: dt('accordion.header.focus.ring.offset');
    }

    .ark-accordionpanel:not(.ark-accordionpanel-active):not(.ark-disabled) > .ark-accordionheader:hover {
        background: dt('accordion.header.hover.background');
        color: dt('accordion.header.hover.color');
    }

    .ark-accordionpanel:not(.ark-accordionpanel-active):not(.ark-disabled) .ark-accordionheader:hover .ark-accordionheader-toggle-icon {
        color: dt('accordion.header.toggle.icon.hover.color');
    }

    .ark-accordionpanel:not(.ark-disabled).ark-accordionpanel-active > .ark-accordionheader {
        background: dt('accordion.header.active.background');
        color: dt('accordion.header.active.color');
    }

    .ark-accordionpanel:not(.ark-disabled).ark-accordionpanel-active > .ark-accordionheader .ark-accordionheader-toggle-icon {
        color: dt('accordion.header.toggle.icon.active.color');
    }

    .ark-accordionpanel:not(.ark-disabled).ark-accordionpanel-active > .ark-accordionheader:hover {
        background: dt('accordion.header.active.hover.background');
        color: dt('accordion.header.active.hover.color');
    }

    .ark-accordionpanel:not(.ark-disabled).ark-accordionpanel-active > .ark-accordionheader:hover .ark-accordionheader-toggle-icon {
        color: dt('accordion.header.toggle.icon.active.hover.color');
    }

    .ark-accordioncontent {
        display: grid;
        grid-template-rows: 1fr;
    }

    .ark-accordioncontent-wrapper {
        min-height: 0;
    }

    .ark-accordioncontent-content {
        border-style: solid;
        border-width: dt('accordion.content.border.width');
        border-color: dt('accordion.content.border.color');
        background-color: dt('accordion.content.background');
        color: dt('accordion.content.color');
        padding: dt('accordion.content.padding');
    }


/* For PrimeNG */
.ark-accordionheader-toggle-icon.icon-start {
    order: -1;
}

.ark-accordionheader:has(.ark-accordionheader-toggle-icon.icon-start) {
    justify-content: flex-start;
    gap: dt('accordion.header.padding');
}

.ark-accordionheader.ark-ripple {
    overflow: hidden;
    position: relative;
}

.ark-accordioncontent .ark-motion {
    display: grid;
    grid-template-rows: 1fr;
}
`;var _e={root:`ark-accordion ark-component`,panel:({instance:o})=>[`ark-accordionpanel`,{"ark-accordionpanel-active":o.active(),"ark-disabled":o.disabled()}],header:`ark-accordionheader`,toggleicon:`ark-accordionheader-toggle-icon`,contentContainer:`ark-accordioncontent`,contentWrapper:`ark-accordioncontent-wrapper`,content:`ark-accordioncontent-content`};var h=(()=>{class o extends Zr{name=`accordion`;style=ye;classes=_e;static ɵfac=(()=>{let e;return function(n){return(e||(e=ih(o)))(n||o)}})();static ɵprov=V({token:o,factory:o.ɵfac})}return o})();var S=[`*`];var Ce=[`toggleicon`];var xe=o=>({active:o});function De(o,l){}function Ee(o,l){o&1&&dm(0,De,0,0,`ng-template`)}function Ne(o,l){if(o&1&&dm(0,Ee,1,0,null,0),o&2){let e=nT();Cm(`ngTemplateOutlet`,e.toggleicon)(`ngTemplateOutletContext`,WT(2,xe,e.active()))}}function we(o,l){if(o&1&&wm(0,`span`,4),o&2){let e=nT(3);TT(e.cn(e.cx(`toggleicon`),e.pcAccordion.collapseIcon)),Cm(`arkBind`,e.ptm(`toggleicon`)),Im(`aria-hidden`,!0)}}function Ie(o,l){if(o&1&&(Nf(),wm(0,`svg`,5)),o&2){let e=nT(3);TT(e.cx(`toggleicon`)),Cm(`arkBind`,e.ptm(`toggleicon`)),Im(`aria-hidden`,!0)}}function He(o,l){if(o&1&&(bl(0),dm(1,we,1,4,`span`,2)(2,Ie,1,4,`svg`,3),Tl()),o&2){let e=nT(2);hC(),Cm(`ngIf`,e.pcAccordion.collapseIcon),hC(),Cm(`ngIf`,!e.pcAccordion.collapseIcon)}}function Pe(o,l){if(o&1&&wm(0,`span`,4),o&2){let e=nT(3);TT(e.cn(e.cx(`toggleicon`),e.pcAccordion.expandIcon)),Cm(`arkBind`,e.ptm(`toggleicon`)),Im(`aria-hidden`,!0)}}function Te(o,l){if(o&1&&(Nf(),wm(0,`svg`,7)),o&2){let e=nT(3);Cm(`arkBind`,e.ptm(`toggleicon`)),Im(`aria-hidden`,!0)}}function Oe(o,l){if(o&1&&(bl(0),dm(1,Pe,1,4,`span`,2)(2,Te,1,2,`svg`,6),Tl()),o&2){let e=nT(2);hC(),Cm(`ngIf`,e.pcAccordion.expandIcon),hC(),Cm(`ngIf`,!e.pcAccordion.expandIcon)}}function Fe(o,l){if(o&1&&dm(0,He,3,2,`ng-container`,1)(1,Oe,3,2,`ng-container`,1),o&2){let e=nT();Cm(`ngIf`,e.active()),hC(),Cm(`ngIf`,!e.active())}}var me=new T(`ACCORDION_PANEL_INSTANCE`);var ve=new T(`ACCORDION_HEADER_INSTANCE`);var be=new T(`ACCORDION_CONTENT_INSTANCE`);var ke=new T(`ACCORDION_INSTANCE`);var q=(()=>{class o extends ce{$pcAccordionPanel=I(me,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=I(Te$1,{self:!0});componentName=`AccordionPanel`;onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptm(`root`))}pcAccordion=I(Di(()=>K));value=jV(void 0);disabled=PV(!1,{transform:e=>Er(e)});active=f_(()=>this.pcAccordion.multiple()?this.valueEquals(this.pcAccordion.value(),this.value()):this.pcAccordion.value()===this.value());valueEquals(e,t){return Array.isArray(e)?e.includes(t):e===t}_componentStyle=I(h);static ɵfac=(()=>{let e;return function(n){return(e||(e=ih(o)))(n||o)}})();static ɵcmp=zw({type:o,selectors:[[`ark-accordion-panel`],[`ark-accordionpanel`]],hostVars:4,hostBindings:function(t,n){t&2&&(Im(`data-ark-disabled`,n.disabled())(`data-ark-active`,n.active()),TT(n.cx(`panel`)))},inputs:{value:[1,`value`],disabled:[1,`disabled`]},outputs:{value:`valueChange`},features:[GT([h,{provide:me,useExisting:o},{provide:te,useExisting:o}]),Xw([Te$1]),um],ngContentSelectors:S,decls:1,vars:0,template:function(t,n){t&1&&(oT(),iT(0))},dependencies:[AS,ve$1],encapsulation:2})}return o})();var Me=(()=>{class o extends ce{$pcAccordionHeader=I(ve,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=I(Te$1,{self:!0});componentName=`AccordionHeader`;onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptm(`root`))}pcAccordion=I(Di(()=>K));pcAccordionPanel=I(Di(()=>q));id=f_(()=>`${this.pcAccordion.id()}_accordionheader_${this.pcAccordionPanel.value()}`);active=f_(()=>this.pcAccordionPanel.active());disabled=f_(()=>this.pcAccordionPanel.disabled());ariaControls=f_(()=>`${this.pcAccordion.id()}_accordioncontent_${this.pcAccordionPanel.value()}`);toggleicon;onClick(e){if(this.disabled())return;let t=this.active();this.changeActiveValue();let n=this.active(),i=this.pcAccordionPanel.value();!t&&n?this.pcAccordion.onOpen.emit({originalEvent:e,index:i}):t&&!n&&this.pcAccordion.onClose.emit({originalEvent:e,index:i})}onFocus(){!this.disabled()&&this.pcAccordion.selectOnFocus()&&this.changeActiveValue()}onKeydown(e){switch(e.code){case`ArrowDown`:this.arrowDownKey(e);break;case`ArrowUp`:this.arrowUpKey(e);break;case`Home`:this.onHomeKey(e);break;case`End`:this.onEndKey(e);break;case`Enter`:case`Space`:case`NumpadEnter`:this.onEnterKey(e)}}_componentStyle=I(h);changeActiveValue(){this.pcAccordion.updateValue(this.pcAccordionPanel.value())}findPanel(e){return e?.closest(`[data-arkc-name="accordionpanel"]`)}findHeader(e){return Qt(e,`[data-arkc-name="accordionheader"]`)}findNextPanel(e,t=!1){let n=t?e:e.nextElementSibling;return n?Nt(n,`data-ark-disabled`)?this.findNextPanel(n):this.findHeader(n):null}findPrevPanel(e,t=!1){let n=t?e:e.previousElementSibling;return n?Nt(n,`data-ark-disabled`)?this.findPrevPanel(n):this.findHeader(n):null}findFirstPanel(){return this.findNextPanel(this.pcAccordion.el.nativeElement.firstElementChild,!0)}findLastPanel(){return this.findPrevPanel(this.pcAccordion.el.nativeElement.lastElementChild,!0)}changeFocusedPanel(e,t){$e(t)}arrowDownKey(e){let t=this.findNextPanel(this.findPanel(e.currentTarget));t?this.changeFocusedPanel(e,t):this.onHomeKey(e),e.preventDefault()}arrowUpKey(e){let t=this.findPrevPanel(this.findPanel(e.currentTarget));t?this.changeFocusedPanel(e,t):this.onEndKey(e),e.preventDefault()}onHomeKey(e){let t=this.findFirstPanel();this.changeFocusedPanel(e,t),e.preventDefault()}onEndKey(e){let t=this.findLastPanel();this.changeFocusedPanel(e,t),e.preventDefault()}onEnterKey(e){this.disabled()||this.changeActiveValue(),e.preventDefault()}get dataP(){return this.cn({active:this.active()})}static ɵfac=(()=>{let e;return function(n){return(e||(e=ih(o)))(n||o)}})();static ɵcmp=zw({type:o,selectors:[[`ark-accordion-header`],[`ark-accordionheader`]],contentQueries:function(t,n,i){if(t&1&&Am(i,Ce,5),t&2){let f;aT(f=cT())&&(n.toggleicon=f.first)}},hostVars:13,hostBindings:function(t,n){t&1&&Mm(`click`,function(f){return n.onClick(f)})(`focus`,function(){return n.onFocus()})(`keydown`,function(f){return n.onKeydown(f)}),t&2&&(Im(`id`,n.id())(`aria-expanded`,n.active())(`aria-controls`,n.ariaControls())(`aria-disabled`,n.disabled())(`role`,`button`)(`tabindex`,n.disabled()?`-1`:`0`)(`data-ark-active`,n.active())(`data-ark-disabled`,n.disabled())(`data-ark`,n.dataP),TT(n.cx(`header`)),jm(`user-select`,`none`))},features:[GT([h,{provide:ve,useExisting:o},{provide:te,useExisting:o}]),Xw([Oe$1,Te$1]),um],ngContentSelectors:S,decls:3,vars:1,consts:[[4,`ngTemplateOutlet`,`ngTemplateOutletContext`],[4,`ngIf`],[3,`class`,`arkBind`,4,`ngIf`],[`data-ark-icon`,`chevron-up`,3,`class`,`arkBind`,4,`ngIf`],[3,`arkBind`],[`data-ark-icon`,`chevron-up`,3,`arkBind`],[`data-ark-icon`,`chevron-down`,3,`arkBind`,4,`ngIf`],[`data-ark-icon`,`chevron-down`,3,`arkBind`]],template:function(t,n){t&1&&(oT(),iT(0),Gb(1,Ne,1,4)(2,Fe,2,2)),t&2&&(hC(),Wb(n.toggleicon?1:2))},dependencies:[AS,yS,ES,We,s2,ve$1,Te$1],encapsulation:2})}return o})();var Be=(()=>{class o extends ce{$pcAccordionContent=I(be,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=I(Te$1,{self:!0});componentName=`AccordionContent`;onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptm(`root`))}pcAccordion=I(Di(()=>K));pcAccordionPanel=I(Di(()=>q));active=f_(()=>this.pcAccordionPanel.active());ariaLabelledby=f_(()=>`${this.pcAccordion.id()}_accordionheader_${this.pcAccordionPanel.value()}`);id=f_(()=>`${this.pcAccordion.id()}_accordioncontent_${this.pcAccordionPanel.value()}`);_componentStyle=I(h);ptParams=f_(()=>({context:this.active()}));computedMotionOptions=f_(()=>r(r({},this.ptm(`motion`,this.ptParams())),this.pcAccordion.computedMotionOptions()));static ɵfac=(()=>{let e;return function(n){return(e||(e=ih(o)))(n||o)}})();static ɵcmp=zw({type:o,selectors:[[`ark-accordion-content`],[`ark-accordioncontent`]],hostVars:6,hostBindings:function(t,n){t&2&&(Im(`id`,n.id())(`role`,`region`)(`data-ark-active`,n.active())(`aria-labelledby`,n.ariaLabelledby()),TT(n.cx(`contentContainer`)))},features:[GT([h,{provide:be,useExisting:o},{provide:te,useExisting:o}]),Xw([Te$1]),um],ngContentSelectors:S,decls:4,vars:10,consts:[[`name`,`ark-collapsible`,`hideStrategy`,`visibility`,3,`visible`,`mountOnEnter`,`unmountOnLeave`,`options`],[3,`arkBind`]],template:function(t,n){t&1&&(oT(),Es(0,`ark-motion`,0)(1,`div`,1)(2,`div`,1),iT(3),Il()()()),t&2&&(Cm(`visible`,n.active())(`mountOnEnter`,!1)(`unmountOnLeave`,!1)(`options`,n.computedMotionOptions()),hC(),TT(n.cx(`contentWrapper`)),Cm(`arkBind`,n.ptm(`contentWrapper`,n.ptParams())),hC(),TT(n.cx(`content`)),Cm(`arkBind`,n.ptm(`content`,n.ptParams())))},dependencies:[AS,ve$1,Te$1,vt,Ee$1],encapsulation:2})}return o})();var K=(()=>{class o extends ce{componentName=`Accordion`;$pcAccordion=I(ke,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=I(Te$1,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptm(`root`))}value=jV(void 0);multiple=PV(!1,{transform:e=>Er(e)});styleClass;expandIcon;collapseIcon;selectOnFocus=PV(!1,{transform:e=>Er(e)});transitionOptions=`400ms cubic-bezier(0.86, 0, 0.07, 1)`;motionOptions=PV(void 0);computedMotionOptions=f_(()=>r(r({},this.ptm(`motion`)),this.motionOptions()));onClose=new pt;onOpen=new pt;id=$i(xu(`pn_id_`));_componentStyle=I(h);onKeydown(e){switch(e.code){case`ArrowDown`:this.onTabArrowDownKey(e);break;case`ArrowUp`:this.onTabArrowUpKey(e);break;case`Home`:e.shiftKey||this.onTabHomeKey(e);break;case`End`:e.shiftKey||this.onTabEndKey(e)}}onTabArrowDownKey(e){let t=this.findNextHeaderAction(e.target.parentElement);t?this.changeFocusedTab(t):this.onTabHomeKey(e),e.preventDefault()}onTabArrowUpKey(e){let t=this.findPrevHeaderAction(e.target.parentElement);t?this.changeFocusedTab(t):this.onTabEndKey(e),e.preventDefault()}onTabHomeKey(e){let t=this.findFirstHeaderAction();this.changeFocusedTab(t),e.preventDefault()}changeFocusedTab(e){e&&$e(e)}findNextHeaderAction(e,t=!1){let n=t?e:e.nextElementSibling,i=Qt(n,`[data-arkc-section="accordionheader"]`);return i?Nt(i,`data-ark-disabled`)?this.findNextHeaderAction(i.parentElement):Qt(i.parentElement,`[data-arkc-section="accordionheader"]`):null}findPrevHeaderAction(e,t=!1){let n=t?e:e.previousElementSibling,i=Qt(n,`[data-arkc-section="accordionheader"]`);return i?Nt(i,`data-ark-disabled`)?this.findPrevHeaderAction(i.parentElement):Qt(i.parentElement,`[data-arkc-section="accordionheader"]`):null}findFirstHeaderAction(){let e=this.el.nativeElement.firstElementChild;return this.findNextHeaderAction(e,!0)}findLastHeaderAction(){let e=this.el.nativeElement.lastElementChild;return this.findPrevHeaderAction(e,!0)}onTabEndKey(e){let t=this.findLastHeaderAction();this.changeFocusedTab(t),e.preventDefault()}getBlockableElement(){return this.el.nativeElement.children[0]}updateValue(e){let t=this.value();if(this.multiple()){let n=Array.isArray(t)?[...t]:[],i=n.indexOf(e);i!==-1?n.splice(i,1):n.push(e),this.value.set(n)}else t===e?this.value.set(void 0):this.value.set(e)}static ɵfac=(()=>{let e;return function(n){return(e||(e=ih(o)))(n||o)}})();static ɵcmp=zw({type:o,selectors:[[`ark-accordion`]],hostVars:2,hostBindings:function(t,n){t&1&&Mm(`keydown`,function(f){return n.onKeydown(f)}),t&2&&TT(n.cn(n.cx(`root`),n.styleClass))},inputs:{value:[1,`value`],multiple:[1,`multiple`],styleClass:`styleClass`,expandIcon:`expandIcon`,collapseIcon:`collapseIcon`,selectOnFocus:[1,`selectOnFocus`],transitionOptions:`transitionOptions`,motionOptions:[1,`motionOptions`]},outputs:{value:`valueChange`,onClose:`onClose`,onOpen:`onOpen`},features:[GT([h,{provide:ke,useExisting:o},{provide:te,useExisting:o}]),Xw([Te$1]),um],ngContentSelectors:S,decls:1,vars:0,template:function(t,n){t&1&&(oT(),iT(0))},dependencies:[AS,Kf,ve$1],encapsulation:2})}return o})();var lo=(()=>{class o{static ɵfac=function(t){return new(t||o)};static ɵmod=ml({type:o});static ɵinj=Ei({imports:[K,Kf,q,Me,Be,ve$1,Kf,ve$1]})}return o})();export{q as a,lo as i,K as n,Me as r,Be as t};