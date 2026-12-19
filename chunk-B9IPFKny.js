import{t as ve}from"./chunk-ZaXRptgK.js";import{n as le,t as Y}from"./chunk-C72SsLw7.js";import{s as ta}from"./chunk-jiR0FXnT.js";import{t as va}from"./chunk-Df45BnuQ.js";import{Ci as Es,Di as GT,Do as um,Fi as Im,Fr as ce,Gr as Zf,Ho as zw,Ir as te$1,Mi as I,Oo as wT,Pi as Il,Pr as Te,Qa as hC,Ti as FT,Zi as Nf,Zr as re,ba as Xw,ca as TT,fa as V,io as ih,jo as wm,lo as ml,mi as Cm,ni as AS,oa as T,oo as jm,xi as Ei,zo as zT}from"./main-F4VLWWUR.js";import{i as q$1,n as We}from"./chunk-DhFVnSif.js";var z=(()=>{class e{code={html:`<ark-progress-spinner aria-label="Loading"></ark-progress-spinner>`};static ɵfac=function(t){return new(t||e)};static ɵcmp=zw({type:e,selectors:[[`accessibility-doc`]],decls:20,vars:2,consts:[[3,`code`,`hideToggleCode`]],template:function(t,o){t&1&&(Es(0,`div`)(1,`app-docsectiontext`)(2,`h3`),FT(3,`Screen Reader`),Il(),Es(4,`p`),FT(5,`ProgressSpinner components uses `),Es(6,`i`),FT(7,`progressbar`),Il(),FT(8,` role. Value to describe the component can be defined using `),Es(9,`i`),FT(10,`aria-labelledby`),Il(),FT(11,` and `),Es(12,`i`),FT(13,`aria-label`),Il(),FT(14,` props.`),Il()(),wm(15,`app-code`,0),Es(16,`h3`),FT(17,`Keyboard Support`),Il(),Es(18,`p`),FT(19,`Component does not include any interactive elements.`),Il()()),t&2&&(hC(15),Cm(`code`,o.code)(`hideToggleCode`,!0))},dependencies:[va,q$1],encapsulation:2})}return e})();var K=`
    .ark-progressspinner {
        position: relative;
        margin: 0 auto;
        width: 100px;
        height: 100px;
        display: inline-block;
    }

    .ark-progressspinner::before {
        content: '';
        display: block;
        padding-top: 100%;
    }

    .ark-progressspinner-spin {
        height: 100%;
        transform-origin: center center;
        width: 100%;
        position: absolute;
        top: 0;
        bottom: 0;
        left: 0;
        right: 0;
        margin: auto;
        animation: ark-progressspinner-rotate 2s linear infinite;
    }

    .ark-progressspinner-circle {
        stroke-dasharray: 89, 200;
        stroke-dashoffset: 0;
        stroke: dt('progressspinner.colorOne');
        animation:
            ark-progressspinner-dash 1.5s ease-in-out infinite,
            ark-progressspinner-color 6s ease-in-out infinite;
        stroke-linecap: round;
    }

    @keyframes ark-progressspinner-rotate {
        100% {
            transform: rotate(360deg);
        }
    }
    @keyframes ark-progressspinner-dash {
        0% {
            stroke-dasharray: 1, 200;
            stroke-dashoffset: 0;
        }
        50% {
            stroke-dasharray: 89, 200;
            stroke-dashoffset: -35px;
        }
        100% {
            stroke-dasharray: 89, 200;
            stroke-dashoffset: -124px;
        }
    }
    @keyframes ark-progressspinner-color {
        100%,
        0% {
            stroke: dt('progressspinner.color.one');
        }
        40% {
            stroke: dt('progressspinner.color.two');
        }
        66% {
            stroke: dt('progressspinner.color.three');
        }
        80%,
        90% {
            stroke: dt('progressspinner.color.four');
        }
    }
`;var Z={root:()=>[`ark-progressspinner`],spin:`ark-progressspinner-spin`,circle:`ark-progressspinner-circle`};var P=(()=>{class e extends re{name=`progressspinner`;style=K;classes=Z;static ɵfac=(()=>{let i;return function(o){return(i||(i=ih(e)))(o||e)}})();static ɵprov=V({token:e,factory:e.ɵfac})}return e})();var $=new T(`PROGRESSSPINNER_INSTANCE`);var f=(()=>{class e extends ce{componentName=`ProgressSpinner`;$pcProgressSpinner=I($,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=I(Te,{self:!0});styleClass;strokeWidth=`2`;fill=`none`;animationDuration=`2s`;ariaLabel;onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}_componentStyle=I(P);static ɵfac=(()=>{let i;return function(o){return(i||(i=ih(e)))(o||e)}})();static ɵcmp=zw({type:e,selectors:[[`ark-progressSpinner`],[`ark-progress-spinner`],[`ark-progressspinner`]],hostVars:5,hostBindings:function(t,o){t&2&&(Im(`aria-label`,o.ariaLabel)(`role`,`progressbar`)(`aria-busy`,!0),TT(o.cn(o.cx(`root`),o.styleClass)))},inputs:{styleClass:`styleClass`,strokeWidth:`strokeWidth`,fill:`fill`,animationDuration:`animationDuration`,ariaLabel:`ariaLabel`},features:[GT([P,{provide:$,useExisting:e},{provide:te$1,useExisting:e}]),Xw([Te]),um],decls:2,vars:10,consts:[[`viewBox`,`25 25 50 50`,3,`arkBind`],[`cx`,`50`,`cy`,`50`,`r`,`20`,`stroke-miterlimit`,`10`,3,`arkBind`]],template:function(t,o){t&1&&(Nf(),Es(0,`svg`,0),wm(1,`circle`,1),Il()),t&2&&(TT(o.cx(`spin`)),jm(`animation-duration`,o.animationDuration),Cm(`arkBind`,o.ptm(`spin`)),hC(),TT(o.cx(`circle`)),Cm(`arkBind`,o.ptm(`circle`)),Im(`fill`,o.fill)(`stroke-width`,o.strokeWidth))},dependencies:[AS,Zf,Te],encapsulation:2})}return e})();var y=(()=>{class e{static ɵfac=function(t){return new(t||e)};static ɵmod=ml({type:e});static ɵinj=Ei({imports:[f,Zf,Zf]})}return e})();var q=(()=>{class e{static ɵfac=function(t){return new(t||e)};static ɵcmp=zw({type:e,selectors:[[`basic-doc`]],decls:6,vars:0,consts:[[1,`card`,`flex`,`justify-center`],[`ariaLabel`,`loading`]],template:function(t,o){t&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`An infinite spin animation is displayed by default.`),Il()(),Es(3,`div`,0),wm(4,`ark-progress-spinner`,1),Il(),wm(5,`app-code`))},dependencies:[y,f,va,q$1],encapsulation:2})}return e})();var ee=()=>({width:`50px`,height:`50px`});var J=(()=>{class e{id;title;static ɵfac=function(t){return new(t||e)};static ɵcmp=zw({type:e,selectors:[[`custom-doc`]],inputs:{id:`id`,title:`title`},decls:12,vars:3,consts:[[1,`card`,`flex`,`justify-center`],[`strokeWidth`,`8`,`fill`,`transparent`,`animationDuration`,`.5s`]],template:function(t,o){t&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`ProgressSpinner can be customized with styling property like `),Es(3,`i`),FT(4,`strokeWidth`),Il(),FT(5,` and `),Es(6,`i`),FT(7,`fill`),Il(),FT(8,`.`),Il()(),Es(9,`div`,0),wm(10,`ark-progress-spinner`,1),Il(),wm(11,`app-code`)),t&2&&(hC(10),wT(zT(2,ee)))},dependencies:[y,f,va,q$1],encapsulation:2})}return e})();var Q=(()=>{class e{code={typescript:`import { ProgressSpinnerModule } from 'ark-ng/progressspinner';`};static ɵfac=function(t){return new(t||e)};static ɵcmp=zw({type:e,selectors:[[`import-doc`]],decls:1,vars:2,consts:[[3,`code`,`hideToggleCode`]],template:function(t,o){t&1&&wm(0,`app-code`,0),t&2&&Cm(`code`,o.code)(`hideToggleCode`,!0)},dependencies:[va],encapsulation:2})}return e})();var U=(()=>{class e{docs=[{data:Y(`ProgressSpinner`),key:`ProgressSpinner`}];static ɵfac=function(t){return new(t||e)};static ɵcmp=zw({type:e,selectors:[[`progressspinner-pt-viewer`]],decls:2,vars:1,consts:[[3,`docs`]],template:function(t,o){t&1&&(Es(0,`app-docptviewer`,0),wm(1,`ark-progressspinner`),Il()),t&2&&Cm(`docs`,o.docs)},dependencies:[AS,le,y,f],encapsulation:2})}return e})();var X=(()=>{class e{docs=[{id:`pt.viewer`,label:`Viewer`,component:U},{id:`pt.doc.progressspinner`,label:`ProgressSpinner PT Options`,component:ve,data:Y(`ProgressSpinner`)}];static ɵfac=function(t){return new(t||e)};static ɵcmp=zw({type:e,selectors:[[`progressspinner-pt-component`]],decls:5,vars:1,consts:[[1,`doc-main`],[1,`doc-intro`],[3,`docs`]],template:function(t,o){t&1&&(Es(0,`div`,0)(1,`div`,1)(2,`h1`),FT(3,`ProgressSpinner Pass Through`),Il()(),wm(4,`app-docsection`,2),Il()),t&2&&(hC(4),Cm(`docs`,o.docs))},dependencies:[AS,We],encapsulation:2})}return e})();var te=()=>[`ProgressSpinner`];var Xe=[{path:``,component:(()=>{class e{ptComponent=X;docs=[{id:`import`,label:`Import`,component:Q},{id:`basic`,label:`Basic`,component:q},{id:`custom`,label:`Custom`,component:J},{id:`accessibility`,label:`Accessibility`,component:z}];static ɵfac=function(t){return new(t||e)};static ɵcmp=zw({type:e,selectors:[[`ng-component`]],decls:1,vars:4,consts:[[`docTitle`,`Angular ProgressSpinner Component`,`header`,`ProgressSpinner`,`description`,`ProgressSpinner is a process status indicator.`,`themeDocs`,`progressspinner`,3,`docs`,`ptDocs`,`apiDocs`]],template:function(t,o){t&1&&wm(0,`app-doc`,0),t&2&&Cm(`docs`,o.docs)(`ptDocs`,o.ptComponent)(`apiDocs`,zT(3,te))},dependencies:[ta],encapsulation:2})}return e})()}];export{Xe as default};