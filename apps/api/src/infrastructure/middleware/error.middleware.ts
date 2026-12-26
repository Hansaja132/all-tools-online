import { randomBytes } from 'crypto';
import { NextFunction, Request, Response } from 'express';
import { logger } from '@tools-website/utils';

export const GENERIC_SERVER_MESSAGE = 'Something went wrong. Please try again later.';

export function createReferenceId(): string {
  return randomBytes(4).toString('hex').toUpperCase();
}

function isExpectedClientError(status: number): boolean {
  return status >= 400 && status < 500;
}

function clientMessageForStatus(status: number): string {
  switch (status) {
    case 400:
      return 'We couldn’t process that request. Please check your details and try again.';
    case 401:
      return 'Your session has expired. Please sign in again.';
    case 403:
      return 'You don’t have access to this resource.';
    case 404:
      return 'We couldn’t find the resource you requested.';
    case 413:
      return 'That request is too large. Please try a smaller file or request.';
    case 429:
      return 'Too many requests. Please wait a moment before trying again.';
    default:
      return 'We couldn’t complete that request. Please try again.';
  }
}

/**
 * Logs the underlying failure safely and sends a generic, user-friendly response
 * with a reference ID so support can trace the server log without exposing internals.
 */
export function handleRouteError(req: Request, res: Response, error: unknown) {
  const referenceId = createReferenceId();
  logger.error(`${req.method} ${req.path} (Reference: ${referenceId})`, error);
  return res.status(500).json({
    message: GENERIC_SERVER_MESSAGE,
    referenceId,
  });
}

export function notFoundHandler(_req: Request, res: Response) {
  return res.status(404).json({ message: 'We couldn’t find the page you requested.' });
}

export function globalErrorHandler(
  err: any,
  _req: Request,
  res: Response,
  _next: NextFunction,
) {
  const status = typeof err?.status === 'number' || typeof err?.statusCode === 'number'
    ? err.status ?? err.statusCode
    : 500;

  if (isExpectedClientError(status) && status !== 401 && status !== 403) {
    logger.warn(`Request rejected with status ${status}`, err);
    return res.status(status).json({ message: clientMessageForStatus(status) });
  }

  return handleRouteError(_req, res, err);
}
