import{Ai as I,Bo as xm,Ca as Xw,Fo as wm,Fr as ce,Gr as Zf,Ha as cT,Hr as Qf,Ir as te$1,Jo as zw,Lo as xS,Lr as ve,Pa as aT,Pr as Te,Qa as hC,Vo as yS,Wo as yl,Ya as fm,Zr as re$1,aa as Sm,bi as Es,fi as Cl,fo as nT,ho as oT,ji as IS,lo as lm,oa as T,oi as B,pi as Cm,ro as iT,sa as TT,wi as GT,xo as sh,yi as Ei}from"./main-YKVHQFDT.js";var H=`
    .ark-toolbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        padding: dt('toolbar.padding');
        background: dt('toolbar.background');
        border: 1px solid dt('toolbar.border.color');
        color: dt('toolbar.color');
        border-radius: dt('toolbar.border.radius');
        gap: dt('toolbar.gap');
    }

    .ark-toolbar-start,
    .ark-toolbar-center,
    .ark-toolbar-end {
        display: flex;
        align-items: center;
    }
`;var z={root:()=>[`ark-toolbar ark-component`],start:`ark-toolbar-start`,center:`ark-toolbar-center`,end:`ark-toolbar-end`};var h=(()=>{class e extends re$1{name=`toolbar`;style=H;classes=z;static ɵfac=(()=>{let t;return function(r){return(t||(t=sh(e)))(r||e)}})();static ɵprov=B({token:e,factory:e.ɵfac})}return e})();var G=[`start`];var J=[`end`];var K=[`center`];var U=[`*`];function W(e,l){e&1&&Sm(0)}function X(e,l){if(e&1&&(Es(0,`div`,1),fm(1,W,1,0,`ng-container`,2),Cl()),e&2){let t=nT();TT(t.cx(`start`)),wm(`arkBind`,t.ptm(`start`)),hC(),wm(`ngTemplateOutlet`,t.startTemplate||t._startTemplate)}}function Y(e,l){e&1&&Sm(0)}function Z(e,l){if(e&1&&(Es(0,`div`,1),fm(1,Y,1,0,`ng-container`,2),Cl()),e&2){let t=nT();TT(t.cx(`center`)),wm(`arkBind`,t.ptm(`center`)),hC(),wm(`ngTemplateOutlet`,t.centerTemplate||t._centerTemplate)}}function ee(e,l){e&1&&Sm(0)}function te(e,l){if(e&1&&(Es(0,`div`,1),fm(1,ee,1,0,`ng-container`,2),Cl()),e&2){let t=nT();TT(t.cx(`end`)),wm(`arkBind`,t.ptm(`end`)),hC(),wm(`ngTemplateOutlet`,t.endTemplate||t._endTemplate)}}var P=new T(`TOOLBAR_INSTANCE`);var re=(()=>{class e extends ce{componentName=`Toolbar`;$pcToolbar=I(P,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=I(Te,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}styleClass;ariaLabelledBy;_componentStyle=I(h);getBlockableElement(){return this.el.nativeElement.children[0]}startTemplate;endTemplate;centerTemplate;templates;_startTemplate;_endTemplate;_centerTemplate;onAfterContentInit(){this.templates.forEach(t=>{switch(t.getType()){case`start`:case`left`:this._startTemplate=t.template;break;case`end`:case`right`:this._endTemplate=t.template;break;case`center`:this._centerTemplate=t.template}})}static ɵfac=(()=>{let t;return function(r){return(t||(t=sh(e)))(r||e)}})();static ɵcmp=zw({type:e,selectors:[[`ark-toolbar`]],contentQueries:function(a,r,f){if(a&1&&xm(f,G,4)(f,J,4)(f,K,4)(f,Qf,4),a&2){let o;aT(o=cT())&&(r.startTemplate=o.first),aT(o=cT())&&(r.endTemplate=o.first),aT(o=cT())&&(r.centerTemplate=o.first),aT(o=cT())&&(r.templates=o)}},hostAttrs:[`role`,`toolbar`],hostVars:3,hostBindings:function(a,r){a&2&&(Cm(`aria-labelledby`,r.ariaLabelledBy),TT(r.cn(r.cx(`root`),r.styleClass)))},inputs:{styleClass:`styleClass`,ariaLabelledBy:`ariaLabelledBy`},features:[GT([h,{provide:P,useExisting:e},{provide:te$1,useExisting:e}]),Xw([Te]),lm],ngContentSelectors:U,decls:4,vars:3,consts:[[3,`class`,`arkBind`,4,`ngIf`],[3,`arkBind`],[4,`ngTemplateOutlet`]],template:function(a,r){a&1&&(oT(),iT(0),fm(1,X,2,4,`div`,0)(2,Z,2,4,`div`,0)(3,te,2,4,`div`,0)),a&2&&(hC(),wm(`ngIf`,r.startTemplate||r._startTemplate),hC(),wm(`ngIf`,r.centerTemplate||r._centerTemplate),hC(),wm(`ngIf`,r.endTemplate||r._endTemplate))},dependencies:[xS,yS,IS,Zf,ve,Te],encapsulation:2})}return e})();var he=(()=>{class e{static ɵfac=function(a){return new(a||e)};static ɵmod=yl({type:e});static ɵinj=Ei({imports:[re,Zf,ve,Zf,ve]})}return e})();export{re as n,he as t};