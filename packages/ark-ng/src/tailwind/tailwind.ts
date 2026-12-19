export interface ArkTailwindPluginOptions {
    /**
     * CSS custom property prefix used by ArkNG themes.
     * @defaultValue 'ark'
     */
    prefix?: string;
}

export interface TailwindPluginAPI {
    addUtilities: (utilities: Record<string, any>, options?: any) => void;
    matchUtilities: (utilities: Record<string, (value: any) => Record<string, any>>, options?: any) => void;
    theme: (path: string, defaultValue?: any) => any;
}

export interface ArkTailwindPlugin {
    handler: (api: TailwindPluginAPI) => void;
    config: {
        theme: {
            extend: Record<string, any>;
        };
    };
}

function withOpacityValue(variable: string): string {
    return `color-mix(in srgb, ${variable} calc(100% * <alpha-value>), transparent)`;
}

function createThemeExtension(prefix: string) {
    const v = (name: string) => `var(--${prefix}-${name})`;

    return {
        extend: {
            colors: {
                primary: withOpacityValue(v('primary-color')),
                'primary-emphasis': withOpacityValue(v('primary-hover-color')),
                'primary-emphasis-alt': withOpacityValue(v('primary-active-color')),
                'primary-contrast': withOpacityValue(v('primary-contrast-color')),
                'primary-50': withOpacityValue(v('primary-50')),
                'primary-100': withOpacityValue(v('primary-100')),
                'primary-200': withOpacityValue(v('primary-200')),
                'primary-300': withOpacityValue(v('primary-300')),
                'primary-400': withOpacityValue(v('primary-400')),
                'primary-500': withOpacityValue(v('primary-500')),
                'primary-600': withOpacityValue(v('primary-600')),
                'primary-700': withOpacityValue(v('primary-700')),
                'primary-800': withOpacityValue(v('primary-800')),
                'primary-900': withOpacityValue(v('primary-900')),
                'primary-950': withOpacityValue(v('primary-950')),
                'surface-0': withOpacityValue(v('surface-0')),
                'surface-50': withOpacityValue(v('surface-50')),
                'surface-100': withOpacityValue(v('surface-100')),
                'surface-200': withOpacityValue(v('surface-200')),
                'surface-300': withOpacityValue(v('surface-300')),
                'surface-400': withOpacityValue(v('surface-400')),
                'surface-500': withOpacityValue(v('surface-500')),
                'surface-600': withOpacityValue(v('surface-600')),
                'surface-700': withOpacityValue(v('surface-700')),
                'surface-800': withOpacityValue(v('surface-800')),
                'surface-900': withOpacityValue(v('surface-900')),
                'surface-950': withOpacityValue(v('surface-950'))
            },
            keyframes: {
                enter: {
                    from: {
                        opacity: `var(--${prefix}-enter-opacity, 1)`,
                        transform: `translate3d(var(--${prefix}-enter-translate-x, 0), var(--${prefix}-enter-translate-y, 0), 0) scale3d(var(--${prefix}-enter-scale, 1), var(--${prefix}-enter-scale, 1), var(--${prefix}-enter-scale, 1)) rotate(var(--${prefix}-enter-rotate, 0))`
                    }
                },
                leave: {
                    to: {
                        opacity: `var(--${prefix}-leave-opacity, 1)`,
                        transform: `translate3d(var(--${prefix}-leave-translate-x, 0), var(--${prefix}-leave-translate-y, 0), 0) scale3d(var(--${prefix}-leave-scale, 1), var(--${prefix}-leave-scale, 1), var(--${prefix}-leave-scale, 1)) rotate(var(--${prefix}-leave-rotate, 0))`
                    }
                },
                fadein: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' }
                },
                fadeout: {
                    '0%': { opacity: '1' },
                    '100%': { opacity: '0' }
                },
                scalein: {
                    '0%': {
                        opacity: '0',
                        transform: 'scaleY(0.8)',
                        transition: 'transform 0.12s cubic-bezier(0, 0, 0.2, 1), opacity 0.12s cubic-bezier(0, 0, 0.2, 1)'
                    },
                    '100%': {
                        opacity: '1',
                        transform: 'scaleY(1)'
                    }
                },
                slidedown: {
                    '0%': { maxHeight: '0' },
                    '100%': { maxHeight: 'auto' }
                },
                slideup: {
                    '0%': { maxHeight: '1000px' },
                    '100%': { maxHeight: '0' }
                },
                fadeinleft: {
                    '0%': {
                        opacity: '0',
                        transform: 'translateX(-100%)',
                        transition: 'transform 0.12s cubic-bezier(0, 0, 0.2, 1), opacity 0.12s cubic-bezier(0, 0, 0.2, 1)'
                    },
                    '100%': {
                        opacity: '1',
                        transform: 'translateX(0%)'
                    }
                },
                fadeoutleft: {
                    '0%': {
                        opacity: '1',
                        transform: 'translateX(0%)',
                        transition: 'transform 0.12s cubic-bezier(0, 0, 0.2, 1), opacity 0.12s cubic-bezier(0, 0, 0.2, 1)'
                    },
                    '100%': {
                        opacity: '0',
                        transform: 'translateX(-100%)'
                    }
                },
                fadeinright: {
                    '0%': {
                        opacity: '0',
                        transform: 'translateX(100%)',
                        transition: 'transform 0.12s cubic-bezier(0, 0, 0.2, 1), opacity 0.12s cubic-bezier(0, 0, 0.2, 1)'
                    },
                    '100%': {
                        opacity: '1',
                        transform: 'translateX(0%)'
                    }
                },
                fadeoutright: {
                    '0%': {
                        opacity: '1',
                        transform: 'translateX(0%)',
                        transition: 'transform 0.12s cubic-bezier(0, 0, 0.2, 1), opacity 0.12s cubic-bezier(0, 0, 0.2, 1)'
                    },
                    '100%': {
                        opacity: '0',
                        transform: 'translateX(100%)'
                    }
                },
                fadeinup: {
                    '0%': {
                        opacity: '0',
                        transform: 'translateY(-100%)',
                        transition: 'transform 0.12s cubic-bezier(0, 0, 0.2, 1), opacity 0.12s cubic-bezier(0, 0, 0.2, 1)'
                    },
                    '100%': {
                        opacity: '1',
                        transform: 'translateY(0%)'
                    }
                },
                fadeoutup: {
                    '0%': {
                        opacity: '1',
                        transform: 'translateY(0%)',
                        transition: 'transform 0.12s cubic-bezier(0, 0, 0.2, 1), opacity 0.12s cubic-bezier(0, 0, 0.2, 1)'
                    },
                    '100%': {
                        opacity: '0',
                        transform: 'translateY(-100%)'
                    }
                },
                fadeindown: {
                    '0%': {
                        opacity: '0',
                        transform: 'translateY(100%)',
                        transition: 'transform 0.12s cubic-bezier(0, 0, 0.2, 1), opacity 0.12s cubic-bezier(0, 0, 0.2, 1)'
                    },
                    '100%': {
                        opacity: '1',
                        transform: 'translateY(0%)'
                    }
                },
                fadeoutdown: {
                    '0%': {
                        opacity: '1',
                        transform: 'translateY(0%)',
                        transition: 'transform 0.12s cubic-bezier(0, 0, 0.2, 1), opacity 0.12s cubic-bezier(0, 0, 0.2, 1)'
                    },
                    '100%': {
                        opacity: '0',
                        transform: 'translateY(100%)'
                    }
                },
                width: {
                    '0%': { width: '0' },
                    '100%': { width: '100%' }
                },
                flip: {
                    from: { transform: 'perspective(2000px) rotateX(-100deg)' },
                    to: { transform: 'perspective(2000px) rotateX(0)' }
                },
                flipleft: {
                    from: { transform: 'perspective(2000px) rotateY(-100deg)', opacity: '0' },
                    to: { transform: 'perspective(2000px) rotateY(0)', opacity: '1' }
                },
                flipright: {
                    from: { transform: 'perspective(2000px) rotateY(100deg)', opacity: '0' },
                    to: { transform: 'perspective(2000px) rotateY(0)', opacity: '1' }
                },
                flipup: {
                    from: { transform: 'perspective(2000px) rotateX(-100deg)', opacity: '0' },
                    to: { transform: 'perspective(2000px) rotateX(0)', opacity: '1' }
                },
                zoomin: {
                    from: { transform: 'scale3d(0.3, 0.3, 0.3)', opacity: '0' },
                    '50%': { opacity: '1' }
                },
                zoomindown: {
                    from: { transform: 'scale3d(0.1, 0.1, 0.1) translate3d(0, -1000px, 0)', opacity: '0' },
                    '60%': { transform: 'scale3d(0.475, 0.475, 0.475) translate3d(0, 60px, 0)', opacity: '1' }
                },
                zoominleft: {
                    from: { transform: 'scale3d(0.1, 0.1, 0.1) translate3d(-1000px, 0, 0)', opacity: '0' },
                    '60%': { transform: 'scale3d(0.475, 0.475, 0.475) translate3d(10px, 0, 0)', opacity: '1' }
                },
                zoominright: {
                    from: { transform: 'scale3d(0.1, 0.1, 0.1) translate3d(1000px, 0, 0)', opacity: '0' },
                    '60%': { transform: 'scale3d(0.475, 0.475, 0.475) translate3d(-10px, 0, 0)', opacity: '1' }
                },
                zoominup: {
                    from: { transform: 'scale3d(0.1, 0.1, 0.1) translate3d(0, 1000px, 0)', opacity: '0' },
                    '60%': { transform: 'scale3d(0.475, 0.475, 0.475) translate3d(0, -60px, 0)', opacity: '1' }
                }
            },
            animation: {
                fadein: 'fadein 0.15s linear',
                fadeout: 'fadeout 0.15s linear',
                slidedown: 'slidedown 0.45s ease-in-out',
                slideup: 'slideup 0.45s cubic-bezier(0, 1, 0, 1)',
                scalein: 'scalein 0.15s linear',
                fadeinleft: 'fadeinleft 0.15s linear',
                fadeoutleft: 'fadeoutleft 0.15s linear',
                fadeinright: 'fadeinright 0.15s linear',
                fadeoutright: 'fadeoutright 0.15s linear',
                fadeinup: 'fadeinup 0.15s linear',
                fadeoutup: 'fadeoutup 0.15s linear',
                fadeindown: 'fadeindown 0.15s linear',
                fadeoutdown: 'fadeoutdown 0.15s linear',
                width: 'width 0.45s linear',
                flip: 'flip 0.15s linear',
                flipup: 'flipup 0.15s linear',
                flipleft: 'flipleft 0.15s linear',
                flipright: 'flipright 0.15s linear',
                zoomin: 'zoomin 0.15s linear',
                zoomindown: 'zoomindown 0.15s linear',
                zoominleft: 'zoominleft 0.15s linear',
                zoominright: 'zoominright 0.15s linear',
                zoominup: 'zoominup 0.15s linear'
            },
            animationDelay: {
                0: '0s',
                75: '75ms',
                100: '100ms',
                150: '150ms',
                200: '200ms',
                300: '300ms',
                400: '400ms',
                500: '500ms',
                700: '700ms',
                1000: '1000ms'
            },
            animationDuration: {
                0: '0s',
                75: '75ms',
                100: '100ms',
                150: '150ms',
                200: '200ms',
                300: '300ms',
                400: '400ms',
                500: '500ms',
                700: '700ms',
                1000: '1000ms',
                2000: '2000ms',
                3000: '3000ms'
            },
            animationOpacity: ({ theme }: { theme: (key: string) => any }) => theme('opacity'),
            animationTranslate: ({ theme }: { theme: (key: string) => any }) => theme('translate'),
            animationScale: ({ theme }: { theme: (key: string) => any }) => theme('scale'),
            animationRotate: ({ theme }: { theme: (key: string) => any }) => theme('rotate')
        }
    };
}

