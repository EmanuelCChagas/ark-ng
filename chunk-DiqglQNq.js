import{Ai as I,Ca as Xw,Fr as ce,Gr as Zf,Ir as te,Jo as zw,Lo as xS,Pr as Te,Wo as yl,Zr as re,ec as r,jo as wT,lo as lm,oa as T$1,oi as B,pi as Cm,sa as TT,tc as s,wi as GT,xo as sh,yi as Ei}from"./main-YKVHQFDT.js";var E=`
    .ark-skeleton {
        display: block;
        overflow: hidden;
        background: dt('skeleton.background');
        border-radius: dt('skeleton.border.radius');
    }

    .ark-skeleton::after {
        content: '';
        animation: ark-skeleton-animation 1.2s infinite;
        height: 100%;
        left: 0;
        position: absolute;
        right: 0;
        top: 0;
        transform: translateX(-100%);
        z-index: 1;
        background: linear-gradient(90deg, rgba(255, 255, 255, 0), dt('skeleton.animation.background'), rgba(255, 255, 255, 0));
    }

    [dir='rtl'] .ark-skeleton::after {
        animation-name: ark-skeleton-animation-rtl;
    }

    .ark-skeleton-circle {
        border-radius: 50%;
    }

    .ark-skeleton-animation-none::after {
        animation: none;
    }

    @keyframes ark-skeleton-animation {
        from {
            transform: translateX(-100%);
        }
        to {
            transform: translateX(100%);
        }
    }

    @keyframes ark-skeleton-animation-rtl {
        from {
            transform: translateX(100%);
        }
        to {
            transform: translateX(-100%);
        }
    }
`;var M={root:{position:`relative`}};var R={root:({instance:e})=>[`ark-skeleton ark-component`,{"ark-skeleton-circle":e.shape===`circle`,"ark-skeleton-animation-none":e.animation===`none`}]};var c=(()=>{class e extends re{name=`skeleton`;style=E;classes=R;inlineStyles=M;static ɵfac=(()=>{let t;return function(i){return(t||(t=sh(e)))(i||e)}})();static ɵprov=B({token:e,factory:e.ɵfac})}return e})();var x=new T$1(`SKELETON_INSTANCE`);var T=(()=>{class e extends ce{componentName=`Skeleton`;$pcSkeleton=I(x,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=I(Te,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}styleClass;shape=`rectangle`;animation=`wave`;borderRadius;size;width=`100%`;height=`1rem`;_componentStyle=I(c);get containerStyle(){let t=this._componentStyle?.inlineStyles.root,n;return this.$unstyled()||(this.size?n=s(r({},t),{width:this.size,height:this.size,borderRadius:this.borderRadius}):n=s(r({},t),{width:this.width,height:this.height,borderRadius:this.borderRadius})),n}get dataP(){return this.cn({[this.shape]:this.shape})}static ɵfac=(()=>{let t;return function(i){return(t||(t=sh(e)))(i||e)}})();static ɵcmp=zw({type:e,selectors:[[`ark-skeleton`]],hostVars:6,hostBindings:function(n,i){n&2&&(Cm(`aria-hidden`,!0)(`data-ark`,i.dataP),wT(i.containerStyle),TT(i.cn(i.cx(`root`),i.styleClass)))},inputs:{styleClass:`styleClass`,shape:`shape`,animation:`animation`,borderRadius:`borderRadius`,size:`size`,width:`width`,height:`height`},features:[GT([c,{provide:x,useExisting:e},{provide:te,useExisting:e}]),Xw([Te]),lm],decls:0,vars:0,template:function(n,i){},dependencies:[xS,Zf],encapsulation:2})}return e})();var G=(()=>{class e{static ɵfac=function(n){return new(n||e)};static ɵmod=yl({type:e});static ɵinj=Ei({imports:[T,Zf,Zf]})}return e})();export{T as n,G as t};