import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, throwError, timeout } from 'rxjs';
import { toApiError } from '../models/api-error';
import { Supplier, SupplierInput, SupplierStatus } from '../models/supplier.model';

export const API_BASE = '/api/suppliers';
export const REQUEST_TIMEOUT_MS = 10000;

/**
 * The only code that talks to the backend. Relative URLs (served through the dev proxy),
 * a 10-second timeout on every call, no retries. Every failure is mapped to an ApiError.
 */
@Injectable({ providedIn: 'root' })
export class SupplierApiService {
  private readonly http = inject(HttpClient);

  list(search: string, status: SupplierStatus | ''): Observable<Supplier[]> {
    let params = new HttpParams();
    const text = search.trim();
    if (text !== '') {
      params = params.set('search', text);
    }
    if (status !== '') {
      params = params.set('status', status);
    }
    return this.guard(this.http.get<Supplier[]>(API_BASE, { params }));
  }

  get(id: string): Observable<Supplier> {
    return this.guard(this.http.get<Supplier>(this.url(id)));
  }

  create(input: SupplierInput): Observable<Supplier> {
    return this.guard(this.http.post<Supplier>(API_BASE, input));
  }

  update(id: string, input: SupplierInput): Observable<Supplier> {
    return this.guard(this.http.put<Supplier>(this.url(id), input));
  }

  remove(id: string): Observable<void> {
    return this.guard(this.http.delete<void>(this.url(id)));
  }

  private url(id: string): string {
    return `${API_BASE}/${encodeURIComponent(id)}`;
  }

  private guard<T>(request: Observable<T>): Observable<T> {
    return request.pipe(
      timeout(REQUEST_TIMEOUT_MS),
      catchError((err: unknown) => throwError(() => toApiError(err))),
    );
  }
}
