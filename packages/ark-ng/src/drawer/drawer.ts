import { CommonModule, isPlatformBrowser } from '@angular/common';
import {
    booleanAttribute,
    ChangeDetectionStrategy,
    Component,
    computed,
    ContentChild,
    ContentChildren,
    ElementRef,
    EventEmitter,
    inject,
    InjectionToken,
    input,
    Input,
    NgModule,
    NgZone,
    numberAttribute,
    Output,
    QueryList,
    TemplateRef,
    ViewChild,
    ViewEncapsulation,
    ViewRef
} from '@angular/core';
import { MotionEvent, MotionOptions } from 'ark-ng/motion';
import { addClass, appendChild, removeClass, setAttribute, uuid } from 'ark-ng/utils';
import { ArkTemplate, SharedModule } from 'ark-ng/api';
import { BaseComponent, PARENT_INSTANCE } from 'ark-ng/basecomponent';
import { Bind } from 'ark-ng/bind';
import { Button, ButtonProps } from 'ark-ng/button';
import { blockBodyScroll, unblockBodyScroll } from 'ark-ng/dom';
import { FocusTrapModule } from 'ark-ng/focustrap';
import { TimesIcon } from 'ark-ng/icons';
import { MotionModule } from 'ark-ng/motion';
import { Nullable, VoidListener } from 'ark-ng/ts-helpers';
import { DrawerPassThrough } from 'ark-ng/types/drawer';
import { ZIndexUtils } from 'ark-ng/utils';
import { DrawerStyle } from './style/drawerstyle';

const DRAWER_INSTANCE = new InjectionToken<Drawer>('DRAWER_INSTANCE');

/**
 * Sidebar is a panel component displayed as an overlay at the edges of the screen.
 * @group Components
 */
