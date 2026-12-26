export enum LogLevel {
  INFO = 'INFO',
  WARN = 'WARN',
  ERROR = 'ERROR',
  DEBUG = 'DEBUG',
}

const SENSITIVE_KEY_PATTERN = /pass(word|phrase)?|token|secret|authorization|cookie|card|cvv|pin|api[-_]?key|session/i;
const SENSITIVE_VALUE_PATTERN = /((?:pass(?:word|phrase)?|token|secret|authorization|api[-_]?key|cvv|card)\s*[:=]\s*|Bearer\s+)[^\s,;"']+/gi;
const MAX_STRING_LENGTH = 500;
const MAX_DEPTH = 4;

/**
 * Redacts credentials, tokens and other sensitive values before anything is logged.
 * Never logs full request bodies or raw error stacks to the browser console.
 */
function sanitize(value: unknown, depth = 0): unknown {
  if (value === null || value === undefined) return value;
  if (depth > MAX_DEPTH) return '[Truncated]';

  if (value instanceof Error) {
    return {
      name: value.name,
      message: sanitize(value.message, depth + 1),
      ...(isServer ? { stack: value.stack } : {}),
    };
  }

  if (typeof value === 'string') {
    const redacted = value.replace(SENSITIVE_VALUE_PATTERN, '$1[REDACTED]');
    return redacted.length > MAX_STRING_LENGTH
      ? `${redacted.slice(0, MAX_STRING_LENGTH)}… [Truncated]`
      : redacted;
  }

  if (typeof value === 'number' || typeof value === 'boolean') return value;

  if (Array.isArray(value)) {
    return value.slice(0, 25).map((item) => sanitize(item, depth + 1));
  }

  if (typeof value === 'object') {
    const result: Record<string, unknown> = {};
    for (const [key, entry] of Object.entries(value as Record<string, unknown>)) {
      result[key] = SENSITIVE_KEY_PATTERN.test(key) ? '[REDACTED]' : sanitize(entry, depth + 1);
    }
    return result;
  }

  return '[Unserializable]';
}

const isServer = typeof globalThis === 'undefined' || !('window' in globalThis);
const isProduction = process.env.NODE_ENV === 'production';

class Logger {
  private write(level: LogLevel, message: string, meta?: unknown) {
    // Keep the browser console clean in production; server logs remain available for debugging.
    if (!isServer && isProduction && level !== LogLevel.ERROR) return;

    const timestamp = new Date().toISOString();
    const safeMeta = meta === undefined ? '' : ` | ${JSON.stringify(sanitize(meta))}`;
    const line = `[${timestamp}] [${level}] ${sanitize(message)}${safeMeta}`;

    switch (level) {
      case LogLevel.ERROR:
        console.error(line);
        break;
      case LogLevel.WARN:
        console.warn(line);
        break;
      case LogLevel.DEBUG:
        console.debug(line);
        break;
      default:
        console.log(line);
    }
  }

  info(message: string, meta?: unknown) {
    this.write(LogLevel.INFO, message, meta);
  }

  warn(message: string, meta?: unknown) {
    this.write(LogLevel.WARN, message, meta);
  }

  error(message: string, error?: unknown) {
    this.write(LogLevel.ERROR, message, error);
  }

  debug(message: string, meta?: unknown) {
    if (!isProduction) {
      this.write(LogLevel.DEBUG, message, meta);
    }
  }
}

export const logger = new Logger();
