import{Ai as I,Bo as xm,Ca as Xw,Fo as wm,Fr as ce$1,Fs as et,Gr as Zf,Ha as cT,Hr as Qf,Ir as te,Ji as Om,Jo as zw,Ks as tt,Lo as xS,Lr as ve,Pa as aT,Pr as Te,Qa as hC,Ti as Gb,Vi as L_,Wo as yl,Ya as fm,Zr as re,Zs as xu,aa as Sm,ba as Wb,bi as Es,fi as Cl,ho as oT,ii as Ae,ji as IS,lo as lm,mo as oH,oa as T,oi as B,pi as Cm,qi as Nm,ro as iT,sa as TT,wi as GT,xo as sh,yi as Ei,zs as ke}from"./main-YKVHQFDT.js";var ae=`
    
    .ark-scrollpanel-content-container {
        overflow: hidden;
        width: 100%;
        height: 100%;
        position: relative;
        z-index: 1;
        float: left;
    }

    .ark-scrollpanel-content {
        height: calc(100% + calc(2 * dt('scrollpanel.bar.size')));
        width: calc(100% + calc(2 * dt('scrollpanel.bar.size')));
        padding-inline: 0 calc(2 * dt('scrollpanel.bar.size'));
        padding-block: 0 calc(2 * dt('scrollpanel.bar.size'));
        position: relative;
        overflow: auto;
        box-sizing: border-box;
        scrollbar-width: none;
    }

    .ark-scrollpanel-content::-webkit-scrollbar {
        display: none;
    }

    .ark-scrollpanel-bar {
        position: relative;
        border-radius: dt('scrollpanel.bar.border.radius');
        z-index: 2;
        cursor: pointer;
        opacity: 0;
        outline-color: transparent;
        background: dt('scrollpanel.bar.background');
        border: 0 none;
        transition:
            outline-color dt('scrollpanel.transition.duration'),
            opacity dt('scrollpanel.transition.duration');
    }

    .ark-scrollpanel-bar:focus-visible {
        box-shadow: dt('scrollpanel.bar.focus.ring.shadow');
        outline: dt('scrollpanel.barfocus.ring.width') dt('scrollpanel.bar.focus.ring.style') dt('scrollpanel.bar.focus.ring.color');
        outline-offset: dt('scrollpanel.barfocus.ring.offset');
    }

    .ark-scrollpanel-bar-y {
        width: dt('scrollpanel.bar.size');
        inset-block-start: 0;
    }

    .ark-scrollpanel-bar-x {
        height: dt('scrollpanel.bar.size');
        inset-block-end: 0;
    }

    .ark-scrollpanel-hidden {
        visibility: hidden;
    }

    .ark-scrollpanel:hover .ark-scrollpanel-bar,
    .ark-scrollpanel:active .ark-scrollpanel-bar {
        opacity: 1;
    }

    .ark-scrollpanel-grabbed {
        user-select: none;
    }


    .ark-scrollpanel {
        display: block;
    }
`;var ce={root:`ark-scrollpanel ark-component`,contentContainer:`ark-scrollpanel-content-container`,content:`ark-scrollpanel-content`,barX:`ark-scrollpanel-bar ark-scrollpanel-bar-x`,barY:`ark-scrollpanel-bar ark-scrollpanel-bar-y`};var L=(()=>{class r extends re{name=`scrollpanel`;style=ae;classes=ce;static ɵfac=(()=>{let e;return function(t){return(e||(e=sh(r)))(t||r)}})();static ɵprov=B({token:r,factory:r.ɵfac})}return r})();var ne=[`content`];var de=[`xBar`];var he=[`yBar`];var ue=[`*`];function pe(r,re){r&1&&iT(0)}function me(r,re){r&1&&Sm(0)}var oe=new T(`SCROLLPANEL_INSTANCE`);var fe=(()=>{class r extends ce$1{componentName=`ScrollPanel`;$pcScrollPanel=I(oe,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=I(Te,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}styleClass;step=5;contentViewChild;xBarViewChild;yBarViewChild;contentTemplate;templates;_contentTemplate;scrollYRatio;scrollXRatio;timeoutFrame=e=>setTimeout(e,0);initialized=!1;lastPageY;lastPageX;isXBarClicked=!1;isYBarClicked=!1;lastScrollLeft=0;lastScrollTop=0;orientation=`vertical`;timer;contentId;windowResizeListener;contentScrollListener;mouseEnterListener;xBarMouseDownListener;yBarMouseDownListener;documentMouseMoveListener;documentMouseUpListener;_componentStyle=I(L);zone=I(Ae);onInit(){this.contentId=xu(`pn_id_`)+`_content`}onAfterViewInit(){oH(this.platformId)&&this.zone.runOutsideAngular(()=>{this.moveBar(),this.moveBar=this.moveBar.bind(this),this.onXBarMouseDown=this.onXBarMouseDown.bind(this),this.onYBarMouseDown=this.onYBarMouseDown.bind(this),this.onDocumentMouseMove=this.onDocumentMouseMove.bind(this),this.onDocumentMouseUp=this.onDocumentMouseUp.bind(this),this.windowResizeListener=this.renderer.listen(window,`resize`,this.moveBar),this.contentScrollListener=this.renderer.listen(this.contentViewChild.nativeElement,`scroll`,this.moveBar),this.mouseEnterListener=this.renderer.listen(this.contentViewChild.nativeElement,`mouseenter`,this.moveBar),this.xBarMouseDownListener=this.renderer.listen(this.xBarViewChild.nativeElement,`mousedown`,this.onXBarMouseDown),this.yBarMouseDownListener=this.renderer.listen(this.yBarViewChild.nativeElement,`mousedown`,this.onYBarMouseDown),this.calculateContainerHeight(),this.initialized=!0})}onAfterContentInit(){this.templates.forEach(e=>{e.getType()===`content`?this._contentTemplate=e.template:this._contentTemplate=e.template})}calculateContainerHeight(){let e=this.el.nativeElement,i=this.contentViewChild.nativeElement,t=this.xBarViewChild.nativeElement,o=this.document.defaultView,n=o.getComputedStyle(e),w=o.getComputedStyle(t),s=ke(e)-parseInt(w.height,10);n[`max-height`]!=`none`&&s==0&&(i.offsetHeight+parseInt(w.height,10)>parseInt(n[`max-height`],10)?e.style.height=n[`max-height`]:e.style.height=i.offsetHeight+parseFloat(n.paddingTop)+parseFloat(n.paddingBottom)+parseFloat(n.borderTopWidth)+parseFloat(n.borderBottomWidth)+`px`)}moveBar(){let e=this.el.nativeElement,i=this.contentViewChild.nativeElement,t=this.xBarViewChild.nativeElement,o=i.scrollWidth,n=i.clientWidth,w=(e.clientHeight-t.clientHeight)*-1;this.scrollXRatio=n/o;let s=this.yBarViewChild.nativeElement,T=i.scrollHeight,D=i.clientHeight,se=(e.clientWidth-s.clientWidth)*-1;this.scrollYRatio=D/T,this.requestAnimationFrame(()=>{if(this.scrollXRatio>=1)t.setAttribute(`data-ark-scrollpanel-hidden`,`true`),!this.$unstyled()&&tt(t,`ark-scrollpanel-hidden`);else{t.setAttribute(`data-ark-scrollpanel-hidden`,`false`),!this.$unstyled()&&et(t,`ark-scrollpanel-hidden`);let m=Math.max(this.scrollXRatio*100,10),_=Math.abs(i.scrollLeft*(100-m)/(o-n));t.style.cssText=`width:`+m+`%; inset-inline-start:`+_+`%;bottom:`+w+`px;`}if(this.scrollYRatio>=1)s.setAttribute(`data-ark-scrollpanel-hidden`,`true`),!this.$unstyled()&&tt(s,`ark-scrollpanel-hidden`);else{s.setAttribute(`data-ark-scrollpanel-hidden`,`false`),!this.$unstyled()&&et(s,`ark-scrollpanel-hidden`);let m=Math.max(this.scrollYRatio*100,10),_=i.scrollTop*(100-m)/(T-D);s.style.cssText=`height:`+m+`%; top: calc(`+_+`% - `+t.clientHeight+`px); inset-inline-end:`+se+`px;`}}),this.cd.markForCheck()}onScroll(e){this.lastScrollLeft!==e.target.scrollLeft?(this.lastScrollLeft=e.target.scrollLeft,this.orientation=`horizontal`):this.lastScrollTop!==e.target.scrollTop&&(this.lastScrollTop=e.target.scrollTop,this.orientation=`vertical`),this.moveBar()}onKeyDown(e){if(this.orientation===`vertical`)switch(e.code){case`ArrowDown`:this.setTimer(`scrollTop`,this.step),e.preventDefault();break;case`ArrowUp`:this.setTimer(`scrollTop`,this.step*-1),e.preventDefault();break;case`ArrowLeft`:case`ArrowRight`:e.preventDefault()}else if(this.orientation===`horizontal`)switch(e.code){case`ArrowRight`:this.setTimer(`scrollLeft`,this.step),e.preventDefault();break;case`ArrowLeft`:this.setTimer(`scrollLeft`,this.step*-1),e.preventDefault();break;case`ArrowDown`:case`ArrowUp`:e.preventDefault()}}onKeyUp(){this.clearTimer()}repeat(e,i){this.contentViewChild?.nativeElement&&(this.contentViewChild.nativeElement[e]+=i),this.moveBar()}setTimer(e,i){this.clearTimer(),this.timer=setTimeout(()=>{this.repeat(e,i)},40)}clearTimer(){this.timer&&clearTimeout(this.timer)}bindDocumentMouseListeners(){this.documentMouseMoveListener||(this.documentMouseMoveListener=e=>{this.onDocumentMouseMove(e)},this.document.addEventListener(`mousemove`,this.documentMouseMoveListener)),this.documentMouseUpListener||(this.documentMouseUpListener=e=>{this.onDocumentMouseUp(e)},this.document.addEventListener(`mouseup`,this.documentMouseUpListener))}unbindDocumentMouseListeners(){this.documentMouseMoveListener&&(this.document.removeEventListener(`mousemove`,this.documentMouseMoveListener),this.documentMouseMoveListener=null),this.documentMouseUpListener&&(document.removeEventListener(`mouseup`,this.documentMouseUpListener),this.documentMouseUpListener=null)}onYBarMouseDown(e){this.isYBarClicked=!0,this.yBarViewChild?.nativeElement?.focus(),this.lastPageY=e.pageY,this.yBarViewChild?.nativeElement?.setAttribute(`data-ark-scrollpanel-grabbed`,`true`),!this.$unstyled()&&tt(this.yBarViewChild.nativeElement,`ark-scrollpanel-grabbed`),this.document.body.setAttribute(`data-ark-scrollpanel-grabbed`,`true`),!this.$unstyled()&&tt(this.document.body,`ark-scrollpanel-grabbed`),this.bindDocumentMouseListeners(),e.preventDefault()}onXBarMouseDown(e){this.isXBarClicked=!0,this.xBarViewChild?.nativeElement?.focus(),this.lastPageX=e.pageX,this.xBarViewChild?.nativeElement?.setAttribute(`data-ark-scrollpanel-grabbed`,`false`),!this.$unstyled()&&tt(this.xBarViewChild.nativeElement,`ark-scrollpanel-grabbed`),this.document.body.setAttribute(`data-ark-scrollpanel-grabbed`,`false`),!this.$unstyled()&&tt(this.document.body,`ark-scrollpanel-grabbed`),this.bindDocumentMouseListeners(),e.preventDefault()}onDocumentMouseMove(e){this.isXBarClicked?this.onMouseMoveForXBar(e):this.isYBarClicked?this.onMouseMoveForYBar(e):(this.onMouseMoveForXBar(e),this.onMouseMoveForYBar(e))}onMouseMoveForXBar(e){let i=e.pageX-this.lastPageX;this.lastPageX=e.pageX,this.requestAnimationFrame(()=>{this.contentViewChild.nativeElement.scrollLeft+=i/this.scrollXRatio})}onMouseMoveForYBar(e){let i=e.pageY-this.lastPageY;this.lastPageY=e.pageY,this.requestAnimationFrame(()=>{this.contentViewChild.nativeElement.scrollTop+=i/this.scrollYRatio})}scrollTop(e){let i=this.contentViewChild.nativeElement.scrollHeight-this.contentViewChild.nativeElement.clientHeight;e=e>i?i:e>0?e:0,this.contentViewChild.nativeElement.scrollTop=e}onFocus(e){this.xBarViewChild?.nativeElement?.isSameNode(e.target)?this.orientation=`horizontal`:this.yBarViewChild?.nativeElement?.isSameNode(e.target)&&(this.orientation=`vertical`)}onBlur(){this.orientation===`horizontal`&&(this.orientation=`vertical`)}onDocumentMouseUp(e){this.yBarViewChild?.nativeElement?.setAttribute(`data-ark-scrollpanel-grabbed`,`false`),!this.$unstyled()&&et(this.yBarViewChild.nativeElement,`ark-scrollpanel-grabbed`),this.xBarViewChild?.nativeElement?.setAttribute(`data-ark-scrollpanel-grabbed`,`false`),!this.$unstyled()&&et(this.xBarViewChild.nativeElement,`ark-scrollpanel-grabbed`),this.document.body.setAttribute(`data-ark-scrollpanel-grabbed`,`false`),!this.$unstyled()&&et(this.document.body,`ark-scrollpanel-grabbed`),this.unbindDocumentMouseListeners(),this.isXBarClicked=!1,this.isYBarClicked=!1}requestAnimationFrame(e){(window.requestAnimationFrame||this.timeoutFrame)(e)}unbindListeners(){this.windowResizeListener&&(this.windowResizeListener(),this.windowResizeListener=null),this.contentScrollListener&&(this.contentScrollListener(),this.contentScrollListener=null),this.mouseEnterListener&&(this.mouseEnterListener(),this.mouseEnterListener=null),this.xBarMouseDownListener&&(this.xBarMouseDownListener(),this.xBarMouseDownListener=null),this.yBarMouseDownListener&&(this.yBarMouseDownListener(),this.yBarMouseDownListener=null)}onDestroy(){this.initialized&&this.unbindListeners()}refresh(){this.moveBar()}static ɵfac=(()=>{let e;return function(t){return(e||(e=sh(r)))(t||r)}})();static ɵcmp=zw({type:r,selectors:[[`ark-scroll-panel`],[`ark-scrollPanel`],[`ark-scrollpanel`]],contentQueries:function(i,t,o){if(i&1&&xm(o,ne,4)(o,Qf,4),i&2){let n;aT(n=cT())&&(t.contentTemplate=n.first),aT(n=cT())&&(t.templates=n)}},viewQuery:function(i,t){if(i&1&&Om(ne,5)(de,5)(he,5),i&2){let o;aT(o=cT())&&(t.contentViewChild=o.first),aT(o=cT())&&(t.xBarViewChild=o.first),aT(o=cT())&&(t.yBarViewChild=o.first)}},hostVars:2,hostBindings:function(i,t){i&2&&TT(t.cn(t.cx(`root`),t.styleClass))},inputs:{styleClass:`styleClass`,step:[2,`step`,`step`,L_]},features:[GT([L,{provide:oe,useExisting:r},{provide:te,useExisting:r}]),Xw([Te]),lm],ngContentSelectors:ue,decls:9,vars:22,consts:[[`content`,``],[`xBar`,``],[`yBar`,``],[3,`arkBind`],[3,`mouseenter`,`scroll`,`arkBind`],[4,`ngTemplateOutlet`],[`tabindex`,`0`,`role`,`scrollbar`,3,`mousedown`,`keydown`,`keyup`,`focus`,`blur`,`arkBind`],[`tabindex`,`0`,`role`,`scrollbar`,3,`mousedown`,`keydown`,`keyup`,`focus`,`arkBind`]],template:function(i,t){i&1&&(oT(),Es(0,`div`,3)(1,`div`,4,0),Nm(`mouseenter`,function(){return t.moveBar()})(`scroll`,function(n){return t.onScroll(n)}),Gb(3,pe,1,0),fm(4,me,1,0,`ng-container`,5),Cl()(),Es(5,`div`,6,1),Nm(`mousedown`,function(n){return t.onXBarMouseDown(n)})(`keydown`,function(n){return t.onKeyDown(n)})(`keyup`,function(){return t.onKeyUp()})(`focus`,function(n){return t.onFocus(n)})(`blur`,function(){return t.onBlur()}),Cl(),Es(7,`div`,7,2),Nm(`mousedown`,function(n){return t.onYBarMouseDown(n)})(`keydown`,function(n){return t.onKeyDown(n)})(`keyup`,function(){return t.onKeyUp()})(`focus`,function(n){return t.onFocus(n)}),Cl()),i&2&&(TT(t.cx(`contentContainer`)),wm(`arkBind`,t.ptm(`contentContainer`)),hC(),TT(t.cx(`content`)),wm(`arkBind`,t.ptm(`content`)),hC(2),Wb(!t.contentTemplate&&!t._contentTemplate?3:-1),hC(),wm(`ngTemplateOutlet`,t.contentTemplate||t._contentTemplate),hC(),TT(t.cx(`barX`)),wm(`arkBind`,t.ptm(`barX`)),Cm(`aria-orientation`,`horizontal`)(`aria-valuenow`,t.lastScrollLeft)(`aria-controls`,t.contentId)(`data-arkc-group-section`,`bar`),hC(2),TT(t.cx(`barY`)),wm(`arkBind`,t.ptm(`barY`)),Cm(`aria-orientation`,`vertical`)(`aria-valuenow`,t.lastScrollTop)(`aria-controls`,t.contentId)(`data-arkc-group-section`,`bar`))},dependencies:[xS,IS,Zf,ve,Te],encapsulation:2})}return r})();var Ye=(()=>{class r{static ɵfac=function(i){return new(i||r)};static ɵmod=yl({type:r});static ɵinj=Ei({imports:[fe,Zf,ve,Zf,ve]})}return r})();export{fe as n,Ye as t};