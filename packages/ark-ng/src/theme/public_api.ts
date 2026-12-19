export * from './theme';
export { registerArkTheme as default } from './theme';

declare module 'ark-ng/config' {
    interface ArkThemeRegister {
        registered: true;
    }
}
