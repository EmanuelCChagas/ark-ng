import{Ai as I$1,Bo as xm,Ca as Xw,Ea as Ym,Fo as wm,Fr as ce$1,Gr as Zf,Ha as cT,Hr as Qf,Ir as te$1,Jo as zw,Lo as xS,Lr as ve,Ma as _l,Pa as aT,Pr as Te$1,Qa as hC,Rr as $f,Si as FT,Vo as yS,Wo as yl,Ya as fm,Yr as qf,Zr as re$1,aa as Sm,bi as Es,ca as Tl,fi as Cl,fo as nT,ho as oT,ji as IS,jo as wT,ks as _t,lo as lm,ni as $i,oa as T,oi as B,ro as iT,sa as TT,wi as GT,xo as sh,yi as Ei}from"./main-YKVHQFDT.js";var Z=`
    
    .ark-card {
        background: dt('card.background');
        color: dt('card.color');
        box-shadow: dt('card.shadow');
        border-radius: dt('card.border.radius');
        display: flex;
        flex-direction: column;
    }

    .ark-card-caption {
        display: flex;
        flex-direction: column;
        gap: dt('card.caption.gap');
    }

    .ark-card-body {
        padding: dt('card.body.padding');
        display: flex;
        flex-direction: column;
        gap: dt('card.body.gap');
    }

    .ark-card-title {
        font-size: dt('card.title.font.size');
        font-weight: dt('card.title.font.weight');
    }

    .ark-card-subtitle {
        color: dt('card.subtitle.color');
    }


    .ark-card {
        display: block;
    }
`;var ee={root:`ark-card ark-component`,header:`ark-card-header`,body:`ark-card-body`,caption:`ark-card-caption`,title:`ark-card-title`,subtitle:`ark-card-subtitle`,content:`ark-card-content`,footer:`ark-card-footer`};var I=(()=>{class t extends re$1{name=`card`;style=Z;classes=ee;static ɵfac=(()=>{let e;return function(a){return(e||(e=sh(t)))(a||t)}})();static ɵprov=B({token:t,factory:t.ɵfac})}return t})();var te=[`header`];var ae=[`title`];var ie=[`subtitle`];var re=[`content`];var ne=[`footer`];var oe=[`*`,[[`ark-header`]],[[`ark-footer`]]];var le=[`*`,`ark-header`,`ark-footer`];function ce(t,l){t&1&&Sm(0)}function de(t,l){if(t&1&&(Es(0,`div`,1),iT(1,1),fm(2,ce,1,0,`ng-container`,2),Cl()),t&2){let e=nT();TT(e.cx(`header`)),wm(`arkBind`,e.ptm(`header`)),hC(2),wm(`ngTemplateOutlet`,e.headerTemplate||e._headerTemplate)}}function pe(t,l){if(t&1&&(Tl(0),FT(1),_l()),t&2){let e=nT(2);hC(),Ym(e.header)}}function se(t,l){t&1&&Sm(0)}function me(t,l){if(t&1&&(Es(0,`div`,1),fm(1,pe,2,1,`ng-container`,3)(2,se,1,0,`ng-container`,2),Cl()),t&2){let e=nT();TT(e.cx(`title`)),wm(`arkBind`,e.ptm(`title`)),hC(),wm(`ngIf`,e.header&&!e._titleTemplate&&!e.titleTemplate),hC(),wm(`ngTemplateOutlet`,e.titleTemplate||e._titleTemplate)}}function fe(t,l){if(t&1&&(Tl(0),FT(1),_l()),t&2){let e=nT(2);hC(),Ym(e.subheader)}}function ue(t,l){t&1&&Sm(0)}function _e(t,l){if(t&1&&(Es(0,`div`,1),fm(1,fe,2,1,`ng-container`,3)(2,ue,1,0,`ng-container`,2),Cl()),t&2){let e=nT();TT(e.cx(`subtitle`)),wm(`arkBind`,e.ptm(`subtitle`)),hC(),wm(`ngIf`,e.subheader&&!e._subtitleTemplate&&!e.subtitleTemplate),hC(),wm(`ngTemplateOutlet`,e.subtitleTemplate||e._subtitleTemplate)}}function ye(t,l){t&1&&Sm(0)}function he(t,l){t&1&&Sm(0)}function Te(t,l){if(t&1&&(Es(0,`div`,1),iT(1,2),fm(2,he,1,0,`ng-container`,2),Cl()),t&2){let e=nT();TT(e.cx(`footer`)),wm(`arkBind`,e.ptm(`footer`)),hC(2),wm(`ngTemplateOutlet`,e.footerTemplate||e._footerTemplate)}}var X=new T(`CARD_INSTANCE`);var ge=(()=>{class t extends ce$1{componentName=`Card`;$pcCard=I$1(X,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=I$1(Te$1,{self:!0});_componentStyle=I$1(I);onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}header;subheader;set style(e){_t(this._style(),e)||(this._style.set(e),this.el?.nativeElement&&e&&Object.keys(e).forEach(o=>{this.el.nativeElement.style[o]=e[o]}))}get style(){return this._style()}styleClass;headerFacet;footerFacet;headerTemplate;titleTemplate;subtitleTemplate;contentTemplate;footerTemplate;_headerTemplate;_titleTemplate;_subtitleTemplate;_contentTemplate;_footerTemplate;_style=$i(null);getBlockableElement(){return this.el.nativeElement}templates;onAfterContentInit(){this.templates.forEach(e=>{switch(e.getType()){case`header`:this._headerTemplate=e.template;break;case`title`:this._titleTemplate=e.template;break;case`subtitle`:this._subtitleTemplate=e.template;break;case`content`:this._contentTemplate=e.template;break;case`footer`:this._footerTemplate=e.template;break;default:this._contentTemplate=e.template}})}static ɵfac=(()=>{let e;return function(a){return(e||(e=sh(t)))(a||t)}})();static ɵcmp=zw({type:t,selectors:[[`ark-card`]],contentQueries:function(o,a,s){if(o&1&&xm(s,$f,5)(s,qf,5)(s,te,4)(s,ae,4)(s,ie,4)(s,re,4)(s,ne,4)(s,Qf,4),o&2){let r;aT(r=cT())&&(a.headerFacet=r.first),aT(r=cT())&&(a.footerFacet=r.first),aT(r=cT())&&(a.headerTemplate=r.first),aT(r=cT())&&(a.titleTemplate=r.first),aT(r=cT())&&(a.subtitleTemplate=r.first),aT(r=cT())&&(a.contentTemplate=r.first),aT(r=cT())&&(a.footerTemplate=r.first),aT(r=cT())&&(a.templates=r)}},hostVars:4,hostBindings:function(o,a){o&2&&(wT(a._style()),TT(a.cn(a.cx(`root`),a.styleClass)))},inputs:{header:`header`,subheader:`subheader`,style:`style`,styleClass:`styleClass`},features:[GT([I,{provide:X,useExisting:t},{provide:te$1,useExisting:t}]),Xw([Te$1]),lm],ngContentSelectors:le,decls:8,vars:11,consts:[[3,`arkBind`,`class`,4,`ngIf`],[3,`arkBind`],[4,`ngTemplateOutlet`],[4,`ngIf`]],template:function(o,a){o&1&&(oT(oe),fm(0,de,3,4,`div`,0),Es(1,`div`,1),fm(2,me,3,5,`div`,0)(3,_e,3,5,`div`,0),Es(4,`div`,1),iT(5),fm(6,ye,1,0,`ng-container`,2),Cl(),fm(7,Te,3,4,`div`,0),Cl()),o&2&&(wm(`ngIf`,a.headerFacet||a.headerTemplate||a._headerTemplate),hC(),TT(a.cx(`body`)),wm(`arkBind`,a.ptm(`body`)),hC(),wm(`ngIf`,a.header||a.titleTemplate||a._titleTemplate),hC(),wm(`ngIf`,a.subheader||a.subtitleTemplate||a._subtitleTemplate),hC(),TT(a.cx(`content`)),wm(`arkBind`,a.ptm(`content`)),hC(2),wm(`ngTemplateOutlet`,a.contentTemplate||a._contentTemplate),hC(),wm(`ngIf`,a.footerFacet||a.footerTemplate||a._footerTemplate))},dependencies:[xS,yS,IS,Zf,ve,Te$1],encapsulation:2})}return t})();var He=(()=>{class t{static ɵfac=function(o){return new(o||t)};static ɵmod=yl({type:t});static ɵinj=Ei({imports:[ge,Zf,ve,Zf,ve]})}return t})();export{ge as n,He as t};