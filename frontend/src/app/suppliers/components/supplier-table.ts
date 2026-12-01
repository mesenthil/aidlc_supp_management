import { DatePipe } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Supplier } from '../models/supplier.model';

@Component({
  selector: 'app-supplier-table',
  imports: [RouterLink, DatePipe],
  template: `
    <div class="table-container">
      <table>
        <caption class="visually-hidden">Suppliers</caption>
        <thead>
          <tr>
            <th scope="col">Company name</th>
            <th scope="col">Contact name</th>
            <th scope="col">Email</th>
            <th scope="col">Category</th>
            <th scope="col">Status</th>
            <th scope="col">Last updated</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          @for (supplier of suppliers(); track supplier.id) {
            <tr>
              <td><a [routerLink]="['/suppliers', supplier.id]">{{ supplier.companyName }}</a></td>
              <td>{{ supplier.contactName }}</td>
              <td>{{ supplier.email }}</td>
              <td>{{ supplier.category }}</td>
              <td>{{ supplier.status }}</td>
              <td>{{ supplier.updatedAt | date: 'yyyy-MM-dd HH:mm' }}</td>
              <td class="row-actions">
                <a [routerLink]="['/suppliers', supplier.id]" [attr.aria-label]="'View ' + supplier.companyName">View</a>
                <button
                  type="button"
                  class="link-button danger-text"
                  [attr.aria-label]="'Delete ' + supplier.companyName"
                  (click)="delete.emit(supplier)"
                >
                  Delete
                </button>
              </td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
})
export class SupplierTable {
  readonly suppliers = input.required<Supplier[]>();
  readonly delete = output<Supplier>();
}
