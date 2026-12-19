import{Aa as _m,Ci as Es,Cs as _t,Di as GT,Do as um,Ea as Zm,Fr as ce$1,Gr as Zf,Ho as zw,Hr as Qf,Ir as te$1,La as bl,Lr as ve,Ma as aT,Mi as I$1,Oo as wT,Pi as Il,Po as yS,Pr as Te$1,Qa as hC,Rr as $f,Ti as FT,Va as cT,Wa as dm,Yr as qf,Zr as re$1,ba as Xw,ca as TT,fa as V,fo as nT,ho as oT,io as ih,la as Tl,lo as ml,mi as Cm,ni as AS,no as iT,oa as T,oi as Am,ti as $i,xi as Ei,yi as ES}from"./main-F4VLWWUR.js";var Z=`
    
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
`;var ee={root:`ark-card ark-component`,header:`ark-card-header`,body:`ark-card-body`,caption:`ark-card-caption`,title:`ark-card-title`,subtitle:`ark-card-subtitle`,content:`ark-card-content`,footer:`ark-card-footer`};var I=(()=>{class t extends re$1{name=`card`;style=Z;classes=ee;static ɵfac=(()=>{let e;return function(a){return(e||(e=ih(t)))(a||t)}})();static ɵprov=V({token:t,factory:t.ɵfac})}return t})();var te=[`header`];var ae=[`title`];var ie=[`subtitle`];var re=[`content`];var ne=[`footer`];var oe=[`*`,[[`ark-header`]],[[`ark-footer`]]];var le=[`*`,`ark-header`,`ark-footer`];function ce(t,l){t&1&&_m(0)}function de(t,l){if(t&1&&(Es(0,`div`,1),iT(1,1),dm(2,ce,1,0,`ng-container`,2),Il()),t&2){let e=nT();TT(e.cx(`header`)),Cm(`arkBind`,e.ptm(`header`)),hC(2),Cm(`ngTemplateOutlet`,e.headerTemplate||e._headerTemplate)}}function pe(t,l){if(t&1&&(bl(0),FT(1),Tl()),t&2){let e=nT(2);hC(),Zm(e.header)}}function se(t,l){t&1&&_m(0)}function me(t,l){if(t&1&&(Es(0,`div`,1),dm(1,pe,2,1,`ng-container`,3)(2,se,1,0,`ng-container`,2),Il()),t&2){let e=nT();TT(e.cx(`title`)),Cm(`arkBind`,e.ptm(`title`)),hC(),Cm(`ngIf`,e.header&&!e._titleTemplate&&!e.titleTemplate),hC(),Cm(`ngTemplateOutlet`,e.titleTemplate||e._titleTemplate)}}function fe(t,l){if(t&1&&(bl(0),FT(1),Tl()),t&2){let e=nT(2);hC(),Zm(e.subheader)}}function ue(t,l){t&1&&_m(0)}function _e(t,l){if(t&1&&(Es(0,`div`,1),dm(1,fe,2,1,`ng-container`,3)(2,ue,1,0,`ng-container`,2),Il()),t&2){let e=nT();TT(e.cx(`subtitle`)),Cm(`arkBind`,e.ptm(`subtitle`)),hC(),Cm(`ngIf`,e.subheader&&!e._subtitleTemplate&&!e.subtitleTemplate),hC(),Cm(`ngTemplateOutlet`,e.subtitleTemplate||e._subtitleTemplate)}}function ye(t,l){t&1&&_m(0)}function he(t,l){t&1&&_m(0)}function Te(t,l){if(t&1&&(Es(0,`div`,1),iT(1,2),dm(2,he,1,0,`ng-container`,2),Il()),t&2){let e=nT();TT(e.cx(`footer`)),Cm(`arkBind`,e.ptm(`footer`)),hC(2),Cm(`ngTemplateOutlet`,e.footerTemplate||e._footerTemplate)}}var X=new T(`CARD_INSTANCE`);var ge=(()=>{class t extends ce$1{componentName=`Card`;$pcCard=I$1(X,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=I$1(Te$1,{self:!0});_componentStyle=I$1(I);onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}header;subheader;set style(e){_t(this._style(),e)||(this._style.set(e),this.el?.nativeElement&&e&&Object.keys(e).forEach(o=>{this.el.nativeElement.style[o]=e[o]}))}get style(){return this._style()}styleClass;headerFacet;footerFacet;headerTemplate;titleTemplate;subtitleTemplate;contentTemplate;footerTemplate;_headerTemplate;_titleTemplate;_subtitleTemplate;_contentTemplate;_footerTemplate;_style=$i(null);getBlockableElement(){return this.el.nativeElement}templates;onAfterContentInit(){this.templates.forEach(e=>{switch(e.getType()){case`header`:this._headerTemplate=e.template;break;case`title`:this._titleTemplate=e.template;break;case`subtitle`:this._subtitleTemplate=e.template;break;case`content`:this._contentTemplate=e.template;break;case`footer`:this._footerTemplate=e.template;break;default:this._contentTemplate=e.template}})}static ɵfac=(()=>{let e;return function(a){return(e||(e=ih(t)))(a||t)}})();static ɵcmp=zw({type:t,selectors:[[`ark-card`]],contentQueries:function(o,a,s){if(o&1&&Am(s,$f,5)(s,qf,5)(s,te,4)(s,ae,4)(s,ie,4)(s,re,4)(s,ne,4)(s,Qf,4),o&2){let r;aT(r=cT())&&(a.headerFacet=r.first),aT(r=cT())&&(a.footerFacet=r.first),aT(r=cT())&&(a.headerTemplate=r.first),aT(r=cT())&&(a.titleTemplate=r.first),aT(r=cT())&&(a.subtitleTemplate=r.first),aT(r=cT())&&(a.contentTemplate=r.first),aT(r=cT())&&(a.footerTemplate=r.first),aT(r=cT())&&(a.templates=r)}},hostVars:4,hostBindings:function(o,a){o&2&&(wT(a._style()),TT(a.cn(a.cx(`root`),a.styleClass)))},inputs:{header:`header`,subheader:`subheader`,style:`style`,styleClass:`styleClass`},features:[GT([I,{provide:X,useExisting:t},{provide:te$1,useExisting:t}]),Xw([Te$1]),um],ngContentSelectors:le,decls:8,vars:11,consts:[[3,`arkBind`,`class`,4,`ngIf`],[3,`arkBind`],[4,`ngTemplateOutlet`],[4,`ngIf`]],template:function(o,a){o&1&&(oT(oe),dm(0,de,3,4,`div`,0),Es(1,`div`,1),dm(2,me,3,5,`div`,0)(3,_e,3,5,`div`,0),Es(4,`div`,1),iT(5),dm(6,ye,1,0,`ng-container`,2),Il(),dm(7,Te,3,4,`div`,0),Il()),o&2&&(Cm(`ngIf`,a.headerFacet||a.headerTemplate||a._headerTemplate),hC(),TT(a.cx(`body`)),Cm(`arkBind`,a.ptm(`body`)),hC(),Cm(`ngIf`,a.header||a.titleTemplate||a._titleTemplate),hC(),Cm(`ngIf`,a.subheader||a.subtitleTemplate||a._subtitleTemplate),hC(),TT(a.cx(`content`)),Cm(`arkBind`,a.ptm(`content`)),hC(2),Cm(`ngTemplateOutlet`,a.contentTemplate||a._contentTemplate),hC(),Cm(`ngIf`,a.footerFacet||a.footerTemplate||a._footerTemplate))},dependencies:[AS,yS,ES,Zf,ve,Te$1],encapsulation:2})}return t})();var He=(()=>{class t{static ɵfac=function(o){return new(o||t)};static ɵmod=ml({type:t});static ɵinj=Ei({imports:[ge,Zf,ve,Zf,ve]})}return t})();export{ge as n,He as t};