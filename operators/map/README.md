# `map`

Transforms each value using a projection function.

## Signature
```ts
export function map<T, R>(project: (value: T, index: number) => R): OperatorFunction<T, R>;
```

## Notes
- Pure transformation; does not change timing.
- In our ball animation, `map` changes the **labels** shown inside the balls.

## Sample
- `samples/map-x2/index.html`: labels become `value * 2`.