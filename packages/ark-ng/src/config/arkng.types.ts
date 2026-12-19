import type { ElementRef, TemplateRef } from '@angular/core';
import type { OverlayOptions, PassThroughOptions, Translation } from 'ark-ng/api';
import type { ARK_THEME_BRAND } from './theme';
import type { AccordionPassThrough } from 'ark-ng/types/accordion';
import type { AutoCompletePassThrough } from 'ark-ng/types/autocomplete';
import type { AvatarPassThrough } from 'ark-ng/types/avatar';
import type { AvatarGroupPassThrough } from 'ark-ng/types/avatargroup';
import type { BadgePassThrough } from 'ark-ng/types/badge';
import type { BlockUIPassThrough } from 'ark-ng/types/blockui';
import type { BreadcrumbPassThrough } from 'ark-ng/types/breadcrumb';
import type { ButtonPassThrough } from 'ark-ng/types/button';
import type { CardPassThrough } from 'ark-ng/types/card';
import type { CarouselPassThrough } from 'ark-ng/types/carousel';
import type { CascadeSelectPassThrough } from 'ark-ng/types/cascadeselect';
import type { CheckboxPassThrough } from 'ark-ng/types/checkbox';
import type { ChipPassThrough } from 'ark-ng/types/chip';
import type { ColorPickerPassThrough } from 'ark-ng/types/colorpicker';
import type { ConfirmDialogPassThrough } from 'ark-ng/types/confirmdialog';
import type { ConfirmPopupPassThrough } from 'ark-ng/types/confirmpopup';
import type { DialogPassThrough } from 'ark-ng/types/dialog';
import type { DividerPassThrough } from 'ark-ng/types/divider';
import type { DockPassThrough } from 'ark-ng/types/dock';
import type { DrawerPassThrough } from 'ark-ng/types/drawer';
import type { EditorPassThrough } from 'ark-ng/types/editor';
import type { FieldsetPassThrough } from 'ark-ng/types/fieldset';
import type { FileUploadPassThrough } from 'ark-ng/types/fileupload';
import type { FloatLabelPassThrough } from 'ark-ng/types/floatlabel';
import type { FluidPassThrough } from 'ark-ng/types/fluid';
import type { GalleriaPassThrough } from 'ark-ng/types/galleria';
import type { IconFieldPassThrough } from 'ark-ng/types/iconfield';
import type { IftaLabelPassThrough } from 'ark-ng/types/iftalabel';
import type { ImagePassThrough } from 'ark-ng/types/image';
import type { ImageComparePassThrough } from 'ark-ng/types/imagecompare';
import type { InplacePassThrough } from 'ark-ng/types/inplace';
import type { InputGroupPassThrough } from 'ark-ng/types/inputgroup';
import type { InputGroupAddonPassThrough } from 'ark-ng/types/inputgroupaddon';
import type { InputIconPassThrough } from 'ark-ng/types/inputicon';
import type { InputMaskPassThrough } from 'ark-ng/types/inputmask';
import type { InputNumberPassThrough } from 'ark-ng/types/inputnumber';
import type { InputOtpPassThrough } from 'ark-ng/types/inputotp';
import type { InputTextPassThrough } from 'ark-ng/types/inputtext';
import type { KnobPassThrough } from 'ark-ng/types/knob';
import type { MegaMenuPassThrough } from 'ark-ng/types/megamenu';
import type { MenuPassThrough } from 'ark-ng/types/menu';
import type { MenubarPassThrough } from 'ark-ng/types/menubar';
import type { MessagePassThrough } from 'ark-ng/types/message';
import type { MeterGroupPassThrough } from 'ark-ng/types/metergroup';
import type { OrderListPassThrough } from 'ark-ng/types/orderlist';
import type { OrganizationChartPassThrough } from 'ark-ng/types/organizationchart';
import type { OverlayBadgePassThrough } from 'ark-ng/types/overlaybadge';
import type { PanelPassThrough } from 'ark-ng/types/panel';
import type { PanelMenuPassThrough } from 'ark-ng/types/panelmenu';
import type { PopoverPassThrough } from 'ark-ng/types/popover';
import type { ProgressBarPassThrough } from 'ark-ng/types/progressbar';
import type { ProgressSpinnerPassThrough } from 'ark-ng/types/progressspinner';
import type { RadioButtonPassThrough } from 'ark-ng/types/radiobutton';
import type { RatingPassThrough } from 'ark-ng/types/rating';
import type { VirtualScrollerPassThrough } from 'ark-ng/types/scroller';
import type { ScrollPanelPassThrough } from 'ark-ng/types/scrollpanel';
import type { ScrollTopPassThrough } from 'ark-ng/types/scrolltop';
import type { SelectPassThrough } from 'ark-ng/types/select';
import type { SelectButtonPassThrough } from 'ark-ng/types/selectbutton';
import type { SkeletonPassThrough } from 'ark-ng/types/skeleton';
import type { SliderPassThrough } from 'ark-ng/types/slider';
import type { SpeedDialPassThrough } from 'ark-ng/types/speeddial';
import type { SplitButtonPassThrough } from 'ark-ng/types/splitbutton';
import type { SplitterPassThrough } from 'ark-ng/types/splitter';
import type { StepperPassThrough } from 'ark-ng/types/stepper';
import type { ColumnFilterPassThrough, TablePassThrough } from 'ark-ng/types/table';
import type { TabListPassThrough, TabPanelPassThrough, TabPanelsPassThrough, TabPassThrough, TabsPassThrough } from 'ark-ng/types/tabs';
import type { TagPassThrough } from 'ark-ng/types/tag';
import type { TerminalPassThrough } from 'ark-ng/types/terminal';
import type { TieredMenuPassThrough } from 'ark-ng/types/tieredmenu';
import type { TimelinePassThrough } from 'ark-ng/types/timeline';
import type { ToastPassThrough } from 'ark-ng/types/toast';
import type { ToggleButtonPassThrough } from 'ark-ng/types/togglebutton';
import type { ToggleSwitchPassThrough } from 'ark-ng/types/toggleswitch';
import type { ToolbarPassThrough } from 'ark-ng/types/toolbar';
import type { TreePassThrough } from 'ark-ng/types/tree';
import type { TreeSelectPassThrough } from 'ark-ng/types/treeselect';
import type { TreeTablePassThrough } from 'ark-ng/types/treetable';

