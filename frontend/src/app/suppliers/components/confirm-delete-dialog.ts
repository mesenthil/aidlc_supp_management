import { AfterViewInit, Component, ElementRef, OnDestroy, inject, input, output } from '@angular/core';

/**
 * Modal delete confirmation. Focus starts on Cancel, Tab stays inside the dialog, Escape cancels,
 * and focus returns to the control that opened it when the dialog goes away.
 */
@Component({
  selector: 'app-confirm-delete-dialog',
  template: `
    <div class="dialog-backdrop">
      <div
        class="dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-dialog-title"
        aria-describedby="delete-dialog-text"
        tabindex="-1"
        (keydown)="onKeydown($event)"
      >
        <h2 id="delete-dialog-title">Delete supplier?</h2>
        <p id="delete-dialog-text">{{ supplierName() }} will be permanently removed.</p>
        <div class="actions">
          <button type="button" class="cancel" [disabled]="busy()" (click)="cancel.emit()">Cancel</button>
          <button type="button" class="danger confirm" [disabled]="busy()" (click)="confirm.emit()">
            {{ busy() ? 'Deleting…' : 'Delete' }}
          </button>
        </div>
      </div>
    </div>
  `,
})
export class ConfirmDeleteDialog implements AfterViewInit, OnDestroy {
  readonly supplierName = input.required<string>();
  readonly busy = input<boolean>(false);
  readonly confirm = output<void>();
  readonly cancel = output<void>();

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private opener: HTMLElement | null = document.activeElement as HTMLElement | null;

  ngAfterViewInit(): void {
    this.host.nativeElement.querySelector<HTMLButtonElement>('button.cancel')?.focus();
  }

  ngOnDestroy(): void {
    if (this.opener && this.opener.isConnected) {
      this.opener.focus();
    }
    this.opener = null;
  }

  onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      event.preventDefault();
      if (!this.busy()) {
        this.cancel.emit();
      }
      return;
    }
    if (event.key !== 'Tab') {
      return;
    }
    const root = this.host.nativeElement;
    const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>('button:not([disabled])'));
    if (buttons.length === 0) {
      event.preventDefault();
      root.querySelector<HTMLElement>('.dialog')?.focus();
      return;
    }
    const first = buttons[0];
    const last = buttons[buttons.length - 1];
    const active = document.activeElement;
    if (event.shiftKey && (active === first || !buttons.includes(active as HTMLButtonElement))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (active === last || !buttons.includes(active as HTMLButtonElement))) {
      event.preventDefault();
      first.focus();
    }
  }
}
