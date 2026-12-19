import { inject, Injectable } from '@angular/core';
import { css as Css, dt, Theme } from 'ark-ng/styled';
import { style as base_style } from './base.css';
import { minifyCSS, resolve } from 'ark-ng/utils';
import { UseStyle } from 'ark-ng/usestyle';

if (Theme?.defaults?.options) {
    Theme.defaults.options.prefix = 'ark';
}
if (Theme?.defaults?.variable) {
    Theme.defaults.variable.prefix = 'ark';
}

/**
 * Rewrites legacy `.p-*` class selectors,
 * `[data-p*]` / `[data-pc*]` attribute selectors, keyframe names, and style-tag IDs
 * into ArkNG's `ark-*` / `data-ark*` / `data-arkc*` / `data-arkng-style-id` namespace.
 * Retained as an idempotent safety net for custom user presets.
 */
export function transformPrimeSelectorsToArk(cssText: string | undefined | null): string {
    if (!cssText || typeof cssText !== 'string') {
        return '';
    }

    return cssText
        .replace(/\.p-([a-zA-Z0-9_-]+)/g, '.ark-$1')
        .replace(/\[data-p(-[a-zA-Z0-9_-]+)?(?=[=\]~|^$*\s])/g, (_match, suffix = '') => `[data-ark${suffix}`)
        .replace(/\[data-pc(-[a-zA-Z0-9_-]+)?(?=[=\]~|^$*\s])/g, (_match, suffix = '') => `[data-arkc${suffix}`)
        .replace(/data-prime(?:ng|vue)-style-id/g, 'data-arkng-style-id')
        .replace(/(@keyframes\s+)p-([a-zA-Z0-9_-]+)/g, '$1ark-$2')
        .replace(/(?<![a-zA-Z0-9_.-])p-(animate-[a-zA-Z0-9_-]+|knob-dash-frame|progressbar-[a-zA-Z0-9_-]+|progressspinner-[a-zA-Z0-9_-]+|skeleton-animation(?:-rtl)?)/g, 'ark-$1');
}

function transformThemeResult<T extends Record<string, any> | undefined>(result: T): T {
    if (!result || typeof result !== 'object') {
        return result;
    }

    const transformed: Record<string, any> = { ...result };

    if (typeof transformed['css'] === 'string') {
        transformed['css'] = transformPrimeSelectorsToArk(transformed['css']);
    }
    if (typeof transformed['style'] === 'string') {
        transformed['style'] = transformPrimeSelectorsToArk(transformed['style']);
    }

    for (const key of ['primitive', 'semantic', 'global']) {
        if (transformed[key] && typeof transformed[key] === 'object' && typeof transformed[key].css === 'string') {
            transformed[key] = {
                ...transformed[key],
                css: transformPrimeSelectorsToArk(transformed[key].css)
            };
        }
    }

    return transformed as T;
}

const css = /*css*/ `
.ark-hidden-accessible {
    border: 0;
    clip: rect(0 0 0 0);
    height: 1px;
    margin: -1px;
    overflow: hidden;
    padding: 0;
    position: absolute;
    width: 1px;
}

.ark-hidden-accessible input,
.ark-hidden-accessible select {
    transform: scale(0);
}

.ark-overflow-hidden {
    overflow: hidden;
    padding-right: dt('scrollbar.width');
}
`;

@Injectable({ providedIn: 'root' })
export class BaseStyle {
    name = 'base';

    useStyle: UseStyle = inject(UseStyle);

    css: string | undefined = undefined;

    style: any = undefined;

    classes = {};

    inlineStyles = {};

    load = (style, options = {}, transform = (cs) => cs) => {
        const computedStyle = transformPrimeSelectorsToArk(transform(Css`${resolve(style, { dt })}`));

        return computedStyle ? this.useStyle.use(minifyCSS(computedStyle), { name: this.name, ...options }) : {};
    };

    loadCSS = (options = {}) => {
        return this.load(this.css, options);
    };

    loadStyle = (options: any = {}, style: string = '') => {
        return this.load(this.style, options, (computedStyle = '') => Theme.transformCSS(options.name || this.name, `${computedStyle}${Css`${style}`}`));
    };

    loadBaseCSS = (options = {}) => {
        return this.load(css, options);
    };

    loadBaseStyle = (options: any = {}, style: string = '') => {
        return this.load(base_style, options, (computedStyle = '') => Theme.transformCSS(options.name || this.name, `${computedStyle}${Css`${style}`}`));
    };

    getCommonTheme = (params?) => {
        return transformThemeResult(Theme.getCommon(this.name, params));
    };

    getComponentTheme = (params?) => {
        return transformThemeResult(Theme.getComponent(this.name, params));
    };

    getPresetTheme = (preset, selector, params) => {
        return transformThemeResult(Theme.getCustomPreset(this.name, preset, selector, params));
    };

    getLayerOrderThemeCSS = () => {
        return Theme.getLayerOrderCSS(this.name);
    };

    getStyleSheet = (extendedCSS = '', props = {}) => {
        if (this.css) {
            const _css = resolve(this.css, { dt });
            const _style = minifyCSS(transformPrimeSelectorsToArk(Css`${_css}${extendedCSS}`));
            const _props = Object.entries(props)
                .reduce<any>((acc, [k, v]) => acc.push(`${k}="${v}"`) && acc, [])
                .join(' ');

            return `<style type="text/css" data-arkng-style-id="${this.name}" ${_props}>${_style}</style>`;
        }

        return '';
    };

    getCommonThemeStyleSheet = (params, props = {}) => {
        return transformPrimeSelectorsToArk(Theme.getCommonStyleSheet(this.name, params, props));
    };

    getThemeStyleSheet = (params, props = {}) => {
        let css = [transformPrimeSelectorsToArk(Theme.getStyleSheet(this.name, params, props))];

        if (this.style) {
            const name = this.name === 'base' ? 'global-style' : `${this.name}-style`;
            const _css = Css`${resolve(this.style, { dt })}`;
            const _style = minifyCSS(transformPrimeSelectorsToArk(Theme.transformCSS(name, _css as string)));
            const _props = Object.entries(props)
                .reduce<any>((acc, [k, v]) => acc.push(`${k}="${v}"`) && acc, [])
                .join(' ');

            css.push(`<style type="text/css" data-arkng-style-id="${name}" ${_props}>${_style}</style>`);
        }

        return css.join('');
    };
}
