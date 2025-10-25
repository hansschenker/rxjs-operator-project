# `filter`

Selectively pass values that satisfy a predicate.

## Signature
```ts
export function filter<T>(predicate: (value: T, index: number) => boolean, thisArg?: any): MonoTypeOperatorFunction<T>;
```

## Notes
- Removes values; affects how many balls appear.
- Our animation keeps alignment at the right by using emission index.

## Sample
- `samples/filter-evens/index.html`: only even values are emitted.