import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { el, errorBody, listRequest, makeSupplier, maybeEl, settle, text, type } from '../../../testing/supplier-fixtures';
import { routes } from '../../app.routes';
import { UNREACHABLE_MESSAGE } from '../models/api-error';

describe('SupplierPage', () => {
  let http: HttpTestingController;
  let harness: RouterTestingHarness;
  let router: Router;

  const supplier = makeSupplier();
  const SUPPLIER_URL = '/api/suppliers/S-0001';

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter(routes)],
    });
    http = TestBed.inject(HttpTestingController);
    router = TestBed.inject(Router);
    harness = await RouterTestingHarness.create();
  });

  afterEach(() => http.verify());

  async function openView() {
    await harness.navigateByUrl('/suppliers/S-0001');
    await settle(harness);
    expect(text(harness)).toContain('Loading supplier…');
    http.expectOne(SUPPLIER_URL).flush(supplier);
    await settle(harness);
  }

  async function openEdit() {
    await openView();
    el(harness, 'button.edit-button').click();
    await settle(harness);
  }

  async function openAdd() {
    await harness.navigateByUrl('/suppliers/new');
    await settle(harness);
  }

  const field = (name: string) => el<HTMLInputElement>(harness, `#field-${name}`);
  const save = () => el<HTMLButtonElement>(harness, 'button.save-button');

  describe('view mode', () => {
    it('shows all ten fields read-only, with - for empty optional values', async () => {
      await openView();
      const t = text(harness);
      for (const label of [
        'Company name', 'Contact name', 'Email', 'Phone', 'Address', 'Category', 'Status', 'Supplier ID', 'Created', 'Last updated',
      ]) {
        expect(t).toContain(label);
      }
      const values = Array.from(harness.routeNativeElement!.querySelectorAll('dd')).map((d) => d.textContent?.trim());
      expect(values).toEqual([
        'Acme Ltd', 'Jo Smith', 'jo@acme.test', '-', '-', 'Parts', 'Active', 'S-0001',
        '2026-01-01T10:00:00Z', '2026-01-02T11:30:00Z',
      ]);
      expect(maybeEl(harness, 'input')).toBeNull();
    });

    it('shows Supplier not found with a link back on 404', async () => {
      await harness.navigateByUrl('/suppliers/S-9999');
      http.expectOne('/api/suppliers/S-9999').flush(errorBody('not_found', 'x'), { status: 404, statusText: 'Not Found' });
      await settle(harness);
      expect(text(harness)).toContain('Supplier not found.');
      const link = Array.from(harness.routeNativeElement!.querySelectorAll('a')).find((a) =>
        a.textContent?.includes('Back to suppliers'),
      );
      expect(link?.getAttribute('href')).toBe('/suppliers');
    });

    it('exits from Not found back to the list', async () => {
      await harness.navigateByUrl('/suppliers/S-9999');
      http.expectOne('/api/suppliers/S-9999').flush(errorBody('not_found', 'x'), { status: 404, statusText: 'Not Found' });
      await settle(harness);
      const link = Array.from(harness.routeNativeElement!.querySelectorAll('a')).find((a) =>
        a.textContent?.includes('Back to suppliers'),
      )!;
      link.click();
      await settle(harness);
      expect(router.url).toBe('/suppliers');
      listRequest(http).flush([]);
    });

    it('shows a failed state for a failed load and Retry loads again', async () => {
      await harness.navigateByUrl('/suppliers/S-0001');
      http.expectOne(SUPPLIER_URL).error(new ProgressEvent('error'));
      await settle(harness);
      expect(text(harness)).toContain('Could not load supplier.');
      expect(text(harness)).toContain(UNREACHABLE_MESSAGE);
      el(harness, '.state button').click();
      await settle(harness);
      http.expectOne(SUPPLIER_URL).flush(supplier);
      await settle(harness);
      expect(text(harness)).toContain('Jo Smith');
    });
  });

  describe('edit mode', () => {
    it('fills the form with current values and Cancel returns to view mode without a request', async () => {
      await openEdit();
      expect(text(harness)).toContain('Edit supplier');
      expect(field('companyName').value).toBe('Acme Ltd');
      type(field('companyName'), 'Changed');
      el(harness, 'button.cancel-button').click();
      await settle(harness);
      expect(text(harness)).toContain('Acme Ltd');
      expect(text(harness)).not.toContain('Changed');
    });

    it('shows required errors next to fields, links them for assistive tech, focuses the first and sends nothing', async () => {
      await openEdit();
      type(field('companyName'), '   ');
      type(field('email'), '');
      save().click();
      await settle(harness);
      expect(el(harness, '#field-companyName-error').textContent).toContain('Company name is required.');
      expect(el(harness, '#field-email-error').textContent).toContain('Email is required.');
      expect(field('companyName').getAttribute('aria-invalid')).toBe('true');
      expect(field('companyName').getAttribute('aria-describedby')).toBe('field-companyName-error');
      expect(document.activeElement).toBe(field('companyName'));
      http.expectNone(SUPPLIER_URL);
    });

    it('shows invalid email and too-long messages with the mockup wording', async () => {
      await openEdit();
      type(field('email'), 'not-an-email');
      type(field('phone'), '1'.repeat(21));
      save().click();
      await settle(harness);
      expect(el(harness, '#field-email-error').textContent).toContain('Enter a valid email address.');
      expect(el(harness, '#field-phone-error').textContent).toContain('Phone must be at most 20 characters.');
      expect(document.activeElement).toBe(field('email'));
    });

    it('saves trimmed values with PUT, disables buttons meanwhile, and returns to view with Supplier saved.', async () => {
      await openEdit();
      type(field('companyName'), '  Acme Global  ');
      type(el<HTMLSelectElement>(harness, '#field-status'), 'Inactive', 'change');
      save().click();
      await settle(harness);
      expect(save().disabled).toBe(true);
      expect(save().textContent).toContain('Saving…');
      expect(el<HTMLButtonElement>(harness, 'button.cancel-button').disabled).toBe(true);
      const req = http.expectOne(SUPPLIER_URL);
      expect(req.request.method).toBe('PUT');
      expect(req.request.body.companyName).toBe('Acme Global');
      expect(req.request.body.status).toBe('Inactive');
      req.flush({ ...supplier, companyName: 'Acme Global', status: 'Inactive', updatedAt: '2026-02-02T00:00:00Z' });
      await settle(harness);
      expect(maybeEl(harness, 'form')).toBeNull();
      expect(el(harness, 'h1').textContent).toContain('Acme Global');
      expect(el(harness, '[role="status"]').textContent).toContain('Supplier saved.');
      expect(text(harness)).toContain('2026-02-02T00:00:00Z');
    });

    it('keeps the input and shows the duplicate message on the company name field on 409', async () => {
      await openEdit();
      type(field('companyName'), 'Beta Co');
      save().click();
      http.expectOne(SUPPLIER_URL).flush(
        errorBody('duplicate_name', 'A supplier with this name already exists.', [
          { field: 'companyName', message: 'A supplier with this name already exists.' },
        ]),
        { status: 409, statusText: 'Conflict' },
      );
      await settle(harness);
      expect(el(harness, '#field-companyName-error').textContent).toContain('A supplier with this name already exists.');
      expect(field('companyName').value).toBe('Beta Co');
      expect(document.activeElement).toBe(field('companyName'));
      expect(save().disabled).toBe(false);
    });

    it('shows a failure banner and keeps the input on a 500 (and on a 400 without fields)', async () => {
      await openEdit();
      type(field('contactName'), 'New Person');
      save().click();
      http.expectOne(SUPPLIER_URL).flush(errorBody('internal_error', 'x'), { status: 500, statusText: 'Error' });
      await settle(harness);
      expect(el(harness, '[role="alert"]').textContent).toContain(`Could not save: ${UNREACHABLE_MESSAGE}`);
      expect(field('contactName').value).toBe('New Person');

      save().click();
      http.expectOne(SUPPLIER_URL).flush(errorBody('validation_error', 'Malformed request.'), { status: 400, statusText: 'Bad Request' });
      await settle(harness);
      expect(el(harness, '[role="alert"]').textContent).toContain('Could not save: Malformed request.');
    });

    it('shows Supplier not found when the supplier was deleted meanwhile (404 on update)', async () => {
      await openEdit();
      save().click();
      http.expectOne(SUPPLIER_URL).flush(errorBody('not_found', 'x'), { status: 404, statusText: 'Not Found' });
      await settle(harness);
      expect(text(harness)).toContain('Supplier not found.');
      expect(maybeEl(harness, 'form')).toBeNull();
    });
  });

  describe('add mode', () => {
    it('shows an empty form with status Pending and no id or timestamps', async () => {
      await openAdd();
      expect(text(harness)).toContain('Add supplier');
      expect(field('companyName').value).toBe('');
      expect(el<HTMLSelectElement>(harness, '#field-status').value).toBe('Pending');
      expect(text(harness)).not.toContain('Supplier ID');
      expect(text(harness)).not.toContain('Country');
    });

    it('requires company name and email and sends nothing', async () => {
      await openAdd();
      save().click();
      await settle(harness);
      expect(text(harness)).toContain('Company name is required.');
      expect(text(harness)).toContain('Email is required.');
      http.expectNone('/api/suppliers');
    });

    it('creates with POST then lands on the new supplier view page with Supplier created.', async () => {
      await openAdd();
      type(field('companyName'), ' New Co ');
      type(field('email'), 'hi@new.test');
      save().click();
      await settle(harness);
      const req = http.expectOne('/api/suppliers');
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual({
        companyName: 'New Co', contactName: '', email: 'hi@new.test', phone: '', address: '', category: '', status: 'Pending',
      });
      req.flush(makeSupplier({ id: 'S-0002', companyName: 'New Co' }), { status: 201, statusText: 'Created' });
      await settle(harness);
      http.expectOne('/api/suppliers/S-0002').flush(makeSupplier({ id: 'S-0002', companyName: 'New Co' }));
      await settle(harness);
      expect(router.url).toBe('/suppliers/S-0002');
      expect(el(harness, 'h1').textContent).toContain('New Co');
      expect(el(harness, '[role="status"]').textContent).toContain('Supplier created.');
    });

    it('keeps the input and shows backend field messages on 400', async () => {
      await openAdd();
      type(field('companyName'), 'Co');
      type(field('email'), 'a@b.test');
      save().click();
      http.expectOne('/api/suppliers').flush(
        errorBody('validation_error', 'Invalid', [{ field: 'email', message: 'Server says bad email.' }]),
        { status: 400, statusText: 'Bad Request' },
      );
      await settle(harness);
      expect(el(harness, '#field-email-error').textContent).toContain('Server says bad email.');
      expect(field('companyName').value).toBe('Co');
      expect(document.activeElement).toBe(field('email'));
    });

    it('Cancel goes back to the list without asking', async () => {
      await openAdd();
      el(harness, 'button.cancel-button').click();
      await settle(harness);
      expect(router.url).toBe('/suppliers');
      listRequest(http).flush([]);
    });
  });

  describe('delete from the supplier page', () => {
    async function openDialog() {
      await openView();
      el(harness, 'button.delete-button').click();
      await settle(harness);
    }

    it('confirms, returns to the list and shows the success banner', async () => {
      await openDialog();
      expect(el(harness, '[role="dialog"]').textContent).toContain('Acme Ltd will be permanently removed.');
      el(harness, 'button.confirm').click();
      await settle(harness);
      http.expectOne({ method: 'DELETE', url: SUPPLIER_URL }).flush(null, { status: 204, statusText: 'No Content' });
      await settle(harness);
      listRequest(http).flush([]);
      await settle(harness);
      expect(router.url).toBe('/suppliers');
      expect(el(harness, '[role="status"]').textContent).toContain('Supplier Acme Ltd deleted.');
    });

    it('Cancel closes the dialog and sends nothing', async () => {
      await openDialog();
      el(harness, 'button.cancel').click();
      await settle(harness);
      expect(maybeEl(harness, '[role="dialog"]')).toBeNull();
      expect(text(harness)).toContain('Jo Smith');
    });

    it('shows Supplier not found when the delete answers 404', async () => {
      await openDialog();
      el(harness, 'button.confirm').click();
      http.expectOne({ method: 'DELETE', url: SUPPLIER_URL }).flush(errorBody('not_found', 'x'), { status: 404, statusText: 'Not Found' });
      await settle(harness);
      expect(text(harness)).toContain('Supplier not found.');
      expect(maybeEl(harness, '[role="dialog"]')).toBeNull();
    });

    it('stays on the page with a failure banner on other failures', async () => {
      await openDialog();
      el(harness, 'button.confirm').click();
      http.expectOne({ method: 'DELETE', url: SUPPLIER_URL }).flush(errorBody('internal_error', 'x'), { status: 500, statusText: 'Error' });
      await settle(harness);
      expect(maybeEl(harness, '[role="dialog"]')).toBeNull();
      expect(el(harness, '[role="alert"]').textContent).toContain(`Could not delete Acme Ltd: ${UNREACHABLE_MESSAGE}`);
      expect(text(harness)).toContain('Jo Smith');
    });
  });
});
