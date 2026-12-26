import { getErrorMessage, logClientError } from '../../../lib/errors/messages';

export const PDF_PROCESSING_ERROR =
  'Something went wrong while processing your PDF. Please try again, and check that the file is not corrupted or password-protected.';

/**
 * Logs the underlying failure safely and returns a plain-language message
 * for the tool's inline error banner. Raw exception text is never shown.
 */
export function reportPdfError(
  context: string,
  error: unknown,
  fallback: string = PDF_PROCESSING_ERROR,
): string {
  logClientError(context, error);
  return getErrorMessage(error, fallback);
}
