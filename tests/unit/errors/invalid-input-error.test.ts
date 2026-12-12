import { InvalidInputError, isInvalidInputError } from '../../../src/errors/invalid-input-error.js';
import { NotFoundError } from '../../../src/errors/not-found-error.js';

describe('InvalidInputError', () => {
  it('渡したメッセージと名前を持ち、Error として判定できる', () => {
    const error = new InvalidInputError('リストIDは必須です');

    expect(error).toBeInstanceOf(InvalidInputError);
    expect(error).toBeInstanceOf(Error);
    expect(error.message).toBe('リストIDは必須です');
    expect(error.name).toBe('InvalidInputError');
  });

  it('継承した例外も、名前を付け直しても判定できる', () => {
    class ListIdRequiredError extends InvalidInputError {
      constructor() {
        super('リストIDは必須です');
        this.name = 'ListIdRequiredError';
      }
    }

    expect(isInvalidInputError(new InvalidInputError('x'))).toBe(true);
    expect(isInvalidInputError(new ListIdRequiredError())).toBe(true);
  });

  it('ほかの種類の例外や、名前だけが同じ例外は判定しない', () => {
    const sameName = new Error('x');
    sameName.name = 'InvalidInputError';

    expect(isInvalidInputError(new NotFoundError('x'))).toBe(false);
    expect(isInvalidInputError(sameName)).toBe(false);
  });
});
