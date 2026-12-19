import { ApplicationInitStatus, provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { registerArkTheme } from '../theme/theme';
import { ArkNG } from './arkng';
import { provideArkNG } from './providearkng';
import { clearRegisteredArkTheme, defineArkTheme, palette } from './theme';

describe('provideArkNG Theme Contract', () => {
    beforeEach(() => {
        clearRegisteredArkTheme();
        TestBed.resetTestingModule();
    });

    afterEach(() => {
        clearRegisteredArkTheme();
    });

    it('enforces compile-time theme requirements via TypeScript types', () => {
        const invalidWithoutArgs = () =>
            // @ts-expect-error - must break compilation when no theme.ts is registered and no args passed
            provideArkNG();

        const invalidWithoutTheme = () =>
            // @ts-expect-error - must break compilation when no theme.ts is registered and theme is omitted
            provideArkNG({ ripple: true });

        const invalidInlineObject = () =>
            // @ts-expect-error - must reject raw inline theme object literal
            provideArkNG({ ripple: true, theme: { semantic: {} } });

        expect(typeof invalidWithoutArgs).toBe('function');
        expect(typeof invalidWithoutTheme).toBe('function');
        expect(typeof invalidInlineObject).toBe('function');
    });

    it('Mode 1: automatically picks up the theme registered via registerArkTheme() when theme arg is omitted', async () => {
        registerArkTheme({
            semantic: {
                primary: palette('#2563eb')
            },
            options: {
                darkModeSelector: '.ark-dark'
            }
        });

        TestBed.configureTestingModule({
            providers: [provideZonelessChangeDetection(), (provideArkNG as any)({ ripple: true })]
        });

        await TestBed.inject(ApplicationInitStatus).donePromise;
        const arkNG = TestBed.inject(ArkNG);

        expect(arkNG.ripple()).toBe(true);
        expect(arkNG.theme().options.prefix).toBe('ark');
        expect(arkNG.theme().options.darkModeSelector).toBe('.ark-dark');
        expect(arkNG.theme().preset.semantic.primary[500]).toBe('#2563eb');
    });

    it('Mode 1 runtime guard: throws if no theme.ts was registered and theme arg is omitted', () => {
        TestBed.configureTestingModule({
            providers: [provideZonelessChangeDetection(), (provideArkNG as any)({ ripple: true })]
        });

        expect(() => TestBed.inject(ApplicationInitStatus)).toThrowError(/\[ArkNG\] No theme configured/);
    });

    it('Mode 2: accepts a branded theme defined in a custom location via defineArkTheme() and overrides global theme', async () => {
        registerArkTheme({
            options: {
                darkModeSelector: '.global-dark'
            }
        });

        const customTheme = defineArkTheme({
            semantic: {
                primary: palette('#0f766e')
            },
            options: {
                darkModeSelector: '.custom-dark'
            }
        });

        TestBed.configureTestingModule({
            providers: [provideZonelessChangeDetection(), provideArkNG({ ripple: true, theme: customTheme })]
        });

        await TestBed.inject(ApplicationInitStatus).donePromise;
        const arkNG = TestBed.inject(ArkNG);

        expect(arkNG.ripple()).toBe(true);
        expect(arkNG.theme().options.prefix).toBe('ark');
        expect(arkNG.theme().options.darkModeSelector).toBe('.custom-dark');
        expect(arkNG.theme().preset.semantic.primary[500]).toBe('#0f766e');
    });

    it('Mode 3: supports theme: "default" without a theme.ts file', async () => {
        TestBed.configureTestingModule({
            providers: [provideZonelessChangeDetection(), provideArkNG({ ripple: true, theme: 'default' })]
        });

        await TestBed.inject(ApplicationInitStatus).donePromise;
        const arkNG = TestBed.inject(ArkNG);

        expect(arkNG.ripple()).toBe(true);
        expect(arkNG.theme().options.prefix).toBe('ark');
        expect(arkNG.theme().preset).toBeTruthy();
    });

    it('Mode 3 (unstyled): supports theme: "none" without a theme.ts file', async () => {
        TestBed.configureTestingModule({
            providers: [provideZonelessChangeDetection(), provideArkNG({ theme: 'none', unstyled: true })]
        });

        await TestBed.inject(ApplicationInitStatus).donePromise;
        const arkNG = TestBed.inject(ArkNG);

        expect(arkNG.theme()).toBe('none');
        expect(arkNG.unstyled()).toBe(true);
    });

    it('Runtime raw object guard: rejects unbranded inline objects passed via as any', () => {
        TestBed.configureTestingModule({
            providers: [provideZonelessChangeDetection(), provideArkNG({ theme: { semantic: {} } as any })]
        });

        expect(() => TestBed.inject(ApplicationInitStatus)).toThrowError(/\[ArkNG\] Invalid 'theme' passed to provideArkNG/);
    });
});
