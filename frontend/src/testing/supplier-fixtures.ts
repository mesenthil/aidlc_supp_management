import { HttpTestingController, TestRequest } from '@angular/common/http/testing';
import { RouterTestingHarness } from '@angular/router/testing';
import { Supplier } from '../app/suppliers/models/supplier.model';

/** Test-only helpers shared by the component specs. Not part of the application bundle. */
export function makeSupplier(overrides: Partial<Supplier> = {}): Supplier {
  return {
    id: 'S-0001',
    companyName: 'Acme Ltd',
    contactName: 'Jo Smith',
    email: 'jo@acme.test',
    phone: '',
    address: '',
    category: 'Parts',
    status: 'Active',
    createdAt: '2026-01-01T10:00:00Z',
    updatedAt: '2026-01-02T11:30:00Z',
    ...overrides,
  };
}

export async function settle(harness: RouterTestingHarness): Promise<void> {
  harness.detectChanges();
  await harness.fixture.whenStable();
  harness.detectChanges();
}

export function el<T extends HTMLElement = HTMLElement>(harness: RouterTestingHarness, selector: string): T {
  const found = harness.routeNativeElement?.querySelector<T>(selector) ?? null;
  if (!found) {
    throw new Error(`Element not found: ${selector}`);
  }
  return found;
}

export function maybeEl(harness: RouterTestingHarness, selector: string): HTMLElement | null {
  return harness.routeNativeElement?.querySelector<HTMLElement>(selector) ?? null;
}

export function text(harness: RouterTestingHarness): string {
  return (harness.routeNativeElement?.textContent ?? '').replace(/\s+/g, ' ');
}

export function type(input: HTMLInputElement | HTMLSelectElement, value: string, eventName = 'input'): void {
  input.value = value;
  input.dispatchEvent(new Event(eventName));
}

export function listRequest(http: HttpTestingController, match: { search?: string; status?: string } = {}): TestRequest {
  return http.expectOne(
    (r) =>
      r.method === 'GET' &&
      r.url === '/api/suppliers' &&
      r.params.get('search') === (match.search ?? null) &&
      r.params.get('status') === (match.status ?? null),
  );
}

export const errorBody = (code: string, message: string, fields: { field: string; message: string }[] = []) => ({
  error: { code, message, fields },
});
