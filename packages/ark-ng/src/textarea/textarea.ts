import { booleanAttribute, computed, Directive, effect, EventEmitter, HostListener, inject, InjectionToken, input, Input, NgModule, Output, signal } from '@angular/core';
import { NgControl, Validators } from '@angular/forms';
import { PARENT_INSTANCE } from 'ark-ng/basecomponent';
import { BaseModelHolder } from 'ark-ng/basemodelholder';
import { Bind } from 'ark-ng/bind';
import { Fluid } from 'ark-ng/fluid';
import { TextareaPassThrough } from 'ark-ng/types/textarea';
import { Subscription } from 'rxjs';
import { TextareaStyle } from './style/textareastyle';

const TEXTAREA_INSTANCE = new InjectionToken<Textarea>('TEXTAREA_INSTANCE');

/**
 * Textarea adds styling and autoResize functionality to standard textarea element.
 * @group Components
 */
@Directive({
    selector: '[arkTextarea], [arkInputTextarea]',
    standalone: true,
    host: {
        '[class]': "cx('root')",
        '[attr.aria-invalid]': "$invalid() ? 'true' : null"
    },
    providers: [TextareaStyle, { provide: TEXTAREA_INSTANCE, useExisting: Textarea }, { provide: PARENT_INSTANCE, useExisting: Textarea }],
    hostDirectives: [Bind]
})
export class Textarea extends BaseModelHolder<TextareaPassThrough> {
    componentName = 'Textarea';

    bindDirectiveInstance = inject(Bind, { self: true });

    $pcTextarea: Textarea | undefined = inject(TEXTAREA_INSTANCE, { optional: true, skipSelf: true }) ?? undefined;

    /**
     * Used to pass attributes to DOM elements inside the Textarea component.
     * @defaultValue undefined
     * @group Props
     */
    arkTextareaPT = input<TextareaPassThrough>();
    /**
     * Indicates whether the component should be rendered without styles.
     * @defaultValue undefined
     * @group Props
     */
    arkTextareaUnstyled = input<boolean | undefined>();

    /**
     * When present, textarea size changes as being typed.
     * @group Props
     */
    @Input({ transform: booleanAttribute }) autoResize: boolean | undefined;
    /**
     * Defines the size of the component.
     * @group Props
     */
    @Input() arkSize: 'large' | 'small';
    /**
     * Specifies the input variant of the component.
     * @defaultValue undefined
     * @group Props
     */
    variant = input<'filled' | 'outlined' | undefined>();
    /**
     * Spans 100% width of the container when enabled.
     * @defaultValue undefined
     * @group Props
     */
    fluid = input(undefined, { transform: booleanAttribute });
    /**
     * When present, it specifies that the component should have invalid state style.
     * @defaultValue false
     * @group Props
     */
    invalid = input(undefined, { transform: booleanAttribute });

    $variant = computed(() => this.variant() || this.config.inputVariant());

    _controlRequired = signal<boolean>(false);

    _controlInvalid = signal<boolean>(false);

    $required = computed(() => this._controlRequired());

    $invalid = computed(() => this.invalid() ?? this._controlInvalid());

    private _appliedRequiredAttr = false;

    private _appliedAriaRequiredAttr = false;
    /**
     * Callback to invoke on textarea resize.
     * @param {(Event | {})} event - Custom resize event.
     * @group Emits
     */
    @Output() onResize: EventEmitter<Event | {}> = new EventEmitter<Event | {}>();

    ngControlSubscription: Subscription | undefined;

    _componentStyle = inject(TextareaStyle);

    ngControl = inject(NgControl, { optional: true, self: true });

    pcFluid: Fluid | null = inject(Fluid, { optional: true, host: true, skipSelf: true });

    get hasFluid() {
        return this.fluid() ?? !!this.pcFluid;
    }

    constructor() {
        super();
        effect(() => {
            const pt = this.arkTextareaPT();
            pt && this.directivePT.set(pt);
        });

        effect(() => {
            this.arkTextareaUnstyled() && this.directiveUnstyled.set(this.arkTextareaUnstyled());
        });
    }

    onInit() {
        if (this.ngControl) {
            this.ngControlSubscription = (this.ngControl as any).valueChanges.subscribe(() => {
                this.updateState();
            });
        }
    }

    private _syncNgControlState() {
        if (!this.ngControl) {
            return;
        }

        const ctrl = this.ngControl.control;
        const isReq = !!ctrl?.hasValidator?.(Validators.required);
        const isInv = !!(this.ngControl.invalid && (this.ngControl.dirty || this.ngControl.touched));

        if (this._controlRequired() !== isReq) {
            this._controlRequired.set(isReq);
        }

        if (this._controlInvalid() !== isInv) {
            this._controlInvalid.set(isInv);
        }

        const el = this.el?.nativeElement as HTMLElement | undefined;
        if (el) {
            if (isReq) {
                if (!el.hasAttribute('required')) {
                    this.renderer.setAttribute(el, 'required', '');
                    this._appliedRequiredAttr = true;
                }
                if (!el.hasAttribute('aria-required')) {
                    this.renderer.setAttribute(el, 'aria-required', 'true');
                    this._appliedAriaRequiredAttr = true;
                }
            } else {
                if (this._appliedRequiredAttr) {
                    this.renderer.removeAttribute(el, 'required');
                    this._appliedRequiredAttr = false;
                }
                if (this._appliedAriaRequiredAttr) {
                    this.renderer.removeAttribute(el, 'aria-required');
                    this._appliedAriaRequiredAttr = false;
                }
            }
        }
    }

    onDoCheck() {
        this._syncNgControlState();
    }

    onAfterViewInit() {
        this._syncNgControlState();
        if (this.autoResize) this.resize();

        this.cd.detectChanges();
    }

    onAfterViewChecked() {
        this.bindDirectiveInstance.setAttrs(this.ptms(['host', 'root']));
        if (this.autoResize) {
            this.resize();
        }
        this.writeModelValue(this.ngControl?.value ?? this.el.nativeElement.value);
    }

    @HostListener('input', ['$event'])
    onInput(e: Event) {
        this.writeModelValue((e.target as HTMLTextAreaElement)?.value);
        this.updateState();
    }

    resize(event?: Event) {
        this.el.nativeElement.style.height = 'auto';
        this.el.nativeElement.style.height = this.el.nativeElement.scrollHeight + 'px';

        if (parseFloat(this.el.nativeElement.style.height) >= parseFloat(this.el.nativeElement.style.maxHeight)) {
            this.el.nativeElement.style.overflowY = 'scroll';
            this.el.nativeElement.style.height = this.el.nativeElement.style.maxHeight;
        } else {
            this.el.nativeElement.style.overflow = 'hidden';
        }

        this.onResize.emit(event || {});
    }

    updateState() {
        if (this.autoResize) {
            this.resize();
        }
    }

    onDestroy() {
        if (this.ngControlSubscription) {
            this.ngControlSubscription.unsubscribe();
        }
    }
}

@NgModule({
    imports: [Textarea],
    exports: [Textarea]
})
export class TextareaModule {}
