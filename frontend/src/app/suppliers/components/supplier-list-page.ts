import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { EMPTY, Subject, catchError, switchMap, tap } from 'rxjs';
import { ApiError } from '../models/api-error';
import { SUPPLIER_STATUSES, Supplier, SupplierStatus } from '../models/supplier.model';
import { NotificationService } from '../services/notification.service';
import { SupplierApiService } from '../services/supplier-api.service';
import { Banner } from './banner';
import { ConfirmDeleteDialog } from './confirm-delete-dialog';
import { StateMessage } from './state-message';
import { SupplierTable } from './supplier-table';

@Component({
  selector: 'app-supplier-list-page',
  imports: [RouterLink, Banner, StateMessage, SupplierTable, ConfirmDeleteDialog],
  template: `
    <header class="page-header">
      <h1>Supplier Management</h1>
      <a class="button primary" routerLink="/suppliers/new">+ Add supplier</a>
    </header>

    @if (notifications.banner(); as banner) {
      <app-banner [type]="banner.type" [text]="banner.text" (dismiss)="notifications.clear()" />
    }

    <form class="toolbar" (submit)="onSubmitSearch($event)">
      <label for="search-input">Search</label>
      <input
        id="search-input"
        type="text"
        autocomplete="off"
        [value]="searchDraft()"
        (input)="searchDraft.set($any($event.target).value)"
      />
      <button type="submit">Search</button>
      <label for="status-filter">Status</label>
      <select id="status-filter" [value]="status()" (change)="onStatusChange($any($event.target).value)">
        <option value="" [selected]="status() === ''">All</option>
        @for (s of statuses; track s) {
          <option [value]="s" [selected]="status() === s">{{ s }}</option>
        }
      </select>
    </form>

    @if (loading()) {
      <app-state-message kind="loading" text="Loading suppliers…" />
    } @else if (failure(); as err) {
      <app-state-message
        kind="failed"
        text="Could not load suppliers."
        [detail]="err.kind === 'validation' ? '' : err.message"
        (retry)="onRetry()"
      />
    } @else if (rows().length === 0) {
      @if (hasFilter()) {
        <app-state-message kind="no-matches" text="No suppliers match your search or filter." (clear)="onClear()" />
      } @else {
        <app-state-message kind="empty" text="No suppliers yet. Add your first supplier." />
      }
    } @else {
      <app-supplier-table [suppliers]="rows()" (delete)="openDelete($event)" />
    }

    @if (deleteTarget(); as target) {
      <app-confirm-delete-dialog
        [supplierName]="target.companyName"
        [busy]="deleting()"
        (confirm)="confirmDelete()"
        (cancel)="cancelDelete()"
      />
    }
  `,
})
export class SupplierListPage implements OnInit {
  protected readonly notifications = inject(NotificationService);
  private readonly api = inject(SupplierApiService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly statuses = SUPPLIER_STATUSES;
  protected readonly loading = signal(false);
  protected readonly rows = signal<Supplier[]>([]);
  protected readonly failure = signal<ApiError | null>(null);
  protected readonly searchDraft = signal('');
  protected readonly status = signal<SupplierStatus | ''>('');
  protected readonly deleteTarget = signal<Supplier | null>(null);
  protected readonly deleting = signal(false);

  /** The trimmed text of the last Search; typing alone never changes it. */
  private submittedSearch = '';
  private readonly reload$ = new Subject<void>();

  constructor() {
    // switchMap: a newer request cancels the older one, so only the latest response renders.
    this.reload$
      .pipe(
        tap(() => {
          this.loading.set(true);
          this.failure.set(null);
        }),
        switchMap(() =>
          this.api.list(this.submittedSearch, this.status()).pipe(
            catchError((err: ApiError) => {
              this.onLoadFailed(err);
              return EMPTY;
            }),
          ),
        ),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((suppliers) => {
        this.rows.set(suppliers);
        this.loading.set(false);
      });
  }

  ngOnInit(): void {
    this.reload$.next();
  }

  protected hasFilter(): boolean {
    return this.submittedSearch !== '' || this.status() !== '';
  }

  protected onSubmitSearch(event: Event): void {
    event.preventDefault();
    this.notifications.clear();
    this.submittedSearch = this.searchDraft().trim();
    this.reload$.next();
  }

  protected onStatusChange(value: string): void {
    this.notifications.clear();
    this.status.set(value as SupplierStatus | '');
    this.reload$.next();
  }

  protected onRetry(): void {
    this.notifications.clear();
    this.reload$.next();
  }

  protected onClear(): void {
    this.notifications.clear();
    this.searchDraft.set('');
    this.submittedSearch = '';
    this.status.set('');
    this.reload$.next();
  }

  protected openDelete(supplier: Supplier): void {
    this.deleteTarget.set(supplier);
  }

  protected cancelDelete(): void {
    if (!this.deleting()) {
      this.deleteTarget.set(null);
    }
  }

  protected confirmDelete(): void {
    const target = this.deleteTarget();
    if (!target || this.deleting()) {
      return;
    }
    this.deleting.set(true);
    this.notifications.clear();
    this.api.remove(target.id).subscribe({
      next: () => {
        this.finishDelete();
        this.notifications.success(`Supplier ${target.companyName} deleted.`);
        this.reload$.next();
      },
      error: (err: ApiError) => {
        this.finishDelete();
        // Includes 404 (already deleted): report it, then reload so the list matches the backend.
        this.notifications.failure(`Could not delete ${target.companyName}: ${err.message}`);
        this.reload$.next();
      },
    });
  }

  private finishDelete(): void {
    this.deleting.set(false);
    this.deleteTarget.set(null);
  }

  private onLoadFailed(err: ApiError): void {
    this.loading.set(false);
    this.failure.set(err);
    if (err.kind === 'validation') {
      this.notifications.failure(err.message);
    }
  }
}
