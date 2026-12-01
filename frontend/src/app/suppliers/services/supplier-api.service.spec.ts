import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ApiError, UNREACHABLE_MESSAGE } from '../models/api-error';
import { emptySupplierInput, Supplier } from '../models/supplier.model';
import { SupplierApiService } from './supplier-api.service';

const SUPPLIER: Supplier = {
  ...emptySupplierInput(),
  id: 'S-0001',
  companyName: 'Acme Ltd',
  email: 'jo@acme.test',
  createdAt: '2026-01-01T00:00:00Z',
  updatedAt: '2026-01-01T00:00:00Z',
};

describe('SupplierApiService', () => {
  let service: SupplierApiService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    service = TestBed.inject(SupplierApiService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
    vi.useRealTimers();
  });

  it('lists with no params when search is blank and status is All', () => {
    let result: Supplier[] = [];
    service.list('   ', '').subscribe((r) => (result = r));
    const req = httpMock.expectOne((r) => r.url === '/api/suppliers');
    expect(req.request.method).toBe('GET');
    expect(req.request.params.keys()).toEqual([]);
    req.flush([SUPPLIER]);
    expect(result).toEqual([SUPPLIER]);
  });

  it('lists with trimmed search and status params', () => {
    service.list(' acme ', 'Active').subscribe();
    const req = httpMock.expectOne((r) => r.url === '/api/suppliers');
    expect(req.request.params.get('search')).toBe('acme');
    expect(req.request.params.get('status')).toBe('Active');
    req.flush([]);
  });

  it('gets one supplier by id', () => {
    let result: Supplier | undefined;
    service.get('S-0001').subscribe((r) => (result = r));
    const req = httpMock.expectOne('/api/suppliers/S-0001');
    expect(req.request.method).toBe('GET');
    req.flush(SUPPLIER);
    expect(result).toEqual(SUPPLIER);
  });

  it('creates with POST and the input body (201)', () => {
    let result: Supplier | undefined;
    const { id, createdAt, updatedAt, ...input } = SUPPLIER;
    service.create(input).subscribe((r) => (result = r));
    const req = httpMock.expectOne('/api/suppliers');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(input);
    req.flush(SUPPLIER, { status: 201, statusText: 'Created' });
    expect(result?.id).toBe('S-0001');
  });

  it('updates with PUT to the id URL', () => {
    const { id, createdAt, updatedAt, ...input } = SUPPLIER;
    service.update('S-0001', input).subscribe();
    const req = httpMock.expectOne('/api/suppliers/S-0001');
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(input);
    req.flush(SUPPLIER);
  });

  it('removes with DELETE and completes on 204', () => {
    let done = false;
    service.remove('S-0001').subscribe({ complete: () => (done = true) });
    const req = httpMock.expectOne('/api/suppliers/S-0001');
    expect(req.request.method).toBe('DELETE');
    req.flush(null, { status: 204, statusText: 'No Content' });
    expect(done).toBe(true);
  });

  it('encodes the id in the URL', () => {
    service.get('a/b').subscribe();
    httpMock.expectOne('/api/suppliers/a%2Fb').flush(SUPPLIER);
  });

  it('propagates a 404 as a not-found ApiError', () => {
    let error: ApiError | undefined;
    service.get('nope').subscribe({ error: (e: ApiError) => (error = e) });
    httpMock
      .expectOne('/api/suppliers/nope')
      .flush({ error: { code: 'not_found', message: 'x' } }, { status: 404, statusText: 'Not Found' });
    expect(error?.kind).toBe('not-found');
  });

  it('propagates a network failure as unreachable', () => {
    let error: ApiError | undefined;
    service.list('', '').subscribe({ error: (e: ApiError) => (error = e) });
    httpMock.expectOne('/api/suppliers').error(new ProgressEvent('error'));
    expect(error?.kind).toBe('unreachable');
    expect(error?.message).toBe(UNREACHABLE_MESSAGE);
  });

  it('times out after 10 seconds as unreachable, without retrying', () => {
    vi.useFakeTimers();
    let error: ApiError | undefined;
    service.list('', '').subscribe({ error: (e: ApiError) => (error = e) });
    const req = httpMock.expectOne('/api/suppliers');
    vi.advanceTimersByTime(9999);
    expect(error).toBeUndefined();
    vi.advanceTimersByTime(2);
    expect(error?.kind).toBe('unreachable');
    expect(req.cancelled).toBe(true);
    httpMock.expectNone('/api/suppliers');
  });
});
