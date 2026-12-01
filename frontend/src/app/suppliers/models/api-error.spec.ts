import { HttpErrorResponse } from '@angular/common/http';
import { TimeoutError } from 'rxjs';
import {
  NOT_FOUND_MESSAGE,
  REJECTED_MESSAGE,
  UNEXPECTED_MESSAGE,
  UNREACHABLE_MESSAGE,
  toApiError,
} from './api-error';

function http(status: number, body: unknown): HttpErrorResponse {
  return new HttpErrorResponse({ status, error: body });
}

describe('toApiError', () => {
  it('maps 400 with fields from the nested error body', () => {
    const result = toApiError(
      http(400, {
        error: {
          code: 'validation_error',
          message: 'Invalid',
          fields: [{ field: 'email', message: 'Enter a valid email address.' }],
        },
      }),
    );
    expect(result.kind).toBe('validation');
    expect(result.message).toBe('Invalid');
    expect(result.fields).toEqual([{ field: 'email', message: 'Enter a valid email address.' }]);
  });

  it('maps 400 without fields or message to a fixed text', () => {
    const result = toApiError(http(400, { error: { code: 'validation_error' } }));
    expect(result.kind).toBe('validation');
    expect(result.message).toBe(REJECTED_MESSAGE);
    expect(result.fields).toEqual([]);
  });

  it('maps 404 to not-found', () => {
    const result = toApiError(http(404, { error: { code: 'not_found', message: 'x' } }));
    expect(result.kind).toBe('not-found');
    expect(result.message).toBe(NOT_FOUND_MESSAGE);
  });

  it('maps 409 to duplicate with the field message', () => {
    const result = toApiError(
      http(409, {
        error: {
          code: 'duplicate_name',
          message: 'A supplier with this name already exists.',
          fields: [{ field: 'companyName', message: 'A supplier with this name already exists.' }],
        },
      }),
    );
    expect(result.kind).toBe('duplicate');
    expect(result.fields[0].field).toBe('companyName');
  });

  it('maps 500 to unreachable and never shows the backend text', () => {
    const result = toApiError(http(500, { error: { code: 'internal_error', message: 'stack trace' } }));
    expect(result.kind).toBe('unreachable');
    expect(result.message).toBe(UNREACHABLE_MESSAGE);
  });

  it('maps a network failure (status 0) to unreachable', () => {
    expect(toApiError(http(0, null)).kind).toBe('unreachable');
  });

  it('maps a timeout to unreachable', () => {
    expect(toApiError(new TimeoutError()).kind).toBe('unreachable');
  });

  it('ignores a malformed body and uses fixed text', () => {
    const result = toApiError(http(400, '<html>oops</html>'));
    expect(result.message).toBe(REJECTED_MESSAGE);
    expect(result.fields).toEqual([]);
  });

  it('drops malformed field entries', () => {
    const result = toApiError(
      http(400, { error: { message: 'm', fields: [{ field: 1 }, null, { field: 'email', message: 'bad' }] } }),
    );
    expect(result.fields).toEqual([{ field: 'email', message: 'bad' }]);
  });

  it('maps other statuses and non-HTTP errors to unexpected', () => {
    expect(toApiError(http(418, null)).kind).toBe('unexpected');
    expect(toApiError(http(418, null)).message).toBe(UNEXPECTED_MESSAGE);
    expect(toApiError(new Error('boom')).kind).toBe('unexpected');
  });
});
