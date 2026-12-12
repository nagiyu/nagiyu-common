import { ERROR_KIND_KEY, getErrorKind, type ErrorKind } from './kind.js';

/**
 * 呼び出し側が渡した値が規則に合わないことを表す例外の基底。受け手は 400 に振り分ける。
 *
 * 個々の例外は、これを継承して `name` を付け直してよい。種類は継承した先にも引き継がれる。
 * 名前に `Invalid` を含めているのは、例外の名前で振り分ける受け手が残っている間も 400 になるようにするため。
 */
export class InvalidInputError extends Error {
  public get [ERROR_KIND_KEY](): ErrorKind {
    return 'invalid-input';
  }

  constructor(message: string) {
    super(message);
    this.name = 'InvalidInputError';
  }
}

/**
 * `InvalidInputError` (継承したものを含む) かを判定する。
 */
export function isInvalidInputError(error: unknown): error is InvalidInputError {
  return getErrorKind(error) === 'invalid-input';
}
