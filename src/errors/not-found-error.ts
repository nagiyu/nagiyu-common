import { ERROR_KIND_KEY, getErrorKind, type ErrorKind } from './kind.js';

/**
 * 求められたものが無いことを表す例外の基底。受け手は 404 に振り分ける。
 *
 * 個々の例外は、これを継承して `name` を付け直してよい。種類は継承した先にも引き継がれる。
 */
export class NotFoundError extends Error {
  public get [ERROR_KIND_KEY](): ErrorKind {
    return 'not-found';
  }

  constructor(message: string) {
    super(message);
    this.name = 'NotFoundError';
  }
}

/**
 * `NotFoundError` (継承したものを含む) かを判定する。
 */
export function isNotFoundError(error: unknown): error is NotFoundError {
  return getErrorKind(error) === 'not-found';
}
