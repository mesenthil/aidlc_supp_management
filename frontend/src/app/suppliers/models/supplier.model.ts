export type SupplierStatus = 'Pending' | 'Active' | 'Inactive';

export const SUPPLIER_STATUSES: readonly SupplierStatus[] = ['Pending', 'Active', 'Inactive'];

/** The editable fields of a supplier (the request body of create and update). */
export interface SupplierInput {
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  address: string;
  category: string;
  status: SupplierStatus;
}

/** A supplier as returned by the API. id, createdAt and updatedAt are server-generated. */
export interface Supplier extends SupplierInput {
  id: string;
  createdAt: string;
  updatedAt: string;
}

export type SupplierField = keyof SupplierInput;

export function emptySupplierInput(): SupplierInput {
  return {
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    address: '',
    category: '',
    status: 'Pending',
  };
}
