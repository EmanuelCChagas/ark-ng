import { booleanAttribute, computed, Directive, effect, HostListener, inject, InjectionToken, input, Input, NgModule, signal } from '@angular/core';
import { NgControl, Validators } from '@angular/forms';
import { PARENT_INSTANCE } from 'ark-ng/basecomponent';
import { BaseModelHolder } from 'ark-ng/basemodelholder';
import { Bind } from 'ark-ng/bind';
import { Fluid } from 'ark-ng/fluid';
import { InputTextPassThrough } from 'ark-ng/types/inputtext';
import { InputTextStyle } from './style/inputtextstyle';

const INPUTTEXT_INSTANCE = new InjectionToken<InputText>('INPUTTEXT_INSTANCE');

/**
 * InputText directive is an extension to standard input element with theming.
 * @group Components
 */
@Directive({
    selector: '[arkInputText]',
    standalone: true,
    host: {
        '[class]': "cx('root')",
        '[attr.aria-invalid]': "$invalid() ? 'true' : null",
        '[attr.data-ark]': 'dataP'
    },
    providers: [InputTextStyle, { provide: INPUTTEXT_INSTANCE, useExisting: InputText }, { provide: PARENT_INSTANCE, useExisting: InputText }],
    hostDirectives: [Bind]
})
export class InputText extends BaseModelHolder<InputTextPassThrough> {
    componentName = 'InputText';

    @Input() hostName: any = '';

    /**
     * Used to pass attributes to DOM elements inside the InputText component.
     * @defaultValue undefined
     * @deprecated use arkInputTextPT instead.
     * @group Props
     */
    ptInputText = input<InputTextPassThrough>();
    /**
     * Used to pass attributes to DOM elements inside the InputText component.
     * @defaultValue undefined
     * @group Props
     */
    arkInputTextPT = input<InputTextPassThrough>();
    /**
     * Indicates whether the component should be rendered without styles.
     * @defaultValue undefined
     * @group Props
     */
    arkInputTextUnstyled = input<boolean | undefined>();

    bindDirectiveInstance = inject(Bind, { self: true });

    $pcInputText: InputText | undefined = inject(INPUTTEXT_INSTANCE, { optional: true, skipSelf: true }) ?? undefined;

    ngControl = inject(NgControl, { optional: true, self: true });

    pcFluid: Fluid | null = inject(Fluid, { optional: true, host: true, skipSelf: true });

    /**
     * Defines the size of the component.
     * @group Props
     */
    @Input('arkSize') arkSize: 'large' | 'small' | undefined;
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

    _componentStyle = inject(InputTextStyle);

    constructor() {
        super();
        effect(() => {
            const pt = this.ptInputText() || this.arkInputTextPT();
            pt && this.directivePT.set(pt);
        });

        effect(() => {
            this.arkInputTextUnstyled() && this.directiveUnstyled.set(this.arkInputTextUnstyled());
        });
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

    onAfterViewInit() {
        this._syncNgControlState();
        this.writeModelValue(this.ngControl?.value ?? this.el.nativeElement.value);
        this.cd.detectChanges();
    }

    onAfterViewChecked(): void {
        this.bindDirectiveInstance.setAttrs(this.ptm('root'));
    }

    onDoCheck() {
        this._syncNgControlState();
        this.writeModelValue(this.ngControl?.value ?? this.el.nativeElement.value);
    }

    @HostListener('input')
    onInput() {
        this.writeModelValue(this.ngControl?.value ?? this.el.nativeElement.value);
    }

    get hasFluid() {
        return this.fluid() ?? !!this.pcFluid;
    }

    get dataP() {
        return this.cn({
            invalid: this.$invalid(),
            fluid: this.hasFluid,
            filled: this.$variant() === 'filled',
            [this.arkSize as string]: this.arkSize
        });
    }
}

@NgModule({
    imports: [InputText],
    exports: [InputText]
})
export class InputTextModule {}
