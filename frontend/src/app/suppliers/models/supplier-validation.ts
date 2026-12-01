import { SUPPLIER_STATUSES, SupplierField, SupplierInput } from './supplier.model';

export type FieldErrors = Partial<Record<SupplierField, string>>;

export interface ValidationResult {
  /** The input with every text field trimmed. This is what gets sent. */
  value: SupplierInput;
  errors: FieldErrors;
}

interface FieldRule {
  field: Exclude<SupplierField, 'status'>;
  label: string;
  max: number;
}

const RULES: FieldRule[] = [
  { field: 'companyName', label: 'Company name', max: 100 },
  { field: 'contactName', label: 'Contact name', max: 100 },
  { field: 'email', label: 'Email', max: 254 },
  { field: 'phone', label: 'Phone', max: 20 },
  { field: 'address', label: 'Address', max: 300 },
  { field: 'category', label: 'Category', max: 50 },
];

/** Same shape rule as the backend: one "@", text before it, a dotted domain with no empty parts, no spaces. */
export function isValidEmail(email: string): boolean {
  if (/\s/.test(email) || email.split('@').length !== 2) {
    return false;
  }
  const [local, domain] = email.split('@');
  if (local === '' || !domain.includes('.')) {
    return false;
  }
  return domain.split('.').every((part) => part !== '');
}

/** Mirrors the backend rules for fast feedback; the backend stays authoritative. Trims before checking. */
export function validateSupplierInput(input: SupplierInput): ValidationResult {
  const value: SupplierInput = {
    companyName: (input.companyName ?? '').trim(),
    contactName: (input.contactName ?? '').trim(),
    email: (input.email ?? '').trim(),
    phone: (input.phone ?? '').trim(),
    address: (input.address ?? '').trim(),
    category: (input.category ?? '').trim(),
    status: input.status,
  };
  const errors: FieldErrors = {};

  for (const rule of RULES) {
    if (value[rule.field].length > rule.max) {
      errors[rule.field] = `${rule.label} must be at most ${rule.max} characters.`;
    }
  }
  if (value.companyName === '') {
    errors.companyName = 'Company name is required.';
  }
  if (value.email === '') {
    errors.email = 'Email is required.';
  } else if (!errors.email && !isValidEmail(value.email)) {
    errors.email = 'Enter a valid email address.';
  }
  if (!SUPPLIER_STATUSES.includes(value.status)) {
    errors.status = 'Choose Pending, Active or Inactive.';
  }
  return { value, errors };
}
