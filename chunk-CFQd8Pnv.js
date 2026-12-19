import{Aa as _m,Ci as Es,Di as GT,Do as um,Ea as Zm,Ei as F_,En as I2,Fi as Im,Ha as c_,Ho as zw,Hr as Nf$1,Io as yf,Ir as te,Ja as f_,Ji as Mm,Jr as jf,Kt as W,La as bl,Ln as S1,Lr as ve,Ma as aT,Mi as I,No as xm,Oo as wT,Pi as Il,Po as yS,Pr as Te$1,Qa as hC,Rr as $r,St as b,Ti as FT,Ui as L_,Va as cT,Vi as Km,Vr as Kf,Wa as dm,Zi as Nf,ba as Xw,ca as TT,co as mf,ea as PV,fa as V,fo as nT,ft as Be$1,ga as WT,gi as DS,go as pt,io as ih,jn as M2,jo as wm,la as Tl,lo as ml,mi as Cm,ni as AS,oa as T,oi as Am,pa as VT,pn as ye,qr as Zr,so as lT,vi as Di,wo as tT,xi as Ei,xn as B3,ya as Xm,yi as ES}from"./main-X6BOAOFE.js";var Ie=`

    .ark-password {
        display: inline-flex;
        position: relative;
    }

    .ark-password .ark-password-overlay {
        min-width: 100%;
    }

    .ark-password-meter {
        height: dt('password.meter.height');
        background: dt('password.meter.background');
        border-radius: dt('password.meter.border.radius');
    }

    .ark-password-meter-label {
        height: 100%;
        width: 0;
        transition: width 1s ease-in-out;
        border-radius: dt('password.meter.border.radius');
    }

    .ark-password-meter-weak {
        background: dt('password.strength.weak.background');
    }

    .ark-password-meter-medium {
        background: dt('password.strength.medium.background');
    }

    .ark-password-meter-strong {
        background: dt('password.strength.strong.background');
    }

    .ark-password-fluid {
        display: flex;
    }

    .ark-password-fluid .ark-password-input {
        width: 100%;
    }

    .ark-password-input::-ms-reveal,
    .ark-password-input::-ms-clear {
        display: none;
    }

    .ark-password-overlay {
        padding: dt('password.overlay.padding');
        background: dt('password.overlay.background');
        color: dt('password.overlay.color');
        border: 1px solid dt('password.overlay.border.color');
        box-shadow: dt('password.overlay.shadow');
        border-radius: dt('password.overlay.border.radius');
    }

    .ark-password-content {
        display: flex;
        flex-direction: column;
        gap: dt('password.content.gap');
    }

    .ark-password-toggle-mask-icon {
        inset-inline-end: dt('form.field.padding.x');
        color: dt('password.icon.color');
        position: absolute;
        top: 50%;
        margin: 0;
        margin-top: calc(-1 * calc(dt('icon.size') / 2));
        width: dt('icon.size');
        height: dt('icon.size');
        background: transparent;
        border: 0;
        padding: 0;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
    }

    button.ark-password-toggle-mask-icon:disabled {
        cursor: default;
        opacity: dt('disabled.opacity');
    }

    button.ark-password-toggle-mask-icon > * {
        position: static;
        margin: 0;
        inset: auto;
    }

    .ark-password-clear-icon {
        position: absolute;
        top: 50%;
        margin-top: -0.5rem;
        cursor: pointer;
        inset-inline-end: dt('form.field.padding.x');
        color: dt('form.field.icon.color');
    }

    .ark-password:has(.ark-password-toggle-mask-icon) .ark-password-input {
        padding-inline-end: calc((dt('form.field.padding.x') * 2) + dt('icon.size'));
    }

    .ark-password:has(.ark-password-toggle-mask-icon) .ark-password-clear-icon {
        inset-inline-end: calc((dt('form.field.padding.x') * 2) + dt('icon.size'));
    }

    .ark-password:has(.ark-password-clear-icon) .ark-password-input {
        padding-inline-end: calc((dt('form.field.padding.x') * 2) + dt('icon.size'));
    }

    .ark-password:has(.ark-password-clear-icon):has(.ark-password-toggle-mask-icon)  .ark-password-input {
        padding-inline-end: calc((dt('form.field.padding.x') * 3) + calc(dt('icon.size') * 2));
    }



/* For PrimeNG */
.ark-password-overlay {
    min-width: 100%;
}

ark-password.ng-invalid.ng-dirty .ark-inputtext {
    border-color: dt('inputtext.invalid.border.color');
}

ark-password.ng-invalid.ng-dirty .ark-inputtext:enabled:focus {
    border-color: dt('inputtext.focus.border.color');
}

ark-password.ng-invalid.ng-dirty .ark-inputtext::placeholder {
    color: dt('inputtext.invalid.placeholder.color');
}

.ark-password-fluid-directive {
    width: 100%;
}

/* Animations */
.ark-password-enter {
    animation: ark-animate-password-enter 300ms cubic-bezier(.19,1,.22,1);
}

.ark-password-leave {
    animation: ark-animate-password-leave 300ms cubic-bezier(.19,1,.22,1);
}

@keyframes ark-animate-password-enter {
    from {
        opacity: 0;
        transform: scale(0.93);
    }
}

@keyframes ark-animate-password-leave {
    to {
        opacity: 0;
        transform: scale(0.93);
    }
}
`;var Se={root:({instance:t})=>({position:t.$appendTo()===`self`?`relative`:void 0}),overlay:{position:`absolute`}};var Pe={root:({instance:t})=>[`ark-password ark-component ark-inputwrapper`,{"ark-inputwrapper-filled":t.$filled(),"ark-variant-filled":t.$variant()===`filled`,"ark-inputwrapper-focus":t.focused,"ark-password-fluid":t.hasFluid}],rootDirective:({instance:t})=>[`ark-password ark-inputtext ark-component ark-inputwrapper`,{"ark-inputwrapper-filled":t.$filled(),"ark-variant-filled":t.$variant()===`filled`,"ark-password-fluid-directive":t.hasFluid}],pcInputText:`ark-password-input`,maskIcon:`ark-password-toggle-mask-icon ark-password-mask-icon`,unmaskIcon:`ark-password-toggle-mask-icon ark-password-unmask-icon`,overlay:`ark-password-overlay ark-component`,content:`ark-password-content`,meter:`ark-password-meter`,meterLabel:({instance:t})=>`ark-password-meter-label ${t.meter?`ark-password-meter-`+t.meter.strength:``}`,meterText:`ark-password-meter-text`,clearIcon:`ark-password-clear-icon`};var N=(()=>{class t extends Zr{name=`password`;style=Ie;classes=Pe;inlineStyles=Se;static ɵfac=(()=>{let e;return function(n){return(e||(e=ih(t)))(n||t)}})();static ɵprov=V({token:t,factory:t.ɵfac})}return t})();var Le=[`content`];var Ee=[`footer`];var Oe=[`header`];var De=[`clearicon`];var Re=[`hideicon`];var Me=[`showicon`];var ze=[`overlay`];var Be=[`input`];var Te=t=>({class:t});var Ve=t=>({width:t});function Ae(t,o){if(t&1){let e=tT();Nf(),Es(0,`svg`,10),Mm(`click`,function(){mf(e);let n=nT(2);return yf(n.clear())}),Il()}if(t&2){let e=nT(2);TT(e.cx(`clearIcon`)),Cm(`arkBind`,e.ptm(`clearIcon`))}}function Fe(t,o){}function Ne(t,o){t&1&&dm(0,Fe,0,0,`ng-template`)}function He(t,o){if(t&1){let e=tT();bl(0),dm(1,Ae,1,3,`svg`,7),Es(2,`span`,8),Mm(`click`,function(){mf(e);let n=nT();return yf(n.clear())}),dm(3,Ne,1,0,null,9),Il(),Tl()}if(t&2){let e=nT();hC(),Cm(`ngIf`,!e.clearIconTemplate&&!e._clearIconTemplate),hC(),TT(e.cx(`clearIcon`)),Cm(`arkBind`,e.ptm(`clearIcon`)),hC(),Cm(`ngTemplateOutlet`,e.clearIconTemplate||e._clearIconTemplate)}}function $e(t,o){t&1&&(Nf(),wm(0,`svg`,13))}function Ue(t,o){}function We(t,o){t&1&&dm(0,Ue,0,0,`ng-template`)}function Qe(t,o){if(t&1&&(bl(0),dm(1,We,1,0,null,14),Tl()),t&2){let e=nT(3);hC(),Cm(`ngTemplateOutlet`,e.hideIconTemplate||e._hideIconTemplate)(`ngTemplateOutletContext`,WT(2,Te,e.cx(`maskIcon`)))}}function qe(t,o){if(t&1&&(bl(0),dm(1,$e,1,0,`svg`,12)(2,Qe,2,4,`ng-container`,5),Tl()),t&2){let e=nT(2);hC(),Cm(`ngIf`,!e.hideIconTemplate&&!e._hideIconTemplate),hC(),Cm(`ngIf`,e.hideIconTemplate||e._hideIconTemplate)}}function je(t,o){t&1&&(Nf(),wm(0,`svg`,16))}function Ge(t,o){}function Ke(t,o){t&1&&dm(0,Ge,0,0,`ng-template`)}function Ze(t,o){if(t&1&&(bl(0),dm(1,Ke,1,0,null,14),Tl()),t&2){let e=nT(3);hC(),Cm(`ngTemplateOutlet`,e.showIconTemplate||e._showIconTemplate)(`ngTemplateOutletContext`,WT(2,Te,e.cx(`unmaskIcon`)))}}function Je(t,o){if(t&1&&(bl(0),dm(1,je,1,0,`svg`,15)(2,Ze,2,4,`ng-container`,5),Tl()),t&2){let e=nT(2);hC(),Cm(`ngIf`,!e.showIconTemplate&&!e._showIconTemplate),hC(),Cm(`ngIf`,e.showIconTemplate||e._showIconTemplate)}}function Xe(t,o){if(t&1){let e=tT();bl(0),Es(1,`button`,11),Mm(`click`,function(){mf(e);let n=nT();return yf(n.onMaskToggle())}),dm(2,qe,3,2,`ng-container`,5)(3,Je,3,2,`ng-container`,5),Il(),Tl()}if(t&2){let e=nT();hC(),TT(e.unmasked?e.cx(`maskIcon`):e.cx(`unmaskIcon`)),Cm(`disabled`,e.$disabled())(`arkBind`,e.unmasked?e.ptm(`maskIcon`):e.ptm(`unmaskIcon`)),Im(`aria-label`,e.toggleMaskAriaLabel)(`aria-pressed`,e.unmasked),hC(),Cm(`ngIf`,e.unmasked),hC(),Cm(`ngIf`,!e.unmasked)}}function Ye(t,o){t&1&&_m(0)}function et(t,o){t&1&&_m(0)}function tt(t,o){if(t&1&&(bl(0),dm(1,et,1,0,`ng-container`,9),Tl()),t&2){let e=nT(2);hC(),Cm(`ngTemplateOutlet`,e.contentTemplate||e._contentTemplate)}}function nt(t,o){if(t&1&&(Es(0,`div`,18)(1,`div`,18),wm(2,`div`,19),Il(),Es(3,`div`,18),FT(4),Il()()),t&2){let e=nT(2);TT(e.cx(`content`)),Cm(`arkBind`,e.ptm(`content`)),hC(),TT(e.cx(`meter`)),Cm(`arkBind`,e.ptm(`meter`)),hC(),TT(e.cx(`meterLabel`)),Cm(`ngStyle`,WT(15,Ve,e.meter?e.meter.width:``))(`arkBind`,e.ptm(`meterLabel`)),Im(`data-ark`,e.meterDataP),hC(),TT(e.cx(`meterText`)),Cm(`arkBind`,e.ptm(`meterText`)),hC(),Zm(e.infoText)}}function it(t,o){t&1&&_m(0)}function at(t,o){if(t&1){let e=tT();Es(0,`div`,8),Mm(`click`,function(n){mf(e);let l=nT();return yf(l.onOverlayClick(n))}),dm(1,Ye,1,0,`ng-container`,9)(2,tt,2,1,`ng-container`,17)(3,nt,5,17,`ng-template`,null,3,c_)(5,it,1,0,`ng-container`,9),Il()}if(t&2){let e=lT(4),i=nT();wT(i.sx(`overlay`)),TT(i.cx(`overlay`)),Cm(`arkBind`,i.ptm(`overlay`)),Im(`data-ark`,i.overlayDataP),hC(),Cm(`ngTemplateOutlet`,i.headerTemplate||i._headerTemplate),hC(),Cm(`ngIf`,i.contentTemplate||i._contentTemplate)(`ngIfElse`,e),hC(3),Cm(`ngTemplateOutlet`,i.footerTemplate||i._footerTemplate)}}var be=new T(`PASSWORD_INSTANCE`);var rt={provide:ye,useExisting:Di(()=>xe),multi:!0};var xe=(()=>{class t extends b{componentName=`Password`;bindDirectiveInstance=I(Te$1,{self:!0});$pcPassword=I(be,{optional:!0,skipSelf:!0})??void 0;onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}ariaLabel;ariaLabelledBy;label;promptLabel;mediumRegex=`^(((?=.*[a-z])(?=.*[A-Z]))|((?=.*[a-z])(?=.*[0-9]))|((?=.*[A-Z])(?=.*[0-9])))(?=.{6,})`;strongRegex=`^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.{8,})`;weakLabel;mediumLabel;maxLength;strongLabel;inputId;feedback=!0;toggleMask;inputStyleClass;styleClass;inputStyle;showTransitionOptions=`.12s cubic-bezier(0, 0, 0.2, 1)`;hideTransitionOptions=`.1s linear`;autocomplete;placeholder;showClear=!1;autofocus;tabindex;appendTo=PV(`self`);motionOptions=PV(void 0);overlayOptions;onFocus=new pt;onBlur=new pt;onClear=new pt;overlayViewChild;input;contentTemplate;footerTemplate;headerTemplate;clearIconTemplate;hideIconTemplate;showIconTemplate;templates;$appendTo=f_(()=>this.appendTo()||this.config.overlayAppendTo());_contentTemplate;_footerTemplate;_headerTemplate;_clearIconTemplate;_hideIconTemplate;_showIconTemplate;overlayVisible=!1;meter;infoText;focused=!1;unmasked=!1;mediumCheckRegExp;strongCheckRegExp;resizeListener;scrollHandler;value=null;translationSubscription;_componentStyle=I(N);overlayService=I(Nf$1);onInit(){this.infoText=this.promptText(),this.mediumCheckRegExp=new RegExp(this.mediumRegex),this.strongCheckRegExp=new RegExp(this.strongRegex),this.translationSubscription=this.config.translationObserver.subscribe(()=>{this.updateUI(this.value||``)})}onAfterContentInit(){this.templates.forEach(e=>{switch(e.getType()){case`content`:this._contentTemplate=e.template;break;case`header`:this._headerTemplate=e.template;break;case`footer`:this._footerTemplate=e.template;break;case`clearicon`:this._clearIconTemplate=e.template;break;case`hideicon`:this._hideIconTemplate=e.template;break;case`showicon`:this._showIconTemplate=e.template;break;default:this._contentTemplate=e.template}})}onInput(e){this.value=e.target.value,this.onModelChange(this.value)}onInputFocus(e){this.focused=!0,this.feedback&&(this.overlayVisible=!0),this.onFocus.emit(e)}onInputBlur(e){this.focused=!1,this.feedback&&(this.overlayVisible=!1),this.onModelTouched(),this.onBlur.emit(e)}onKeyUp(e){if(this.feedback){let i=e.target.value;if(this.updateUI(i),e.code===`Escape`){this.overlayVisible&&(this.overlayVisible=!1);return}this.overlayVisible||(this.overlayVisible=!0)}}updateUI(e){let i=null,n=null;switch(this.testStrength(e)){case 1:i=this.weakText(),n={strength:`weak`,width:`33.33%`};break;case 2:i=this.mediumText(),n={strength:`medium`,width:`66.66%`};break;case 3:i=this.strongText(),n={strength:`strong`,width:`100%`};break;default:i=this.promptText(),n=null}this.meter=n,this.infoText=i}get toggleMaskAriaLabel(){let e=this.config?.translation?.aria;return this.unmasked?e?.hidePassword||`Hide password`:e?.showPassword||`Show password`}onMaskToggle(){this.$disabled()||(this.unmasked=!this.unmasked)}onOverlayClick(e){this.overlayService.add({originalEvent:e,target:this.el.nativeElement})}testStrength(e){let i=0;return this.strongCheckRegExp?.test(e)?i=3:this.mediumCheckRegExp?.test(e)?i=2:e.length&&(i=1),i}promptText(){return this.promptLabel||this.getTranslation($r.PASSWORD_PROMPT)}weakText(){return this.weakLabel||this.getTranslation($r.WEAK)}mediumText(){return this.mediumLabel||this.getTranslation($r.MEDIUM)}strongText(){return this.strongLabel||this.getTranslation($r.STRONG)}inputType(e){return e?`text`:`password`}getTranslation(e){return this.config.getTranslation(e)}clear(){this.value=null,this.onModelChange(this.value),this.writeValue(this.value),this.onClear.emit()}writeControlValue(e,i){e===void 0?this.value=null:this.value=e,this.feedback&&this.updateUI(this.value||``),i(this.value),this.cd.markForCheck()}onDestroy(){this.translationSubscription&&this.translationSubscription.unsubscribe()}get containerDataP(){return this.cn({fluid:this.hasFluid})}get meterDataP(){return this.cn({[this.meter?.strength]:this.meter?.strength})}get overlayDataP(){return this.cn({[`overlay-`+this.$appendTo()]:`overlay-`+this.$appendTo()})}static ɵfac=(()=>{let e;return function(n){return(e||(e=ih(t)))(n||t)}})();static ɵcmp=zw({type:t,selectors:[[`ark-password`]],contentQueries:function(i,n,l){if(i&1&&Am(l,Le,4)(l,Ee,4)(l,Oe,4)(l,De,4)(l,Re,4)(l,Me,4)(l,jf,4),i&2){let s;aT(s=cT())&&(n.contentTemplate=s.first),aT(s=cT())&&(n.footerTemplate=s.first),aT(s=cT())&&(n.headerTemplate=s.first),aT(s=cT())&&(n.clearIconTemplate=s.first),aT(s=cT())&&(n.hideIconTemplate=s.first),aT(s=cT())&&(n.showIconTemplate=s.first),aT(s=cT())&&(n.templates=s)}},viewQuery:function(i,n){if(i&1&&xm(ze,5)(Be,5),i&2){let l;aT(l=cT())&&(n.overlayViewChild=l.first),aT(l=cT())&&(n.input=l.first)}},hostVars:5,hostBindings:function(i,n){i&2&&(Im(`data-ark`,n.containerDataP),wT(n.sx(`root`)),TT(n.cn(n.cx(`root`),n.styleClass)))},inputs:{ariaLabel:`ariaLabel`,ariaLabelledBy:`ariaLabelledBy`,label:`label`,promptLabel:`promptLabel`,mediumRegex:`mediumRegex`,strongRegex:`strongRegex`,weakLabel:`weakLabel`,mediumLabel:`mediumLabel`,maxLength:[2,`maxLength`,`maxLength`,L_],strongLabel:`strongLabel`,inputId:`inputId`,feedback:[2,`feedback`,`feedback`,F_],toggleMask:[2,`toggleMask`,`toggleMask`,F_],inputStyleClass:`inputStyleClass`,styleClass:`styleClass`,inputStyle:`inputStyle`,showTransitionOptions:`showTransitionOptions`,hideTransitionOptions:`hideTransitionOptions`,autocomplete:`autocomplete`,placeholder:`placeholder`,showClear:[2,`showClear`,`showClear`,F_],autofocus:[2,`autofocus`,`autofocus`,F_],tabindex:[2,`tabindex`,`tabindex`,L_],appendTo:[1,`appendTo`],motionOptions:[1,`motionOptions`],overlayOptions:`overlayOptions`},outputs:{onFocus:`onFocus`,onBlur:`onBlur`,onClear:`onClear`},features:[GT([rt,N,{provide:be,useExisting:t},{provide:te,useExisting:t}]),Xw([Te$1]),um],decls:8,vars:35,consts:[[`input`,``],[`overlay`,``],[`content`,``],[`defaultContent`,``],[`arkInputText`,``,3,`input`,`focus`,`blur`,`keyup`,`arkSize`,`ngStyle`,`value`,`variant`,`invalid`,`arkAutoFocus`,`pt`,`unstyled`],[4,`ngIf`],[3,`visibleChange`,`hostAttrSelector`,`visible`,`options`,`target`,`appendTo`,`unstyled`,`pt`,`motionOptions`],[`data-ark-icon`,`times`,3,`class`,`arkBind`,`click`,4,`ngIf`],[3,`click`,`arkBind`],[4,`ngTemplateOutlet`],[`data-ark-icon`,`times`,3,`click`,`arkBind`],[`type`,`button`,3,`click`,`disabled`,`arkBind`],[`data-ark-icon`,`eyeslash`,`aria-hidden`,`true`,4,`ngIf`],[`data-ark-icon`,`eyeslash`,`aria-hidden`,`true`],[4,`ngTemplateOutlet`,`ngTemplateOutletContext`],[`data-ark-icon`,`eye`,`aria-hidden`,`true`,4,`ngIf`],[`data-ark-icon`,`eye`,`aria-hidden`,`true`],[4,`ngIf`,`ngIfElse`],[3,`arkBind`],[3,`ngStyle`,`arkBind`]],template:function(i,n){if(i&1){let l=tT();Es(0,`input`,4,0),Mm(`input`,function(c){return n.onInput(c)})(`focus`,function(c){return n.onInputFocus(c)})(`blur`,function(c){return n.onInputBlur(c)})(`keyup`,function(c){return n.onKeyUp(c)}),Il(),dm(2,He,4,5,`ng-container`,5)(3,Xe,4,8,`ng-container`,5),Es(4,`ark-overlay`,6,1),Xm(`visibleChange`,function(c){return mf(l),VT(n.overlayVisible,c)||(n.overlayVisible=c),yf(c)}),dm(6,at,6,10,`ng-template`,null,2,c_),Il()}i&2&&(TT(n.cn(n.cx(`pcInputText`),n.inputStyleClass)),Cm(`arkSize`,n.size())(`ngStyle`,n.inputStyle)(`value`,n.value)(`variant`,n.$variant())(`invalid`,n.$invalid())(`arkAutoFocus`,n.autofocus)(`pt`,n.ptm(`pcInputText`))(`unstyled`,n.unstyled()),Im(`label`,n.label)(`aria-label`,n.ariaLabel)(`aria-labelledBy`,n.ariaLabelledBy)(`id`,n.inputId)(`tabindex`,n.tabindex)(`type`,n.unmasked?`text`:`password`)(`placeholder`,n.placeholder)(`autocomplete`,n.autocomplete)(`name`,n.name())(`maxlength`,n.maxlength()||n.maxLength)(`minlength`,n.minlength())(`required`,n.$required()?``:void 0)(`aria-required`,n.$required()?!0:void 0)(`aria-invalid`,n.$invalid()?!0:void 0)(`disabled`,n.$disabled()?``:void 0),hC(2),Cm(`ngIf`,n.showClear&&n.value!=null),hC(),Cm(`ngIf`,n.toggleMask),hC(),Cm(`hostAttrSelector`,n.$attrSelector),Km(`visible`,n.overlayVisible),Cm(`options`,n.overlayOptions)(`target`,`@parent`)(`appendTo`,n.$appendTo())(`unstyled`,n.unstyled())(`pt`,n.ptm(`pcOverlay`))(`motionOptions`,n.motionOptions()))},dependencies:[AS,yS,ES,DS,W,S1,B3,M2,I2,Be$1,Kf,ve,Te$1],encapsulation:2})}return t})();var nn=(()=>{class t{static ɵfac=function(i){return new(i||t)};static ɵmod=ml({type:t});static ɵinj=Ei({imports:[xe,Kf,ve,Kf,ve]})}return t})();export{xe as n,nn as t};