import { booleanAttribute, computed, Directive, input, signal } from '@angular/core';
import { ControlValueAccessor, NgControl, Validators } from '@angular/forms';
import { BaseModelHolder } from 'ark-ng/basemodelholder';

@Directive({ standalone: true })
export class BaseEditableHolder<PT = any> extends BaseModelHolder<PT> implements ControlValueAccessor {
    /**
     * There must be a value (if set).
     * @defaultValue false
     * @group Props
     */
    required = input(undefined, { transform: booleanAttribute });
    /**
     * When present, it specifies that the component should have invalid state style.
     * @defaultValue false
     * @group Props
     */
    invalid = input(undefined, { transform: booleanAttribute });
    /**
     * When present, it specifies that the component should have disabled state style.
     * @defaultValue false
     * @group Props
     */
    disabled = input(undefined, { transform: booleanAttribute });
    /**
     * When present, it specifies that the name of the input.
     * @defaultValue undefined
     * @group Props
     */
    name = input<string | undefined>();

    _disabled = signal<boolean>(false);

    _controlRequired = signal<boolean>(false);

    _controlInvalid = signal<boolean>(false);

    $disabled = computed(() => this.disabled() || this._disabled());

    $required = computed(() => this.required() ?? this._controlRequired());

    $invalid = computed(() => this.invalid() ?? this._controlInvalid());

    private _ngControlResolved = false;

    private _ngControl: NgControl | null = null;

    onModelChange: Function = () => {};

    onModelTouched: Function = () => {};

    protected _syncNgControlState() {
        if (!this._ngControlResolved) {
            this._ngControlResolved = true;
            this._ngControl = this.injector.get(NgControl, null, { optional: true, self: true });
        }

        const ctrl = this._ngControl?.control;
        const isReq = !!ctrl?.hasValidator?.(Validators.required);
        const isInv = !!(this._ngControl?.invalid && (this._ngControl?.dirty || this._ngControl?.touched));

        if (this._controlRequired() !== isReq) {
            this._controlRequired.set(isReq);
        }

        if (this._controlInvalid() !== isInv) {
            this._controlInvalid.set(isInv);
        }
    }

    override ngDoCheck() {
        this._syncNgControlState();
        super.ngDoCheck();
    }

    writeDisabledState(value: boolean) {
        this._disabled.set(value);
    }

    writeControlValue(value: any, setModelValue?: (value: any) => void) {
        // NOOP - this method should be overridden in the derived classes
    }

    /**** Angular ControlValueAccessors ****/
    writeValue(value: any) {
        this.writeControlValue(value, this.writeModelValue.bind(this));
    }

    registerOnChange(fn: Function) {
        this.onModelChange = fn;
    }

    registerOnTouched(fn: Function) {
        this.onModelTouched = fn;
    }

    setDisabledState(val: boolean) {
        this.writeDisabledState(val);
        this.cd.markForCheck();
    }
}
