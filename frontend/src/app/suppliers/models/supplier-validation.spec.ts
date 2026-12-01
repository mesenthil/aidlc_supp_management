import { emptySupplierInput, SupplierInput } from './supplier.model';
import { isValidEmail, validateSupplierInput } from './supplier-validation';

function input(overrides: Partial<SupplierInput> = {}): SupplierInput {
  return { ...emptySupplierInput(), companyName: 'Acme Ltd', email: 'jo@acme.test', ...overrides };
}

describe('validateSupplierInput', () => {
  it('accepts valid input and returns no errors', () => {
    const result = validateSupplierInput(input({ phone: 'anything goes' }));
    expect(result.errors).toEqual({});
  });

  it('trims every text field in the returned value', () => {
    const result = validateSupplierInput(input({ companyName: '  Acme  ', contactName: ' Jo ' }));
    expect(result.value.companyName).toBe('Acme');
    expect(result.value.contactName).toBe('Jo');
  });

  it('requires a company name, treating spaces only as empty', () => {
    expect(validateSupplierInput(input({ companyName: '   ' })).errors.companyName).toBe(
      'Company name is required.',
    );
  });

  it('requires an email', () => {
    expect(validateSupplierInput(input({ email: '' })).errors.email).toBe('Email is required.');
  });

  it('rejects an invalid email shape', () => {
    for (const bad of ['plain', 'a@b', '@acme.test', 'a@@acme.test', 'a b@acme.test', 'a@acme..test', 'a@.test', 'a@acme.']) {
      expect(validateSupplierInput(input({ email: bad })).errors.email, bad).toBe(
        'Enter a valid email address.',
      );
    }
    expect(isValidEmail('jo@acme.co.uk')).toBe(true);
  });

  it('checks lengths with the mockup wording', () => {
    const result = validateSupplierInput(
      input({
        companyName: 'x'.repeat(101),
        contactName: 'x'.repeat(101),
        phone: 'x'.repeat(21),
        address: 'x'.repeat(301),
        category: 'x'.repeat(51),
        email: 'a@' + 'x'.repeat(260) + '.com',
      }),
    );
    expect(result.errors.companyName).toBe('Company name must be at most 100 characters.');
    expect(result.errors.contactName).toBe('Contact name must be at most 100 characters.');
    expect(result.errors.phone).toBe('Phone must be at most 20 characters.');
    expect(result.errors.address).toBe('Address must be at most 300 characters.');
    expect(result.errors.category).toBe('Category must be at most 50 characters.');
    expect(result.errors.email).toBe('Email must be at most 254 characters.');
  });

  it('checks lengths after trimming (limit exactly met with padding passes)', () => {
    const result = validateSupplierInput(input({ companyName: ' ' + 'x'.repeat(100) + ' ' }));
    expect(result.errors.companyName).toBeUndefined();
  });

  it('rejects an unknown status', () => {
    const result = validateSupplierInput(input({ status: 'Gone' as never }));
    expect(result.errors.status).toBeDefined();
  });
});
