import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { EMPTY, Subject, catchError, switchMap, tap } from 'rxjs';
import { ApiError } from '../models/api-error';
import { FieldErrors } from '../models/supplier-validation';
import { Supplier, SupplierField, SupplierInput, emptySupplierInput } from '../models/supplier.model';
import { NotificationService } from '../services/notification.service';
import { SupplierApiService } from '../services/supplier-api.service';
import { Banner } from './banner';
import { ConfirmDeleteDialog } from './confirm-delete-dialog';
import { StateMessage } from './state-message';
import { SupplierForm } from './supplier-form';

export type PageMode = 'view' | 'edit' | 'add';

const KNOWN_FIELDS: SupplierField[] = [
  'companyName',
  'contactName',
  'email',
  'phone',
  'address',
  'category',
  'status',
];

@Component({
  selector: 'app-supplier-page',
  imports: [RouterLink, Banner, StateMessage, SupplierForm, ConfirmDeleteDialog],
  template: `
    <p><a routerLink="/suppliers" class="back-link">&lt; Back to list</a></p>

    @if (notifications.banner(); as banner) {
      <app-banner [type]="banner.type" [text]="banner.text" (dismiss)="notifications.clear()" />
    }

    @if (loading()) {
      <app-state-message kind="loading" text="Loading supplier…" />
    } @else if (notFound()) {
      <app-state-message kind="not-found" text="Supplier not found." />
    } @else if (loadFailure(); as err) {
      <app-state-message kind="failed" text="Could not load supplier." [detail]="err.message" (retry)="onRetry()" />
    } @else if (mode() === 'add') {
      <h1>Add supplier</h1>
      <app-supplier-form
        [value]="blank"
        [saving]="saving()"
        [serverErrors]="serverErrors()"
        (save)="onSave($event)"
        (cancel)="onCancel()"
      />
    } @else if (supplier(); as s) {
      @if (mode() === 'edit') {
        <h1>Edit supplier</h1>
        <app-supplier-form
          [value]="s"
          [saving]="saving()"
          [serverErrors]="serverErrors()"
          (save)="onSave($event)"
          (cancel)="onCancel()"
        />
        <p class="meta">Supplier ID {{ s.id }} · Created {{ s.createdAt }} · Last updated {{ s.updatedAt }}</p>
      } @else {
        <header class="page-header">
          <h1>{{ s.companyName }}</h1>
          <div class="actions">
            <button type="button" class="edit-button" (click)="onEdit()">Edit</button>
            <button type="button" class="danger delete-button" (click)="deleteOpen.set(true)">Delete</button>
          </div>
        </header>
        <dl class="details">
          <dt>Company name</dt>
          <dd>{{ s.companyName }}</dd>
          <dt>Contact name</dt>
          <dd>{{ s.contactName || '-' }}</dd>
          <dt>Email</dt>
          <dd>{{ s.email || '-' }}</dd>
          <dt>Phone</dt>
          <dd>{{ s.phone || '-' }}</dd>
          <dt>Address</dt>
          <dd>{{ s.address || '-' }}</dd>
          <dt>Category</dt>
          <dd>{{ s.category || '-' }}</dd>
          <dt>Status</dt>
          <dd>{{ s.status }}</dd>
          <dt>Supplier ID</dt>
          <dd>{{ s.id }}</dd>
          <dt>Created</dt>
          <dd>{{ s.createdAt }}</dd>
          <dt>Last updated</dt>
          <dd>{{ s.updatedAt }}</dd>
        </dl>
      }
    }

    @if (deleteOpen() && supplier(); as target) {
      <app-confirm-delete-dialog
        [supplierName]="target.companyName"
        [busy]="deleting()"
        (confirm)="confirmDelete()"
        (cancel)="cancelDelete()"
      />
    }
  `,
})
export class SupplierPage implements OnInit {
  protected readonly notifications = inject(NotificationService);
  private readonly api = inject(SupplierApiService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly blank: SupplierInput = emptySupplierInput();
  protected readonly mode = signal<PageMode>('view');
  protected readonly supplier = signal<Supplier | null>(null);
  protected readonly loading = signal(false);
  protected readonly notFound = signal(false);
  protected readonly loadFailure = signal<ApiError | null>(null);
  protected readonly saving = signal(false);
  protected readonly serverErrors = signal<FieldErrors>({});
  protected readonly deleteOpen = signal(false);
  protected readonly deleting = signal(false);

  private currentId = '';
  private readonly load$ = new Subject<string>();

  constructor() {
    this.load$
      .pipe(
        tap(() => {
          this.loading.set(true);
          this.notFound.set(false);
          this.loadFailure.set(null);
        }),
        switchMap((id) =>
          this.api.get(id).pipe(
            catchError((err: ApiError) => {
              this.loading.set(false);
              if (err.kind === 'not-found') {
                this.notFound.set(true);
              } else {
                this.loadFailure.set(err);
              }
              return EMPTY;
            }),
          ),
        ),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((supplier) => {
        this.supplier.set(supplier);
        this.mode.set('view');
        this.loading.set(false);
      });
  }

  ngOnInit(): void {
    if (this.route.snapshot.data['mode'] === 'add') {
      this.mode.set('add');
      return;
    }
    this.route.paramMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => {
      this.currentId = params.get('id') ?? '';
      this.supplier.set(null);
      this.load$.next(this.currentId);
    });
  }

  protected onRetry(): void {
    this.notifications.clear();
    this.load$.next(this.currentId);
  }

  protected onEdit(): void {
    this.notifications.clear();
    this.serverErrors.set({});
    this.mode.set('edit');
  }

  protected onCancel(): void {
    this.notifications.clear();
    this.serverErrors.set({});
    if (this.mode() === 'add') {
      void this.router.navigate(['/suppliers']);
    } else {
      this.mode.set('view');
    }
  }

  protected onSave(input: SupplierInput): void {
    if (this.saving()) {
      return;
    }
    const adding = this.mode() === 'add';
    this.saving.set(true);
    this.serverErrors.set({});
    this.notifications.clear();
    const request = adding ? this.api.create(input) : this.api.update(this.currentId, input);
    request.subscribe({
      next: (saved) => {
        this.saving.set(false);
        if (adding) {
          this.notifications.success('Supplier created.');
          void this.router.navigate(['/suppliers', saved.id]);
        } else {
          this.supplier.set(saved);
          this.mode.set('view');
          this.notifications.success('Supplier saved.');
        }
      },
      error: (err: ApiError) => {
        this.saving.set(false);
        this.onSaveFailed(err);
      },
    });
  }

  protected cancelDelete(): void {
    if (!this.deleting()) {
      this.deleteOpen.set(false);
    }
  }

  protected confirmDelete(): void {
    const target = this.supplier();
    if (!target || this.deleting()) {
      return;
    }
    this.deleting.set(true);
    this.notifications.clear();
    this.api.remove(target.id).subscribe({
      next: () => {
        this.deleting.set(false);
        this.deleteOpen.set(false);
        this.notifications.success(`Supplier ${target.companyName} deleted.`);
        void this.router.navigate(['/suppliers']);
      },
      error: (err: ApiError) => {
        this.deleting.set(false);
        this.deleteOpen.set(false);
        if (err.kind === 'not-found') {
          this.notFound.set(true);
        } else {
          this.notifications.failure(`Could not delete ${target.companyName}: ${err.message}`);
        }
      },
    });
  }

  private onSaveFailed(err: ApiError): void {
    if (err.kind === 'not-found') {
      this.notFound.set(true);
      return;
    }
    if (err.kind === 'validation' || err.kind === 'duplicate') {
      const errors: FieldErrors = {};
      for (const item of err.fields) {
        const field = KNOWN_FIELDS.find((name) => name === item.field);
        if (field && !errors[field]) {
          errors[field] = item.message;
        }
      }
      if (Object.keys(errors).length > 0) {
        this.serverErrors.set(errors);
        return;
      }
    }
    this.notifications.failure(`Could not save: ${err.message}`);
  }
}
