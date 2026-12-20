import{Ai as I,Ca as Xw,Fr as ce,Gr as Zf,Ir as te,Jo as zw,Lr as ve,Pr as Te,Wo as yl,Zr as re,ho as oT,jo as wT,lo as lm,oa as T$1,oi as B$1,ro as iT,sa as TT,wi as GT,xo as sh,yi as Ei}from"./main-YKVHQFDT.js";var j=`
    
    .ark-inputgroup,
    .ark-inputgroup .ark-iconfield,
    .ark-inputgroup .ark-floatlabel,
    .ark-inputgroup .ark-iftalabel {
        display: flex;
        align-items: stretch;
        width: 100%;
    }

    .ark-inputgroup .ark-floatlabel .ark-inputwrapper,
    .ark-inputgroup .ark-iftalabel .ark-inputwrapper {
        display: inline-flex;
    }

    .ark-inputgroup .ark-inputtext,
    .ark-inputgroup .ark-inputwrapper {
        flex: 1 1 auto;
        width: 1%;
    }

    .ark-inputgroupaddon {
        display: flex;
        align-items: center;
        justify-content: center;
        padding: dt('inputgroup.addon.padding');
        background: dt('inputgroup.addon.background');
        color: dt('inputgroup.addon.color');
        border-block-start: 1px solid dt('inputgroup.addon.border.color');
        border-block-end: 1px solid dt('inputgroup.addon.border.color');
        min-width: dt('inputgroup.addon.min.width');
    }

    .ark-inputgroupaddon:first-child,
    .ark-inputgroupaddon + .ark-inputgroupaddon {
        border-inline-start: 1px solid dt('inputgroup.addon.border.color');
    }

    .ark-inputgroupaddon:last-child {
        border-inline-end: 1px solid dt('inputgroup.addon.border.color');
    }

    .ark-inputgroupaddon:has(.ark-button) {
        padding: 0;
        overflow: hidden;
    }

    .ark-inputgroupaddon .ark-button {
        border-radius: 0;
    }

    .ark-inputgroup > .ark-component,
    .ark-inputgroup > .ark-inputwrapper > .ark-component,
    .ark-inputgroup > .ark-iconfield > .ark-component,
    .ark-inputgroup > .ark-floatlabel > .ark-component,
    .ark-inputgroup > .ark-floatlabel > .ark-inputwrapper > .ark-component,
    .ark-inputgroup > .ark-iftalabel > .ark-component,
    .ark-inputgroup > .ark-iftalabel > .ark-inputwrapper > .ark-component {
        border-radius: 0;
        margin: 0;
    }

    .ark-inputgroupaddon:first-child,
    .ark-inputgroup > .ark-component:first-child,
    .ark-inputgroup > .ark-inputwrapper:first-child > .ark-component,
    .ark-inputgroup > .ark-iconfield:first-child > .ark-component,
    .ark-inputgroup > .ark-floatlabel:first-child > .ark-component,
    .ark-inputgroup > .ark-floatlabel:first-child > .ark-inputwrapper > .ark-component,
    .ark-inputgroup > .ark-iftalabel:first-child > .ark-component,
    .ark-inputgroup > .ark-iftalabel:first-child > .ark-inputwrapper > .ark-component {
        border-start-start-radius: dt('inputgroup.addon.border.radius');
        border-end-start-radius: dt('inputgroup.addon.border.radius');
    }

    .ark-inputgroupaddon:last-child,
    .ark-inputgroup > .ark-component:last-child,
    .ark-inputgroup > .ark-inputwrapper:last-child > .ark-component,
    .ark-inputgroup > .ark-iconfield:last-child > .ark-component,
    .ark-inputgroup > .ark-floatlabel:last-child > .ark-component,
    .ark-inputgroup > .ark-floatlabel:last-child > .ark-inputwrapper > .ark-component,
    .ark-inputgroup > .ark-iftalabel:last-child > .ark-component,
    .ark-inputgroup > .ark-iftalabel:last-child > .ark-inputwrapper > .ark-component {
        border-start-end-radius: dt('inputgroup.addon.border.radius');
        border-end-end-radius: dt('inputgroup.addon.border.radius');
    }

    .ark-inputgroup .ark-component:focus,
    .ark-inputgroup .ark-component.ark-focus,
    .ark-inputgroup .ark-inputwrapper-focus,
    .ark-inputgroup .ark-component:focus ~ label,
    .ark-inputgroup .ark-component.ark-focus ~ label,
    .ark-inputgroup .ark-inputwrapper-focus ~ label,
    .ark-inputgroup .ark-floatlabel .ark-inputwrapper ~ label,
    .ark-inputgroup .ark-iftalabel .ark-inputwrapper ~ label {
        z-index: 1;
    }

    .ark-inputgroup > .ark-button:not(.ark-button-icon-only) {
        width: auto;
    }

    .ark-inputgroup .ark-iconfield + .ark-iconfield .ark-inputtext {
        border-inline-start: 0;
    }


    /*For PrimeNG*/

    .ark-inputgroup > .ark-component,
    .ark-inputgroup > .ark-inputwrapper > .ark-component,
    .ark-inputgroup:first-child > ark-button > .ark-button,
    .ark-inputgroup > .ark-floatlabel > .ark-component,
    .ark-inputgroup > .ark-floatlabel > .ark-inputwrapper > .ark-component,
    .ark-inputgroup > .ark-iftalabel > .ark-component,
    .ark-inputgroup > .ark-iftalabel > .ark-inputwrapper > .ark-component {
        border-radius: 0;
        margin: 0;
    }

    .ark-inputgroup ark-button:first-child,
    .ark-inputgroup ark-button:last-child {
        display: inline-flex;
    }

    .ark-inputgroup:has(> ark-button:first-child) .ark-button {
        border-start-start-radius: dt('inputgroup.addon.border.radius');
        border-end-start-radius: dt('inputgroup.addon.border.radius');
    }

    .ark-inputgroup:has(> ark-button:last-child) .ark-button {
        border-start-end-radius: dt('inputgroup.addon.border.radius');
        border-end-end-radius: dt('inputgroup.addon.border.radius');
    }

    .ark-inputgroup > ark-inputmask > .ark-inputtext {
        width: 100%;
    }
`;var B={root:({instance:r})=>[`ark-inputgroup`,{"ark-inputgroup-fluid":r.fluid}]};var v=(()=>{class r extends re{name=`inputgroup`;style=j;classes=B;static ɵfac=(()=>{let o;return function(t){return(o||(o=sh(r)))(t||r)}})();static ɵprov=B$1({token:r,factory:r.ɵfac})}return r})();var G=[`*`];var S=new T$1(`INPUTGROUP_INSTANCE`);var K=(()=>{class r extends ce{componentName=`InputGroup`;_componentStyle=I(v);$pcInputGroup=I(S,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=I(Te,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}styleClass;static ɵfac=(()=>{let o;return function(t){return(o||(o=sh(r)))(t||r)}})();static ɵcmp=zw({type:r,selectors:[[`ark-inputgroup`],[`ark-inputGroup`],[`ark-input-group`]],hostVars:2,hostBindings:function(n,t){n&2&&TT(t.cn(t.cx(`root`),t.styleClass))},inputs:{styleClass:`styleClass`},features:[GT([v,{provide:S,useExisting:r},{provide:te,useExisting:r}]),Xw([Te]),lm],ngContentSelectors:G,decls:1,vars:0,template:function(n,t){n&1&&(oT(),iT(0))},dependencies:[ve],encapsulation:2})}return r})();var L=(()=>{class r{static ɵfac=function(n){return new(n||r)};static ɵmod=yl({type:r});static ɵinj=Ei({imports:[Zf,Zf]})}return r})();var M={root:`ark-inputgroupaddon`};var C=(()=>{class r extends re{name=`inputgroupaddon`;classes=M;static ɵfac=(()=>{let o;return function(t){return(o||(o=sh(r)))(t||r)}})();static ɵprov=B$1({token:r,factory:r.ɵfac})}return r})();var T=[`*`];var D=new T$1(`INPUTGROUPADDON_INSTANCE`);var sr=(()=>{class r extends ce{componentName=`InputGroupAddon`;_componentStyle=I(C);$pcInputGroupAddon=I(D,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=I(Te,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}style;styleClass;get hostStyle(){return this.style}static ɵfac=(()=>{let o;return function(t){return(o||(o=sh(r)))(t||r)}})();static ɵcmp=zw({type:r,selectors:[[`ark-inputgroup-addon`],[`ark-inputGroupAddon`]],hostVars:4,hostBindings:function(n,t){n&2&&(wT(t.hostStyle),TT(t.cn(t.cx(`root`),t.styleClass)))},inputs:{style:`style`,styleClass:`styleClass`},features:[GT([C,{provide:D,useExisting:r},{provide:te,useExisting:r}]),Xw([Te]),lm],ngContentSelectors:T,decls:1,vars:0,template:function(n,t){n&1&&(oT(),iT(0))},dependencies:[ve],encapsulation:2})}return r})();var lr=(()=>{class r{static ɵfac=function(n){return new(n||r)};static ɵmod=yl({type:r});static ɵinj=Ei({imports:[Zf,Zf]})}return r})();export{sr as i,L as n,lr as r,K as t};