import{s as ta}from"./chunk-jiR0FXnT.js";import{t as va}from"./chunk-Df45BnuQ.js";import{Ci as Es,Ho as zw,Pi as Il,Qa as hC,Ti as FT,_ as Ht,jo as wm,mi as Cm,ni as AS,or as st,pr as z9,x as ys}from"./main-F4VLWWUR.js";import{i as q}from"./chunk-DhFVnSif.js";var k=(()=>{class t{code={command:`# Using npm
npm install ark-ng primeicons

# Using yarn
yarn add ark-ng primeicons

# Using pnpm
pnpm add ark-ng primeicons`};static ɵfac=function(i){return new(i||t)};static ɵcmp=zw({type:t,selectors:[[`download-doc`]],decls:7,vars:2,consts:[[`href`,`https://www.npmjs.com/package/ark-ng`],[3,`code`,`hideToggleCode`]],template:function(i,d){i&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`ArkNG is available for download on the `),Es(3,`a`,0),FT(4,`npm registry`),Il(),FT(5,`. Its default visual style is built in, so no separate themes package is needed.`),Il()(),wm(6,`app-code`,1)),i&2&&(hC(6),Cm(`code`,d.code)(`hideToggleCode`,!0))},dependencies:[q,va],encapsulation:2})}return t})();var S=(()=>{class t{tailwindCode={typescript:`// tailwind.config.js
import arkTailwindPlugin from 'ark-ng/tailwind';

export default {
    darkMode: ['selector', '.ark-dark'],
    content: ['./src/**/*.{html,ts}'],
    plugins: [arkTailwindPlugin]
};`};migrateCode={command:`# Preview changes without modifying files
npx ark-ng-migrate ./src --dry-run

# Apply migration across your source directory
npx ark-ng-migrate ./src`};static ɵfac=function(i){return new(i||t)};static ɵcmp=zw({type:t,selectors:[[`examples-doc`]],decls:23,vars:4,consts:[[1,`block`,`mb-6`,3,`code`,`hideToggleCode`],[3,`code`,`hideToggleCode`]],template:function(i,d){i&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`ArkNG ships with a built-in Tailwind CSS plugin at `),Es(3,`code`),FT(4,`ark-ng/tailwind`),Il(),FT(5,` wired directly to `),Es(6,`code`),FT(7,`var(--ark-*)`),Il(),FT(8,` design tokens, so no external Tailwind integration package is required.`),Il()(),wm(9,`app-code`,0),Es(10,`app-docsectiontext`)(11,`p`),FT(12,` Migrating an existing PrimeNG 21 application? Use the built-in `),Es(13,`code`),FT(14,`ark-ng-migrate`),Il(),FT(15,` CLI to rewrite imports, `),Es(16,`code`),FT(17,`<p-*>`),Il(),FT(18,` selectors, directives, CSS variables, and Tailwind config automatically without touching Tailwind padding utilities like `),Es(19,`code`),FT(20,`p-4`),Il(),FT(21,`. `),Il()(),wm(22,`app-code`,1)),i&2&&(hC(9),Cm(`code`,d.tailwindCode)(`hideToggleCode`,!0),hC(13),Cm(`code`,d.migrateCode)(`hideToggleCode`,!0))},dependencies:[q,va],encapsulation:2})}return t})();var C=(()=>{class t{static ɵfac=function(i){return new(i||t)};static ɵcmp=zw({type:t,selectors:[[`nextsteps-doc`]],decls:19,vars:4,consts:[[1,`leading-relaxed`],[1,`doc-link`,3,`routerLink`],[`href`,`https://github.com/EmanuelCChagas/ark-ng`,`target`,`_blank`,`rel`,`noopener noreferrer`,1,`doc-link`]],template:function(i,d){i&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`Once ArkNG is up and running in your Angular 22 application, explore the following guides to customize theming, Tailwind integration, and AI tooling:`),Il(),Es(3,`ul`,0)(4,`li`)(5,`a`,1),FT(6,`Global configuration`),Il()(),Es(7,`li`)(8,`a`,1),FT(9,`Design tokens & styled mode`),Il()(),Es(10,`li`)(11,`a`,1),FT(12,`Built-in Tailwind CSS plugin`),Il()(),Es(13,`li`)(14,`a`,1),FT(15,`ArkNG MCP server for AI assistants`),Il()(),Es(16,`li`)(17,`a`,2),FT(18,`Source code & issues on GitHub`),Il()()()()),i&2&&(hC(5),Cm(`routerLink`,`/configuration`),hC(3),Cm(`routerLink`,`/theming/styled`),hC(3),Cm(`routerLink`,`/tailwind`),hC(3),Cm(`routerLink`,`/mcp`))},dependencies:[q,ys,Ht],encapsulation:2})}return t})();var D=(()=>{class t{code={typescript:`import { ApplicationConfig } from '@angular/core';
import { provideArkNG } from 'ark-ng/config';

export const appConfig: ApplicationConfig = {
    providers: [
        provideArkNG({
            theme: 'default'
        })
    ]
};`};static ɵfac=function(i){return new(i||t)};static ɵcmp=zw({type:t,selectors:[[`provider-doc`]],decls:19,vars:2,consts:[[3,`code`,`hideToggleCode`]],template:function(i,d){i&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,` Add `),Es(3,`i`),FT(4,`provideArkNG`),Il(),FT(5,` to the list of providers in your `),Es(6,`i`),FT(7,`app.config.ts`),Il(),FT(8,`. Every ArkNG project must either register a dedicated `),Es(9,`i`),FT(10,`src/theme.ts`),Il(),FT(11,` file, pass a custom theme created with `),Es(12,`i`),FT(13,`defineArkTheme(...)`),Il(),FT(14,`, or explicitly pass `),Es(15,`i`),FT(16,`theme: 'default'`),Il(),FT(17,` — omitting both fails compilation. `),Il(),wm(18,`app-code`,0),Il()),i&2&&(hC(18),Cm(`code`,d.code)(`hideToggleCode`,!0))},dependencies:[q,va],encapsulation:2})}return t})();var w=(()=>{class t{code1={typescript:`import { Component } from '@angular/core';
import { ButtonModule } from 'ark-ng/button';

@Component({
    selector: 'button-demo',
    standalone: true,
    imports: [ButtonModule],
    template: \`<ark-button label="Save" />\`
})
export class ButtonDemo {}`};code2={html:`<ark-button label="Save" />`};static ɵfac=function(i){return new(i||t)};static ɵcmp=zw({type:t,selectors:[[`verify-doc`]],decls:7,vars:8,consts:[[1,`card`,`flex`,`justify-center`],[`label`,`Save`,`icon`,`pi pi-check`],[1,`block`,`mb-4`,3,`code`,`hideStackBlitz`,`hideCodeSandbox`,`hideToggleCode`],[3,`code`,`hideStackBlitz`,`hideCodeSandbox`,`hideToggleCode`]],template:function(i,d){i&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,` Verify your setup by adding a component such as Button. Each component can be imported and registered individually so that you only include what you use for bundle optimization. Import path is available in the documentation of the corresponding component. `),Il()(),Es(3,`div`,0),wm(4,`ark-button`,1),Il(),wm(5,`app-code`,2)(6,`app-code`,3)),i&2&&(hC(5),Cm(`code`,d.code1)(`hideStackBlitz`,!0)(`hideCodeSandbox`,!0)(`hideToggleCode`,!0),hC(),Cm(`code`,d.code2)(`hideStackBlitz`,!0)(`hideCodeSandbox`,!0)(`hideToggleCode`,!0))},dependencies:[q,va,z9,st],encapsulation:2})}return t})();var $=[{path:``,component:(()=>{class t{docs=[{id:`download`,label:`Download`,component:k},{id:`provider`,label:`Provider`,component:D},{id:`verify`,label:`Verify`,component:w},{id:`tailwind-migration`,label:`Tailwind & Migration CLI`,component:S},{id:`nextsteps`,label:`Next Steps`,component:C}];static ɵfac=function(i){return new(i||t)};static ɵcmp=zw({type:t,selectors:[[`ng-component`]],decls:1,vars:1,consts:[[`docTitle`,`Getting Started - ArkNG`,`header`,`Installation`,`description`,`Setting up ArkNG in an Angular 22 project.`,`docType`,`page`,3,`docs`]],template:function(i,d){i&1&&wm(0,`app-doc`,0),i&2&&Cm(`docs`,d.docs)},dependencies:[AS,ta],encapsulation:2})}return t})()}];export{$ as default};