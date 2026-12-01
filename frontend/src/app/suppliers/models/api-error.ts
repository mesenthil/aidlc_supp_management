import { HttpErrorResponse } from '@angular/common/http';
import { TimeoutError } from 'rxjs';

export type ApiErrorKind = 'validation' | 'duplicate' | 'not-found' | 'unreachable' | 'unexpected';

export interface FieldMessage {
  field: string;
  message: string;
}

export interface ApiError {
  kind: ApiErrorKind;
  message: string;
  fields: FieldMessage[];
}

export const UNREACHABLE_MESSAGE =
  'Cannot reach the backend. Check that it is running, then try again.';
export const NOT_FOUND_MESSAGE = 'Supplier not found.';
export const UNEXPECTED_MESSAGE = 'The backend returned an unexpected response.';
export const REJECTED_MESSAGE = 'The request was not accepted.';

interface ParsedBody {
  message: string | null;
  fields: FieldMessage[];
}

/** Reads the contract's nested body: { error: { code, message, fields[] } }. Never returns raw text. */
function parseBody(body: unknown): ParsedBody {
  const result: ParsedBody = { message: null, fields: [] };
  if (typeof body !== 'object' || body === null) {
    return result;
  }
  const error = (body as { error?: unknown }).error;
  if (typeof error !== 'object' || error === null) {
    return result;
  }
  const { message, fields } = error as { message?: unknown; fields?: unknown };
  if (typeof message === 'string' && message.trim() !== '') {
    result.message = message;
  }
  if (Array.isArray(fields)) {
    for (const item of fields) {
      if (
        typeof item === 'object' &&
        item !== null &&
        typeof (item as FieldMessage).field === 'string' &&
        typeof (item as FieldMessage).message === 'string'
      ) {
        result.fields.push({ field: (item as FieldMessage).field, message: (item as FieldMessage).message });
      }
    }
  }
  return result;
}

/** Turns anything thrown by an HTTP call into an ApiError with a user-safe message. */
export function toApiError(err: unknown): ApiError {
  if (err instanceof TimeoutError) {
    return { kind: 'unreachable', message: UNREACHABLE_MESSAGE, fields: [] };
  }
  if (!(err instanceof HttpErrorResponse)) {
    return { kind: 'unexpected', message: UNEXPECTED_MESSAGE, fields: [] };
  }
  if (err.status === 0 || err.status >= 500) {
    return { kind: 'unreachable', message: UNREACHABLE_MESSAGE, fields: [] };
  }
  const body = parseBody(err.error);
  switch (err.status) {
    case 400:
      return { kind: 'validation', message: body.message ?? REJECTED_MESSAGE, fields: body.fields };
    case 404:
      return { kind: 'not-found', message: NOT_FOUND_MESSAGE, fields: [] };
    case 409:
      return { kind: 'duplicate', message: body.message ?? REJECTED_MESSAGE, fields: body.fields };
    default:
      return { kind: 'unexpected', message: body.message ?? UNEXPECTED_MESSAGE, fields: [] };
  }
}