/**
 * Creates a Tailwind CSS plugin wired to ArkNG CSS custom properties (default `--ark-*`).
 * Compatible with Tailwind CSS v3 (`plugins: [arkTailwindPlugin]`) and v4 (`@plugin "ark-ng/tailwind"`).
 */
export function createArkTailwindPlugin(options: ArkTailwindPluginOptions = {}): ArkTailwindPlugin {
    const prefix = options.prefix || 'ark';
    const v = (name: string) => `var(--${prefix}-${name})`;

    const handler = ({ addUtilities, matchUtilities, theme }: TailwindPluginAPI) => {
        // backface
        addUtilities({
            '.backface-visible': { 'backface-visibility': 'visible' },
            '.backface-hidden': { 'backface-visibility': 'hidden' }
        });

        // delay
        matchUtilities(
            {
                'animate-delay': (value: string) => ({ 'animation-delay': value })
            },
            { values: theme('animationDelay') }
        );

        // direction
        addUtilities({
            '.animate-normal': { 'animation-direction': 'normal' },
            '.animate-reverse': { 'animation-direction': 'reverse' },
            '.animate-alternate': { 'animation-direction': 'alternate' },
            '.animate-alternate-reverse': { 'animation-direction': 'alternate-reverse' }
        });

        // duration
        matchUtilities(
            {
                'animate-duration': (value: string) => ({ 'animation-duration': value })
            },
            { values: theme('animationDuration') }
        );

        // fill mode
        addUtilities({
            '.animate-fill-none': { 'animation-fill-mode': 'none' },
            '.animate-fill-forwards': { 'animation-fill-mode': 'forwards' },
            '.animate-fill-backwards': { 'animation-fill-mode': 'backwards' },
            '.animate-fill-both': { 'animation-fill-mode': 'both' }
        });

        // iteration count
        addUtilities({
            '.animate-infinite': { 'animation-iteration-count': 'infinite' },
            '.animate-once': { 'animation-iteration-count': '1' },
            '.animate-twice': { 'animation-iteration-count': '2' }
        });

        // play state
        addUtilities({
            '.animate-running': { 'animation-play-state': 'running' },
            '.animate-paused': { 'animation-play-state': 'paused' }
        });

        // timing function
        addUtilities({
            '.animate-ease-linear': { 'animation-timing-function': 'linear' },
            '.animate-ease-in': { 'animation-timing-function': 'cubic-bezier(0.4, 0, 1, 1)' },
            '.animate-ease-out': { 'animation-timing-function': 'cubic-bezier(0, 0, 0.2, 1)' },
            '.animate-ease-in-out': { 'animation-timing-function': 'cubic-bezier(0.4, 0, 0.2, 1)' }
        });

        // semantic preset utilities wired to --ark-* tokens
        addUtilities({
            '.border-surface': { 'border-color': v('content-border-color') },
            '.bg-emphasis': { background: v('content-hover-background'), color: v('content-hover-color') },
            '.bg-highlight': { background: v('highlight-background'), color: v('highlight-color') },
            '.bg-highlight-emphasis': { background: v('highlight-focus-background'), color: v('highlight-focus-color') },
            '.rounded-border': { 'border-radius': v('content-border-radius') },
            '.text-color': { color: v('text-color') },
            '.text-color-emphasis': { color: v('text-hover-color') },
            '.text-muted-color': { color: v('text-muted-color') },
            '.text-muted-color-emphasis': { color: v('text-hover-muted-color') }
        });

        // enter / leave composable animation utilities
        addUtilities({
            '@keyframes enter': theme('keyframes.enter'),
            '@keyframes leave': theme('keyframes.leave'),
            '.animate-enter': {
                'animation-name': 'enter',
                [`--${prefix}-enter-opacity`]: 'initial',
                [`--${prefix}-enter-scale`]: 'initial',
                [`--${prefix}-enter-rotate`]: 'initial',
                [`--${prefix}-enter-translate-x`]: 'initial',
                [`--${prefix}-enter-translate-y`]: 'initial'
            },
            '.animate-leave': {
                'animation-name': 'leave',
                [`--${prefix}-leave-opacity`]: 'initial',
                [`--${prefix}-leave-scale`]: 'initial',
                [`--${prefix}-leave-rotate`]: 'initial',
                [`--${prefix}-leave-translate-x`]: 'initial',
                [`--${prefix}-leave-translate-y`]: 'initial'
            }
        });

        matchUtilities(
            {
                'fade-in': (value: string) => ({ [`--${prefix}-enter-opacity`]: value }),
                'fade-out': (value: string) => ({ [`--${prefix}-leave-opacity`]: value })
            },
            { values: theme('animationOpacity') }
        );

        matchUtilities(
            {
                'zoom-in': (value: string) => ({ [`--${prefix}-enter-scale`]: value }),
                'zoom-out': (value: string) => ({ [`--${prefix}-leave-scale`]: value })
            },
            { values: theme('animationScale') }
        );

        matchUtilities(
            {
                'spin-in': (value: string) => ({ [`--${prefix}-enter-rotate`]: value }),
                'spin-out': (value: string) => ({ [`--${prefix}-leave-rotate`]: value })
            },
            { values: theme('animationRotate') }
        );

        matchUtilities(
            {
                'slide-in-from-t': (value: string) => ({ [`--${prefix}-enter-translate-y`]: `-${value}` }),
                'slide-in-from-b': (value: string) => ({ [`--${prefix}-enter-translate-y`]: value }),
                'slide-in-from-l': (value: string) => ({ [`--${prefix}-enter-translate-x`]: `-${value}` }),
                'slide-in-from-r': (value: string) => ({ [`--${prefix}-enter-translate-x`]: value }),
                'slide-out-from-t': (value: string) => ({ [`--${prefix}-leave-translate-y`]: `-${value}` }),
                'slide-out-from-b': (value: string) => ({ [`--${prefix}-leave-translate-y`]: value }),
                'slide-out-from-l': (value: string) => ({ [`--${prefix}-leave-translate-x`]: `-${value}` }),
                'slide-out-from-r': (value: string) => ({ [`--${prefix}-leave-translate-x`]: value })
            },
            { values: theme('translate') }
        );
    };

    return {
        handler,
        config: {
            theme: createThemeExtension(prefix)
        }
    };
}

/**
 * Default ArkNG Tailwind CSS plugin wired to `--ark-*` design tokens.
 */
export const arkTailwindPlugin: ArkTailwindPlugin = createArkTailwindPlugin();

export default arkTailwindPlugin;
