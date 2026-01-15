import { HttpErrorResponse } from '@angular/common/http';

export class ErrorHelper {

  static extract(err: any, fallback: string = 'An unexpected error occurred.'): string {

    // Case 1: Angular HttpErrorResponse
    if (err instanceof HttpErrorResponse) {

      // Backend returned JSON { message, detail, title }
      if (err.error && typeof err.error === 'object') {
        if (err.error.message) return err.error.message;
        if (err.error.detail) return err.error.detail;
        if (err.error.title) return err.error.title;
      }

      // Backend returned plain text (like stack trace)
      if (typeof err.error === 'string' && err.error.trim().length > 0) {
        const firstLine = err.error.split('\n')[0].trim();

        // Remove exception prefixes like:
        // "System.InvalidOperationException: Exactly 7 subjects..." → "Exactly 7 subjects..."
        const index = firstLine.indexOf(':');
        if (index !== -1) {
          return firstLine.substring(index + 1).trim();
        }

        return firstLine;
      }

      // Fallback to HttpErrorResponse.message
      if (err.message) return err.message;
    }

    // Case 2: Unknown error with string message
    if (typeof err === 'string') return err;

    // Case 3: Error object with “message”
    if (err && err.message) return err.message;

    // Default fallback
    return fallback;
  }
}