/** ZIndex configuration */
export type ZIndex = {
    modal: number;
    overlay: number;
    menu: number;
    tooltip: number;
};

/** Built-in theme configuration with design-token overrides for a dedicated `theme.ts` file */
export type ArkThemeConfig = {
    preset?: any;
    primitive?: Record<string, any>;
    semantic?: Record<string, any>;
    components?: Record<string, any>;
    extend?: Record<string, any>;
    options?: {
        prefix?: string;
        darkModeSelector?: string | boolean;
        cssLayer?: boolean | { name?: string; order?: string };
    } & Record<string, any>;
};

/** Branded theme definition returned by `defineArkTheme(...)` or `registerArkTheme(...)` */
export interface ArkThemeDefinition {
    readonly [ARK_THEME_BRAND]: true;
    readonly config: ArkThemeConfig;
}

/**
 * Module augmentation target populated automatically when the consuming project
 * imports `ark-ng/theme` (e.g. via `src/theme.ts`).
 */
export interface ArkThemeRegister {}

/** Evaluates to `true` when a project `theme.ts` file has registered via `ark-ng/theme`. */
export type ArkThemeRegistered = ArkThemeRegister extends { registered: true } ? true : false;

/** Theme configuration accepted by `provideArkNG` */
export type ThemeType = 'default' | 'none' | ArkThemeDefinition;

export type ThemeConfigType = {
    theme?: ThemeType;
    csp?: {
        nonce: string | undefined;
    };
};

