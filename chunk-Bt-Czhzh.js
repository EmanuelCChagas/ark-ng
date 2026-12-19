import{Di as GT,Do as um,Fr as ce,Ho as zw,Ir as te,Lr as ve,Mi as I,Pr as Te,Vr as Kf,ba as Xw,ca as TT,fa as V,ho as oT,io as ih,lo as ml,ni as AS,no as iT,oa as T,qr as Zr,xi as Ei}from"./main-X6BOAOFE.js";var B=`
    
    .ark-floatlabel {
        display: block;
        position: relative;
    }

    .ark-floatlabel label {
        position: absolute;
        pointer-events: none;
        top: 50%;
        transform: translateY(-50%);
        transition-property: all;
        transition-timing-function: ease;
        line-height: 1;
        font-weight: dt('floatlabel.font.weight');
        inset-inline-start: dt('floatlabel.position.x');
        color: dt('floatlabel.color');
        transition-duration: dt('floatlabel.transition.duration');
    }

    .ark-floatlabel:has(.ark-textarea) label {
        top: dt('floatlabel.position.y');
        transform: translateY(0);
    }

    .ark-floatlabel:has(.ark-inputicon:first-child) label {
        inset-inline-start: calc((dt('form.field.padding.x') * 2) + dt('icon.size'));
    }

    .ark-floatlabel:has(input:focus) label,
    .ark-floatlabel:has(input.ark-filled) label,
    .ark-floatlabel:has(input:-webkit-autofill) label,
    .ark-floatlabel:has(textarea:focus) label,
    .ark-floatlabel:has(textarea.ark-filled) label,
    .ark-floatlabel:has(.ark-inputwrapper-focus) label,
    .ark-floatlabel:has(.ark-inputwrapper-filled) label,
    .ark-floatlabel:has(input[placeholder]) label,
    .ark-floatlabel:has(textarea[placeholder]) label {
        top: dt('floatlabel.over.active.top');
        transform: translateY(0);
        font-size: dt('floatlabel.active.font.size');
        font-weight: dt('floatlabel.active.font.weight');
    }

    .ark-floatlabel:has(input.ark-filled) label,
    .ark-floatlabel:has(textarea.ark-filled) label,
    .ark-floatlabel:has(.ark-inputwrapper-filled) label {
        color: dt('floatlabel.active.color');
    }

    .ark-floatlabel:has(input:focus) label,
    .ark-floatlabel:has(input:-webkit-autofill) label,
    .ark-floatlabel:has(textarea:focus) label,
    .ark-floatlabel:has(.ark-inputwrapper-focus) label {
        color: dt('floatlabel.focus.color');
    }

    .ark-floatlabel-in .ark-inputtext,
    .ark-floatlabel-in .ark-textarea,
    .ark-floatlabel-in .ark-select-label,
    .ark-floatlabel-in .ark-multiselect-label,
    .ark-floatlabel-in .ark-multiselect-label:has(.ark-chip),
    .ark-floatlabel-in .ark-autocomplete-input-multiple,
    .ark-floatlabel-in .ark-cascadeselect-label,
    .ark-floatlabel-in .ark-treeselect-label {
        padding-block-start: dt('floatlabel.in.input.padding.top');
        padding-block-end: dt('floatlabel.in.input.padding.bottom');
    }

    .ark-floatlabel-in:has(input:focus) label,
    .ark-floatlabel-in:has(input.ark-filled) label,
    .ark-floatlabel-in:has(input:-webkit-autofill) label,
    .ark-floatlabel-in:has(textarea:focus) label,
    .ark-floatlabel-in:has(textarea.ark-filled) label,
    .ark-floatlabel-in:has(.ark-inputwrapper-focus) label,
    .ark-floatlabel-in:has(.ark-inputwrapper-filled) label,
    .ark-floatlabel-in:has(input[placeholder]) label,
    .ark-floatlabel-in:has(textarea[placeholder]) label {
        top: dt('floatlabel.in.active.top');
    }

    .ark-floatlabel-on:has(input:focus) label,
    .ark-floatlabel-on:has(input.ark-filled) label,
    .ark-floatlabel-on:has(input:-webkit-autofill) label,
    .ark-floatlabel-on:has(textarea:focus) label,
    .ark-floatlabel-on:has(textarea.ark-filled) label,
    .ark-floatlabel-on:has(.ark-inputwrapper-focus) label,
    .ark-floatlabel-on:has(.ark-inputwrapper-filled) label,
    .ark-floatlabel-on:has(input[placeholder]) label,
    .ark-floatlabel-on:has(textarea[placeholder]) label {
        top: 0;
        transform: translateY(-50%);
        border-radius: dt('floatlabel.on.border.radius');
        background: dt('floatlabel.on.active.background');
        padding: dt('floatlabel.on.active.padding');
    }

    .ark-floatlabel:has([class^='p-'][class$='-fluid']) {
        width: 100%;
    }

    .ark-floatlabel:has(.ark-invalid) label {
        color: dt('floatlabel.invalid.color');
    }


    /* For PrimeNG */
    .ark-floatlabel:has(.ng-invalid.ng-dirty) label {
        color: dt('floatlabel.invalid.color');
    }
`;var C={root:({instance:a})=>[`ark-floatlabel`,{"ark-floatlabel-over":a.variant===`over`,"ark-floatlabel-on":a.variant===`on`,"ark-floatlabel-in":a.variant===`in`}]};var s=(()=>{class a extends Zr{name=`floatlabel`;style=B;classes=C;static ɵfac=(()=>{let l;return function(e){return(l||(l=ih(a)))(e||a)}})();static ɵprov=V({token:a,factory:a.ɵfac})}return a})();var S=[`*`];var N=new T(`FLOATLABEL_INSTANCE`);var E=(()=>{class a extends ce{componentName=`FloatLabel`;_componentStyle=I(s);$pcFloatLabel=I(N,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=I(Te,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}variant=`over`;static ɵfac=(()=>{let l;return function(e){return(l||(l=ih(a)))(e||a)}})();static ɵcmp=zw({type:a,selectors:[[`ark-floatlabel`],[`ark-floatLabel`],[`ark-float-label`]],hostVars:2,hostBindings:function(t,e){t&2&&TT(e.cx(`root`))},inputs:{variant:`variant`},features:[GT([s,{provide:N,useExisting:a},{provide:te,useExisting:a}]),Xw([Te]),um],ngContentSelectors:S,decls:1,vars:0,template:function(t,e){t&1&&(oT(),iT(0))},dependencies:[AS,Kf,ve],encapsulation:2})}return a})();var J=(()=>{class a{static ɵfac=function(t){return new(t||a)};static ɵmod=ml({type:a});static ɵinj=Ei({imports:[E,Kf,Kf]})}return a})();export{J as n,E as t};