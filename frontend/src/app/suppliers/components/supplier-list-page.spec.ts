import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import {
  el,
  errorBody,
  listRequest,
  makeSupplier,
  maybeEl,
  settle,
  text,
  type,
} from '../../../testing/supplier-fixtures';
import { routes } from '../../app.routes';
import { UNREACHABLE_MESSAGE } from '../models/api-error';

describe('SupplierListPage', () => {
  let http: HttpTestingController;
  let harness: RouterTestingHarness;

  const acme = makeSupplier();
  const beta = makeSupplier({ id: 'S-0002', companyName: 'Beta Co', status: 'Pending' });

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter(routes)],
    });
    http = TestBed.inject(HttpTestingController);
    harness = await RouterTestingHarness.create();
  });

  afterEach(() => http.verify());

  async function open() {
    await harness.navigateByUrl('/suppliers');
    await settle(harness);
  }

  async function openWithRows() {
    await open();
    listRequest(http).flush([acme, beta]);
    await settle(harness);
  }

  it('shows the loading state, then rows in the order received', async () => {
    await open();
    expect(text(harness)).toContain('Loading suppliers…');
    listRequest(http).flush([beta, acme]);
    await settle(harness);
    expect(text(harness)).not.toContain('Loading suppliers…');
    const names = Array.from(harness.routeNativeElement!.querySelectorAll('tbody tr td:first-child')).map((c) =>
      c.textContent?.trim(),
    );
    expect(names).toEqual(['Beta Co', 'Acme Ltd']);
    const headers = Array.from(harness.routeNativeElement!.querySelectorAll('th'));
    expect(headers.length).toBe(7);
    expect(headers.every((h) => h.getAttribute('scope') === 'col')).toBe(true);
    expect(maybeEl(harness, '.table-container')).not.toBeNull();
  });

  it('keeps a permanent + Add supplier button in the header, also when rows are shown', async () => {
    await openWithRows();
    const add = el<HTMLAnchorElement>(harness, '.page-header a');
    expect(add.textContent).toContain('+ Add supplier');
    expect(add.getAttribute('href')).toBe('/suppliers/new');
  });

  it('shows the empty state with an Add supplier action when there is nothing', async () => {
    await open();
    listRequest(http).flush([]);
    await settle(harness);
    expect(text(harness)).toContain('No suppliers yet. Add your first supplier.');
    expect(el<HTMLAnchorElement>(harness, '.state a').getAttribute('href')).toBe('/suppliers/new');
  });

  it('shows the failed state for a 500 and reloads only when Retry is pressed', async () => {
    await open();
    listRequest(http).flush(errorBody('internal_error', 'secret stack'), { status: 500, statusText: 'Error' });
    await settle(harness);
    expect(text(harness)).toContain('Could not load suppliers.');
    expect(text(harness)).toContain(UNREACHABLE_MESSAGE);
    expect(text(harness)).not.toContain('secret stack');
    http.expectNone('/api/suppliers');
    el(harness, '.state button').click();
    await settle(harness);
    listRequest(http).flush([acme]);
    await settle(harness);
    expect(text(harness)).toContain('Acme Ltd');
  });

  it('shows the backend message in a banner when the list load answers 400', async () => {
    await open();
    listRequest(http).flush(errorBody('validation_error', 'Invalid status filter.'), {
      status: 400,
      statusText: 'Bad Request',
    });
    await settle(harness);
    expect(el(harness, '[role="alert"]').textContent).toContain('Invalid status filter.');
    expect(text(harness)).toContain('Could not load suppliers.');
  });

  it('sends the search only on the Search button, not while typing', async () => {
    await openWithRows();
    type(el<HTMLInputElement>(harness, '#search-input'), '  acme  ');
    await settle(harness);
    http.expectNone((r) => r.url === '/api/suppliers');
    el(harness, 'form.toolbar button[type="submit"]').click();
    await settle(harness);
    listRequest(http, { search: 'acme' }).flush([acme]);
    await settle(harness);
    expect(text(harness)).toContain('Acme Ltd');
  });

  it('sends the search when Enter submits the form', async () => {
    await openWithRows();
    type(el<HTMLInputElement>(harness, '#search-input'), 'beta');
    el<HTMLFormElement>(harness, 'form.toolbar').dispatchEvent(new Event('submit', { cancelable: true }));
    await settle(harness);
    listRequest(http, { search: 'beta' }).flush([beta]);
    await settle(harness);
  });

  it('sends a status change at once with the last submitted search, not unsubmitted typing', async () => {
    await openWithRows();
    type(el<HTMLInputElement>(harness, '#search-input'), 'acme');
    el(harness, 'form.toolbar button[type="submit"]').click();
    await settle(harness);
    listRequest(http, { search: 'acme' }).flush([acme]);
    await settle(harness);

    type(el<HTMLInputElement>(harness, '#search-input'), 'unsent text');
    type(el<HTMLSelectElement>(harness, '#status-filter'), 'Active', 'change');
    await settle(harness);
    listRequest(http, { search: 'acme', status: 'Active' }).flush([acme]);
    await settle(harness);

    type(el<HTMLSelectElement>(harness, '#status-filter'), '', 'change');
    await settle(harness);
    listRequest(http, { search: 'acme' }).flush([acme]);
    await settle(harness);
  });

  it('shows no matches with a Clear link that resets search and status', async () => {
    await openWithRows();
    type(el<HTMLSelectElement>(harness, '#status-filter'), 'Inactive', 'change');
    await settle(harness);
    listRequest(http, { status: 'Inactive' }).flush([]);
    await settle(harness);
    expect(text(harness)).toContain('No suppliers match your search or filter.');
    el(harness, '.state button').click();
    await settle(harness);
    listRequest(http).flush([acme, beta]);
    await settle(harness);
    expect(el<HTMLSelectElement>(harness, '#status-filter').value).toBe('');
    expect(text(harness)).toContain('Beta Co');
  });

  it('renders only the latest response when requests overlap', async () => {
    await openWithRows();
    type(el<HTMLSelectElement>(harness, '#status-filter'), 'Active', 'change');
    await settle(harness);
    const first = listRequest(http, { status: 'Active' });
    type(el<HTMLSelectElement>(harness, '#status-filter'), 'Pending', 'change');
    await settle(harness);
    const second = listRequest(http, { status: 'Pending' });
    expect(first.cancelled).toBe(true);
    second.flush([beta]);
    await settle(harness);
    expect(text(harness)).toContain('Beta Co');
    expect(text(harness)).not.toContain('Acme Ltd');
  });

  describe('delete', () => {
    const deleteButton = () => el<HTMLButtonElement>(harness, 'button[aria-label="Delete Acme Ltd"]');

    it('names the supplier and Cancel leaves everything unchanged', async () => {
      await openWithRows();
      deleteButton().click();
      await settle(harness);
      expect(el(harness, '[role="dialog"]').textContent).toContain('Acme Ltd will be permanently removed.');
      el(harness, 'button.cancel').click();
      await settle(harness);
      expect(maybeEl(harness, '[role="dialog"]')).toBeNull();
      http.expectNone((r) => r.method === 'DELETE');
      expect(text(harness)).toContain('Acme Ltd');
    });

    it('Confirm sends DELETE, disables the buttons meanwhile, then reloads with a success banner', async () => {
      await openWithRows();
      deleteButton().click();
      await settle(harness);
      el(harness, 'button.confirm').click();
      await settle(harness);
      expect(el<HTMLButtonElement>(harness, 'button.confirm').disabled).toBe(true);
      expect(el<HTMLButtonElement>(harness, 'button.cancel').disabled).toBe(true);
      expect(el(harness, 'button.confirm').textContent).toContain('Deleting…');
      http.expectOne({ method: 'DELETE', url: '/api/suppliers/S-0001' }).flush(null, { status: 204, statusText: 'No Content' });
      await settle(harness);
      listRequest(http).flush([beta]);
      await settle(harness);
      expect(maybeEl(harness, '[role="dialog"]')).toBeNull();
      expect(el(harness, '[role="status"]').textContent).toContain('Supplier Acme Ltd deleted.');
      expect(text(harness)).toContain('Beta Co');
    });

    it('on a failed delete closes the dialog, shows the reason and reloads the list', async () => {
      await openWithRows();
      deleteButton().click();
      await settle(harness);
      el(harness, 'button.confirm').click();
      http
        .expectOne({ method: 'DELETE', url: '/api/suppliers/S-0001' })
        .flush(errorBody('internal_error', 'x'), { status: 500, statusText: 'Error' });
      await settle(harness);
      listRequest(http).flush([acme, beta]);
      await settle(harness);
      expect(maybeEl(harness, '[role="dialog"]')).toBeNull();
      expect(el(harness, '[role="alert"]').textContent).toContain(`Could not delete Acme Ltd: ${UNREACHABLE_MESSAGE}`);
      expect(text(harness)).toContain('Acme Ltd');
    });

    it('on 404 reports the failure and reloads so the list matches the backend', async () => {
      await openWithRows();
      deleteButton().click();
      await settle(harness);
      el(harness, 'button.confirm').click();
      http
        .expectOne({ method: 'DELETE', url: '/api/suppliers/S-0001' })
        .flush(errorBody('not_found', 'gone'), { status: 404, statusText: 'Not Found' });
      await settle(harness);
      listRequest(http).flush([beta]);
      await settle(harness);
      expect(el(harness, '[role="alert"]').textContent).toContain('Could not delete Acme Ltd: Supplier not found.');
      expect(text(harness)).toContain('Beta Co');
      expect(maybeEl(harness, 'button[aria-label="Delete Acme Ltd"]')).toBeNull();
    });

    it('banners are dismissible', async () => {
      await open();
      listRequest(http).flush(errorBody('validation_error', 'Bad.'), { status: 400, statusText: 'Bad Request' });
      await settle(harness);
      el(harness, '[role="alert"] button').click();
      await settle(harness);
      expect(maybeEl(harness, '[role="alert"]')).toBeNull();
    });
  });
});
