import { logger } from '@tools-website/utils';

export const GENERIC_ERROR_TITLE = 'Something Went Wrong';
export const GENERIC_ERROR_MESSAGE = 'Something went wrong. Please try again.';

export interface FriendlyError {
  title: string;
  message: string;
  status?: number;
  referenceId?: string;
  isSessionExpired?: boolean;
}

interface ErrorMapperOptions {
  /** Context-specific, user-friendly fallback for unexpected failures. */
  fallback?: string;
  fallbackTitle?: string;
  /** Allow deliberate validation/auth messages from our own API (never for 5xx). */
  allowServerMessage?: boolean;
}

const CLIENT_SAFE_STATUSES = new Set([400, 401, 403, 404, 409, 422]);
const LEAKY_TEXT = /(stack|at\s+\w+\s+\(|select\s+.+\s+from|insert\s+into|update\s+\w+\s+set|\/home\/|\/var\/|[A-Z]:\\|prismaclient|econnrefused|enotfound|referenceerror|typeerror)/i;

type ErrorLike = {
  code?: string;
  message?: unknown;
  response?: {
    status?: number;
    data?: { message?: unknown; referenceId?: unknown };
  };
};

function asErrorLike(error: unknown): ErrorLike {
  return (error && typeof error === 'object' ? error : {}) as ErrorLike;
}

function safeServerMessage(message: unknown): string | null {
  if (typeof message !== 'string') return null;
  const text = message.trim();
  if (!text || text.length > 160 || LEAKY_TEXT.test(text)) return null;
  return text;
}

function withReference(message: string, referenceId?: string): string {
  return referenceId ? `${message} (Reference: ${referenceId})` : message;
}

/**
 * Maps any failure (network, HTTP status, or local exception) to a plain-language
 * message that tells the user what happened and what to do next. Never exposes
 * stack traces, SQL, file paths or raw exception messages.
 */
export function toFriendlyError(error: unknown, options: ErrorMapperOptions = {}): FriendlyError {
  const fallback = options.fallback || GENERIC_ERROR_MESSAGE;
  const fallbackTitle = options.fallbackTitle || GENERIC_ERROR_TITLE;
  const err = asErrorLike(error);
  const status = err.response?.status;
  const referenceId = safeServerMessage(err.response?.data?.referenceId) || undefined;
  const serverMessage = safeServerMessage(err.response?.data?.message);

  if (!status && typeof navigator !== 'undefined' && navigator.onLine === false) {
    return {
      title: "You're Offline",
      message: "We couldn't reach the server. Check your internet connection and try again.",
    };
  }

  if (err.code === 'ECONNABORTED' || err.code === 'ETIMEDOUT') {
    return {
      title: 'Request Timed Out',
      message: 'The request took too long. Check your connection and try again.',
    };
  }

  if (err.code === 'ERR_NETWORK' || err.code === 'ERR_INTERNET_DISCONNECTED') {
    return {
      title: "You're Offline",
      message: "We couldn't reach the server. Check your internet connection and try again.",
    };
  }

  if (status === 401) {
    if (options.allowServerMessage && serverMessage) {
      return { title: 'Sign In Failed', message: serverMessage, status };
    }
    return {
      title: 'Session Expired',
      message: 'Your session has expired. Please sign in again to continue.',
      status,
      isSessionExpired: true,
    };
  }

  if (status === 403) {
    return {
      title: 'Access Denied',
      message: "You don't have permission to access this page or action.",
      status,
    };
  }

  if (status === 404) {
    return {
      title: 'Not Found',
      message: options.allowServerMessage && serverMessage
        ? serverMessage
        : "We couldn't find what you were looking for. It may have been moved or removed.",
      status,
    };
  }

  if (status === 429) {
    return {
      title: 'Too Many Requests',
      message: 'Please wait a moment before trying again.',
      status,
    };
  }

  if (status && status >= 500) {
    return {
      title: fallbackTitle,
      message: withReference(fallback, referenceId),
      status,
      referenceId,
    };
  }

  if (status && CLIENT_SAFE_STATUSES.has(status) && options.allowServerMessage && serverMessage) {
    return { title: 'Please Check Your Details', message: serverMessage, status };
  }

  if (status && status >= 400 && status < 500) {
    return {
      title: 'Please Check Your Details',
      message: "We couldn't complete that request. Please review what you entered and try again.",
      status,
    };
  }

  return {
    title: fallbackTitle,
    message: withReference(fallback, referenceId),
    referenceId,
  };
}

export function getErrorMessage(error: unknown, fallback?: string, allowServerMessage = false): string {
  return toFriendlyError(error, { fallback, allowServerMessage }).message;
}

/** Sanitised diagnostic logging for client-side failures. */
export function logClientError(context: string, error: unknown): void {
  logger.error(context, error);
}
