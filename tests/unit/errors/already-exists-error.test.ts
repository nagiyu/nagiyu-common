import {
  AlreadyExistsError,
  isAlreadyExistsError,
} from '../../../src/errors/already-exists-error.js';
import { InvalidInputError } from '../../../src/errors/invalid-input-error.js';

describe('AlreadyExistsError', () => {
  it('渡したメッセージと名前を持ち、Error として判定できる', () => {
    const error = new AlreadyExistsError('既に登録されています');

    expect(error).toBeInstanceOf(Error);
    expect(error.message).toBe('既に登録されています');
    expect(error.name).toBe('AlreadyExistsError');
  });

  it('継承した例外も、名前を付け直しても判定できる', () => {
    class EntityAlreadyExistsError extends AlreadyExistsError {
      constructor() {
        super('既にあります');
        this.name = 'EntityAlreadyExistsError';
      }
    }

    expect(isAlreadyExistsError(new AlreadyExistsError('x'))).toBe(true);
    expect(isAlreadyExistsError(new EntityAlreadyExistsError())).toBe(true);
  });

  it('ほかの種類の例外は判定しない', () => {
    expect(isAlreadyExistsError(new InvalidInputError('x'))).toBe(false);
    expect(isAlreadyExistsError(new Error('x'))).toBe(false);
  });
});
