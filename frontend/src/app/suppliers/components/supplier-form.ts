import { Component, ElementRef, inject, input, linkedSignal, output, signal, effect } from '@angular/core';
import { FieldErrors, validateSupplierInput } from '../models/supplier-validation';
import { SUPPLIER_STATUSES, SupplierField, SupplierInput } from '../models/supplier.model';

interface TextField {
  field: Exclude<SupplierField, 'status'>;
  label: string;
  required: boolean;
  type: string;
}

/** Field order is also the order used to find the "first invalid field". */
const FIELDS_BEFORE_STATUS: TextField[] = [
  { field: 'companyName', label: 'Company name', required: true, type: 'text' },
  { field: 'contactName', label: 'Contact name', required: false, type: 'text' },
  { field: 'email', label: 'Email', required: true, type: 'email' },
  { field: 'phone', label: 'Phone', required: false, type: 'text' },
  { field: 'address', label: 'Address', required: false, type: 'text' },
  { field: 'category', label: 'Category', required: false, type: 'text' },
];

const FIELD_ORDER: SupplierField[] = [...FIELDS_BEFORE_STATUS.map((f) => f.field), 'status'];

@Component({
  selector: 'app-supplier-form',
  template: `
    <form novalidate (submit)="submit($event)" class="supplier-form">
      @for (f of textFields; track f.field) {
        <div class="form-row">
          <label [for]="'field-' + f.field">{{ f.label }}@if (f.required) { <span aria-hidden="true"> *</span> }</label>
          <input
            [id]="'field-' + f.field"
            [type]="f.type"
            autocomplete="off"
            [attr.aria-required]="f.required ? 'true' : null"
            [attr.aria-invalid]="errors()[f.field] ? 'true' : null"
            [attr.aria-describedby]="errors()[f.field] ? 'field-' + f.field + '-error' : null"
            [value]="model()[f.field]"
            (input)="setText(f.field, $any($event.target).value)"
          />
          @if (errors()[f.field]; as message) {
            <p class="field-error" [id]="'field-' + f.field + '-error'">{{ message }}</p>
          }
        </div>
      }
      <div class="form-row">
        <label for="field-status">Status</label>
        <select
          id="field-status"
          [attr.aria-invalid]="errors().status ? 'true' : null"
          [attr.aria-describedby]="errors().status ? 'field-status-error' : null"
          [value]="model().status"
          (change)="setStatus($any($event.target).value)"
        >
          @for (s of statuses; track s) {
            <option [value]="s" [selected]="s === model().status">{{ s }}</option>
          }
        </select>
        @if (errors().status; as message) {
          <p class="field-error" id="field-status-error">{{ message }}</p>
        }
      </div>
      <div class="actions">
        <button type="button" class="cancel-button" [disabled]="saving()" (click)="cancel.emit()">Cancel</button>
        <button type="submit" class="save-button primary" [disabled]="saving()">
          {{ saving() ? 'Saving…' : 'Save' }}
        </button>
      </div>
    </form>
  `,
})
export class SupplierForm {
  readonly value = input.required<SupplierInput>();
  readonly saving = input<boolean>(false);
  /** Field messages from the backend (400 or 409); they replace the current messages and take focus. */
  readonly serverErrors = input<FieldErrors>({});
  readonly save = output<SupplierInput>();
  readonly cancel = output<void>();

  protected readonly textFields = FIELDS_BEFORE_STATUS;
  protected readonly statuses = SUPPLIER_STATUSES;
  protected readonly model = linkedSignal<SupplierInput>(() => ({ ...this.value() }));
  protected readonly errors = signal<FieldErrors>({});

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor() {
    effect(() => {
      const fromServer = this.serverErrors();
      if (Object.keys(fromServer).length > 0) {
        this.errors.set(fromServer);
        this.focusFirstInvalid(fromServer);
      }
    });
  }

  protected setText(field: Exclude<SupplierField, 'status'>, text: string): void {
    this.model.update((current) => ({ ...current, [field]: text }));
  }

  protected setStatus(status: string): void {
    this.model.update((current) => ({ ...current, status: status as SupplierInput['status'] }));
  }

  protected submit(event: Event): void {
    event.preventDefault();
    if (this.saving()) {
      return;
    }
    const { value, errors } = validateSupplierInput(this.model());
    this.errors.set(errors);
    if (Object.keys(errors).length > 0) {
      this.focusFirstInvalid(errors);
      return;
    }
    this.save.emit(value);
  }

  private focusFirstInvalid(errors: FieldErrors): void {
    const first = FIELD_ORDER.find((field) => errors[field]);
    if (first) {
      this.host.nativeElement.querySelector<HTMLElement>(`#field-${first}`)?.focus();
    }
  }
}
