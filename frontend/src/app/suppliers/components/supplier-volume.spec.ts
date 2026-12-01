import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { listRequest, makeSupplier, settle } from '../../../testing/supplier-fixtures';
import { routes } from '../../app.routes';

// Build and Test: NFR3.1 volume check (jsdom, not a real browser).
describe('Supplier list volume', () => {
  it('renders 1,000 rows from a single list response', async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter(routes)],
    });
    const http = TestBed.inject(HttpTestingController);
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/suppliers');
    await settle(harness);
    const rows = Array.from({ length: 1000 }, (_, i) =>
      makeSupplier({ id: `S-${i}`, companyName: `Company ${String(i).padStart(4, '0')}` }),
    );
    const started = performance.now();
    listRequest(http).flush(rows);
    await settle(harness);
    const elapsed = performance.now() - started;
    expect(harness.routeNativeElement!.querySelectorAll('tbody tr').length).toBe(1000);
    expect(elapsed).toBeLessThan(2000);
    http.verify();
  });
});
