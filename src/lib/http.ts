import { log } from '@/lib/logger';

const logger = log.extend('HTTP');

export class HttpError extends Error {
  constructor(public readonly status: number) {
    super(`HTTP ${status}`);
    this.name = 'HttpError';
  }
}

export async function apiGet<T>(
  url: string,
  options: Omit<RequestInit, 'method' | 'body'> = {},
): Promise<T> {
  const startedAt = Date.now();

  try {
    const response = await fetch(url, {
      ...options,
      method: 'GET',
    });

    const durationMs = Date.now() - startedAt;

    if (!response.ok) {
      logger.debug(`GET ${response.status} ${url} ${durationMs}ms`);
      throw new HttpError(response.status);
    }

    const data = (await response.json()) as T;

    logger.debug(`GET ${response.status} ${url} ${durationMs}ms`, data);

    return data;
  } catch (error) {
    if (options.signal?.aborted) {
      logger.debug(`GET CANCELLED ${url}`);
    } else if (!(error instanceof HttpError)) {
      logger.error(`GET FAILED ${url}`, error);
    }

    throw error;
  }
}
