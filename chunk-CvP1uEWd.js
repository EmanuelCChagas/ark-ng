import{t as ve$1}from"./chunk-C3LWyvml.js";import{n as le$1,t as Y}from"./chunk-CzE3k3jB.js";import{s as ta}from"./chunk-DmzuOfK-.js";import{n as za,t as va}from"./chunk-DI4RYcpO.js";import{Ai as I,Ba as bm,Bo as xm,Ca as Xw,Fo as wm,Fr as ce,Gr as Zf,Ha as cT,Hr as Qf,Ir as te,Jo as zw,Ko as zT,Lo as xS,Lr as ve$2,Pa as aT,Pr as Te$1,Qa as hC,Si as FT,Ua as c_,Wo as yl,Ya as fm,Zr as re$1,bi as Es,fi as Cl,ji as IS,lo as lm,mo as oH,oa as T,oi as B,pi as Cm,qi as Nm,sa as TT,wi as GT,xo as sh,yi as Ei}from"./main-YKVHQFDT.js";import{i as q,t as We}from"./chunk-CMVKuj3C.js";var ie=(()=>{class e{code={html:`<span id="image_label">Compare Images</span>
<ark-imagecompare class="shadow-lg rounded-2xl" aria-labelledby="image-label">
    ...
</ark-imagecompare>

<ark-imagecompare class="shadow-lg rounded-2xl" aria-label="Compare Images">
    ...
</ark-imagecompare>`};static ɵfac=function(t){return new(t||e)};static ɵcmp=zw({type:e,selectors:[[`accessibility-doc`]],decls:75,vars:2,consts:[[`id`,`accessibility`,`label`,`Accessibility`],[3,`code`,`hideToggleCode`],[1,`doc-tablewrapper`],[1,`doc-table`],[1,`inline-flex`,`flex-col`],[1,`mb-1`]],template:function(t,r){t&1&&(Es(0,`div`)(1,`app-docsectiontext`,0)(2,`h3`),FT(3,`Screen Reader`),Cl(),Es(4,`p`),FT(5,`ImageComponent component uses a native range `),Es(6,`i`),FT(7,`slider`),Cl(),FT(8,` internally. Value to describe the component can be defined using `),Es(9,`i`),FT(10,`aria-labelledby`),Cl(),FT(11,` and `),Es(12,`i`),FT(13,`aria-label`),Cl(),FT(14,` props.`),Cl(),bm(15,`app-code`,1),Es(16,`h3`),FT(17,`Keyboard Support`),Cl(),Es(18,`div`,2)(19,`table`,3)(20,`thead`)(21,`tr`)(22,`th`),FT(23,`Key`),Cl(),Es(24,`th`),FT(25,`Function`),Cl()()(),Es(26,`tbody`)(27,`tr`)(28,`td`)(29,`i`),FT(30,`tab`),Cl()(),Es(31,`td`),FT(32,`Moves focus to the component.`),Cl()(),Es(33,`tr`)(34,`td`)(35,`span`,4)(36,`i`,5),FT(37,`left arrow`),Cl(),Es(38,`i`),FT(39,`up arrow`),Cl()()(),Es(40,`td`),FT(41,`Decrements the value.`),Cl()(),Es(42,`tr`)(43,`td`)(44,`span`,4)(45,`i`,5),FT(46,`right arrow`),Cl(),Es(47,`i`),FT(48,`down arrow`),Cl()()(),Es(49,`td`),FT(50,`Increments the value.`),Cl()(),Es(51,`tr`)(52,`td`)(53,`i`),FT(54,`home`),Cl()(),Es(55,`td`),FT(56,`Set the minimum value.`),Cl()(),Es(57,`tr`)(58,`td`)(59,`i`),FT(60,`end`),Cl()(),Es(61,`td`),FT(62,`Set the maximum value.`),Cl()(),Es(63,`tr`)(64,`td`)(65,`i`),FT(66,`page up`),Cl()(),Es(67,`td`),FT(68,`Increments the value by 10 steps.`),Cl()(),Es(69,`tr`)(70,`td`)(71,`i`),FT(72,`page down`),Cl()(),Es(73,`td`),FT(74,`Decrements the value by 10 steps.`),Cl()()()()()()()),t&2&&(hC(15),wm(`code`,r.code)(`hideToggleCode`,!0))},dependencies:[q,za,va],encapsulation:2})}return e})();var oe=`
    .ark-imagecompare {
        position: relative;
        overflow: hidden;
        width: 100%;
        aspect-ratio: 16 / 9;
    }

    .ark-imagecompare img {
        width: 100%;
        height: 100%;
        position: absolute;
    }

    .ark-imagecompare img + img {
        clip-path: polygon(0 0, dt('imagecompare.scope.x', '50%') 0, dt('imagecompare.scope.x', '50%') 100%, 0 100%);
    }

    .ark-imagecompare:dir(rtl) img + img {
        clip-path: polygon(calc(100% - dt('imagecompare.scope.x', '50%')) 0, 100% 0, 100% 100%, calc(100% - dt('imagecompare.scope.x', '50%')) 100%);
    }

    .ark-imagecompare-slider {
        position: relative;
        -webkit-appearance: none;
        width: calc(100% + dt('imagecompare.handle.size'));
        height: 100%;
        margin-inline-start: calc(-1 * calc(dt('imagecompare.handle.size') / 2));
        background-color: transparent;
        outline: none;
        transition: all dt('imagecompare.handle.transition.duration');
    }

    .ark-imagecompare-slider::-webkit-slider-thumb {
        -webkit-appearance: none;
        height: dt('imagecompare.handle.size');
        width: dt('imagecompare.handle.size');
        background: dt('imagecompare.handle.background');
        border: dt('imagecompare.handle.border.width') solid dt('imagecompare.handle.border.color');
        border-radius: dt('imagecompare.handle.border.radius');
        background-size: contain;
        cursor: ew-resize;
        transition: all dt('imagecompare.handle.transition.duration');
    }

    .ark-imagecompare-slider::-moz-range-thumb {
        height: dt('imagecompare.handle.size');
        width: dt('imagecompare.handle.size');
        background: dt('imagecompare.handle.background');
        border: dt('imagecompare.handle.border.width') dt('imagecompare.handle.border.style') dt('imagecompare.handle.border.color');
        border-radius: dt('imagecompare.handle.border.radius');
        background-size: contain;
        cursor: ew-resize;
    }

    .ark-imagecompare-slider:focus-visible::-webkit-slider-thumb {
        box-shadow: dt('imagecompare.handle.focus.ring.shadow');
        outline: dt('imagecompare.handle.focus.ring.width') dt('imagecompare.handle.focus.ring.style') dt('imagecompare.handle.focus.ring.color');
        outline-offset: dt('imagecompare.handle.focus.ring.offset');
    }

    .ark-imagecompare-slider:focus-visible::-moz-range-thumb {
        box-shadow: dt('imagecompare.handle.focus.ring.shadow');
        outline: dt('imagecompare.handle.focus.ring.width') dt('imagecompare.handle.focus.ring.style') dt('imagecompare.handle.focus.ring.color');
        outline-offset: dt('imagecompare.handle.focus.ring.offset');
    }

    .ark-imagecompare-slider:hover {
        width: calc(100% + dt('imagecompare.handle.hover.size'));
        margin-inline-start: calc(-1 * calc(dt('imagecompare.handle.hover.size') / 2));
    }

    .ark-imagecompare-slider:hover::-webkit-slider-thumb {
        background: dt('imagecompare.handle.hover.background');
        border-color: dt('imagecompare.handle.hover.border.color');
        height: dt('imagecompare.handle.hover.size');
        width: dt('imagecompare.handle.hover.size');
    }

    .ark-imagecompare-slider:hover::-moz-range-thumb {
        background: dt('imagecompare.handle.hover.background');
        border-color: dt('imagecompare.handle.hover.border.color');
        height: dt('imagecompare.handle.hover.size');
        width: dt('imagecompare.handle.hover.size');
    }
`;var se={root:`ark-imagecompare`,slider:`ark-imagecompare-slider`};var z=(()=>{class e extends re$1{name=`imagecompare`;style=oe;classes=se;static ɵfac=(()=>{let n;return function(r){return(n||(n=sh(e)))(r||e)}})();static ɵprov=B({token:e,factory:e.ɵfac})}return e})();var de=[`left`];var ge=[`right`];function fe(e,s){}function ue(e,s){e&1&&fm(0,fe,0,0,`ng-template`)}function he(e,s){}function be(e,s){e&1&&fm(0,he,0,0,`ng-template`)}var ae=new T(`IMAGECOMPARE_INSTANCE`);var v=(()=>{class e extends ce{componentName=`ImageCompare`;$pcImageCompare=I(ae,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=I(Te$1,{self:!0});tabindex;ariaLabelledby;ariaLabel;leftTemplate;rightTemplate;_leftTemplate;_rightTemplate;templates;_componentStyle=I(z);mutationObserver;isRTL=!1;onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}onInit(){this.updateDirection(),this.observeDirectionChanges()}onAfterContentInit(){this.templates?.forEach(n=>{switch(n.getType()){case`left`:this._leftTemplate=n.template;break;case`right`:this._rightTemplate=n.template}})}onSlide(n){let t=n.target.value,r=n.target.previousElementSibling;this.isRTL?r.style.clipPath=`polygon(${100-t}% 0, 100% 0, 100% 100%, ${100-t}% 100%)`:r.style.clipPath=`polygon(0 0, ${t}% 0, ${t}% 100%, 0 100%)`}updateDirection(){this.isRTL=!!this.el.nativeElement.closest(`[dir="rtl"]`)}observeDirectionChanges(){if(oH(this.platformId)){let n=document?.documentElement,t={attributes:!0,attributeFilter:[`dir`]};this.mutationObserver=new MutationObserver(()=>{this.updateDirection()}),this.mutationObserver.observe(n,t)}}onDestroy(){this.mutationObserver&&this.mutationObserver.disconnect()}static ɵfac=(()=>{let n;return function(r){return(n||(n=sh(e)))(r||e)}})();static ɵcmp=zw({type:e,selectors:[[`ark-imageCompare`],[`ark-imagecompare`],[`ark-image-compare`]],contentQueries:function(t,r,w){if(t&1&&xm(w,de,4)(w,ge,4)(w,Qf,4),t&2){let g;aT(g=cT())&&(r.leftTemplate=g.first),aT(g=cT())&&(r.rightTemplate=g.first),aT(g=cT())&&(r.templates=g)}},hostVars:5,hostBindings:function(t,r){t&2&&(Cm(`tabindex`,r.tabindex)(`aria-labelledby`,r.ariaLabelledby)(`aria-label`,r.ariaLabel),TT(r.cx(`root`)))},inputs:{tabindex:`tabindex`,ariaLabelledby:`ariaLabelledby`,ariaLabel:`ariaLabel`},features:[GT([z,{provide:ae,useExisting:e},{provide:te,useExisting:e}]),Xw([Te$1]),lm],decls:3,vars:5,consts:[[4,`ngTemplateOutlet`],[`type`,`range`,`min`,`0`,`max`,`100`,`value`,`50`,3,`input`,`arkBind`]],template:function(t,r){t&1&&(fm(0,ue,1,0,null,0)(1,be,1,0,null,0),Es(2,`input`,1),Nm(`input`,function(g){return r.onSlide(g)}),Cl()),t&2&&(wm(`ngTemplateOutlet`,r.leftTemplate||r._leftTemplate),hC(),wm(`ngTemplateOutlet`,r.rightTemplate||r._rightTemplate),hC(),TT(r.cx(`slider`)),wm(`arkBind`,r.ptm(`slider`)))},dependencies:[xS,IS,Zf,ve$2,Te$1],encapsulation:2})}return e})();var C=(()=>{class e{static ɵfac=function(t){return new(t||e)};static ɵmod=yl({type:e});static ɵinj=Ei({imports:[v,Zf,Zf]})}return e})();function ve(e,s){e&1&&bm(0,`img`,4)}function ye(e,s){e&1&&bm(0,`img`,5)}var re=(()=>{class e{static ɵfac=function(t){return new(t||e)};static ɵcmp=zw({type:e,selectors:[[`basic-doc`]],decls:22,vars:0,consts:[[`left`,``],[`right`,``],[1,`card`,`flex`,`justify-center`],[1,`shadow-lg`,`rounded-2xl`],[`src`,`https://primefaces.org/cdn/primevue/images/compare/island1.jpg`],[`src`,`https://primefaces.org/cdn/primevue/images/compare/island2.jpg`]],template:function(t,r){t&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`Images are defined using templating with `),Es(3,`i`),FT(4,`left`),Cl(),FT(5,` and `),Es(6,`i`),FT(7,`right`),Cl(),FT(8,` templates. Use the `),Es(9,`i`),FT(10,`style`),Cl(),FT(11,` or `),Es(12,`i`),FT(13,`class`),Cl(),FT(14,` properties to define the size of the container.`),Cl()(),Es(15,`div`,2)(16,`ark-imagecompare`,3),fm(17,ve,1,0,`ng-template`,null,0,c_)(19,ye,1,0,`ng-template`,null,1,c_),Cl()(),bm(21,`app-code`))},dependencies:[q,za,va,C,v],encapsulation:2})}return e})();var ne=(()=>{class e{code={typescript:`import { ImageCompareModule } from 'ark-ng/imagecompare';`};static ɵfac=function(t){return new(t||e)};static ɵcmp=zw({type:e,selectors:[[`import-doc`]],decls:1,vars:2,consts:[[3,`code`,`hideToggleCode`]],template:function(t,r){t&1&&bm(0,`app-code`,0),t&2&&wm(`code`,r.code)(`hideToggleCode`,!0)},dependencies:[za,va],encapsulation:2})}return e})();function xe(e,s){e&1&&bm(0,`img`,3)}function Ce(e,s){e&1&&bm(0,`img`,4)}var me=(()=>{class e{docs=[{data:Y(`ImageCompare`),key:`ImageCompare`}];static ɵfac=function(t){return new(t||e)};static ɵcmp=zw({type:e,selectors:[[`imagecompare-pt-viewer`]],decls:6,vars:1,consts:[[`left`,``],[`right`,``],[3,`docs`],[`src`,`https://primefaces.org/cdn/primevue/images/compare/island1.jpg`],[`src`,`https://primefaces.org/cdn/primevue/images/compare/island2.jpg`]],template:function(t,r){t&1&&(Es(0,`app-docptviewer`,2)(1,`ark-imagecompare`),fm(2,xe,1,0,`ng-template`,null,0,c_)(4,Ce,1,0,`ng-template`,null,1,c_),Cl()()),t&2&&wm(`docs`,r.docs)},dependencies:[xS,le$1,C,v],encapsulation:2})}return e})();var pe=(()=>{class e{docs=[{id:`pt.viewer`,label:`Viewer`,component:me},{id:`pt.doc.imagecompare`,label:`ImageCompare PT Options`,component:ve$1,data:Y(`ImageCompare`)}];static ɵfac=function(t){return new(t||e)};static ɵcmp=zw({type:e,selectors:[[`imagecompare-pt-component`]],decls:5,vars:1,consts:[[1,`doc-main`],[1,`doc-intro`],[3,`docs`]],template:function(t,r){t&1&&(Es(0,`div`,0)(1,`div`,1)(2,`h1`),FT(3,`ImageCompare Pass Through`),Cl()(),bm(4,`app-docsection`,2),Cl()),t&2&&(hC(4),wm(`docs`,r.docs))},dependencies:[xS,We],encapsulation:2})}return e})();function Te(e,s){e&1&&bm(0,`img`,4)}function we(e,s){e&1&&bm(0,`img`,5)}var le=(()=>{class e{static ɵfac=function(t){return new(t||e)};static ɵcmp=zw({type:e,selectors:[[`responsive-doc`]],decls:10,vars:0,consts:[[`left`,``],[`right`,``],[1,`card`,`flex`,`justify-center`],[1,`sm:!w-96`,`shadow-lg`,`rounded-2xl`],[`src`,`https://primefaces.org/cdn/primevue/images/compare/island1.jpg`],[`src`,`https://primefaces.org/cdn/primevue/images/compare/island2.jpg`]],template:function(t,r){t&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`Apply responsive styles to the container element to optimize display per screen size.`),Cl()(),Es(3,`div`,2)(4,`ark-imagecompare`,3),fm(5,Te,1,0,`ng-template`,null,0,c_)(7,we,1,0,`ng-template`,null,1,c_),Cl()(),bm(9,`app-code`))},dependencies:[q,za,va,C,v],encapsulation:2})}return e})();var De=()=>[`ImageCompare`];var Dt=[{path:``,component:(()=>{class e{docs=[{id:`import`,label:`Import`,component:ne},{id:`basic`,label:`Basic`,component:re},{id:`responsive`,label:`Responsive`,component:le},{id:`accessibility`,label:`Accessibility`,component:ie}];ptComponent=pe;static ɵfac=function(t){return new(t||e)};static ɵcmp=zw({type:e,selectors:[[`ng-component`]],decls:1,vars:4,consts:[[`docTitle`,`Angular ImageCompare Component`,`header`,`ImageCompare`,`description`,`Compare two images side by side with a slider.`,`themeDocs`,`imagecompare`,3,`docs`,`apiDocs`,`ptDocs`]],template:function(t,r){t&1&&bm(0,`app-doc`,0),t&2&&wm(`docs`,r.docs)(`apiDocs`,zT(3,De))(`ptDocs`,r.ptComponent)},dependencies:[ta],encapsulation:2})}return e})()}];export{Dt as default};