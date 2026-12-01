import { Routes } from '@angular/router';
import { SupplierListPage } from './suppliers/components/supplier-list-page';
import { SupplierPage } from './suppliers/components/supplier-page';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'suppliers' },
  { path: 'suppliers', component: SupplierListPage },
  // Declared before ':id' so "new" is never read as a supplier id.
  { path: 'suppliers/new', component: SupplierPage, data: { mode: 'add' } },
  { path: 'suppliers/:id', component: SupplierPage },
  { path: '**', redirectTo: 'suppliers' },
];
