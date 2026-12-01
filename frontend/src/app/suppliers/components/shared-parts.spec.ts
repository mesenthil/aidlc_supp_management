import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Banner } from './banner';
import { ConfirmDeleteDialog } from './confirm-delete-dialog';
import { StateMessage } from './state-message';

@Component({
  imports: [ConfirmDeleteDialog],
  template: `
    <button type="button" id="opener" (click)="open.set(true)">Open</button>
    @if (open()) {
      <app-confirm-delete-dialog
        supplierName="Acme Ltd"
        [busy]="busy()"
        (confirm)="confirmed = confirmed + 1"
        (cancel)="open.set(false); cancelled = cancelled + 1"
      />
    }
  `,
})
class DialogHost {
  readonly open = signal(false);
  readonly busy = signal(false);
  confirmed = 0;
  cancelled = 0;
}

describe('ConfirmDeleteDialog', () => {
  let fixture: ComponentFixture<DialogHost>;
  let root: HTMLElement;

  const q = <T extends HTMLElement>(selector: string) => root.querySelector<T>(selector)!;

  async function openDialog(): Promise<void> {
    q('#opener').focus();
    q('#opener').click();
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  }

  beforeEach(() => {
    TestBed.configureTestingModule({});
    fixture = TestBed.createComponent(DialogHost);
    root = fixture.nativeElement;
    fixture.detectChanges();
  });

  it('has dialog semantics, names the supplier and focuses Cancel first', async () => {
    await openDialog();
    const dialog = q('[role="dialog"]');
    expect(dialog.getAttribute('aria-modal')).toBe('true');
    expect(dialog.textContent).toContain('Acme Ltd will be permanently removed.');
    expect(document.activeElement).toBe(q('button.cancel'));
  });

  it('emits cancel on Escape and returns focus to the opener', async () => {
    await openDialog();
    q('[role="dialog"]').dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    fixture.detectChanges();
    await fixture.whenStable();
    expect(fixture.componentInstance.cancelled).toBe(1);
    expect(root.querySelector('[role="dialog"]')).toBeNull();
    expect(document.activeElement).toBe(q('#opener'));
  });

  it('emits confirm and cancel from the buttons', async () => {
    await openDialog();
    q('button.confirm').click();
    expect(fixture.componentInstance.confirmed).toBe(1);
    q('button.cancel').click();
    expect(fixture.componentInstance.cancelled).toBe(1);
  });

  it('keeps Tab inside the dialog in both directions', async () => {
    await openDialog();
    const dialog = q('[role="dialog"]');
    q('button.confirm').focus();
    const forward = new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    dialog.dispatchEvent(forward);
    expect(forward.defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(q('button.cancel'));

    const backward = new KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true, cancelable: true });
    dialog.dispatchEvent(backward);
    expect(backward.defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(q('button.confirm'));
  });

  it('lets Tab move normally between the two buttons', async () => {
    await openDialog();
    const event = new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    q('[role="dialog"]').dispatchEvent(event);
    expect(event.defaultPrevented).toBe(false);
  });

  it('disables both buttons and shows Deleting… while busy; Escape does nothing', async () => {
    await openDialog();
    fixture.componentInstance.busy.set(true);
    fixture.detectChanges();
    expect(q<HTMLButtonElement>('button.cancel').disabled).toBe(true);
    expect(q<HTMLButtonElement>('button.confirm').disabled).toBe(true);
    expect(q('button.confirm').textContent).toContain('Deleting…');
    const tab = new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    q('[role="dialog"]').dispatchEvent(tab);
    expect(tab.defaultPrevented).toBe(true);
    q('[role="dialog"]').dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    expect(fixture.componentInstance.cancelled).toBe(0);
  });
});

describe('Banner', () => {
  it('renders a success banner as role=status with a Success: prefix and is dismissible', () => {
    const fixture = TestBed.createComponent(Banner);
    fixture.componentRef.setInput('type', 'success');
    fixture.componentRef.setInput('text', 'Supplier saved.');
    let dismissed = false;
    fixture.componentInstance.dismiss.subscribe(() => (dismissed = true));
    fixture.detectChanges();
    const root: HTMLElement = fixture.nativeElement;
    expect(root.querySelector('[role="status"]')?.textContent).toContain('Success: Supplier saved.');
    root.querySelector<HTMLButtonElement>('button')!.click();
    expect(dismissed).toBe(true);
  });

  it('renders a failure banner as role=alert with an Error: prefix', () => {
    const fixture = TestBed.createComponent(Banner);
    fixture.componentRef.setInput('type', 'failure');
    fixture.componentRef.setInput('text', 'Could not save: boom');
    fixture.detectChanges();
    const root: HTMLElement = fixture.nativeElement;
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('Error: Could not save: boom');
    expect(root.querySelector('[role="status"]')).toBeNull();
  });
});

describe('StateMessage', () => {
  beforeEach(() => TestBed.configureTestingModule({ providers: [provideRouter([])] }));

  function create(kind: string, text: string, detail = ''): ComponentFixture<StateMessage> {
    const fixture = TestBed.createComponent(StateMessage);
    fixture.componentRef.setInput('kind', kind);
    fixture.componentRef.setInput('text', text);
    fixture.componentRef.setInput('detail', detail);
    fixture.detectChanges();
    return fixture;
  }

  it('shows loading text as a status', () => {
    const root: HTMLElement = create('loading', 'Loading suppliers…').nativeElement;
    expect(root.querySelector('[role="status"]')?.textContent).toContain('Loading suppliers…');
  });

  it('shows failed text, detail and a Retry button that emits retry', () => {
    const fixture = create('failed', 'Could not load suppliers.', 'Cannot reach the backend.');
    let retried = false;
    fixture.componentInstance.retry.subscribe(() => (retried = true));
    const root: HTMLElement = fixture.nativeElement;
    expect(root.textContent).toContain('Cannot reach the backend.');
    root.querySelector<HTMLButtonElement>('button')!.click();
    expect(retried).toBe(true);
  });

  it('offers a Clear button for no matches and emits clear', () => {
    const fixture = create('no-matches', 'No suppliers match your search or filter.');
    let cleared = false;
    fixture.componentInstance.clear.subscribe(() => (cleared = true));
    (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>('button')!.click();
    expect(cleared).toBe(true);
  });

  it('links to the add page for empty and back to the list for not found', () => {
    const empty: HTMLElement = create('empty', 'No suppliers yet.').nativeElement;
    expect(empty.querySelector('a')?.getAttribute('href')).toBe('/suppliers/new');
    const notFound: HTMLElement = create('not-found', 'Supplier not found.').nativeElement;
    expect(notFound.querySelector('a')?.textContent).toContain('Back to suppliers');
    expect(notFound.querySelector('a')?.getAttribute('href')).toBe('/suppliers');
  });
});
