/**
 * 例外が表す失敗の種類。受け手は、この種類で状態コードなどに振り分ける。
 */
export type ErrorKind = 'not-found' | 'already-exists' | 'invalid-input';

/**
 * 種類を持たせるキー。
 *
 * `Symbol.for` で取るのは、ESM と CommonJS の両方の版や、版の違う複数のコピーが
 * 1 つのプロセスに読み込まれても、同じキーになるようにするため。クラスが別々になって
 * `instanceof` が外れても、種類は見分けられる。
 */
export const ERROR_KIND_KEY: unique symbol = Symbol.for('@nagiyu/common/error-kind');

/**
 * 例外が持つ種類を返す。種類を持たない値には `undefined` を返す。
 */
export function getErrorKind(error: unknown): ErrorKind | undefined {
  if (typeof error !== 'object' || error === null) {
    return undefined;
  }
  const kind: unknown = (error as { [ERROR_KIND_KEY]?: unknown })[ERROR_KIND_KEY];
  return kind === 'not-found' || kind === 'already-exists' || kind === 'invalid-input'
    ? kind
    : undefined;
}
