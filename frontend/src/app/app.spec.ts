import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { listRequest, settle } from '../testing/supplier-fixtures';
import { routes } from './app.routes';

describe('App routes', () => {
  let http: HttpTestingController;
  let harness: RouterTestingHarness;
  let router: Router;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter(routes)],
    });
    http = TestBed.inject(HttpTestingController);
    router = TestBed.inject(Router);
    harness = await RouterTestingHarness.create();
  });

  afterEach(() => http.verify());

  it('redirects / to /suppliers', async () => {
    await harness.navigateByUrl('/');
    await settle(harness);
    expect(router.url).toBe('/suppliers');
    listRequest(http).flush([]);
  });

  it('redirects an unknown path to /suppliers', async () => {
    await harness.navigateByUrl('/nowhere/at/all');
    await settle(harness);
    expect(router.url).toBe('/suppliers');
    listRequest(http).flush([]);
  });

  it('does not read "new" as a supplier id', async () => {
    await harness.navigateByUrl('/suppliers/new');
    await settle(harness);
    http.expectNone((r) => r.url.startsWith('/api/suppliers'));
    expect(harness.routeNativeElement?.textContent).toContain('Add supplier');
  });
});
