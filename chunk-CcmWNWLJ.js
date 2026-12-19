import{n as ht,t as He}from"./chunk-CNwdFc6w.js";import{s as ta}from"./chunk-CZ4QxLEV.js";import{n as ya}from"./chunk-D-sKZpvu.js";import{Ba as cI,Ci as Es,Ho as zw,Pi as Il,Qa as hC,Ti as FT,_ as Ht,ga as WT,jo as wm,mi as Cm,or as st,pr as z9,zo as zT}from"./main-X6BOAOFE.js";import{i as q}from"./chunk-CALzUJM2.js";var S=(()=>{class n{static ɵfac=function(i){return new(i||n)};static ɵcmp=zw({type:n,selectors:[[`global-doc`]],decls:16,vars:0,consts:[[`hideToggleCode`,``,`importCode`,``,`hideStackBlitz`,``]],template:function(i,l){i&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,` PassThrough object can also be defined at a global level to apply all components in an application using the `),Es(3,`i`),FT(4,`provideArkNG`),Il(),FT(5,` provider. For example, with the configuration here all panel headers have the `),Es(6,`i`),FT(7,`bg-primary`),Il(),FT(8,` style class and all autocomplete components have a fixed width. These settings can be overridden by a particular component as components `),Es(9,`i`),FT(10,`pt`),Il(),FT(11,` property has higher precedence over global `),Es(12,`i`),FT(13,`pt`),Il(),FT(14,` by default. `),Il()(),wm(15,`app-code`,0))},dependencies:[q,ya],encapsulation:2})}return n})();var T=(()=>{class n{static ɵfac=function(i){return new(i||n)};static ɵcmp=zw({type:n,selectors:[[`instance-doc`]],decls:7,vars:0,consts:[[`hideToggleCode`,``,`importCode`,``,`hideStackBlitz`,``]],template:function(i,l){i&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`In cases where you need to access the UI Component instance, define a component passthrough type that exposes the component instance or a function that receives a `),Es(3,`i`),FT(4,`PassThroughContext`),Il(),FT(5,` as parameter.`),Il()(),wm(6,`app-code`,0))},dependencies:[q,ya],encapsulation:2})}return n})();var D=(()=>{class n{pt={root:`!border !border-transparent !rounded-2xl !p-4 !bg-gradient-to-br !from-indigo-600 !to-indigo-400`,header:{id:`myPanelHeader`,"data-custom":`prime`,style:{userSelect:`none`},class:[`!text-white font-bold !p-0 !bg-transparent !border-none`],onclick:()=>{console.log(`Header Clicked`)}},content:{class:`!text-white dark:text-primary-200 !p-0 mt-2 !font-medium`},title:`text-xl`};static ɵfac=function(i){return new(i||n)};static ɵcmp=zw({type:n,selectors:[[`introduction-doc`]],decls:33,vars:2,consts:[[1,`video-container`,`mb-4`],[`width`,`560`,`height`,`315`,`src`,cI`https://www.youtube.com/embed/ehHZ2ip8RXQ?si=wwA09dwLdQ1DNl7I`,`frameborder`,`0`,`allowfullscreen`,``],[3,`routerLink`],[1,`card`],[`header`,`PT Panel`,3,`pt`],[1,`m-0`],[`hideToggleCode`,``,`importCode`,``,`hideStackBlitz`,``]],template:function(i,l){i&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,` In traditional 3rd party UI libraries, users are limited to the API provided by component author. This API commonly consists of inputs, outputs, and content projection. Whenever a requirement emerges for a new customization option in the API, the component author needs to develop and publish it with a new release. `),Il(),Es(3,`p`),FT(4,` Vision of PrimeTek is `),Es(5,`i`),FT(6,`"Your Components, Not Ours"`),Il(),FT(7,`. The pass through feature is a key element to implement this vision by exposing the component internals in order to apply arbitrary attributes and listeners to the DOM elements. The primary advantage of this approach is that it frees you from being restricted by the main component API. We recommend considering the pass-through feature whenever you need to tailor a component that lacks a built-in feature for your specific requirement. `),Il(),Es(8,`p`),FT(9,` Each component has a special `),Es(10,`i`),FT(11,`pt`),Il(),FT(12,` property to define an object with keys corresponding to the available DOM elements. A value of a key can either be a string, an object or a function to define the arbitrary properties such as styling, aria, data-* or custom attributes for the element. If the value is a string or a function that returns a string, it serves as a shorthand for a style class definition. Every component documentation has a dedicated segment to document the available section names in the interactive PT Viewer. `),Il(),Es(13,`div`,0),wm(14,`iframe`,1),Il(),Es(15,`h3`),FT(16,`Panel Example`),Il(),Es(17,`p`),FT(18,` In this example, a Panel is customized with various options through `),Es(19,`i`),FT(20,`pt`),Il(),FT(21,`. The styling is overriden with Tailwind CSS and header receives custom attributes along with a click event. The attributes passed to the header are not available in the component API, thanks to PassThrough feature, this is no longer an issue as you are not limited to the component api. Note that, you may avoid the `),Es(22,`i`),FT(23,`!`),Il(),FT(24,` based overrides in Tailwind classes if you setup CSS Layers with PrimeNG. Visit the `),Es(25,`a`,2),FT(26,`Override`),Il(),FT(27,` section at Tailwind integration for examples. `),Il()(),Es(28,`div`,3)(29,`ark-panel`,4)(30,`p`,5),FT(31,` Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. `),Il()()(),wm(32,`app-code`,6)),i&2&&(hC(25),Cm(`routerLink`,`/tailwind`),hC(4),Cm(`pt`,l.pt))},dependencies:[q,ya,ht,He,Ht],encapsulation:2})}return n})();var E=(()=>{class n{static ɵfac=function(i){return new(i||n)};static ɵcmp=zw({type:n,selectors:[[`lifecycle-doc`]],decls:34,vars:0,consts:[[`hideToggleCode`,``,`importCode`,``,`hideStackBlitz`,``]],template:function(i,l){i&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,` Lifecycle hooks of components are exposed as pass through using the `),Es(3,`i`),FT(4,`hooks`),Il(),FT(5,` property so that callback functions can be registered. Available callbacks are `),Es(6,`i`),FT(7,`onBeforeInit`),Il(),FT(8,`, `),Es(9,`i`),FT(10,`onInit`),Il(),FT(11,`, `),Es(12,`i`),FT(13,`onChanges`),Il(),FT(14,`, `),Es(15,`i`),FT(16,`onDoCheck`),Il(),FT(17,`, `),Es(18,`i`),FT(19,`onAfterContentInit`),Il(),FT(20,`, `),Es(21,`i`),FT(22,`onAfterContentChecked`),Il(),FT(23,`, `),Es(24,`i`),FT(25,`onAfterViewInit`),Il(),FT(26,`, `),Es(27,`i`),FT(28,`onAfterViewChecked`),Il(),FT(29,` and `),Es(30,`i`),FT(31,`onDestroy`),Il(),FT(32,`. Refer to the Angular documentation for detailed information about lifecycle hooks. `),Il()(),wm(33,`app-code`,0))},dependencies:[q,ya],encapsulation:2})}return n})();var M=()=>({root:`!bg-violet-500 dark:!bg-violet-400 !text-white dark:!text-black`});var I=n=>({root:`!px-4 !py-3`,icon:`!text-xl !text-violet-500 dark:!text-violet-400`,label:`!text-lg !text-violet-500 dark:!text-violet-400`,pcBadge:n});var k=(()=>{class n{static ɵfac=function(i){return new(i||n)};static ɵcmp=zw({type:n,selectors:[[`pcprefix-doc`]],decls:15,vars:4,consts:[[1,`card`,`flex`,`justify-center`],[`type`,`button`,`label`,`Messages`,`icon`,`pi pi-inbox`,`badge`,`2`,`variant`,`outlined`,`severity`,`secondary`,3,`pt`]],template:function(i,l){i&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,` A UI component may also use other UI components, in this case section names are prefixed with `),Es(3,`i`),FT(4,`pc`),Il(),FT(5,` (Prime Component) to denote the PrimeNG component begin used. This distinguishes components from standard DOM elements and indicating the necessity for a nested structure. For example, the `),Es(6,`i`),FT(7,`badge`),Il(),FT(8,` section is identified as `),Es(9,`i`),FT(10,`pcBadge`),Il(),FT(11,` because the button component incorporates the badge component internally. `),Il()(),Es(12,`div`,0),wm(13,`ark-button`,1),Il(),wm(14,`app-code`)),i&2&&(hC(13),Cm(`pt`,WT(2,I,zT(1,M))))},dependencies:[q,ya,ht,z9,st],encapsulation:2})}return n})();var w=(()=>{class n{codeGlobal={typescript:`import { ApplicationConfig } from '@angular/core';
import { provideArkNG } from 'ark-ng/config';

export const appConfig: ApplicationConfig = {
    providers: [
        provideArkNG({
            pt: {
                panel: {
                    header: {
                        'data-custom': 'acme-panel',
                        class: 'bg-primary text-primary-contrast'
                    },
                    content: 'font-medium'
                }
            }
        })
    ]
};`};codeComponent={typescript:`import { Component } from '@angular/core';
import { Panel, PanelModule, PanelPassThrough } from 'ark-ng/panel';

@Component({
    selector: 'ptoptions-doc',
    template: \`
        <ark-panel [pt]="pt">
            Content
        </ark-panel>
    \`,
    standalone: true,
    imports: [PanelModule]
})
export class PanelPtDemo {
    pt: PanelPassThrough<Panel> = {
        header: {
            class: 'border border-primary'
        }
    };
}

// Output:
// panel.header.data-custom => 'acme-panel'
// panel.header.class => 'border border-primary'
// panel.content.class => 'font-medium'`};codeComponentTrueTrue={typescript:`import { Component } from '@angular/core';
import { Panel, PanelModule, PanelPassThrough } from 'ark-ng/panel';

@Component({
    selector: 'ptoptions-doc',
    template: \`
        <ark-panel [pt]="pt" [ptOptions]="{mergeSections: true, mergeProps: true}">
            Content
        </ark-panel>
    \`,
    standalone: true,
    imports: [PanelModule]
})
export class PanelPtDemo {
    pt: PanelPassThrough<Panel> = {
        header: {
            class: 'bg-primary text-primary-contrast'
        }
    };
}

// Output:
// panel.header.data-custom => 'acme-panel'
// panel.header.class => 'bg-primary text-primary-contrast border border-primary'
// panel.content.class => 'font-medium'`};codeComponentFalseTrue={typescript:`import { Component } from '@angular/core';
import { Panel, PanelModule, PanelPassThrough } from 'ark-ng/panel';

@Component({
    selector: 'ptoptions-doc',
    template: \`
        <ark-panel [pt]="pt" [ptOptions]="{mergeSections: false, mergeProps: true}">
            Content
        </ark-panel>
    \`,
    standalone: true,
    imports: [PanelModule]
})
export class PanelPtDemo {
    pt: PanelPassThrough<Panel> = {
        header: {
            class: 'bg-primary text-primary-contrast'
        }
    };
}

// Output:
// panel.header.class => 'bg-primary text-primary-contrast border border-primary'`};codeComponentFalseFalse={typescript:`import { Component } from '@angular/core';
import { Panel, PanelModule, PanelPassThrough } from 'ark-ng/panel';

@Component({
    selector: 'ptoptions-doc',
    template: \`
        <ark-panel [pt]="pt" [ptOptions]="{mergeSections: false, mergeProps: false}">
            Content
        </ark-panel>
    \`,
    standalone: true,
    imports: [PanelModule]
})
export class PanelPtDemo {
    pt: PanelPassThrough<Panel> = {
        header: {
            class: 'bg-primary text-primary-contrast'
        }
    };
}

// Output:
// panel.header.class => 'border border-primary'`};static ɵfac=function(i){return new(i||n)};static ɵcmp=zw({type:n,selectors:[[`ptoptions-doc`]],decls:41,vars:5,consts:[[1,`mt-4`],[`hideToggleCode`,``,`importCode`,``,`hideStackBlitz`,``,3,`code`]],template:function(i,l){i&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`The `),Es(3,`i`),FT(4,`⁠ptOptions`),Il(),FT(5,` property determines how a component's local PassThrough configuration merges with the global PT configuration, as demonstrated in the following examples using both global and component-level settings.`),Il(),Es(6,`p`,0),FT(7,` The `),Es(8,`i`),FT(9,`mergeSections`),Il(),FT(10,` defines whether the sections from the main configuration gets added and the `),Es(11,`i`),FT(12,`mergeProps`),Il(),FT(13,` controls whether to override or merge the defined props. Defaults are `),Es(14,`i`),FT(15,`true`),Il(),FT(16,` for `),Es(17,`i`),FT(18,`mergeSections`),Il(),FT(19,` and `),Es(20,`i`),FT(21,`false`),Il(),FT(22,` for `),Es(23,`i`),FT(24,`mergeProps`),Il(),FT(25,`. `),Il(),Es(26,`h3`),FT(27,`Global Configuration`),Il(),wm(28,`app-code`,1),Es(29,`h3`),FT(30,`mergeSections: true, mergeProps: false (default)`),Il(),wm(31,`app-code`,1),Es(32,`h3`),FT(33,`mergeSections: true, mergeProps: true`),Il(),wm(34,`app-code`,1),Es(35,`h3`),FT(36,`mergeSections: false, mergeProps: true`),Il(),wm(37,`app-code`,1),Es(38,`h3`),FT(39,`mergeSections: false, mergeProps: false`),Il(),wm(40,`app-code`,1),Il()),i&2&&(hC(28),Cm(`code`,l.codeGlobal),hC(3),Cm(`code`,l.codeComponent),hC(3),Cm(`code`,l.codeComponentTrueTrue),hC(3),Cm(`code`,l.codeComponentFalseTrue),hC(3),Cm(`code`,l.codeComponentFalseFalse))},dependencies:[q,ya],encapsulation:2})}return n})();var ce=[{path:``,component:(()=>{class n{docs=[{id:`introduction`,label:`Introduction`,component:D},{id:`pc-prefix`,label:`PC Prefix`,component:k},{id:`instance`,label:`Instance`,component:T},{id:`life-cycle`,label:`Lifecycle`,component:E},{id:`global`,label:`Global`,component:S},{id:`ptoptions`,label:`PT Options`,component:w}];static ɵfac=function(i){return new(i||n)};static ɵcmp=zw({type:n,selectors:[[`passthrough`]],decls:1,vars:1,consts:[[`docTitle`,`PrimeNG - Pass Through`,`header`,`Pass Through`,`description`,`The Pass Through attributes is an API to customize the internal DOM Structure of the components.`,`docType`,`page`,3,`docs`]],template:function(i,l){i&1&&wm(0,`app-doc`,0),i&2&&Cm(`docs`,l.docs)},dependencies:[ta],encapsulation:2})}return n})()}];export{ce as default};