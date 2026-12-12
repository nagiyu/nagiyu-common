/**
 * @nagiyu/common - Errors Module
 *
 * 受け手が状態コードなどに振り分ける、失敗の種類を持つ例外
 */

export type { ErrorKind } from './kind.js';
export { getErrorKind } from './kind.js';
export { NotFoundError, isNotFoundError } from './not-found-error.js';
export { AlreadyExistsError, isAlreadyExistsError } from './already-exists-error.js';
export { InvalidInputError, isInvalidInputError } from './invalid-input-error.js';
