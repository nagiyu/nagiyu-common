---
sources:
  - src/errors/kind.ts
  - src/errors/not-found-error.ts
  - src/errors/already-exists-error.ts
  - src/errors/invalid-input-error.ts
sources_hash: 318e65594b7def4e9c4ba918db640854672029071f0f1c271fd84f519abc77ab
---

# 失敗の種類を持つ例外

「不在」「重複」「呼び出し側の入力の誤り」を表す例外の基底と、その判定の関数。受け手 (API のルートなど) は、例外の名前や文言ではなく、この判定で状態コードなどに振り分ける。メインの `@nagiyu/common` から import する。

## 使い方

| 名前 | 種類 (`ErrorKind`) | 表すもの | 受け手の振り分け |
|---|---|---|---|
| `NotFoundError` | `'not-found'` | 求められたものが無い | 404 |
| `AlreadyExistsError` | `'already-exists'` | 作ろうとしたものが既にある | 400 |
| `InvalidInputError` | `'invalid-input'` | 呼び出し側が渡した値が規則に合わない | 400 |

| 関数 | 内容 |
|---|---|
| `isNotFoundError(error)` | `NotFoundError` (継承したものを含む) か |
| `isAlreadyExistsError(error)` | `AlreadyExistsError` (継承したものを含む) か |
| `isInvalidInputError(error)` | `InvalidInputError` (継承したものを含む) か |
| `getErrorKind(error)` | 例外の種類。種類を持たない値には `undefined` |

個々の例外 (`@nagiyu/aws` の `EntityNotFoundError` など) は、基底を継承して作る。`name` は付け直してよく、種類は継承した先にも引き継がれる。

```ts
import { NotFoundError } from '@nagiyu/common';

export class EntityNotFoundError extends NotFoundError {
  constructor(entityType: string, id: string) {
    super(`${entityType} が見つかりません: ${id}`);
    this.name = 'EntityNotFoundError';
  }
}
```

## 振る舞い

- 3 つの基底は `Error` を継承し、`name` はクラス名と同じ
- 種類は、`Symbol.for('@nagiyu/common/error-kind')` をキーにしたプロパティで持つ。判定の関数は、このプロパティだけを見る
- 名前が同じでも、種類を持たない例外は判定に当たらない (AWS SDK の `ResourceNotFoundException` など)

## 理由

- 名前の部分一致で振り分けると、別の意味の例外を取り違える。保存データの破損を表す `InvalidEntityDataError` が `Invalid` に当たって 400 になり、障害として報告されなくなる
- `instanceof` ではなく、`Symbol.for` のキーの種類で判定するのは、このパッケージが ESM と CommonJS の両方の版を配り、版の違うコピーも 1 つのプロセスに入りうるためである。クラスが別のコピーになると `instanceof` は外れるが、`Symbol.for` のキーはプロセスで 1 つなので、種類は見分けられる
- `InvalidInputError` の名前に `Invalid` を含めているのは、例外の名前で振り分ける受け手 (`@nagiyu/nextjs` の `handleApiError`) が残っている間も、400 になるようにするためである
