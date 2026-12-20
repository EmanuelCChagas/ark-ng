import{s as ta}from"./chunk-DmzuOfK-.js";import{t as va}from"./chunk-DI4RYcpO.js";import{Ba as bm,Fo as wm,Jo as zw,Lo as xS,Qa as hC,Si as FT,_ as Ht,ar as st,bi as Es,fi as Cl,nr as q9,x as ys}from"./main-YKVHQFDT.js";import{i as q}from"./chunk-CMVKuj3C.js";var k=(()=>{class t{code={command:`# Using npm
npm install ark-ng primeicons

# Using yarn
yarn add ark-ng primeicons

# Using pnpm
pnpm add ark-ng primeicons`};static ɵfac=function(i){return new(i||t)};static ɵcmp=zw({type:t,selectors:[[`download-doc`]],decls:7,vars:2,consts:[[`href`,`https://www.npmjs.com/package/ark-ng`],[3,`code`,`hideToggleCode`]],template:function(i,d){i&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`ArkNG is available for download on the `),Es(3,`a`,0),FT(4,`npm registry`),Cl(),FT(5,`. Its default visual style is built in, so no separate themes package is needed.`),Cl()(),bm(6,`app-code`,1)),i&2&&(hC(6),wm(`code`,d.code)(`hideToggleCode`,!0))},dependencies:[q,va],encapsulation:2})}return t})();var S=(()=>{class t{tailwindCode={typescript:`// tailwind.config.js
import arkTailwindPlugin from 'ark-ng/tailwind';

export default {
    darkMode: ['selector', '.ark-dark'],
    content: ['./src/**/*.{html,ts}'],
    plugins: [arkTailwindPlugin]
};`};migrateCode={command:`# Preview changes without modifying files
npx ark-ng-migrate ./src --dry-run

# Apply migration across your source directory
npx ark-ng-migrate ./src`};static ɵfac=function(i){return new(i||t)};static ɵcmp=zw({type:t,selectors:[[`examples-doc`]],decls:23,vars:4,consts:[[1,`block`,`mb-6`,3,`code`,`hideToggleCode`],[3,`code`,`hideToggleCode`]],template:function(i,d){i&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`ArkNG ships with a built-in Tailwind CSS plugin at `),Es(3,`code`),FT(4,`ark-ng/tailwind`),Cl(),FT(5,` wired directly to `),Es(6,`code`),FT(7,`var(--ark-*)`),Cl(),FT(8,` design tokens, so no external Tailwind integration package is required.`),Cl()(),bm(9,`app-code`,0),Es(10,`app-docsectiontext`)(11,`p`),FT(12,` Migrating an existing PrimeNG 21 application? Use the built-in `),Es(13,`code`),FT(14,`ark-ng-migrate`),Cl(),FT(15,` CLI to rewrite imports, `),Es(16,`code`),FT(17,`<p-*>`),Cl(),FT(18,` selectors, directives, CSS variables, and Tailwind config automatically without touching Tailwind padding utilities like `),Es(19,`code`),FT(20,`p-4`),Cl(),FT(21,`. `),Cl()(),bm(22,`app-code`,1)),i&2&&(hC(9),wm(`code`,d.tailwindCode)(`hideToggleCode`,!0),hC(13),wm(`code`,d.migrateCode)(`hideToggleCode`,!0))},dependencies:[q,va],encapsulation:2})}return t})();var C=(()=>{class t{static ɵfac=function(i){return new(i||t)};static ɵcmp=zw({type:t,selectors:[[`nextsteps-doc`]],decls:19,vars:4,consts:[[1,`leading-relaxed`],[1,`doc-link`,3,`routerLink`],[`href`,`https://github.com/EmanuelCChagas/ark-ng`,`target`,`_blank`,`rel`,`noopener noreferrer`,1,`doc-link`]],template:function(i,d){i&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`Once ArkNG is up and running in your Angular 22 application, explore the following guides to customize theming, Tailwind integration, and AI tooling:`),Cl(),Es(3,`ul`,0)(4,`li`)(5,`a`,1),FT(6,`Global configuration`),Cl()(),Es(7,`li`)(8,`a`,1),FT(9,`Design tokens & styled mode`),Cl()(),Es(10,`li`)(11,`a`,1),FT(12,`Built-in Tailwind CSS plugin`),Cl()(),Es(13,`li`)(14,`a`,1),FT(15,`ArkNG MCP server for AI assistants`),Cl()(),Es(16,`li`)(17,`a`,2),FT(18,`Source code & issues on GitHub`),Cl()()()()),i&2&&(hC(5),wm(`routerLink`,`/configuration`),hC(3),wm(`routerLink`,`/theming/styled`),hC(3),wm(`routerLink`,`/tailwind`),hC(3),wm(`routerLink`,`/mcp`))},dependencies:[q,ys,Ht],encapsulation:2})}return t})();var D=(()=>{class t{code={typescript:`import { ApplicationConfig } from '@angular/core';
import { provideArkNG } from 'ark-ng/config';

export const appConfig: ApplicationConfig = {
    providers: [
        provideArkNG({
            theme: 'default'
        })
    ]
};`};static ɵfac=function(i){return new(i||t)};static ɵcmp=zw({type:t,selectors:[[`provider-doc`]],decls:19,vars:2,consts:[[3,`code`,`hideToggleCode`]],template:function(i,d){i&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,` Add `),Es(3,`i`),FT(4,`provideArkNG`),Cl(),FT(5,` to the list of providers in your `),Es(6,`i`),FT(7,`app.config.ts`),Cl(),FT(8,`. Every ArkNG project must either register a dedicated `),Es(9,`i`),FT(10,`src/theme.ts`),Cl(),FT(11,` file, pass a custom theme created with `),Es(12,`i`),FT(13,`defineArkTheme(...)`),Cl(),FT(14,`, or explicitly pass `),Es(15,`i`),FT(16,`theme: 'default'`),Cl(),FT(17,` — omitting both fails compilation. `),Cl(),bm(18,`app-code`,0),Cl()),i&2&&(hC(18),wm(`code`,d.code)(`hideToggleCode`,!0))},dependencies:[q,va],encapsulation:2})}return t})();var w=(()=>{class t{code1={typescript:`import { Component } from '@angular/core';
import { ButtonModule } from 'ark-ng/button';

@Component({
    selector: 'button-demo',
    standalone: true,
    imports: [ButtonModule],
    template: \`<ark-button label="Save" />\`
})
export class ButtonDemo {}`};code2={html:`<ark-button label="Save" />`};static ɵfac=function(i){return new(i||t)};static ɵcmp=zw({type:t,selectors:[[`verify-doc`]],decls:7,vars:8,consts:[[1,`card`,`flex`,`justify-center`],[`label`,`Save`,`icon`,`pi pi-check`],[1,`block`,`mb-4`,3,`code`,`hideStackBlitz`,`hideCodeSandbox`,`hideToggleCode`],[3,`code`,`hideStackBlitz`,`hideCodeSandbox`,`hideToggleCode`]],template:function(i,d){i&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,` Verify your setup by adding a component such as Button. Each component can be imported and registered individually so that you only include what you use for bundle optimization. Import path is available in the documentation of the corresponding component. `),Cl()(),Es(3,`div`,0),bm(4,`ark-button`,1),Cl(),bm(5,`app-code`,2)(6,`app-code`,3)),i&2&&(hC(5),wm(`code`,d.code1)(`hideStackBlitz`,!0)(`hideCodeSandbox`,!0)(`hideToggleCode`,!0),hC(),wm(`code`,d.code2)(`hideStackBlitz`,!0)(`hideCodeSandbox`,!0)(`hideToggleCode`,!0))},dependencies:[q,va,q9,st],encapsulation:2})}return t})();var $=[{path:``,component:(()=>{class t{docs=[{id:`download`,label:`Download`,component:k},{id:`provider`,label:`Provider`,component:D},{id:`verify`,label:`Verify`,component:w},{id:`tailwind-migration`,label:`Tailwind & Migration CLI`,component:S},{id:`nextsteps`,label:`Next Steps`,component:C}];static ɵfac=function(i){return new(i||t)};static ɵcmp=zw({type:t,selectors:[[`ng-component`]],decls:1,vars:1,consts:[[`docTitle`,`Getting Started - ArkNG`,`header`,`Installation`,`description`,`Setting up ArkNG in an Angular 22 project.`,`docType`,`page`,3,`docs`]],template:function(i,d){i&1&&bm(0,`app-doc`,0),i&2&&wm(`docs`,d.docs)},dependencies:[xS,ta],encapsulation:2})}return t})()}];export{$ as default};