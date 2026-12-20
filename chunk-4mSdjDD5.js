import{Ba as bm,C as Z$1,Ea as Ym,Fi as JC,Fo as wm,Ii as Jm,Jo as zw,Ko as zT,Lo as xS,Oa as Zb,Qa as hC,Ri as KC,S as He,Sa as Xm,Si as FT,Ta as Yb,_ as Ht,ar as st,bi as Es,ct as Bn,dn as en,fi as Cl,fo as nT,ha as VT,ia as Sl,jo as wT,lt as ht,nr as q9,rn as Mn,tn as Fn,vo as qb,x as ys}from"./main-YKVHQFDT.js";import{s as ta}from"./chunk-DmzuOfK-.js";import{t as va}from"./chunk-DI4RYcpO.js";import{i as q$1}from"./chunk-CMVKuj3C.js";var j=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`reversedkeys-doc`]],decls:36,vars:0,template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,` Following keys are reserved in the preset scheme and cannot be used as a token name; `),Es(3,`i`),FT(4,`primitive`),Cl(),FT(5,`, `),Es(6,`i`),FT(7,`semantic`),Cl(),FT(8,`, `),Es(9,`i`),FT(10,`components`),Cl(),FT(11,`, `),Es(12,`i`),FT(13,`directives`),Cl(),FT(14,`, `),Es(15,`i`),FT(16,`colorscheme`),Cl(),FT(17,`, `),Es(18,`i`),FT(19,`light`),Cl(),FT(20,`, `),Es(21,`i`),FT(22,`dark`),Cl(),FT(23,`, `),Es(24,`i`),FT(25,`common`),Cl(),FT(26,`, `),Es(27,`i`),FT(28,`root`),Cl(),FT(29,`, `),Es(30,`i`),FT(31,`states`),Cl(),FT(32,` and `),Es(33,`i`),FT(34,`extend`),Cl(),FT(35,`. `),Cl()())},dependencies:[q$1],encapsulation:2})}return i})();var $=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`architecture-doc`]],decls:69,vars:0,consts:[[1,`mb-0`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,` ArkNG intentionally ships with `),Es(3,`strong`),FT(4,`one cohesive, fixed visual design system`),Cl(),FT(5,` instead of switchable multi-theme packs. Locking the structural stylesheet eliminates CSS specificity drift and layout regressions across upgrades, while keeping every visual detail customizable through `),Es(6,`code`),FT(7,`--ark-*`),Cl(),FT(8,` CSS custom properties and design tokens configured in `),Es(9,`code`),FT(10,`app.config.ts`),Cl(),FT(11,`. `),Cl(),Es(12,`p`),FT(13,`The token system is organized in 3 clear tiers: `),Es(14,`i`),FT(15,`primitive`),Cl(),FT(16,`, `),Es(17,`i`),FT(18,`semantic`),Cl(),FT(19,`, and `),Es(20,`i`),FT(21,`component`),Cl(),FT(22,`.`),Cl(),Es(23,`h3`),FT(24,`Primitive Tokens`),Cl(),Es(25,`p`),FT(26,`Primitive tokens define raw color scales and base values without UI context (for example `),Es(27,`i`),FT(28,`blue.50`),Cl(),FT(29,` to `),Es(30,`i`),FT(31,`blue.950`),Cl(),FT(32,`). They act as building blocks referenced by semantic tokens.`),Cl(),Es(33,`h3`),FT(34,`Semantic Tokens`),Cl(),Es(35,`p`),FT(36,`Semantic tokens carry UI intent such as `),Es(37,`i`),FT(38,`primary.color`),Cl(),FT(39,`, focus rings, form field states, and surfaces. The `),Es(40,`i`),FT(41,`colorScheme`),Cl(),FT(42,` section lets you define light and dark token mappings cleanly in one place.`),Cl(),Es(43,`h3`),FT(44,`Component Tokens`),Cl(),Es(45,`p`),FT(46,`Component tokens scope overrides to a single component—such as `),Es(47,`i`),FT(48,`inputtext.background`),Cl(),FT(49,` or `),Es(50,`i`),FT(51,`button.root.borderRadius`),Cl(),FT(52,`—automatically inheriting semantic defaults when omitted.`),Cl(),Es(53,`h3`),FT(54,`Best Practices`),Cl(),Es(55,`p`,0),FT(56,` Adjust `),Es(57,`i`),FT(58,`primitive`),Cl(),FT(59,` and `),Es(60,`i`),FT(61,`semantic`),Cl(),FT(62,` tokens in `),Es(63,`code`),FT(64,`provideArkNG()`),Cl(),FT(65,` for brand colors, surfaces, and dark mode, and reserve `),Es(66,`i`),FT(67,`component`),Cl(),FT(68,` tokens for targeted per-component tweaks. Prefer design tokens over ad-hoc CSS overrides so component layouts remain stable across releases. `),Cl()())},dependencies:[q$1],encapsulation:2})}return i})();function Se(i,E){if(i&1&&(Es(0,`div`,6),bm(1,`div`,7),Es(2,`span`,8),FT(3),Cl()()),i&2){let d=E.$implicit,n=nT().$implicit;hC(),wT(`background-color: var(--p-`+n+`-`+d+`)`),hC(2),Ym(d)}}function ve(i,E){if(i&1&&(Es(0,`li`,3)(1,`span`,4),FT(2),Cl(),Es(3,`div`,5),Zb(4,Se,4,3,`div`,6,qb),Cl()()),i&2){let d=E.$implicit,n=nT();hC(2),Ym(d),hC(2),Yb(n.shades)}}var O=(()=>{class i{shades=[50,100,200,300,400,500,600,700,800,900,950];colors=[`emerald`,`green`,`lime`,`red`,`orange`,`amber`,`yellow`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`];code={typescript:`// With CSS
var(--ark-blue-500)

// With JS
$dt('blue.500').value`};static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`colors-doc`]],decls:14,vars:2,consts:[[3,`code`,`hideToggleCode`],[1,`card`,`mt-4`],[1,`p-0`,`m-0`,`list-none`,`flex`,`sm:flex-col`,`gap-4`,`flex-wrap`,`sm:flex-nowrap`],[1,`flex-auto`,2,`min-width`,`6rem`],[1,`font-medium`,`capitalize`,`block`,`mb-2`,`text-center`,`sm:text-left`],[1,`flex`,`gap-4`,`flex-auto`,`flex-col`,`sm:flex-row`],[1,`flex`,`flex-col`,`items-center`,`gap-1`,`flex-1`],[1,`rounded`,`h-8`,`w-full`],[1,`text-sm`,`text-surface-500`,`dark:text-surface-400`,`font-medium`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`Color palette of a preset is defined by the `),Es(3,`i`),FT(4,`primitive`),Cl(),FT(5,` design token group. You can access colors using CSS variables or the `),Es(6,`i`),FT(7,`$dt`),Cl(),FT(8,` utility.`),Cl(),bm(9,`app-code`,0),Es(10,`div`,1)(11,`ul`,2),Zb(12,ve,6,1,`li`,3,qb),Cl()()()),n&2&&(hC(9),wm(`code`,r.code)(`hideToggleCode`,!0),hC(3),Yb(r.colors))},dependencies:[xS,va,q$1],encapsulation:2})}return i})();var q=(()=>{class i{code1={typescript:`import { bootstrapApplication } from '@angular/platform-browser';
import { ArkTheme, definePreset, provideArkNG } from 'ark-ng/config';
import { AppComponent } from './app/app.component';

const MyPreset = definePreset(ArkTheme, {
    semantic: {
        colorScheme: {
            light: {
                //...
            },
            dark: {
                //...
            }
        }
    }
});

bootstrapApplication(AppComponent, {
    providers: [
        provideArkNG({
            theme: {
                preset: MyPreset
            }
        })
    ]
});`};code2={typescript:`/* Fails as Aura defines highlight tokens in colorScheme */
const MyPreset = definePreset(ArkTheme, {
    semantic: {
        highlight: {
            background: '{primary.50}',
            color: '{primary.700}',
        }
    }
});`};code3={typescript:`/* Works because highlight tokens are defined under colorScheme */
const MyPreset = definePreset(ArkTheme, {
    semantic: {
        colorScheme: {
            light: {
                semantic: {
                    highlight: {
                        background: '{primary.50}',
                        color: '{primary.700}',
                    }
                }
            },
            dark: {
                semantic: {
                    highlight: {
                        background: '{primary.200}',
                        color: '{primary.900}',
                    }
                }
            }
        }
    }
});`};static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`colorscheme-doc`]],decls:42,vars:12,consts:[[3,`code`,`hideToggleCode`,`importCode`,`hideStackBlitz`],[1,`font-bold`,`my-4`],[1,`leading-normal`,`list-disc`,`list-inside`,`mb-4`],[`href`,`https://github.com/primefaces/primeuix/tree/main/packages/themes/src/presets`,`target`,`_blank`,`rel`,`noopener noreferrer`],[1,`my-4`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`A token can be defined per color scheme using `),Es(3,`i`),FT(4,`light`),Cl(),FT(5,` and `),Es(6,`i`),FT(7,`dark`),Cl(),FT(8,` properties of the `),Es(9,`i`),FT(10,`colorScheme`),Cl(),FT(11,` property. Each token can have specific values based on the current color scheme.`),Cl(),bm(12,`app-code`,0),Es(13,`div`,1),FT(14,`Common Pitfall`),Cl(),Es(15,`p`),FT(16,` When customizing an existing preset, your token overrides may be ignored if you don't properly account for color scheme variations. If the original preset defines a token using the `),Es(17,`i`),FT(18,`colorScheme`),Cl(),FT(19,` property, but your customization only provides a direct value, your override will be ignored because the `),Es(20,`i`),FT(21,`colorScheme`),Cl(),FT(22,` property takes precedence over direct values and the system will continue using the preset's scheme-specific values. When customizing tokens that are not defined with `),Es(23,`i`),FT(24,`colorScheme`),Cl(),FT(25,` in the original preset, your customizations will be applied successfully regardless of how you structure them; whether direct or under colorScheme. `),Cl(),bm(26,`app-code`,0),Es(27,`div`,1),FT(28,`Best Practices`),Cl(),Es(29,`ul`,2)(30,`li`),FT(31,`Check how tokens are defined in the preset before customizing from the `),Es(32,`a`,3),FT(33,`source`),Cl(),FT(34,`.`),Cl(),Es(35,`li`),FT(36,`Always maintain the same structure (direct value or colorScheme) as the original preset.`),Cl(),Es(37,`li`),FT(38,`Consider both light and dark mode values when overriding scheme-dependent tokens.`),Cl()(),bm(39,`app-code`,0),Es(40,`p`,4),FT(41,`This approach ensures your customizations will be applied correctly regardless of the user's selected color scheme.`),Cl()()),n&2&&(hC(12),wm(`code`,r.code1)(`hideToggleCode`,!0)(`importCode`,!0)(`hideStackBlitz`,!0),hC(14),wm(`code`,r.code2)(`hideToggleCode`,!0)(`importCode`,!0)(`hideStackBlitz`,!0),hC(13),wm(`code`,r.code3)(`hideToggleCode`,!0)(`importCode`,!0)(`hideStackBlitz`,!0))},dependencies:[va,q$1],encapsulation:2})}return i})();var K=(()=>{class i{code={typescript:`const MyPreset = definePreset(ArkTheme, {
    components: {
        card: {
            colorScheme: {
                light: {
                    root: {
                        background: '{surface.0}',
                        color: '{surface.700}'
                    },
                    subtitle: {
                        color: '{surface.500}'
                    }
                },
                dark: {
                    root: {
                        background: '{surface.900}',
                        color: '{surface.0}'
                    },
                    subtitle: {
                        color: '{surface.400}'
                    }
                }
            }
        }
    }
});`};static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`component-doc`]],decls:7,vars:2,consts:[[3,`code`,`hideToggleCode`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,` The design tokens of a specific component is defined at `),Es(3,`i`),FT(4,`components`),Cl(),FT(5,` layer. Overriding components tokens is not the recommended approach if you are building your own style, building your own preset should be preferred instead. This configuration is global and applies to all card components, in case you need to customize a particular component on a page locally, view the Scoped CSS section for an example. `),Cl()(),bm(6,`app-code`,0)),n&2&&(hC(6),wm(`code`,r.code)(`hideToggleCode`,!0))},dependencies:[va,q$1],encapsulation:2})}return i})();var Y=(()=>{class i{code1={typescript:`provideArkNG({
    theme: {
        preset: ArkTheme,
        options: {
            darkModeSelector: '.my-app-dark'
        }
    }
})`};code2={html:`<ark-button label="Toggle Dark Mode" (onClick)="toggleDarkMode()"/>`};code3={typescript:`toggleDarkMode() {
    const element = document.querySelector('html');
    element.classList.toggle('my-app-dark');
}`};code4={html:`<html class="my-app-dark">`};code5={typescript:`provideArkNG({
    theme: {
        preset: ArkTheme,
        options: {
            darkModeSelector: false || 'none'
        }
    }
})`};static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`darkmode-doc`]],decls:48,vars:10,consts:[[3,`code`,`hideToggleCode`],[1,`mt-4`],[`href`,`https://dev.to/abbeyperini/dark-mode-toggle-and-prefers-color-scheme-4f3m`,`target`,`_blank`,`rel`,`noopener noreferrer`],[1,`mb-4`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,` PrimeNG uses the `),Es(3,`i`),FT(4,`system`),Cl(),FT(5,` as the default `),Es(6,`i`),FT(7,`darkModeSelector`),Cl(),FT(8,` in theme configuration. If you have a dark mode switch in your application, set the `),Es(9,`i`),FT(10,`darkModeSelector`),Cl(),FT(11,` to the selector you utilize such as `),Es(12,`i`),FT(13,`.my-app-dark`),Cl(),FT(14,` so that PrimeNG can fit in seamlessly with your color scheme. `),Cl(),bm(15,`app-code`,0),Es(16,`p`,1),FT(17,` Following is a very basic example implementation of a dark mode switch, you may extend it further by involving `),Es(18,`i`),FT(19,`prefers-color-scheme`),Cl(),FT(20,` to retrieve it from the system initially and use `),Es(21,`i`),FT(22,`localStorage`),Cl(),FT(23,` to make it stateful. See this `),Es(24,`a`,2),FT(25,`article`),Cl(),FT(26,` for more information. `),Cl(),Es(27,`div`,3),bm(28,`app-code`,0),Cl(),Es(29,`div`,3),bm(30,`app-code`,0),Cl(),Es(31,`p`),FT(32,`In case you prefer to use dark mode all the time, apply the `),Es(33,`i`),FT(34,`darkModeSelector`),Cl(),FT(35,` initially and never change it.`),Cl(),Es(36,`div`,3),bm(37,`app-code`,0),Cl(),Es(38,`p`),FT(39,`It is also possible to disable dark mode completely using `),Es(40,`i`),FT(41,`false`),Cl(),FT(42,` or `),Es(43,`i`),FT(44,`none`),Cl(),FT(45,` as the value of the selector.`),Cl(),Es(46,`div`,3),bm(47,`app-code`,0),Cl()()),n&2&&(hC(15),wm(`code`,r.code1)(`hideToggleCode`,!0),hC(13),wm(`code`,r.code2)(`hideToggleCode`,!0),hC(2),wm(`code`,r.code3)(`hideToggleCode`,!0),hC(7),wm(`code`,r.code4)(`hideToggleCode`,!0),hC(10),wm(`code`,r.code5)(`hideToggleCode`,!0))},dependencies:[va,q$1],encapsulation:2})}return i})();var J=(()=>{class i{code1={typescript:`import { $dt } from 'ark-ng/config';`};code2={typescript:`const duration = $dt('transition.duration');
/*
    duration: {
        name: '--transition-duration',
        variable: 'var(--ark-transition-duration)',
        value: '0.2s'
    }
*/

const primaryColor = $dt('primary.color');
/*
    primaryColor: {
        name: '--primary-color',
        variable: 'var(--ark-primary-color)',
        value: {
        light: {
            value: '#10b981',
            paths: {
                name: 'semantic.primary.color',
                binding: {
                    name: 'primitive.emerald.500'
                }
            }
        },
        dark: {
            value: '#34d399',
            paths: {
                name: 'semantic.primary.color',
                binding: {
                    name: 'primitive.emerald.400'
                }
            }
        }
    }
}
*/`};static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`dt-doc`]],decls:8,vars:4,consts:[[1,`block`,`mb-4`,3,`code`,`hideToggleCode`],[3,`code`,`hideToggleCode`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`The `),Es(3,`i`),FT(4,`$dt`),Cl(),FT(5,` function returns the information about a token like the full path and value. This would be useful if you need to access tokens programmatically.`),Cl()(),bm(6,`app-code`,0)(7,`app-code`,1)),n&2&&(hC(6),wm(`code`,r.code1)(`hideToggleCode`,!0),hC(),wm(`code`,r.code2)(`hideToggleCode`,!0))},dependencies:[va,q$1],encapsulation:2})}return i})();var Q=(()=>{class i{code={typescript:`const MyPreset = definePreset(ArkTheme, {
    components: {
        // custom button tokens and additional style
        button: {
            extend: {
                accent: {
                    color: '#f59e0b',
                    inverseColor: '#ffffff'
                }
            }
            css: ({ dt }) => \`
.ark-button-accent {
    background: \${dt('button.accent.color')};
    color: \${dt('button.accent.inverse.color')};
    transition-duration: \${dt('my.transition.fast')};
}
\`
        }
    },
    // common tokens and styles
    extend: {
        my: {
            transition: {
                slow: '0.75s'
                normal: '0.5s'
                fast: '0.25s'
            },
            imageDisplay: 'block'
        }
    },
    css: ({ dt }) => \`
        /* Global CSS */
        img {
            display: \${dt('my.image.display')};
        }
    \`
});`};static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`extend-doc`]],decls:15,vars:2,consts:[[3,`code`,`hideToggleCode`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,` The theming system can be extended by adding custom design tokens and additional styles. This feature provides a high degree of customization, allowing you to adjust styles according to your needs, as you are not limited to the default tokens. `),Cl(),Es(3,`p`),FT(4,`The example preset configuration adds a new `),Es(5,`i`),FT(6,`accent`),Cl(),FT(7,` button with custom `),Es(8,`i`),FT(9,`button.accent.color`),Cl(),FT(10,` and `),Es(11,`i`),FT(12,`button.accent.inverse.color`),Cl(),FT(13,` tokens. It is also possible to add tokens globally to share them within the components.`),Cl()(),bm(14,`app-code`,0)),n&2&&(hC(14),wm(`code`,r.code)(`hideToggleCode`,!0))},dependencies:[va,q$1],encapsulation:2})}return i})();var V=(()=>{class i{code={typescript:`const MyPreset = definePreset(ArkTheme, {
    semantic: {
        focusRing: {
            width: '2px',
            style: 'dashed',
            color: '{primary.color}',
            offset: '1px'
        }
    }
});`};static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`focusring-doc`]],decls:4,vars:2,consts:[[3,`code`,`hideToggleCode`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`Focus ring defines the outline width, style, color and offset. Let's use a thicker ring with the primary color for the outline.`),Cl()(),bm(3,`app-code`,0)),n&2&&(hC(3),wm(`code`,r.code)(`hideToggleCode`,!0))},dependencies:[va,q$1],encapsulation:2})}return i})();var X=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`font-doc`]],decls:3,vars:0,template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`There is no design for fonts as UI components inherit their font settings from the application.`),Cl()())},dependencies:[q$1],encapsulation:2})}return i})();var Z=(()=>{class i{code={typescript:`const MyPreset = definePreset(ArkTheme, {
    semantic: {
        colorScheme: {
            light: {
                formField: {
                    hoverBorderColor: '{primary.color}'
                }
            },
            dark: {
                formField: {
                    hoverBorderColor: '{primary.color}'
                }
            }
        }
    }
});`};static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`forms-doc`]],decls:13,vars:2,consts:[[3,`code`,`hideToggleCode`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,` The design tokens of the form input components are derived from the `),Es(3,`i`),FT(4,`form.field`),Cl(),FT(5,` token group. This customization example changes border color to primary on hover. Any component that depends on this semantic token such as `),Es(6,`i`),FT(7,`dropdown.hover.border.color`),Cl(),FT(8,` and `),Es(9,`i`),FT(10,`textarea.hover.border.color`),Cl(),FT(11,` would receive the change. `),Cl()(),bm(12,`app-code`,0)),n&2&&(hC(12),wm(`code`,r.code)(`hideToggleCode`,!0))},dependencies:[va,q$1],encapsulation:2})}return i})();var ee=(()=>{class i{code={typescript:`const Noir = definePreset(ArkTheme, {
    semantic: {
        primary: {
            50: '{zinc.50}',
            100: '{zinc.100}',
            200: '{zinc.200}',
            300: '{zinc.300}',
            400: '{zinc.400}',
            500: '{zinc.500}',
            600: '{zinc.600}',
            700: '{zinc.700}',
            800: '{zinc.800}',
            900: '{zinc.900}',
            950: '{zinc.950}'
        },
        colorScheme: {
            light: {
                primary: {
                    color: '{zinc.950}',
                    inverseColor: '#ffffff',
                    hoverColor: '{zinc.900}',
                    activeColor: '{zinc.800}'
                },
                highlight: {
                    background: '{zinc.950}',
                    focusBackground: '{zinc.700}',
                    color: '#ffffff',
                    focusColor: '#ffffff'
                }
            },
            dark: {
                primary: {
                    color: '{zinc.50}',
                    inverseColor: '{zinc.950}',
                    hoverColor: '{zinc.100}',
                    activeColor: '{zinc.200}'
                },
                highlight: {
                    background: 'rgba(250, 250, 250, .16)',
                    focusBackground: 'rgba(250, 250, 250, .24)',
                    color: 'rgba(255,255,255,.87)',
                    focusColor: 'rgba(255,255,255,.87)'
                }
            }
        }
    }
});`};static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`noir-doc`]],decls:10,vars:2,consts:[[3,`code`,`hideToggleCode`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,` The `),Es(3,`i`),FT(4,`noir`),Cl(),FT(5,` mode is the nickname of a variant that uses surface tones as the primary and requires and additional `),Es(6,`i`),FT(7,`colorScheme`),Cl(),FT(8,` configuration to implement. A sample preset configuration with black and white variants as the primary color; `),Cl()(),bm(9,`app-code`,0)),n&2&&(hC(9),wm(`code`,r.code)(`hideToggleCode`,!0))},dependencies:[va,q$1],encapsulation:2})}return i})();var te=(()=>{class i{code1={typescript:`options: {
    prefix: 'my'
}`};code2={typescript:`options: {
    darkModeSelector: '.my-app-dark'
}`};code3={typescript:`options: {
    cssLayer: {
        name: 'ark-ng',
        order: 'app-styles, primeng, another-css-library'
    }
}`};static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`options-doc`]],decls:45,vars:7,consts:[[3,`code`,`hideToggleCode`],[`href`,`https://developer.mozilla.org/en-US/docs/Web/CSS/@layer`,`target`,`_blank`,`rel`,`noopener noreferrer`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`The `),Es(3,`i`),FT(4,`options`),Cl(),FT(5,` property defines the how the CSS would be generated from the design tokens of the preset.`),Cl(),Es(6,`h4`),FT(7,`prefix`),Cl(),Es(8,`p`),FT(9,`The prefix of the CSS variables, defaults to `),Es(10,`i`),FT(11,`p`),Cl(),FT(12,`. For instance, the `),Es(13,`i`),FT(14,`primary.color`),Cl(),FT(15,` design token would be `),Es(16,`i`),FT(17,`var(--ark-primary-color)`),Cl(),FT(18,`.`),Cl(),bm(19,`app-code`,0),Es(20,`h4`),FT(21,`darkModeSelector`),Cl(),Es(22,`p`),FT(23,` The CSS rule to encapsulate the CSS variables of the dark mode, the default is the `),Es(24,`i`),FT(25,`system`),Cl(),FT(26,` to generate `),Es(27,`i`),FT(28),Cl(),FT(29,`. If you need to make the dark mode toggleable based on the user selection define a class selector such as `),Es(30,`i`),FT(31,`.app-dark`),Cl(),FT(32,` and toggle this class at the document root. See the dark mode toggle section for an example. `),Cl(),bm(33,`app-code`,0),Es(34,`h4`),FT(35,`cssLayer`),Cl(),Es(36,`p`),FT(37,` Defines whether the styles should be defined inside a `),Es(38,`a`,1),FT(39,`CSS layer`),Cl(),FT(40,` by default or not. A CSS layer would be handy to declare a custom cascade layer for easier customization if necessary. The default is `),Es(41,`i`),FT(42,`false`),Cl(),FT(43,`. `),Cl(),bm(44,`app-code`,0),Cl()),n&2&&(hC(19),wm(`code`,r.code1)(`hideToggleCode`,!0),hC(9),Sl(``,`@`,`media (prefers-color-scheme: dark)`),hC(5),wm(`code`,r.code2)(`hideToggleCode`,!0),hC(11),wm(`code`,r.code3)(`hideToggleCode`,!0))},dependencies:[va,q$1],encapsulation:2})}return i})();var oe=(()=>{class i{code1={typescript:`import { palette } from 'ark-ng/config';`};code2={typescript:`// custom color
const values1 = palette('#10b981');

// copy an existing token set
const primaryColor = palette('{blue}');`};static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`palette-doc`]],decls:5,vars:4,consts:[[1,`block`,`mb-4`,3,`code`,`hideToggleCode`],[3,`code`,`hideToggleCode`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`Returns shades and tints of a given color from 50 to 950 as an array.`),Cl()(),bm(3,`app-code`,0)(4,`app-code`,1)),n&2&&(hC(3),wm(`code`,r.code1)(`hideToggleCode`,!0),hC(),wm(`code`,r.code2)(`hideToggleCode`,!0))},dependencies:[va,q$1],encapsulation:2})}return i})();var ie=(()=>{class i{code={typescript:`const MyPreset = definePreset(ArkTheme, {
    semantic: {
        primary: {
            50: '{indigo.50}',
            100: '{indigo.100}',
            200: '{indigo.200}',
            300: '{indigo.300}',
            400: '{indigo.400}',
            500: '{indigo.500}',
            600: '{indigo.600}',
            700: '{indigo.700}',
            800: '{indigo.800}',
            900: '{indigo.900}',
            950: '{indigo.950}'
        }
    }
});`};static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`primary-doc`]],decls:13,vars:2,consts:[[3,`code`,`hideToggleCode`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`The `),Es(3,`i`),FT(4,`primary`),Cl(),FT(5,` defines the main color palette, default value maps to the `),Es(6,`i`),FT(7,`emerald`),Cl(),FT(8,` primitive token. Let's setup to use `),Es(9,`i`),FT(10,`indigo`),Cl(),FT(11,` instead.`),Cl()(),bm(12,`app-code`,0)),n&2&&(hC(12),wm(`code`,r.code)(`hideToggleCode`,!0))},dependencies:[va,q$1],encapsulation:2})}return i})();var ne=(()=>{class i{code={typescript:`/* Order */
@layer reset, primeng;

/* Reset CSS */
@layer reset {
    button,
    input {
        /* CSS to Reset */
    }
}`};static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`reset-doc`]],decls:4,vars:2,consts:[[3,`code`,`hideToggleCode`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,` In case PrimeNG components have visual issues in your application, a Reset CSS may be the culprit. CSS layers would be an efficient solution that involves enabling the PrimeNG layer, wrapping the Reset CSS in another layer and defining the layer order. This way, your Reset CSS does not get in the way of PrimeNG components. `),Cl()(),bm(3,`app-code`,0)),n&2&&(hC(3),wm(`code`,r.code)(`hideToggleCode`,!0))},dependencies:[va,q$1],encapsulation:2})}return i})();var re=(()=>{class i{code={typescript:`html {
    font-size: 14px;
}`};static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`scale-doc`]],decls:16,vars:2,consts:[[3,`code`,`hideToggleCode`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,` PrimeNG UI component use `),Es(3,`i`),FT(4,`rem`),Cl(),FT(5,` units, 1rem equals to the font size of the `),Es(6,`i`),FT(7,`html`),Cl(),FT(8,` element which is `),Es(9,`i`),FT(10,`16px`),Cl(),FT(11,` by default. Use the root font-size to adjust the size of the components globally. This website uses `),Es(12,`i`),FT(13,`14px`),Cl(),FT(14,` as the base so it may differ from your application if your base font size is different. `),Cl()(),bm(15,`app-code`,0)),n&2&&(hC(15),wm(`code`,r.code)(`hideToggleCode`,!0))},dependencies:[va,q$1],encapsulation:2})}return i})();var ae=(()=>{class i{checked1=!0;checked2=!0;amberSwitch={handle:{borderRadius:`4px`},colorScheme:{light:{root:{checkedBackground:`{amber.500}`,checkedHoverBackground:`{amber.600}`,borderRadius:`4px`},handle:{checkedBackground:`{amber.50}`,checkedHoverBackground:`{amber.100}`}},dark:{root:{checkedBackground:`{amber.400}`,checkedHoverBackground:`{amber.300}`,borderRadius:`4px`},handle:{checkedBackground:`{amber.900}`,checkedHoverBackground:`{amber.800}`}}}};code={typescript:`import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ToggleSwitch } from 'ark-ng/toggleswitch';

@Component({
    template: \`
        <ark-toggleswitch [(ngModel)]="checked1"/>
        <ark-toggleswitch [(ngModel)]="checked2" [dt]="amberSwitch"/>
    \`,
    standalone: true,
    imports: [ToggleSwitch, FormsModule]
})
export class AppComponent {

    checked1: boolean = true;

    checked2: boolean = true;

    amberSwitch = {
        handle: {
            borderRadius: '4px'
        },
        colorScheme: {
            light: {
                root: {
                    checkedBackground: '{amber.500}',
                    checkedHoverBackground: '{amber.600}',
                    borderRadius: '4px'
                },
                handle: {
                    checkedBackground: '{amber.50}',
                    checkedHoverBackground: '{amber.100}'
                }
            },
            dark: {
                root: {
                    checkedBackground: '{amber.400}',
                    checkedHoverBackground: '{amber.300}',
                    borderRadius: '4px'
                },
                handle: {
                    checkedBackground: '{amber.900}',
                    checkedHoverBackground: '{amber.800}'
                }
            }
        }
    };
}`};static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`scopedtokens-doc`]],decls:15,vars:5,consts:[[1,`card`,`flex`,`gap-2`,`justify-center`,`items-center`],[3,`ngModelChange`,`ngModel`],[3,`ngModelChange`,`ngModel`,`dt`],[3,`code`,`hideToggleCode`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`Design tokens can be scoped to a certain component using the `),Es(3,`i`),FT(4,`dt`),Cl(),FT(5,` property. In this example, first switch uses the global tokens whereas second one overrides the global with its own tokens.`),Cl(),Es(6,`p`),FT(7,`This approach is recommended over the `),Es(8,`i`),FT(9,`::ng-deep`),Cl(),FT(10,` as it offers a cleaner API while avoiding the hassle of CSS rule overrides.`),Cl()(),Es(11,`div`,0)(12,`ark-toggleswitch`,1),KC(),Jm(`ngModelChange`,function(u){return VT(r.checked1,u)||(r.checked1=u),u}),Cl(),Es(13,`ark-toggleswitch`,2),KC(),Jm(`ngModelChange`,function(u){return VT(r.checked2,u)||(r.checked2=u),u}),Cl()(),bm(14,`app-code`,3)),n&2&&(hC(12),Xm(`ngModel`,r.checked1),JC(),hC(),Xm(`ngModel`,r.checked2),wm(`dt`,r.amberSwitch),JC(),hC(),wm(`code`,r.code)(`hideToggleCode`,!0))},dependencies:[Fn,Mn,en,va,q$1,He,Z$1],encapsulation:2})}return i})();var ce=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`specificity-doc`]],decls:17,vars:0,consts:[[`href`,`https://developer.mozilla.org/en-US/docs/Web/CSS/@layer`,1,`doc-link`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,` The `),Es(3,`i`),FT(4,`@layer`),Cl(),FT(5,` is a standard CSS feature to define cascade layers for a customizable order of precedence. If you need to become more familiar with layers, visit the documentation at `),Es(6,`a`,0),FT(7,`MDN`),Cl(),FT(8,` to begin with. `),Cl(),Es(9,`p`),FT(10,` The `),Es(11,`i`),FT(12,`cssLayer`),Cl(),FT(13,` is disabled by default, when it is enabled at theme configuration, PrimeNG wraps the built-in style classes under the `),Es(14,`i`),FT(15,`primeng`),Cl(),FT(16,` cascade layer to make the library styles easy to override. CSS in your app without a layer has the highest CSS specificity, so you'll be able to override styles regardless of the location or how strong a class is written. `),Cl()())},dependencies:[q$1],encapsulation:2})}return i})();var de=(()=>{class i{code={typescript:`
const MyPreset = definePreset(ArkTheme, {
    semantic: {
        colorScheme: {
            light: {
                surface: {
                    0: '#ffffff',
                    50: '{zinc.50}',
                    100: '{zinc.100}',
                    200: '{zinc.200}',
                    300: '{zinc.300}',
                    400: '{zinc.400}',
                    500: '{zinc.500}',
                    600: '{zinc.600}',
                    700: '{zinc.700}',
                    800: '{zinc.800}',
                    900: '{zinc.900}',
                    950: '{zinc.950}'
                }
            },
            dark: {
                surface: {
                    0: '#ffffff',
                    50: '{slate.50}',
                    100: '{slate.100}',
                    200: '{slate.200}',
                    300: '{slate.300}',
                    400: '{slate.400}',
                    500: '{slate.500}',
                    600: '{slate.600}',
                    700: '{slate.700}',
                    800: '{slate.800}',
                    900: '{slate.900}',
                    950: '{slate.950}'
                }
            }
        }
    }
});`};static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`surface-doc`]],decls:10,vars:2,consts:[[3,`code`,`hideToggleCode`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,` The color scheme palette that varies between light and dark modes is specified with the surface tokens. Example below uses `),Es(3,`i`),FT(4,`zinc`),Cl(),FT(5,` for light mode and `),Es(6,`i`),FT(7,`slategray`),Cl(),FT(8,` for dark mode. With this setting, light mode, would have a grayscale tone and dark mode would include bluish tone. `),Cl()(),bm(9,`app-code`,0)),n&2&&(hC(9),wm(`code`,r.code)(`hideToggleCode`,!0))},dependencies:[va,q$1],encapsulation:2})}return i})();var le=(()=>{class i{code={typescript:`// src/theme.ts
import { palette, registerArkTheme } from 'ark-ng/theme';

export default registerArkTheme({
    semantic: {
        primary: palette('#2563eb')
    },
    options: {
        darkModeSelector: '.ark-dark'
    }
});

// src/app/app.config.ts
import '../theme';
import { ApplicationConfig } from '@angular/core';
import { provideArkNG } from 'ark-ng/config';

export const appConfig: ApplicationConfig = {
    providers: [
        provideArkNG({
            ripple: true
        })
    ]
};`};static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`theme-doc`]],decls:25,vars:2,consts:[[3,`code`,`hideToggleCode`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,` Define brand colors, surfaces, dark mode, and component tokens inside a dedicated `),Es(3,`code`),FT(4,`src/theme.ts`),Cl(),FT(5,` file using `),Es(6,`code`),FT(7,`registerArkTheme`),Cl(),FT(8,` from `),Es(9,`code`),FT(10,`ark-ng/theme`),Cl(),FT(11,`. Import `),Es(12,`code`),FT(13,`src/theme.ts`),Cl(),FT(14,` once so `),Es(15,`code`),FT(16,`provideArkNG()`),Cl(),FT(17,` picks it up automatically, pass a custom theme file via `),Es(18,`code`),FT(19,`defineArkTheme(...)`),Cl(),FT(20,`, or pass `),Es(21,`code`),FT(22,`theme: 'default'`),Cl(),FT(23,` to use ArkNG's built-in style without a theme file. `),Cl()(),bm(24,`app-code`,0)),n&2&&(hC(24),wm(`code`,r.code)(`hideToggleCode`,!0))},dependencies:[va,q$1],encapsulation:2})}return i})();var pe=(()=>{class i{code1={typescript:`import { updatePreset } from 'ark-ng/config';`};code2={typescript:`changePrimaryColor() {
    updatePreset({
        semantic: {
            primary: {
                50: '{indigo.50}',
                100: '{indigo.100}',
                200: '{indigo.200}',
                300: '{indigo.300}',
                400: '{indigo.400}',
                500: '{indigo.500}',
                600: '{indigo.600}',
                700: '{indigo.700}',
                800: '{indigo.800}',
                900: '{indigo.900}',
                950: '{indigo.950}'
            }
        }
    })
}`};static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`updatepreset-doc`]],decls:5,vars:4,consts:[[1,`block`,`mb-4`,3,`code`,`hideToggleCode`],[3,`code`,`hideToggleCode`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`Merges the provided tokens to the current preset, an example would be changing the primary color palette dynamically.`),Cl()(),bm(3,`app-code`,0)(4,`app-code`,1)),n&2&&(hC(3),wm(`code`,r.code1)(`hideToggleCode`,!0),hC(),wm(`code`,r.code2)(`hideToggleCode`,!0))},dependencies:[va,q$1],encapsulation:2})}return i})();var se=(()=>{class i{code1={typescript:`import { updatePrimaryPalette } from 'ark-ng/config';`};code2={typescript:`changePrimaryColor() {
    updatePrimaryPalette({
        50: '{indigo.50}',
        100: '{indigo.100}',
        200: '{indigo.200}',
        300: '{indigo.300}',
        400: '{indigo.400}',
        500: '{indigo.500}',
        600: '{indigo.600}',
        700: '{indigo.700}',
        800: '{indigo.800}',
        900: '{indigo.900}',
        950: '{indigo.950}'
    });
}`};static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`updateprimarypalette-doc`]],decls:8,vars:4,consts:[[1,`block`,`mb-4`,3,`code`,`hideToggleCode`],[3,`code`,`hideToggleCode`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`Updates the primary colors, this is a shorthand to do the same update using `),Es(3,`i`),FT(4,`updatePreset`),Cl(),FT(5,`.`),Cl()(),bm(6,`app-code`,0)(7,`app-code`,1)),n&2&&(hC(6),wm(`code`,r.code1)(`hideToggleCode`,!0),hC(),wm(`code`,r.code2)(`hideToggleCode`,!0))},dependencies:[va,q$1],encapsulation:2})}return i})();var me=(()=>{class i{code1={typescript:`import { updateSurfacePalette } from 'ark-ng/config';`};code2={typescript:`changeSurfaces() {
    //changes surfaces both in light and dark mode
    updateSurfacePalette({
        50: '{zinc.50}',
        // ...
        950: '{zinc.950}'
    });
}`};code3={typescript:`const changeLightSurfaces() {
    //changes surfaces only in light
    updateSurfacePalette({
        light: {
            50: '{zinc.50}',
            // ...
            950: '{zinc.950}'
        }
    });
}`};code4={typescript:`function changeDarkSurfaces() {
    //changes surfaces only in dark mode
    updateSurfacePalette({
        dark: {
            50: '{zinc.50}',
            // ...
            950: '{zinc.950}'
        }
    });
}`};static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`updatesurfacepalette-doc`]],decls:10,vars:8,consts:[[1,`block`,`mb-4`,3,`code`,`hideToggleCode`],[3,`code`,`hideToggleCode`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`Updates the surface colors, this is a shorthand to do the same update using `),Es(3,`i`),FT(4,`updatePreset`),Cl(),FT(5,`.`),Cl()(),bm(6,`app-code`,0)(7,`app-code`,0)(8,`app-code`,0)(9,`app-code`,1)),n&2&&(hC(6),wm(`code`,r.code1)(`hideToggleCode`,!0),hC(),wm(`code`,r.code2)(`hideToggleCode`,!0),hC(),wm(`code`,r.code3)(`hideToggleCode`,!0),hC(),wm(`code`,r.code4)(`hideToggleCode`,!0))},dependencies:[va,q$1],encapsulation:2})}return i})();var fe=(()=>{class i{docs=[{id:`architecture`,label:`Architecture`,component:$},{id:`configuration`,label:`Configuration API`,children:[{id:`theme`,label:`Theme`,component:le},{id:`options`,label:`Options`,component:te}]},{id:`reserved`,label:`Reserved Keys`,component:j},{id:`colors`,label:`Colors`,component:O},{id:`darkmode`,label:`Dark Mode`,component:Y},{id:`customization`,label:`Customization`,children:[{id:`colorscheme`,label:`Color Scheme`,component:q},{id:`primary`,label:`Primary`,component:ie},{id:`surface`,label:`Surface`,component:de},{id:`noir`,label:`Noir`,component:ee},{id:`font`,label:`Font`,component:X},{id:`forms`,label:`Forms`,component:Z},{id:`focusring`,label:`Focus Ring`,component:V},{id:`component`,label:`Component`,component:K},{id:`extend`,label:`Extend`,component:Q}]},{id:`scopedtokens`,label:`Scoped Tokens`,component:ae},{id:`utils`,label:`Utils`,children:[{id:`updatepreset`,label:`updatePreset`,component:pe},{id:`updateprimarypalette`,label:`updatePrimaryPalette`,component:se},{id:`updatesurfacepalette`,label:`updateSurfacePalette`,component:me},{id:`dt`,label:`$dt`,component:J},{id:`Palette`,label:`palette`,component:oe}]},{id:`csslayer`,label:`CSS Layer`,children:[{id:`specificity`,label:`Specificity`,component:ce},{id:`reset`,label:`Reset`,component:ne}]},{id:`scale`,label:`Scale`,component:re}];static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`ng-component`]],decls:1,vars:1,consts:[[`docTitle`,`Design Tokens`,`header`,`Design Tokens`,`description`,`Customize brand palettes, surfaces, dark mode, and component tokens on ArkNG's fixed visual system via app.config.ts.`,`docType`,`page`,3,`docs`]],template:function(n,r){n&1&&bm(0,`app-doc`,0),n&2&&wm(`docs`,r.docs)},dependencies:[ta],encapsulation:2})}return i})();var ue=(()=>{class i{cities;selectedCity;ngOnInit(){this.cities=[{name:`New York`,code:`NY`},{name:`Rome`,code:`RM`},{name:`London`,code:`LDN`},{name:`Istanbul`,code:`IST`},{name:`Paris`,code:`PRS`}]}static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`architecture-doc`]],decls:8,vars:3,consts:[[1,`card`,`flex`,`justify-center`],[`optionLabel`,`name`,`placeholder`,`Unstyled Select`,`appendTo`,`body`,3,`ngModelChange`,`options`,`ngModel`,`unstyled`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,` The term `),Es(3,`i`),FT(4,`unstyled`),Cl(),FT(5,` is used to define an alternative styling approach instead of the default theming with design tokens. In unstyled mode the css variables of the design tokens and the css rule sets that utilize them are not included. Here is an example of an Unstyled Select, the core functionality and accessibility is provided whereas styling is not included. `),Cl()(),Es(6,`div`,0)(7,`ark-select`,1),KC(),Jm(`ngModelChange`,function(u){return VT(r.selectedCity,u)||(r.selectedCity=u),u}),Cl()()),n&2&&(hC(7),wm(`options`,r.cities),Xm(`ngModel`,r.selectedCity),wm(`unstyled`,!0),JC())},dependencies:[q$1,Bn,ht,Fn,Mn,en],encapsulation:2})}return i})();var Ce=()=>({root:`bg-teal-500 hover:bg-teal-700 active:bg-teal-900 cursor-pointer py-2 px-4 rounded-full border-0 flex gap-2`,label:`text-white font-bold text-lg`,icon:`text-white !text-xl`});var he=(()=>{class i{code={html:`<ark-button
    label="Search"
    icon="pi pi-search"
    [unstyled]="true"
    [pt]="{ 
        root: 'bg-teal-500 hover:bg-teal-700 active:bg-teal-900 cursor-pointer py-2 px-4 rounded-full border-0 flex gap-2', 
        label: 'text-white font-bold text-lg', 
        icon: 'text-white !text-xl' 
    }"
/>`};static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`example-doc`]],decls:29,vars:4,consts:[[`routerLink`,`/passthrough`,1,`text-primary`,`font-medium`,`hover:underline`],[1,`card`,`flex`,`justify-center`],[`label`,`Search`,`icon`,`pi pi-search`,3,`unstyled`,`pt`],[`hideToggleCode`,``,`hideStackBlitz`,``,3,`code`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,` Unstyled components require styling using your preferred approach. We recommend using Tailwind CSS with PassThrough attributes, a combination that works seamlessly together. The `),Es(3,`i`),FT(4,`tailwindcss-primeui`),Cl(),FT(5,` even provides special variants such as `),Es(6,`i`),FT(7,`p-outlined:`),Cl(),FT(8,`, `),Es(9,`i`),FT(10,`p-vertical`),Cl(),FT(11,` for the PrimeNG components. `),Cl(),Es(12,`p`),FT(13,` The example below demonstrates how to style a button component with Tailwind CSS using PassThrough attributes. Before you begin, refer to the `),Es(14,`a`,0),FT(15,`pass through`),Cl(),FT(16,` section in the button documentation to familiarize yourself with the component's internal structure and PassThrough attributes. In this example, we'll target the `),Es(17,`i`),FT(18,`root`),Cl(),FT(19,`, `),Es(20,`i`),FT(21,`label`),Cl(),FT(22,` and `),Es(23,`i`),FT(24,`icon`),Cl(),FT(25,` elements to apply custom styles. `),Cl(),Es(26,`div`,1),bm(27,`ark-button`,2),Cl(),bm(28,`app-code`,3),Cl()),n&2&&(hC(27),wm(`unstyled`,!0)(`pt`,zT(3,Ce)),hC(),wm(`code`,r.code))},dependencies:[q$1,Fn,ys,Ht,va,q9,st],encapsulation:2})}return i})();var ge=(()=>{class i{code={typescript:`import { ApplicationConfig } from '@angular/core';

import { provideArkNG } from 'ark-ng/config';

export const appConfig: ApplicationConfig = {
    providers: [
        provideArkNG({
            unstyled: true,
            pt: {
                button: {
                    root: 'bg-teal-500 hover:bg-teal-700 active:bg-teal-900 cursor-pointer py-2 px-4 rounded-full border-0 flex gap-2',
                    label: 'text-white font-bold text-lg',
                    icon: 'text-white !text-xl'
                }
            }
        })
    ]
};`};static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`global-doc`]],decls:10,vars:1,consts:[[`hideToggleCode`,``,`importCode`,``,`hideStackBlitz`,``,3,`code`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,` A global configuration can be created at application level to avoid repetition via the global `),Es(3,`i`),FT(4,`pt`),Cl(),FT(5,` option so that the styles can be shared from a single location. A particular component can still override a global configuration with its own `),Es(6,`i`),FT(7,`pt`),Cl(),FT(8,` property. `),Cl(),bm(9,`app-code`,0),Cl()),n&2&&(hC(9),wm(`code`,r.code))},dependencies:[va,q$1,q9],encapsulation:2})}return i})();var ye=(()=>{class i{code1={typescript:`import { ApplicationConfig } from '@angular/core';
import { provideArkNG } from 'ark-ng/config';

export const appConfig: ApplicationConfig = {
    providers: [
        provideArkNG({
            theme: 'none',
            unstyled: true
        })
    ]
};`};code2={html:`<div class="card flex justify-center items-center gap-2">
    <ark-button label="Styled" icon="pi pi-check" />
    <ark-button label="Unstyled" icon="pi pi-check" [unstyled]="true" />
</div>`};static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`setup-doc`]],decls:16,vars:3,consts:[[`hideToggleCode`,``,`importCode`,``,`hideStackBlitz`,``,3,`code`],[1,`mt-4`],[1,`card`,`flex`,`justify-center`,`items-center`,`gap-4`],[`label`,`Styled`,`icon`,`pi pi-check`],[`label`,`Unstyled`,`icon`,`pi pi-check`,3,`unstyled`],[`hideToggleCode`,``,`hideStackBlitz`,``,3,`code`]],template:function(n,r){n&1&&(Es(0,`app-docsectiontext`)(1,`p`),FT(2,`Unstyled mode is enabled for the whole suite by enabling `),Es(3,`i`),FT(4,`unstyled`),Cl(),FT(5,` option during PrimeNG installation.`),Cl(),bm(6,`app-code`,0),Es(7,`p`,1),FT(8,`Alternatively even in the default styled mode, a particular component can still be used as unstyled by adding the `),Es(9,`i`),FT(10,`unstyled`),Cl(),FT(11,` prop of the component.`),Cl(),Es(12,`div`,2),bm(13,`ark-button`,3)(14,`ark-button`,4),Cl(),bm(15,`app-code`,5),Cl()),n&2&&(hC(6),wm(`code`,r.code1),hC(8),wm(`unstyled`,!0),hC(),wm(`code`,r.code2))},dependencies:[va,q$1,q9,st],encapsulation:2})}return i})();var xe=(()=>{class i{docs=[{id:`architecture`,label:`Architecture`,component:ue},{id:`setup`,label:`Setup`,component:ye},{id:`example`,label:`Example`,component:he},{id:`global`,label:`Global`,component:ge}];static ɵfac=function(n){return new(n||i)};static ɵcmp=zw({type:i,selectors:[[`ng-component`]],decls:1,vars:1,consts:[[`docTitle`,`Unstyled Mode`,`header`,`Unstyled`,`description`,`Render ArkNG components without built-in CSS for custom or utility-first styling.`,`docType`,`page`,3,`docs`]],template:function(n,r){n&1&&bm(0,`app-doc`,0),n&2&&wm(`docs`,r.docs)},dependencies:[ta],encapsulation:2})}return i})();var jo=[{path:`styled`,component:fe},{path:`unstyled`,component:xe}];export{jo as default};