@Component({
    selector: 'ark-drawer',
    standalone: true,
    imports: [CommonModule, Button, TimesIcon, SharedModule, Bind, FocusTrapModule, MotionModule],
    providers: [DrawerStyle, { provide: DRAWER_INSTANCE, useExisting: Drawer }, { provide: PARENT_INSTANCE, useExisting: Drawer }],
    hostDirectives: [Bind],
    template: `
        @if (modalVisible) {
            <div
                #container
                [arkBind]="ptm('root')"
                [arkMotion]="visible"
                [arkMotionAppear]="true"
                [arkMotionEnterActiveClass]="$enterAnimation()"
                [arkMotionLeaveActiveClass]="$leaveAnimation()"
                [arkMotionOptions]="computedMotionOptions()"
                (arkMotionOnBeforeEnter)="onBeforeEnter($event)"
                (arkMotionOnAfterEnter)="onAfterEnter()"
                (arkMotionOnAfterLeave)="onAfterLeave()"
                [class]="cn(cx('root'), styleClass)"
                [style]="style"
                [attr.role]="role"
                [attr.aria-modal]="modal ? 'true' : undefined"
                [attr.aria-label]="ariaLabel"
                [attr.aria-labelledby]="ariaLabelledBy"
                (keydown)="onKeyDown($event)"
                arkFocusTrap
                [attr.data-ark]="dataP"
                [attr.data-ark-open]="visible"
            >
                @if (headlessTemplate || _headlessTemplate) {
                    <ng-container *ngTemplateOutlet="headlessTemplate || _headlessTemplate"></ng-container>
                } @else {
                    <div [arkBind]="ptm('header')" [ngClass]="cx('header')" [attr.data-arkc-section]="'header'">
                        <ng-container *ngTemplateOutlet="headerTemplate || _headerTemplate"></ng-container>
                        <div *ngIf="header" [id]="headerTitleId" [arkBind]="ptm('title')" [class]="cx('title')">{{ header }}</div>
                        <ark-button
                            *ngIf="showCloseIcon"
                            [disabled]="!closable"
                            [pt]="ptm('pcCloseButton')"
                            [ngClass]="cx('pcCloseButton')"
                            (onClick)="close($event)"
                            (keydown.enter)="close($event)"
                            [buttonProps]="closeButtonProps"
                            [ariaLabel]="ariaCloseLabel"
                            [attr.data-arkc-group-section]="'iconcontainer'"
                            [unstyled]="unstyled()"
                        >
                            <ng-template #icon>
                                <svg data-ark-icon="times" *ngIf="!closeIconTemplate && !_closeIconTemplate" [attr.data-arkc-section]="'closeicon'" />
                                <ng-template *ngTemplateOutlet="closeIconTemplate || _closeIconTemplate"></ng-template>
                            </ng-template>
                        </ark-button>
                    </div>

                    <div [arkBind]="ptm('content')" [ngClass]="cx('content')" [attr.data-arkc-section]="'content'">
                        <ng-content></ng-content>
                        <ng-container *ngTemplateOutlet="contentTemplate || _contentTemplate"></ng-container>
                    </div>

                    <ng-container *ngIf="footerTemplate || _footerTemplate">
                        <div [arkBind]="ptm('footer')" [ngClass]="cx('footer')" [attr.data-arkc-section]="'footer'">
                            <ng-container *ngTemplateOutlet="footerTemplate || _footerTemplate"></ng-container>
                        </div>
                    </ng-container>
                }
            </div>
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    encapsulation: ViewEncapsulation.None
})
export class Drawer extends BaseComponent<DrawerPassThrough> {
    componentName = 'Drawer';

    $pcDrawer: Drawer | undefined = inject(DRAWER_INSTANCE, { optional: true, skipSelf: true }) ?? undefined;

    bindDirectiveInstance = inject(Bind, { self: true });

    zone: NgZone = inject(NgZone);

    onAfterViewChecked(): void {
        this.bindDirectiveInstance.setAttrs(this.ptm('host'));

        if (this.container && !this._ariaLabelledBySyncScheduled && this._ariaLabelledByInput === undefined && !this.ariaLabel && !this.hasBuiltInHeaderTitle()) {
            const candidateId = this.resolveDiscoveredAriaLabelledBy();
            if (candidateId !== this._discoveredAriaLabelledBy) {
                this._ariaLabelledBySyncScheduled = true;
                this.zone.runOutsideAngular(() => {
                    Promise.resolve().then(() => {
                        this._ariaLabelledBySyncScheduled = false;
                        this.syncAriaLabelledBy();
                    });
                });
            }
        }
    }
    /**
     * Target element to attach the overlay, valid values are "body" or a local ng-template variable of another element (note: use binding with brackets for template variables, e.g. [appendTo]="mydiv" for a div element having #mydiv as variable name).
     * @defaultValue 'self'
     * @group Props
     */
    appendTo = input<HTMLElement | ElementRef | TemplateRef<any> | 'self' | 'body' | null | undefined | any>(undefined);
    /**
     * The motion options.
     * @group Props
     */
    motionOptions = input<MotionOptions | undefined>(undefined);

    computedMotionOptions = computed<MotionOptions>(() => {
        return {
            ...this.ptm('motion'),
            ...this.motionOptions()
        };
    });
    /**
     * Whether to block scrolling of the document when drawer is active.
     * @group Props
     */
    @Input({ transform: booleanAttribute }) blockScroll: boolean = false;
    /**
     * Inline style of the component.
     * @group Props
     */
    @Input() style: { [klass: string]: any } | null | undefined;
    /**
     * Style class of the component.
     * @group Props
     */
    @Input() styleClass: string | undefined;
    /**
     * Aria label of the close icon.
     * @group Props
     */
    @Input() ariaCloseLabel: string | undefined;
    /**
     * Role attribute of the drawer container.
     * @defaultValue 'dialog'
     * @group Props
     */
    @Input() role: string = 'dialog';
    /**
     * Defines a string that labels the drawer for accessibility.
     * @group Props
     */
    @Input() ariaLabel: string | undefined;
    /**
     * Identifies the element (or elements) that labels the drawer.
     * @group Props
     */
    @Input()
    get ariaLabelledBy(): string | null {
        if (this._ariaLabelledByInput !== undefined) {
            return this._ariaLabelledByInput || null;
        }
        if (this.ariaLabel) {
            return null;
        }
        if (this.hasBuiltInHeaderTitle()) {
            return this.headerTitleId;
        }
        return this._discoveredAriaLabelledBy;
    }
    set ariaLabelledBy(value: string | null | undefined) {
        this._ariaLabelledByInput = value;
    }
    /**
     * Whether to automatically manage layering.
     * @group Props
     */
    @Input({ transform: booleanAttribute }) autoZIndex: boolean = true;
    /**
     * Base zIndex value to use in layering.
     * @group Props
     */
    @Input({ transform: numberAttribute }) baseZIndex: number = 0;
    /**
     * Whether an overlay mask is displayed behind the drawer.
     * @group Props
     */
    @Input({ transform: booleanAttribute }) modal: boolean = true;
    /**
     * Used to pass all properties of the ButtonProps to the Button component.
     * @group Props
     */
    @Input() closeButtonProps: ButtonProps = { severity: 'secondary', text: true, rounded: true };
    /**
     * Whether to dismiss drawer on click of the mask.
     * @group Props
     */
    @Input({ transform: booleanAttribute }) dismissible: boolean = true;
    /**
     * Whether to display the close icon.
     * @group Props
     * @deprecated use 'closable' instead.
     */
    @Input({ transform: booleanAttribute }) showCloseIcon: boolean = true;
    /**
     * Specifies if pressing escape key should hide the drawer.
     * @group Props
     */
    @Input({ transform: booleanAttribute }) closeOnEscape: boolean = true;
    /**
     * Transition options of the animation.
     * @group Props
     * @deprecated since v21.0.0. Use `motionOptions` instead.
     */
    @Input() transitionOptions: string = '150ms cubic-bezier(0, 0, 0.2, 1)';
    /**
     * The visible property is an input that determines the visibility of the component.
     * @defaultValue false
     * @group Props
     */
    @Input() get visible(): boolean {
        return this._visible ?? false;
    }
    set visible(value: boolean) {
        const wasVisible = !!this._visible;
        this._visible = value;

        if (this._visible && !wasVisible) {
            this.capturePreviouslyFocusedElement();
        }

        if (this._visible && !this.modalVisible) {
            this.modalVisible = true;
        }
    }

    /**
     * Specifies the position of the drawer, valid values are "left", "right", "bottom" and "top".
     * @defaultValue 'left'
     * @group Props
     */
    position = input<'left' | 'right' | 'bottom' | 'top' | 'full'>('left');
    /**
     * Adds a close icon to the header to hide the dialog.
     * @defaultValue false
     * @group Props
     */
    fullScreen = input<boolean>(false);

    $enterAnimation = computed(() => (this.fullScreen() ? 'ark-drawer-enter-full' : `ark-drawer-enter-${this.position()}`));

    $leaveAnimation = computed(() => (this.fullScreen() ? 'ark-drawer-leave-full' : `ark-drawer-leave-${this.position()}`));

    /**
     * Title content of the dialog.
     * @group Props
     */
    @Input() header: string | undefined;
    /**
     * Style of the mask.
     * @group Props
     */
    @Input() maskStyle: { [klass: string]: any } | null | undefined;
    /**
     * Whether to display close button.
     * @group Props
     * @defaultValue true
     */
    @Input({ transform: booleanAttribute }) closable: boolean = true;
    /**
     * Guard callback invoked before closing the drawer. Returning false prevents closing.
     * @group Props
     */
    @Input() canClose: (() => boolean) | undefined;
    /**
     * Callback to invoke when dialog is shown.
     * @group Emits
     */
    @Output() onShow: EventEmitter<any> = new EventEmitter<any>();
    /**
     * Callback to invoke when dialog is hidden.
     * @group Emits
     */
    @Output() onHide: EventEmitter<any> = new EventEmitter<any>();
    /**
     * Callback to invoke when dialog visibility is changed.
     * @param {boolean} value - Visible value.
     * @group Emits
     */
    @Output() visibleChange: EventEmitter<boolean> = new EventEmitter<boolean>();

    @ViewChild('container') containerViewChild: ElementRef | undefined;

    @ViewChild('closeButton') closeButtonViewChild: ElementRef | undefined;

    initialized: boolean | undefined;

    _visible: boolean | undefined;

    _position: string = 'left';

    _fullScreen: boolean = false;

    modalVisible: boolean = false;

    container: Nullable<HTMLDivElement>;

    mask: Nullable<HTMLDivElement>;

    maskClickListener: VoidListener;

    documentEscapeListener: VoidListener;

    animationEndListener: VoidListener;

    headerTitleId: string = uuid('ark_id_') + '_header';

    _ariaLabelledByInput: string | null | undefined;

    private _discoveredAriaLabelledBy: string | null = null;

    private _ariaLabelledBySyncScheduled: boolean = false;

    private _isOpen: boolean = false;

    private _hideEmitted: boolean = false;

    private previouslyFocusedElement: HTMLElement | null = null;

    private static readonly OPEN_OVERLAY_SELECTOR = [
        '.ark-select-overlay',
        '.ark-multiselect-overlay',
        '.ark-datepicker-panel:not(.ark-datepicker-panel-inline)',
        '.ark-autocomplete-overlay',
        '.ark-cascadeselect-overlay',
        '.ark-treeselect-overlay',
        '.ark-colorpicker-overlay',
        '.ark-popover',
        '.ark-menu-overlay',
        '.ark-tieredmenu-overlay',
        '.ark-contextmenu',
        '.ql-tooltip:not(.ql-hidden)'
    ].join(', ');

    _componentStyle = inject(DrawerStyle);

    onAfterViewInit() {
        this.initialized = true;
    }
    /**
     * Custom header template.
     * @group Templates
     */
    @ContentChild('header', { descendants: false }) headerTemplate: TemplateRef<void> | undefined;
    /**
     * Custom footer template.
     * @group Templates
     */
    @ContentChild('footer', { descendants: false }) footerTemplate: TemplateRef<void> | undefined;
    /**
     * Custom content template.
     * @group Templates
     */
    @ContentChild('content', { descendants: false }) contentTemplate: TemplateRef<void> | undefined;
    /**
     * Custom close icon template.
     * @group Templates
     */
    @ContentChild('closeicon', { descendants: false }) closeIconTemplate: TemplateRef<void> | undefined;
    /**
     * Custom headless template to replace the entire drawer content.
     * @group Templates
     */
    @ContentChild('headless', { descendants: false }) headlessTemplate: TemplateRef<void> | undefined;

    $appendTo = computed(() => this.appendTo() || this.config.overlayAppendTo());

    _headerTemplate: TemplateRef<void> | undefined;

    _footerTemplate: TemplateRef<void> | undefined;

    _contentTemplate: TemplateRef<void> | undefined;

    _closeIconTemplate: TemplateRef<void> | undefined;

    _headlessTemplate: TemplateRef<void> | undefined;

    @ContentChildren(ArkTemplate) templates: QueryList<ArkTemplate> | undefined;

    onAfterContentInit() {
        this.templates?.forEach((item) => {
            switch (item.getType()) {
                case 'content':
                    this._contentTemplate = item.template;
                    break;
                case 'header':
                    this._headerTemplate = item.template;
                    break;
                case 'footer':
                    this._footerTemplate = item.template;
                    break;
                case 'closeicon':
                    this._closeIconTemplate = item.template;
                    break;
                case 'headless':
                    this._headlessTemplate = item.template;
                    break;

                default:
                    this._contentTemplate = item.template;
                    break;
            }
        });
    }

    private isHeadless(): boolean {
        return Boolean(this.headlessTemplate || this._headlessTemplate);
    }

    private hasBuiltInHeaderTitle(): boolean {
        return !this.isHeadless() && this.header !== null && this.header !== undefined && this.header !== '';
    }

    private resolveDiscoveredAriaLabelledBy(): string | null {
        if (!isPlatformBrowser(this.platformId) || !this.container || this._ariaLabelledByInput !== undefined || this.ariaLabel || this.hasBuiltInHeaderTitle()) {
            return null;
        }

        const heading = this.container.querySelector('h1, h2, h3, [data-ark-drawer-title]') as HTMLElement | null;
        if (heading) {
            if (!heading.id) {
                heading.id = uuid('ark_id_') + '_title';
            }
            return heading.id;
        }

        return null;
    }

    private syncAriaLabelledBy(): void {
        if (!isPlatformBrowser(this.platformId) || !this.container || this._ariaLabelledByInput !== undefined || this.ariaLabel || this.hasBuiltInHeaderTitle()) {
            return;
        }

        const resolvedId = this.resolveDiscoveredAriaLabelledBy();

        if (this._discoveredAriaLabelledBy !== resolvedId) {
            this._discoveredAriaLabelledBy = resolvedId;
            if (resolvedId) {
                this.renderer.setAttribute(this.container, 'aria-labelledby', resolvedId);
            } else {
                this.renderer.removeAttribute(this.container, 'aria-labelledby');
            }
            if (!(this.cd as ViewRef).destroyed) {
                this.cd.markForCheck();
            }
        }
    }

    private capturePreviouslyFocusedElement(): void {
        if (!isPlatformBrowser(this.platformId)) {
            return;
        }

        const activeEl = this.document?.activeElement;
        if (activeEl instanceof HTMLElement && activeEl !== this.document.body && activeEl !== this.document.documentElement && !this.container?.contains(activeEl)) {
            this.previouslyFocusedElement = activeEl;
        }
    }

    private restoreFocus(leavingContainer: Nullable<HTMLElement>): void {
        if (!isPlatformBrowser(this.platformId)) {
            return;
        }

        const elementToFocus = this.previouslyFocusedElement;
        this.previouslyFocusedElement = null;

        if (!elementToFocus || !elementToFocus.isConnected) {
            return;
        }

        const currentActive = this.document?.activeElement;
        const shouldRestore = !currentActive || currentActive === this.document.body || currentActive === this.document.documentElement || (leavingContainer && leavingContainer.contains(currentActive));

        if (shouldRestore) {
            elementToFocus.focus();
        }
    }

    private hasOpenOverlay(): boolean {
        if (!isPlatformBrowser(this.platformId)) {
            return false;
        }

        const container = this.container;
        const doc = container?.ownerDocument || this.document;
        if (!doc) {
            return false;
        }

        const overlays = doc.querySelectorAll<HTMLElement>(Drawer.OPEN_OVERLAY_SELECTOR);
        if (!overlays.length) {
            return false;
        }

        const win = doc.defaultView;
        const containerZIndex = container ? parseInt(container.style.zIndex || win?.getComputedStyle(container).zIndex || '', 10) : NaN;

        for (let i = 0; i < overlays.length; i++) {
            const overlay = overlays[i];
            if (!overlay.isConnected || (container && (overlay === container || overlay.contains(container)))) {
                continue;
            }
            if (overlay.hidden || overlay.getAttribute('aria-hidden') === 'true') {
                continue;
            }
            const style = win?.getComputedStyle(overlay);
            if (style && (style.display === 'none' || style.visibility === 'hidden')) {
                continue;
            }
            if (container && container.contains(overlay)) {
                return true;
            }
            const overlayZIndex = parseInt(overlay.style.zIndex || style?.zIndex || '', 10);
            if (isNaN(overlayZIndex) || isNaN(containerZIndex) || overlayZIndex >= containerZIndex) {
                return true;
            }
        }

        return false;
    }

    private isTopMostModal(): boolean {
        if (!this.container) {
            return false;
        }
        if (!this.autoZIndex) {
            return true;
        }
        const containerZIndex = parseInt(this.container.style.zIndex, 10);
        const currentZIndex = ZIndexUtils.getCurrent();
        if (isNaN(containerZIndex)) {
            return !currentZIndex;
        }
        return containerZIndex === ZIndexUtils.get(this.container) && (!currentZIndex || containerZIndex >= currentZIndex);
    }

    onKeyDown(event: KeyboardEvent) {
        if (event.key === 'Escape' || event.code === 'Escape') {
            if (event.defaultPrevented || !this.closeOnEscape || !this.closable || this.hasOpenOverlay() || !this.isTopMostModal()) {
                return;
            }
            event.stopPropagation();
            this.close(event);
        }
    }

    show() {
        this._isOpen = true;
        this._hideEmitted = false;
        this.container?.setAttribute(this.$attrSelector, '');

        if (this.autoZIndex) {
            ZIndexUtils.set('modal', this.container, this.baseZIndex || this.config.zIndex.modal);
        }

        if (this.modal) {
            this.enableModality();
        }

        this.onShow.emit({});
        this.visibleChange.emit(true);
    }

    hide(emit: boolean = true) {
        if (emit && !this._hideEmitted) {
            this._hideEmitted = true;
            this.onHide.emit({});
        }

        if (this.modal) {
            this.disableModality();
        }
    }

    close(event: Event) {
        if (!this.closable || this.canClose?.() === false) {
            return;
        }
        this.hide();
        this.visibleChange.emit(false);
        this.cd.markForCheck();
        event.preventDefault();
    }

    enableModality() {
        const activeDrawers = this.document.querySelectorAll('[data-ark-open="true"]');
        const activeDrawersLength = activeDrawers.length;
        const zIndex = activeDrawersLength == 1 ? String(parseInt((this.container as HTMLDivElement).style.zIndex) - 1) : String(parseInt((activeDrawers[activeDrawersLength - 1] as HTMLElement).style.zIndex) - 1);

        if (!this.mask) {
            this.mask = this.renderer.createElement('div');

            if (this.mask) {
                const style = `z-index: ${zIndex};${this.getMaskStyle()}`;
                setAttribute(this.mask, 'style', style);
                setAttribute(this.mask, 'data-ark', this.dataP);
                addClass(this.mask, this.cx('mask'));
            }

            this.maskClickListener = this.renderer.listen(this.mask, 'click', (event: any) => {
                if (this.dismissible && this.closable) {
                    this.close(event);
                }
            });

            this.renderer.appendChild(this.document.body, this.mask);
            if (this.blockScroll) {
                blockBodyScroll();
            }
        }
    }

    getMaskStyle() {
        return this.maskStyle
            ? Object.entries(this.maskStyle)
                  .map(([key, value]) => `${key}: ${value}`)
                  .join('; ')
            : '';
    }

    disableModality() {
        if (this.mask) {
            !this.$unstyled() && removeClass(this.mask, 'ark-overlay-mask-enter-active');
            !this.$unstyled() && addClass(this.mask, 'ark-overlay-mask-leave-active');
            this.animationEndListener = this.renderer.listen(this.mask, 'animationend', this.destroyModal.bind(this));
        }
    }

    destroyModal() {
        this.unbindMaskClickListener();

        if (this.mask) {
            this.renderer.removeChild(this.document.body, this.mask);
        }

        if (this.blockScroll) {
            unblockBodyScroll();
        }

        this.unbindAnimationEndListener();
        this.mask = null;
    }

    onBeforeEnter(event: MotionEvent) {
        if (!this.previouslyFocusedElement) {
            this.capturePreviouslyFocusedElement();
        }

        this.container = event.element as HTMLDivElement;
        this.appendContainer();
        this.show();
        this.bindDocumentEscapeListener();
    }

    onAfterEnter() {
        this.syncAriaLabelledBy();
    }

    onAfterLeave() {
        const leavingContainer = this.container;
        if (this._isOpen && !this._hideEmitted) {
            this.hide(true);
        } else {
            this.hide(false);
        }
        this._isOpen = false;
        this._discoveredAriaLabelledBy = null;
        ZIndexUtils.clear(this.container);
        this.unbindGlobalListeners();
        this.modalVisible = false;
        this.container = null;
        this.restoreFocus(leavingContainer);
        this.cd.markForCheck();
    }

    appendContainer() {
        if (this.$appendTo() && this.$appendTo() !== 'self') {
            if (this.$appendTo() === 'body') {
                appendChild(this.document.body, this.container!);
            } else {
                appendChild(this.$appendTo(), this.container!);
            }
        }
    }

    bindDocumentEscapeListener() {
        if (this.documentEscapeListener) {
            return;
        }

        const documentTarget: any = this.el ? this.el.nativeElement.ownerDocument : this.document;

        this.documentEscapeListener = this.renderer.listen(documentTarget, 'keydown', (event: KeyboardEvent) => {
            if (event.key === 'Escape' || event.code === 'Escape' || event.which == 27) {
                if (event.defaultPrevented || !this.closeOnEscape || !this.closable || this.hasOpenOverlay() || !this.isTopMostModal()) {
                    return;
                }
                this.close(event);
            }
        });
    }

    unbindDocumentEscapeListener() {
        if (this.documentEscapeListener) {
            this.documentEscapeListener();
            this.documentEscapeListener = null;
        }
    }

    unbindMaskClickListener() {
        if (this.maskClickListener) {
            this.maskClickListener();
            this.maskClickListener = null;
        }
    }

    unbindGlobalListeners() {
        this.unbindMaskClickListener();
        this.unbindDocumentEscapeListener();
    }

    unbindAnimationEndListener() {
        if (this.animationEndListener && this.mask) {
            this.animationEndListener();
            this.animationEndListener = null;
        }
    }

    onDestroy() {
        this.initialized = false;

        if (this.visible && this.modal) {
            this.destroyModal();
        }

        if (this.$appendTo() && this.container) {
            this.renderer.appendChild(this.el.nativeElement, this.container);
        }

        if (this.container && this.autoZIndex) {
            ZIndexUtils.clear(this.container);
        }

        this.container = null;
        this.unbindGlobalListeners();
        this.unbindAnimationEndListener();
    }

    get dataP() {
        return this.cn({
            'full-screen': this.position() === 'full',
            [this.position()]: this.position(),
            open: this.visible,
            modal: this.modal
        });
    }
}

@NgModule({
    imports: [Drawer, SharedModule],
    exports: [Drawer, SharedModule]
})
export class DrawerModule {}
