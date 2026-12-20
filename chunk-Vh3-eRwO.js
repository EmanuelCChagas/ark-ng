import{$a as hS,Aa as Zy,Ai as I,Ba as bm,Bo as xm,Ca as Xw,Ci as F_,Co as tT,Fo as wm,Gr as Zf,Ha as cT,Hr as Qf,In as S1,Ir as te,Jo as zw,Js as ve,Lo as xS,Lr as ve$1,Oo as vf,Pa as aT,Pr as Te,Qa as hC,Ti as Gb,Uo as yf,Vi as L_,Vo as yS,Wo as yl,Xt as C,Ya as fm,Yo as $e,Zn as h3,Zr as re,Zs as xu,_i as Di,_o as qT,aa as Sm,ai as Af,ba as Wb,bi as Es,eo as ht$1,fi as Cl,fo as nT,fr as x3,ji as IS,lo as lm,ni as $i,oa as T,oi as B,pi as Cm,pn as ye,qi as Nm,sa as TT,vi as ES,wi as GT,xo as sh,yi as Ei}from"./main-YKVHQFDT.js";var gt=`
    
    .ark-rating {
        position: relative;
        display: inline-flex;
        align-items: center;
        gap: dt('rating.gap');
    }

    .ark-rating-option {
        display: inline-flex;
        align-items: center;
        cursor: pointer;
        outline-color: transparent;
        border-radius: 50%;
        transition:
            background dt('rating.transition.duration'),
            color dt('rating.transition.duration'),
            border-color dt('rating.transition.duration'),
            outline-color dt('rating.transition.duration'),
            box-shadow dt('rating.transition.duration');
    }

    .ark-rating-option.ark-focus-visible {
        box-shadow: dt('rating.focus.ring.shadow');
        outline: dt('rating.focus.ring.width') dt('rating.focus.ring.style') dt('rating.focus.ring.color');
        outline-offset: dt('rating.focus.ring.offset');
    }

    .ark-rating-icon {
        color: dt('rating.icon.color');
        transition:
            background dt('rating.transition.duration'),
            color dt('rating.transition.duration'),
            border-color dt('rating.transition.duration'),
            outline-color dt('rating.transition.duration'),
            box-shadow dt('rating.transition.duration');
        font-size: dt('rating.icon.size');
        width: dt('rating.icon.size');
        height: dt('rating.icon.size');
    }

    .ark-rating:not(.ark-disabled):not(.ark-readonly) .ark-rating-option:hover .ark-rating-icon {
        color: dt('rating.icon.hover.color');
    }

    .ark-rating-option-active .ark-rating-icon {
        color: dt('rating.icon.active.color');
    }

    .ark-rating-icon.ark-invalid {
        /* @todo */
        stroke: dt('rating.invalid.icon.color');
    }

    .ark-rating.ark-readonly .ark-rating-option {
        cursor: not-allowed;
    }


    /* For PrimeNG */
    ark-rating.ng-invalid.ng-dirty > .ark-rating > .ark-rating-icon {
        stroke: dt('rating.invalid.icon.color');
    }
`;var mt={root:({instance:n})=>[`ark-rating`,{"ark-readonly":n.readonly,"ark-disabled":n.$disabled()}],option:({instance:n,star:o,value:t})=>[`ark-rating-option`,{"ark-rating-option-active":o+1<=t,"ark-focus-visible":o+1===n.focusedOptionIndex()&&n.isFocusVisibleItem}],onIcon:({instance:n})=>[`ark-rating-icon ark-rating-on-icon`,{"ark-invalid":n.invalid()}],offIcon:({instance:n})=>[`ark-rating-icon ark-rating-off-icon`,{"ark-invalid":n.invalid()}]};var A=(()=>{class n extends re{name=`rating`;style=gt;classes=mt;static ɵfac=(()=>{let t;return function(e){return(t||(t=sh(n)))(e||n)}})();static ɵprov=B({token:n,factory:n.ɵfac})}return n})();var xt=[`onicon`];var ht=[`officon`];var Ct=(n,o)=>({star:n,value:o});var ft=(n,o)=>({$implicit:n,class:o});function yt(n,o){n&1&&Sm(0)}function It(n,o){if(n&1&&fm(0,yt,1,0,`ng-container`,4),n&2){let t=nT(2).$implicit,i=nT();wm(`ngTemplateOutlet`,i.onIconTemplate||i._onIconTemplate)(`ngTemplateOutletContext`,qT(2,ft,t+1,i.cx(`onIcon`)))}}function kt(n,o){if(n&1&&bm(0,`span`,7),n&2){let t=nT(4);TT(t.cx(`onIcon`)),wm(`ngStyle`,t.iconOnStyle)(`ngClass`,t.iconOnClass)(`arkBind`,t.ptm(`onIcon`))}}function Tt(n,o){if(n&1&&(Af(),bm(0,`svg`,8)),n&2){let t=nT(4);TT(t.cx(`onIcon`)),wm(`ngStyle`,t.iconOnStyle)(`arkBind`,t.ptm(`onIcon`))}}function vt(n,o){if(n&1&&fm(0,kt,1,5,`span`,5)(1,Tt,1,4,`svg`,6),n&2){let t=nT(3);wm(`ngIf`,t.iconOnClass),hC(),wm(`ngIf`,!t.iconOnClass)}}function bt(n,o){if(n&1&&Gb(0,It,1,5,`ng-container`)(1,vt,2,2),n&2){let t=nT(2);Wb(t.onIconTemplate||t._onIconTemplate?0:1)}}function Ot(n,o){n&1&&Sm(0)}function St(n,o){if(n&1&&fm(0,Ot,1,0,`ng-container`,4),n&2){let t=nT(2).$implicit,i=nT();wm(`ngTemplateOutlet`,i.offIconTemplate||i._offIconTemplate)(`ngTemplateOutletContext`,qT(2,ft,t+1,i.cx(`offIcon`)))}}function Ft(n,o){if(n&1&&bm(0,`span`,7),n&2){let t=nT(4);TT(t.cx(`offIcon`)),wm(`ngStyle`,t.iconOffStyle)(`ngClass`,t.iconOffClass)(`arkBind`,t.ptm(`offIcon`))}}function Rt(n,o){if(n&1&&(Af(),bm(0,`svg`,10)),n&2){let t=nT(4);TT(t.cx(`offIcon`)),wm(`ngStyle`,t.iconOffStyle)(`arkBind`,t.ptm(`offIcon`))}}function Bt(n,o){if(n&1&&fm(0,Ft,1,5,`span`,5)(1,Rt,1,4,`svg`,9),n&2){let t=nT(3);wm(`ngIf`,t.iconOffClass),hC(),wm(`ngIf`,!t.iconOffClass)}}function wt(n,o){if(n&1&&Gb(0,St,1,5,`ng-container`)(1,Bt,2,2),n&2){let t=nT(2);Wb(t.offIconTemplate||t._offIconTemplate?0:1)}}function At(n,o){if(n&1){let t=tT();Es(0,`div`,1),Nm(`click`,function(e){let c=yf(t).$implicit,s=nT();return vf(s.onOptionClick(e,c+1))}),Es(1,`span`,2)(2,`input`,3),Nm(`focus`,function(e){let c=yf(t).$implicit,s=nT();return vf(s.onInputFocus(e,c+1))})(`blur`,function(e){yf(t);let c=nT();return vf(c.onInputBlur(e))})(`change`,function(e){let c=yf(t).$implicit,s=nT();return vf(s.onChange(e,c+1))}),Cl()(),Gb(3,bt,2,1)(4,wt,2,1),Cl()}if(n&2){let t=o.$implicit,i=nT();TT(i.cx(`option`,qT(16,Ct,t,i.value))),wm(`arkBind`,i.ptm(`option`)),hC(),wm(`arkBind`,i.ptm(`hiddenOptionInputContainer`)),Cm(`data-ark-hidden-accessible`,!0),hC(),wm(`value`,t+1)(`checked`,i.value===t+1)(`arkAutoFocus`,i.autofocus)(`arkBind`,i.ptm(`hiddenOptionInput`)),Cm(`name`,i.name()||i.nameattr+`_name`)(`value`,i.modelValue())(`required`,i.required()?``:void 0)(`readonly`,i.readonly?``:void 0)(`disabled`,i.$disabled()?``:void 0)(`aria-label`,i.starAriaLabel(t+1)),hC(),Wb(t+1<=i.value?3:4)}}var pt=new T(`RATING_INSTANCE`);var Vt={provide:ye,useExisting:Di(()=>ut),multi:!0};var ut=(()=>{class n extends C{componentName=`Rating`;$pcRating=I(pt,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=I(Te,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}readonly;stars=5;iconOnClass;iconOnStyle;iconOffClass;iconOffStyle;autofocus;onRate=new ht$1;onFocus=new ht$1;onBlur=new ht$1;onIconTemplate;offIconTemplate;templates;value;starsArray;isFocusVisibleItem=!0;focusedOptionIndex=$i(-1);nameattr;_componentStyle=I(A);_onIconTemplate;_offIconTemplate;onInit(){this.nameattr=this.nameattr||xu(`pn_id_`),this.starsArray=[];for(let t=0;t<this.stars;t++)this.starsArray[t]=t}onAfterContentInit(){this.templates.forEach(t=>{switch(t.getType()){case`onicon`:this._onIconTemplate=t.template;break;case`officon`:this._offIconTemplate=t.template}})}onOptionClick(t,i){if(!this.readonly&&!this.$disabled()){this.onOptionSelect(t,i),this.isFocusVisibleItem=!1;let e=ve(t.currentTarget,``);e&&$e(e)}}onOptionSelect(t,i){!this.readonly&&!this.$disabled()&&(this.focusedOptionIndex()===i||i===this.value?(this.focusedOptionIndex.set(-1),this.updateModel(t,null)):(this.focusedOptionIndex.set(i),this.updateModel(t,i||null)))}onChange(t,i){this.onOptionSelect(t,i),this.isFocusVisibleItem=!0}onInputBlur(t){this.focusedOptionIndex.set(-1),this.onBlur.emit(t)}onInputFocus(t,i){!this.readonly&&!this.$disabled()&&(this.focusedOptionIndex.set(i),this.isFocusVisibleItem=t.sourceCapabilities?.firesTouchEvents===!1,this.onFocus.emit(t))}updateModel(t,i){this.writeValue(i),this.onModelChange(this.value),this.onModelTouched(),this.onRate.emit({originalEvent:t,value:i})}starAriaLabel(t){return t===1?this.config.translation.aria?.star:this.config.translation.aria?.stars?.replace(/{star}/g,t)}getIconTemplate(t){return!this.value||t>=this.value?this.offIconTemplate||this._offIconTemplate:this.onIconTemplate||this.offIconTemplate}writeControlValue(t,i){this.value=t,i(t)}get isCustomIcon(){return!!(this.onIconTemplate||this._onIconTemplate||this.offIconTemplate||this._offIconTemplate)}get dataP(){return this.cn({readonly:this.readonly,disabled:this.$disabled()})}static ɵfac=(()=>{let t;return function(e){return(t||(t=sh(n)))(e||n)}})();static ɵcmp=zw({type:n,selectors:[[`ark-rating`]],contentQueries:function(i,e,c){if(i&1&&xm(c,xt,4)(c,ht,4)(c,Qf,4),i&2){let s;aT(s=cT())&&(e.onIconTemplate=s.first),aT(s=cT())&&(e.offIconTemplate=s.first),aT(s=cT())&&(e.templates=s)}},hostVars:3,hostBindings:function(i,e){i&2&&(Cm(`data-ark`,e.dataP),TT(e.cx(`root`)))},inputs:{readonly:[2,`readonly`,`readonly`,F_],stars:[2,`stars`,`stars`,L_],iconOnClass:`iconOnClass`,iconOnStyle:`iconOnStyle`,iconOffClass:`iconOffClass`,iconOffStyle:`iconOffStyle`,autofocus:[2,`autofocus`,`autofocus`,F_]},outputs:{onRate:`onRate`,onFocus:`onFocus`,onBlur:`onBlur`},features:[GT([Vt,A,{provide:pt,useExisting:n},{provide:te,useExisting:n}]),Xw([Te]),lm],decls:1,vars:1,consts:[[`ngFor`,``,3,`ngForOf`],[3,`click`,`arkBind`],[1,`ark-hidden-accessible`,3,`arkBind`],[`type`,`radio`,3,`focus`,`blur`,`change`,`value`,`checked`,`arkAutoFocus`,`arkBind`],[4,`ngTemplateOutlet`,`ngTemplateOutletContext`],[3,`class`,`ngStyle`,`ngClass`,`arkBind`,4,`ngIf`],[`data-ark-icon`,`star-fill`,3,`ngStyle`,`class`,`arkBind`,4,`ngIf`],[3,`ngStyle`,`ngClass`,`arkBind`],[`data-ark-icon`,`star-fill`,3,`ngStyle`,`arkBind`],[`data-ark-icon`,`star`,3,`ngStyle`,`class`,`arkBind`,4,`ngIf`],[`data-ark-icon`,`star`,3,`ngStyle`,`arkBind`]],template:function(i,e){i&1&&fm(0,At,5,19,`ng-template`,0),i&2&&wm(`ngForOf`,e.starsArray)},dependencies:[xS,hS,Zy,yS,IS,ES,S1,x3,h3,Zf,ve$1,Te],encapsulation:2})}return n})();var sn=(()=>{class n{static ɵfac=function(i){return new(i||n)};static ɵmod=yl({type:n});static ɵinj=Ei({imports:[ut,Zf,Zf]})}return n})();export{ut as n,sn as t};