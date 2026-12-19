import{Di as GT,Do as um,Fr as ce,Gr as Zf,Ho as zw,Ir as te,Lr as ve,Mi as I,Pr as Te,Zr as re,ba as Xw,ca as TT,fa as V,ho as oT,io as ih,lo as ml,ni as AS,no as iT,oa as T,x as ys,xi as Ei}from"./main-F4VLWWUR.js";var M=`
    
    .ark-iftalabel {
        display: block;
        position: relative;
    }

    .ark-iftalabel label {
        position: absolute;
        pointer-events: none;
        top: dt('iftalabel.top');
        transition-property: all;
        transition-timing-function: ease;
        line-height: 1;
        font-size: dt('iftalabel.font.size');
        font-weight: dt('iftalabel.font.weight');
        inset-inline-start: dt('iftalabel.position.x');
        color: dt('iftalabel.color');
        transition-duration: dt('iftalabel.transition.duration');
    }

    .ark-iftalabel .ark-inputtext,
    .ark-iftalabel .ark-textarea,
    .ark-iftalabel .ark-select-label,
    .ark-iftalabel .ark-multiselect-label,
    .ark-iftalabel .ark-multiselect-label:has(.ark-chip),
    .ark-iftalabel .ark-autocomplete-input-multiple,
    .ark-iftalabel .ark-cascadeselect-label,
    .ark-iftalabel .ark-treeselect-label {
        padding-block-start: dt('iftalabel.input.padding.top');
        padding-block-end: dt('iftalabel.input.padding.bottom');
    }

    .ark-iftalabel:has(.ark-invalid) label {
        color: dt('iftalabel.invalid.color');
    }

    .ark-iftalabel:has(input:focus) label,
    .ark-iftalabel:has(input:-webkit-autofill) label,
    .ark-iftalabel:has(textarea:focus) label,
    .ark-iftalabel:has(.ark-inputwrapper-focus) label {
        color: dt('iftalabel.focus.color');
    }

    .ark-iftalabel .ark-inputicon {
        top: dt('iftalabel.input.padding.top');
        transform: translateY(25%);
        margin-top: 0;
    }


    /* For PrimeNG */
    .ark-iftalabel:has(.ng-invalid.ng-dirty) label {
        color: dt('iftalabel.invalid.color');
    }
`;var S={root:`ark-iftalabel`};var s=(()=>{class t extends re{name=`iftalabel`;style=M;classes=S;static ɵfac=(()=>{let e;return function(i){return(e||(e=ih(t)))(i||t)}})();static ɵprov=V({token:t,factory:t.ɵfac})}return t})();var E=[`*`];var C=new T(`IFTALABEL_INSTANCE`);var K=(()=>{class t extends ce{componentName=`IftaLabel`;_componentStyle=I(s);$pcIftaLabel=I(C,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=I(Te,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}static ɵfac=(()=>{let e;return function(i){return(e||(e=ih(t)))(i||t)}})();static ɵcmp=zw({type:t,selectors:[[`ark-iftalabel`],[`ark-iftaLabel`],[`ark-ifta-label`]],hostVars:2,hostBindings:function(a,i){a&2&&TT(i.cx(`root`))},features:[GT([s,{provide:C,useExisting:t},{provide:te,useExisting:t}]),Xw([Te]),um],ngContentSelectors:E,decls:1,vars:0,template:function(a,i){a&1&&(oT(),iT(0))},dependencies:[ve],encapsulation:2})}return t})();var O=(()=>{class t{static ɵfac=function(a){return new(a||t)};static ɵmod=ml({type:t});static ɵinj=Ei({imports:[AS,Zf,ys,Zf]})}return t})();export{O as n,K as t};