export interface GlobalPassThrough {
    accordion?: AccordionPassThrough;
    autoComplete?: AutoCompletePassThrough;
    avatar?: AvatarPassThrough;
    avatarGroup?: AvatarGroupPassThrough;
    blockUI?: BlockUIPassThrough;
    breadcrumb?: BreadcrumbPassThrough;
    card?: CardPassThrough;
    carousel?: CarouselPassThrough;
    cascadeSelect?: CascadeSelectPassThrough;
    checkbox?: CheckboxPassThrough;
    chip?: ChipPassThrough;
    colorPicker?: ColorPickerPassThrough;
    columnFilter?: ColumnFilterPassThrough;
    confirmDialog?: ConfirmDialogPassThrough;
    confirmPopup?: ConfirmPopupPassThrough;
    dialog?: DialogPassThrough;
    divider?: DividerPassThrough;
    dock?: DockPassThrough;
    megaMenu?: MegaMenuPassThrough;
    drawer?: DrawerPassThrough;
    editor?: EditorPassThrough;
    fileUpload?: FileUploadPassThrough;
    floatLabel?: FloatLabelPassThrough;
    menu?: MenuPassThrough;
    menubar?: MenubarPassThrough;
    fluid?: FluidPassThrough;
    galleria?: GalleriaPassThrough;
    iconField?: IconFieldPassThrough;
    iftaLabel?: IftaLabelPassThrough;
    inputIcon?: InputIconPassThrough;
    image?: ImagePassThrough;
    imageCompare?: ImageComparePassThrough;
    inplace?: InplacePassThrough;
    inputText?: InputTextPassThrough;
    inputGroup?: InputGroupPassThrough;
    inputGroupAddon?: InputGroupAddonPassThrough;
    inputMask?: InputMaskPassThrough;
    inputNumber?: InputNumberPassThrough;
    inputOtp?: InputOtpPassThrough;
    knob?: KnobPassThrough;
    popover?: PopoverPassThrough;
    message?: MessagePassThrough;
    meterGroup?: MeterGroupPassThrough;
    orderList?: OrderListPassThrough;
    organizationChart?: OrganizationChartPassThrough;
    overlayBadge?: OverlayBadgePassThrough;
    progressBar?: ProgressBarPassThrough;
    progressSpinner?: ProgressSpinnerPassThrough;
    radioButton?: RadioButtonPassThrough;
    rating?: RatingPassThrough;
    virtualScroller?: VirtualScrollerPassThrough;
    scrollPanel?: ScrollPanelPassThrough;
    scrollTop?: ScrollTopPassThrough;
    select?: SelectPassThrough;
    selectButton?: SelectButtonPassThrough;
    skeleton?: SkeletonPassThrough;
    slider?: SliderPassThrough;
    speedDial?: SpeedDialPassThrough;
    splitButton?: SplitButtonPassThrough;
    splitter?: SplitterPassThrough;
    stepper?: StepperPassThrough;
    tabs?: TabsPassThrough;
    tab?: TabPassThrough;
    tabList?: TabListPassThrough;
    tabPanel?: TabPanelPassThrough;
    tabPanels?: TabPanelsPassThrough;
    table?: TablePassThrough;
    tieredMenu?: TieredMenuPassThrough;
    timeline?: TimelinePassThrough;
    tag?: TagPassThrough;
    terminal?: TerminalPassThrough;
    toast?: ToastPassThrough;
    toggleButton?: ToggleButtonPassThrough;
    toggleSwitch?: ToggleSwitchPassThrough;
    toolbar?: ToolbarPassThrough;
    tree?: TreePassThrough;
    treeSelect?: TreeSelectPassThrough;
    treeTable?: TreeTablePassThrough;
    panel?: PanelPassThrough;
    panelMenu?: PanelMenuPassThrough;
    button?: ButtonPassThrough;
    badge?: BadgePassThrough;
    fieldset?: FieldsetPassThrough;
    global?: {
        css?: string;
    };
    [key: string]: any;
}

export type ArkNGBaseConfig = {
    ripple?: boolean;
    overlayAppendTo?: HTMLElement | ElementRef | TemplateRef<any> | string | null | undefined | any;
    inputVariant?: 'outlined' | 'filled';
    overlayOptions?: OverlayOptions;
    translation?: Translation;
    /**
     * @experimental
     * This property is not yet implemented. It will be available in a future release.
     */
    unstyled?: boolean;
    zIndex?: ZIndex | null | undefined;
    pt?: GlobalPassThrough | null | undefined;
    ptOptions?: PassThroughOptions | null | undefined;
    filterMatchModeOptions?: any;
    csp?: {
        nonce: string | undefined;
    };
};

export type ArkNGConfigType = ArkNGBaseConfig & {
    theme?: ThemeType;
};

export type ArkNGExplicitThemeConfig = ArkNGBaseConfig & {
    theme: ThemeType;
};

export type ProvideArkNGArgs = ArkThemeRegistered extends true ? [config?: ArkNGConfigType, ...extra: ArkNGConfigType[]] : [config: ArkNGExplicitThemeConfig, ...extra: ArkNGConfigType[]];
