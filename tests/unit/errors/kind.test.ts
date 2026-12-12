import { getErrorKind } from '../../../src/errors/kind.js';
import { NotFoundError } from '../../../src/errors/not-found-error.js';
import { AlreadyExistsError } from '../../../src/errors/already-exists-error.js';
import { InvalidInputError } from '../../../src/errors/invalid-input-error.js';

describe('getErrorKind', () => {
  it('種類を持つ例外は、その種類を返す', () => {
    expect(getErrorKind(new NotFoundError('x'))).toBe('not-found');
    expect(getErrorKind(new AlreadyExistsError('x'))).toBe('already-exists');
    expect(getErrorKind(new InvalidInputError('x'))).toBe('invalid-input');
  });

  it('別のコピーのクラスでも、同じキーで種類を持っていれば見分ける', () => {
    // ESM と CommonJS の版が両方読み込まれたときのように、クラスが別になった場合を模す
    const otherCopy = Object.assign(new Error('x'), {
      [Symbol.for('@nagiyu/common/error-kind')]: 'not-found',
    });

    expect(otherCopy).not.toBeInstanceOf(NotFoundError);
    expect(getErrorKind(otherCopy)).toBe('not-found');
  });

  it('種類を持たない値や、知らない種類には undefined を返す', () => {
    const unknownKind = Object.assign(new Error('x'), {
      [Symbol.for('@nagiyu/common/error-kind')]: 'conflict',
    });

    expect(getErrorKind(new Error('x'))).toBeUndefined();
    expect(getErrorKind(unknownKind)).toBeUndefined();
    expect(getErrorKind(null)).toBeUndefined();
    expect(getErrorKind('not-found')).toBeUndefined();
  });
});
