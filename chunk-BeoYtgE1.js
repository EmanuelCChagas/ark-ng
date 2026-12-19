import{n as ge$1,t as He$1}from"./chunk-CNpk1vSN.js";import{t as ve$1}from"./chunk-Dc6MYtAA.js";import{n as le,t as Y}from"./chunk-BY5Cf1Tv.js";import{s as ta}from"./chunk-CZ4QxLEV.js";import{n as ya}from"./chunk-D-sKZpvu.js";import{Aa as _m,Ci as Es,Di as GT,Do as um,Ea as Zm,Fi as Im,Fr as ce,Ha as c_,Ho as zw,Ir as te,Jr as jf,La as bl,Ma as aT,Mi as I,Oo as wT,Pi as Il,Po as yS,Pr as Te$1,Qa as hC,Ti as FT,Va as cT,Vr as Kf,Wa as dm,ba as Xw,ca as TT,fa as V,fo as nT,ga as WT,io as ih,jo as wm,ka as _l,la as Tl,lo as ml,mi as Cm,ni as AS,oa as T,oi as Am,or as st,pr as z9,qr as Zr,so as lT,ti as $i,xi as Ei,yi as ES,yo as qy,zo as zT}from"./main-X6BOAOFE.js";import{i as q,n as We$1}from"./chunk-CALzUJM2.js";var fe=(()=>{class e{static ɵfac=function(i){return new(i||e)};static ɵcmp=zw({type:e,selectors:[[`accessibility-doc`]],decls:9,vars:0,template:function(i,a){i&1&&(Es(0,`app-docsectiontext`)(1,`h3`),FT(2,`Screen Reader`),Il(),Es(3,`p`),FT(4,`Timeline uses a semantic ordered list element to list the events. No specific role is enforced, still you may use any aria role and attributes as any valid attribute is passed to the list element.`),Il(),Es(5,`h3`),FT(6,`Keyboard Support`),Il(),Es(7,`p`),FT(8,`Component does not include any interactive elements.`),Il()())},dependencies:[q],encapsulation:2})}return e})();var ve=`
    .ark-timeline {
        display: flex;
        flex-grow: 1;
        flex-direction: column;
        direction: ltr;
        list-style: none;
        margin: 0;
        padding: 0;
    }

    .ark-timeline-left .ark-timeline-event-opposite {
        text-align: right;
    }

    .ark-timeline-left .ark-timeline-event-content {
        text-align: left;
    }

    .ark-timeline-right .ark-timeline-event {
        flex-direction: row-reverse;
    }

    .ark-timeline-right .ark-timeline-event-opposite {
        text-align: left;
    }

    .ark-timeline-right .ark-timeline-event-content {
        text-align: right;
    }

    .ark-timeline-vertical.ark-timeline-alternate .ark-timeline-event:nth-child(even) {
        flex-direction: row-reverse;
    }

    .ark-timeline-vertical.ark-timeline-alternate .ark-timeline-event:nth-child(odd) .ark-timeline-event-opposite {
        text-align: right;
    }

    .ark-timeline-vertical.ark-timeline-alternate .ark-timeline-event:nth-child(odd) .ark-timeline-event-content {
        text-align: left;
    }

    .ark-timeline-vertical.ark-timeline-alternate .ark-timeline-event:nth-child(even) .ark-timeline-event-opposite {
        text-align: left;
    }

    .ark-timeline-vertical.ark-timeline-alternate .ark-timeline-event:nth-child(even) .ark-timeline-event-content {
        text-align: right;
    }

    .ark-timeline-vertical .ark-timeline-event-opposite,
    .ark-timeline-vertical .ark-timeline-event-content {
        padding: dt('timeline.vertical.event.content.padding');
    }

    .ark-timeline-vertical .ark-timeline-event-connector {
        width: dt('timeline.event.connector.size');
    }

    .ark-timeline-event {
        display: flex;
        position: relative;
        min-height: dt('timeline.event.min.height');
    }

    .ark-timeline-event:last-child {
        min-height: 0;
    }

    .ark-timeline-event-opposite {
        flex: 1;
    }

    .ark-timeline-event-content {
        flex: 1;
    }

    .ark-timeline-event-separator {
        flex: 0;
        display: flex;
        align-items: center;
        flex-direction: column;
    }

    .ark-timeline-event-marker {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        position: relative;
        align-self: baseline;
        border-width: dt('timeline.event.marker.border.width');
        border-style: solid;
        border-color: dt('timeline.event.marker.border.color');
        border-radius: dt('timeline.event.marker.border.radius');
        width: dt('timeline.event.marker.size');
        height: dt('timeline.event.marker.size');
        background: dt('timeline.event.marker.background');
    }

    .ark-timeline-event-marker::before {
        content: ' ';
        border-radius: dt('timeline.event.marker.content.border.radius');
        width: dt('timeline.event.marker.content.size');
        height: dt('timeline.event.marker.content.size');
        background: dt('timeline.event.marker.content.background');
    }

    .ark-timeline-event-marker::after {
        content: ' ';
        position: absolute;
        width: 100%;
        height: 100%;
        border-radius: dt('timeline.event.marker.border.radius');
        box-shadow: dt('timeline.event.marker.content.inset.shadow');
    }

    .ark-timeline-event-connector {
        flex-grow: 1;
        background: dt('timeline.event.connector.color');
    }

    .ark-timeline-horizontal {
        flex-direction: row;
    }

    .ark-timeline-horizontal .ark-timeline-event {
        flex-direction: column;
        flex: 1;
    }

    .ark-timeline-horizontal .ark-timeline-event:last-child {
        flex: 0;
    }

    .ark-timeline-horizontal .ark-timeline-event-separator {
        flex-direction: row;
    }

    .ark-timeline-horizontal .ark-timeline-event-connector {
        width: 100%;
        height: dt('timeline.event.connector.size');
    }

    .ark-timeline-horizontal .ark-timeline-event-opposite,
    .ark-timeline-horizontal .ark-timeline-event-content {
        padding: dt('timeline.horizontal.event.content.padding');
    }

    .ark-timeline-horizontal.ark-timeline-alternate .ark-timeline-event:nth-child(even) {
        flex-direction: column-reverse;
    }

    .ark-timeline-bottom .ark-timeline-event {
        flex-direction: column-reverse;
    }
`;var Ee={root:({instance:e})=>[`ark-timeline ark-component`,`ark-timeline-`+e.align,`ark-timeline-`+e.layout],event:`ark-timeline-event`,eventOpposite:`ark-timeline-event-opposite`,eventSeparator:`ark-timeline-event-separator`,eventMarker:`ark-timeline-event-marker`,eventConnector:`ark-timeline-event-connector`,eventContent:`ark-timeline-event-content`};var R=(()=>{class e extends Zr{name=`timeline`;style=ve;classes=Ee;static ɵfac=(()=>{let t;return function(a){return(t||(t=ih(e)))(a||e)}})();static ɵprov=V({token:e,factory:e.ɵfac})}return e})();var we=[`content`];var Me=[`opposite`];var Ae=[`marker`];var N=e=>({$implicit:e});function Ie(e,m){e&1&&_m(0)}function Be(e,m){e&1&&_m(0)}function Fe(e,m){if(e&1&&(bl(0),dm(1,Be,1,0,`ng-container`,3),Tl()),e&2){let t=nT().$implicit,i=nT();hC(),Cm(`ngTemplateOutlet`,i.markerTemplate||i._markerTemplate)(`ngTemplateOutletContext`,WT(2,N,t))}}function ze(e,m){if(e&1&&wm(0,`div`,2),e&2){let t=nT(2);TT(t.cx(`eventMarker`)),Cm(`arkBind`,t.ptm(`eventMarker`)),Im(`data-ark`,t.dataP)}}function Oe(e,m){if(e&1&&wm(0,`div`,2),e&2){let t=nT(2);TT(t.cx(`eventConnector`)),Cm(`arkBind`,t.ptm(`eventConnector`)),Im(`data-ark`,t.dataP)}}function Pe(e,m){e&1&&_m(0)}function Re(e,m){if(e&1&&(Es(0,`div`,2)(1,`div`,2),dm(2,Ie,1,0,`ng-container`,3),Il(),Es(3,`div`,2),dm(4,Fe,2,4,`ng-container`,4)(5,ze,1,4,`ng-template`,null,0,c_)(7,Oe,1,4,`div`,5),Il(),Es(8,`div`,2),dm(9,Pe,1,0,`ng-container`,3),Il()()),e&2){let t=m.$implicit,i=m.last,a=lT(6),c=nT();TT(c.cx(`event`)),Cm(`arkBind`,c.ptm(`event`)),Im(`data-ark`,c.dataP),hC(),TT(c.cx(`eventOpposite`)),Cm(`arkBind`,c.ptm(`eventOpposite`)),Im(`data-ark`,c.dataP),hC(),Cm(`ngTemplateOutlet`,c.oppositeTemplate||c._oppositeTemplate)(`ngTemplateOutletContext`,WT(23,N,t)),hC(),TT(c.cx(`eventSeparator`)),Cm(`arkBind`,c.ptm(`eventSeparator`)),Im(`data-ark`,c.dataP),hC(),Cm(`ngIf`,c.markerTemplate||c._markerTemplate)(`ngIfElse`,a),hC(3),Cm(`ngIf`,!i),hC(),TT(c.cx(`eventContent`)),Cm(`arkBind`,c.ptm(`eventContent`)),Im(`data-ark`,c.dataP),hC(),Cm(`ngTemplateOutlet`,c.contentTemplate||c._contentTemplate)(`ngTemplateOutletContext`,WT(25,N,t))}}var ge=new T(`TIMELINE_INSTANCE`);var g=(()=>{class e extends ce{componentName=`Timeline`;bindDirectiveInstance=I(Te$1,{self:!0});$pcTimeline=I(ge,{optional:!0,skipSelf:!0})??void 0;onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms([`host`,`root`]))}value;styleClass;align=`left`;layout=`vertical`;contentTemplate;oppositeTemplate;markerTemplate;templates;_contentTemplate;_oppositeTemplate;_markerTemplate;_componentStyle=I(R);getBlockableElement(){return this.el.nativeElement.children[0]}onAfterContentInit(){this.templates.forEach(t=>{switch(t.getType()){case`content`:this._contentTemplate=t.template;break;case`opposite`:this._oppositeTemplate=t.template;break;case`marker`:this._markerTemplate=t.template}})}get dataP(){return this.cn({[this.layout]:this.layout,[this.align]:this.align})}static ɵfac=(()=>{let t;return function(a){return(t||(t=ih(e)))(a||e)}})();static ɵcmp=zw({type:e,selectors:[[`ark-timeline`]],contentQueries:function(i,a,c){if(i&1&&Am(c,we,4)(c,Me,4)(c,Ae,4)(c,jf,4),i&2){let T;aT(T=cT())&&(a.contentTemplate=T.first),aT(T=cT())&&(a.oppositeTemplate=T.first),aT(T=cT())&&(a.markerTemplate=T.first),aT(T=cT())&&(a.templates=T)}},hostVars:3,hostBindings:function(i,a){i&2&&(Im(`data-ark`,a.dataP),TT(a.cn(a.cx(`root`),a.styleClass)))},inputs:{value:`value`,styleClass:`styleClass`,align:`align`,layout:`layout`},features:[GT([R,{provide:ge,useExisting:e},{provide:te,useExisting:e}]),Xw([Te$1]),um],decls:1,vars:1,consts:[[`marker`,``],[3,`arkBind`,`class`,4,`ngFor`,`ngForOf`],[3,`arkBind`],[4,`ngTemplateOutlet`,`ngTemplateOutletContext`],[4,`ngIf`,`ngIfElse`],[3,`arkBind`,`class`,4,`ngIf`]],template:function(i,a){i&1&&dm(0,Re,10,27,`div`,1),i&2&&Cm(`ngForOf`,a.value)},dependencies:[AS,qy,yS,ES,Kf,Te$1],encapsulation:2})}return e})();var x=(()=>{class e{static ɵfac=function(i){return new(i||e)};static ɵmod=ml({type:e});static ɵinj=Ei({imports:[g,Kf,Kf]})}return e})();function Ne(e,m){if(e&1&&FT(0),e&2){let t=m.$implicit;_l(` `,t.status,` `)}}function $e(e,m){if(e&1&&FT(0),e&2){let t=m.$implicit;_l(` `,t.status,` `)}}function je(e,m){if(e&1&&FT(0),e&2){let t=m.$implicit;_l(` `,t.status,` `)}}var ke=(()=>{class e{events;constructor(){this.events=[{status:`Ordered`,date:`15/10/2020 10:30`,icon:`pi pi-shopping-cart`,color:`#9C27B0`,image:`game-controller.jpg`},{status:`Processing`,date:`15/10/2020 14:00`,icon:`pi pi-cog`,color:`#673AB7`},{status:`Shipped`,date:`15/10/2020 16:15`,icon:`pi pi-shopping-cart`,color:`#FF9800`},{status:`Delivered`,date:`16/10/2020 10:00`,icon:`pi pi-check`,color:`#607D8B`}]}static ɵfac=function(i){return new(i||e)};static ɵcmp=zw({type:e,selectors:[[`alignment-doc`]],decls:17,vars:3,consts:[[`content`,``],[1,`card`,`flex`,`flex-wrap`,`gap-12`],[1,`w-full`,`md:w-80`,3,`value`],[`align`,`right`,1,`w-full`,`md:w-80`,3,`value`],[`align`,`alternate`,1,`w-full`,`md:w-80`,3,`value`]],template:function(i,a){i&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`Content location relative the line is defined with the `),Es(3,`i`),FT(4,`align`),Il(),FT(5,` property.`),Il()(),Es(6,`div`,1)(7,`ark-timeline`,2),dm(8,Ne,1,1,`ng-template`,null,0,c_),Il(),Es(10,`ark-timeline`,3),dm(11,$e,1,1,`ng-template`,null,0,c_),Il(),Es(13,`ark-timeline`,4),dm(14,je,1,1,`ng-template`,null,0,c_),Il()(),wm(16,`app-code`)),i&2&&(hC(7),Cm(`value`,a.events),hC(3),Cm(`value`,a.events),hC(3),Cm(`value`,a.events))},dependencies:[q,x,g,ya],encapsulation:2})}return e})();function qe(e,m){if(e&1&&FT(0),e&2){let t=m.$implicit;_l(` `,t.status,` `)}}var he=(()=>{class e{events;constructor(){this.events=[{status:`Ordered`,date:`15/10/2020 10:30`,icon:`pi pi-shopping-cart`,color:`#9C27B0`,image:`game-controller.jpg`},{status:`Processing`,date:`15/10/2020 14:00`,icon:`pi pi-cog`,color:`#673AB7`},{status:`Shipped`,date:`15/10/2020 16:15`,icon:`pi pi-shopping-cart`,color:`#FF9800`},{status:`Delivered`,date:`16/10/2020 10:00`,icon:`pi pi-check`,color:`#607D8B`}]}static ɵfac=function(i){return new(i||e)};static ɵcmp=zw({type:e,selectors:[[`basic-doc`]],decls:14,vars:1,consts:[[`content`,``],[1,`card`],[3,`value`]],template:function(i,a){i&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,` Timeline receives the events with the `),Es(3,`i`),FT(4,`value`),Il(),FT(5,` property as a collection of arbitrary objects. In addition, `),Es(6,`i`),FT(7,`content`),Il(),FT(8,` template is required to display the representation of an event. Example below is a sample events array that is used throughout the documentation. `),Il()(),Es(9,`div`,1)(10,`ark-timeline`,2),dm(11,qe,1,1,`ng-template`,null,0,c_),Il()(),wm(13,`app-code`)),i&2&&(hC(10),Cm(`value`,a.events))},dependencies:[q,x,g,ya],encapsulation:2})}return e})();function He(e,m){if(e&1&&FT(0),e&2){let t=m.$implicit;_l(` `,t,` `)}}function Ve(e,m){if(e&1&&FT(0),e&2){let t=m.$implicit;_l(` `,t,` `)}}function Qe(e,m){if(e&1&&FT(0),e&2){let t=m.$implicit;_l(` `,t,` `)}}function Le(e,m){e&1&&(Es(0,`span`),FT(1,`\xA0`),Il())}var xe=(()=>{class e{events;constructor(){this.events=[`2020`,`2021`,`2022`,`2023`]}static ɵfac=function(i){return new(i||e)};static ɵcmp=zw({type:e,selectors:[[`horizontal-doc`]],decls:25,vars:3,consts:[[`content`,``],[`opposite`,``],[1,`card`,`flex`,`flex-col`,`gap-4`],[`layout`,`horizontal`,`align`,`top`,3,`value`],[`layout`,`horizontal`,`align`,`bottom`,3,`value`],[`layout`,`horizontal`,`align`,`alternate`,3,`value`]],template:function(i,a){i&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`TimeLine orientation is controlled with the `),Es(3,`i`),FT(4,`layout`),Il(),FT(5,` property, default is `),Es(6,`i`),FT(7,`vertical`),Il(),FT(8,` having `),Es(9,`i`),FT(10,`horizontal`),Il(),FT(11,` as the alternative.`),Il()(),Es(12,`div`,2)(13,`ark-timeline`,3),dm(14,He,1,1,`ng-template`,null,0,c_),Il(),Es(16,`ark-timeline`,4),dm(17,Ve,1,1,`ng-template`,null,0,c_),Il(),Es(19,`ark-timeline`,5),dm(20,Qe,1,1,`ng-template`,null,0,c_)(22,Le,2,0,`ng-template`,null,1,c_),Il()(),wm(24,`app-code`)),i&2&&(hC(13),Cm(`value`,a.events),hC(3),Cm(`value`,a.events),hC(3),Cm(`value`,a.events))},dependencies:[q,x,g,ya],encapsulation:2})}return e})();var _e=(()=>{class e{code={typescript:`import { TimelineModule } from 'ark-ng/timeline';`};static ɵfac=function(i){return new(i||e)};static ɵcmp=zw({type:e,selectors:[[`import-doc`]],decls:1,vars:2,consts:[[3,`code`,`hideToggleCode`]],template:function(i,a){i&1&&wm(0,`app-code`,0),i&2&&Cm(`code`,a.code)(`hideToggleCode`,!0)},dependencies:[ya],encapsulation:2})}return e})();function Ke(e,m){if(e&1&&(Es(0,`small`,4),FT(1),Il()),e&2){let t=m.$implicit;hC(),Zm(t.date)}}function Ge(e,m){if(e&1&&FT(0),e&2){let t=m.$implicit;_l(` `,t.status,` `)}}var ye=(()=>{class e{events;constructor(){this.events=[{status:`Ordered`,date:`15/10/2020 10:30`,icon:`pi pi-shopping-cart`,color:`#9C27B0`,image:`game-controller.jpg`},{status:`Processing`,date:`15/10/2020 14:00`,icon:`pi pi-cog`,color:`#673AB7`},{status:`Shipped`,date:`15/10/2020 16:15`,icon:`pi pi-shopping-cart`,color:`#FF9800`},{status:`Delivered`,date:`16/10/2020 10:00`,icon:`pi pi-check`,color:`#607D8B`}]}static ɵfac=function(i){return new(i||e)};static ɵcmp=zw({type:e,selectors:[[`opposite-doc`]],decls:13,vars:1,consts:[[`opposite`,``],[`content`,``],[1,`card`],[3,`value`],[1,`text-surface-500`,`dark:text-surface-400`]],template:function(i,a){i&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`Additional content at the other side of the line can be provided with the `),Es(3,`i`),FT(4,`opposite`),Il(),FT(5,` property.`),Il()(),Es(6,`div`,2)(7,`ark-timeline`,3),dm(8,Ke,2,1,`ng-template`,null,0,c_)(10,Ge,1,1,`ng-template`,null,1,c_),Il()(),wm(12,`app-code`)),i&2&&(hC(7),Cm(`value`,a.events))},dependencies:[q,x,g,ya],encapsulation:2})}return e})();var Je=e=>({"background-color":e});function Ue(e,m){if(e&1&&(Es(0,`span`,4),wm(1,`i`),Il()),e&2){let t=m.$implicit;wT(WT(4,Je,t.color)),hC(),TT(t.icon)}}function We(e,m){if(e&1&&wm(0,`img`,8),e&2){let t=nT().$implicit;Cm(`src`,`https://primefaces.org/cdn/primeng/images/demo/product/`+t.image)(`alt`,t.name)}}function Xe(e,m){if(e&1&&(Es(0,`ark-card`,5),dm(1,We,1,2,`img`,6),Es(2,`p`),FT(3,` Lorem ipsum dolor sit amet, consectetur adipisicing elit. Inventore sed consequuntur error repudiandae numquam deserunt quisquam repellat libero asperiores earum nam nobis, culpa ratione quam perferendis esse, cupiditate neque quas! `),Il(),wm(4,`ark-button`,7),Il()),e&2){let t=m.$implicit;Cm(`header`,t.status)(`subheader`,t.date),hC(),Cm(`ngIf`,t.image),hC(3),Cm(`text`,!0)}}var Te=(()=>{class e{events;constructor(){this.events=[{status:`Ordered`,date:`15/10/2020 10:30`,icon:`pi pi-shopping-cart`,color:`#9C27B0`,image:`game-controller.jpg`},{status:`Processing`,date:`15/10/2020 14:00`,icon:`pi pi-cog`,color:`#673AB7`},{status:`Shipped`,date:`15/10/2020 16:15`,icon:`pi pi-shopping-cart`,color:`#FF9800`},{status:`Delivered`,date:`16/10/2020 10:00`,icon:`pi pi-check`,color:`#607D8B`}]}static ɵfac=function(i){return new(i||e)};static ɵcmp=zw({type:e,selectors:[[`template-doc`]],decls:10,vars:1,consts:[[`marker`,``],[`content`,``],[1,`card`],[`align`,`alternate`,1,`customized-timeline`,3,`value`],[1,`flex`,`w-8`,`h-8`,`items-center`,`justify-center`,`text-white`,`rounded-full`,`z-10`,`shadow-sm`],[3,`header`,`subheader`],[`width`,`200`,`class`,`shadow`,3,`src`,`alt`,4,`ngIf`],[`label`,`Read more`,3,`text`],[`width`,`200`,1,`shadow`,3,`src`,`alt`]],template:function(i,a){i&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`Sample implementation with custom content and styled markers.`),Il()(),Es(3,`div`,2)(4,`ark-timeline`,3),dm(5,Ue,2,6,`ng-template`,null,0,c_)(7,Xe,5,4,`ng-template`,null,1,c_),Il()(),wm(9,`app-code`)),i&2&&(hC(4),Cm(`value`,a.events))},dependencies:[AS,yS,q,x,g,He$1,ge$1,z9,st,ya],encapsulation:2})}return e})();function Ye(e,m){if(e&1&&FT(0),e&2){let t=m.$implicit;_l(` `,t.status,` `)}}var De=(()=>{class e{events=$i([{status:`Ordered`,date:`15/10/2020 10:30`,icon:`pi pi-shopping-cart`,color:`#9C27B0`},{status:`Processing`,date:`15/10/2020 14:00`,icon:`pi pi-cog`,color:`#673AB7`},{status:`Shipped`,date:`15/10/2020 16:15`,icon:`pi pi-shopping-cart`,color:`#FF9800`},{status:`Delivered`,date:`16/10/2020 10:00`,icon:`pi pi-check`,color:`#607D8B`}]);docs=[{data:Y(`Timeline`),key:`Timeline`}];static ɵfac=function(i){return new(i||e)};static ɵcmp=zw({type:e,selectors:[[`timeline-pt-viewer`]],decls:4,vars:2,consts:[[`content`,``],[3,`docs`],[3,`value`]],template:function(i,a){i&1&&(Es(0,`app-docptviewer`,1)(1,`ark-timeline`,2),dm(2,Ye,1,1,`ng-template`,null,0,c_),Il()()),i&2&&(Cm(`docs`,a.docs),hC(),Cm(`value`,a.events()))},dependencies:[AS,le,x,g],encapsulation:2})}return e})();var Ce=(()=>{class e{docs=[{id:`pt.viewer`,label:`Viewer`,component:De},{id:`pt.doc.timeline`,label:`Timeline PT Options`,component:ve$1,data:Y(`Timeline`)}];static ɵfac=function(i){return new(i||e)};static ɵcmp=zw({type:e,selectors:[[`timeline-pt-component`]],decls:5,vars:1,consts:[[1,`doc-main`],[1,`doc-intro`],[3,`docs`]],template:function(i,a){i&1&&(Es(0,`div`,0)(1,`div`,1)(2,`h1`),FT(3,`Timeline Pass Through`),Il()(),wm(4,`app-docsection`,2),Il()),i&2&&(hC(4),Cm(`docs`,a.docs))},dependencies:[AS,We$1],encapsulation:2})}return e})();var Ze=()=>[`Timeline`];var _i=[{path:``,component:(()=>{class e{ptComponent=Ce;docs=[{id:`import`,label:`Import`,component:_e},{id:`basic`,label:`Basic`,component:he},{id:`alignment`,label:`Alignment`,component:ke},{id:`opposite`,label:`Opposite`,component:ye},{id:`template`,label:`Template`,component:Te},{id:`horizontal`,label:`Horizontal`,component:xe},{id:`accessibility`,label:`Accessibility`,component:fe}];static ɵfac=function(i){return new(i||e)};static ɵcmp=zw({type:e,selectors:[[`ng-component`]],decls:1,vars:4,consts:[[`docTitle`,`Angular Timeline Component`,`header`,`Timeline`,`description`,`Timeline visualizes a series of chained events.`,`themeDocs`,`timeline`,3,`docs`,`apiDocs`,`ptDocs`]],template:function(i,a){i&1&&wm(0,`app-doc`,0),i&2&&Cm(`docs`,a.docs)(`apiDocs`,zT(3,Ze))(`ptDocs`,a.ptComponent)},dependencies:[ta],styles:[`.custom-marker[_ngcontent-%COMP%]{display:flex;width:2rem;height:2rem;align-items:center;justify-content:center;color:#fff;border-radius:50%;z-index:1}  .ark-timeline-event-content,   .ark-timeline-event-opposite{line-height:1}@media screen and (max-width:960px){  .customized-timeline .ark-timeline-event:nth-child(2n){flex-direction:row!important}  .customized-timeline .ark-timeline-event:nth-child(2n) .ark-timeline-event-content{text-align:left!important}  .customized-timeline .ark-timeline-event-opposite{flex:0}  .customized-timeline .ark-card{margin-top:1rem}}`]})}return e})()}];export{_i as default};