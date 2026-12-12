import { NotFoundError, isNotFoundError } from '../../../src/errors/not-found-error.js';
import { AlreadyExistsError } from '../../../src/errors/already-exists-error.js';

describe('NotFoundError', () => {
  it('渡したメッセージと名前を持ち、Error として判定できる', () => {
    const error = new NotFoundError('リストが見つかりません');

    expect(error).toBeInstanceOf(Error);
    expect(error.message).toBe('リストが見つかりません');
    expect(error.name).toBe('NotFoundError');
  });

  it('継承した例外も、名前を付け直しても判定できる', () => {
    class EntityNotFoundError extends NotFoundError {
      constructor() {
        super('見つかりません');
        this.name = 'EntityNotFoundError';
      }
    }

    expect(isNotFoundError(new NotFoundError('x'))).toBe(true);
    expect(isNotFoundError(new EntityNotFoundError())).toBe(true);
  });

  it('ほかの種類の例外や、名前に NotFound を含むだけの例外は判定しない', () => {
    const awsLike = new Error('x');
    awsLike.name = 'ResourceNotFoundException';

    expect(isNotFoundError(new AlreadyExistsError('x'))).toBe(false);
    expect(isNotFoundError(awsLike)).toBe(false);
  });
});
