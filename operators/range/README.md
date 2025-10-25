# `range` (value generator)

## What it does
Emits a finite sequence of consecutive integers and then completes.

- Values: `start, start+1, …, start+count-1`
- Default behavior (no scheduler): synchronous and very fast.

## TypeScript signature (RxJS 7+)

```ts
export function range(start: number, count?: number, scheduler?: SchedulerLike): Observable<number>;
// If `count` is omitted, the argument is interpreted as the count and `start` defaults to 0.
// Examples: range(5) -> 0..4 ; range(10, 3) -> 10,11,12
```

## Characteristics (step-by-step)
1. **Lazy**: starts on subscription.
2. **Finite**: exactly `count` emissions, then complete.
3. **Synchronous by default**: can block if `count` is huge.
4. **Schedulable**: pass `asyncScheduler` to avoid blocking.
5. **Edge cases**: `count <= 0` → complete without emitting.

## `{T, a}` perspective
- `a`-focused (values). Time `T` is incidental (all at ~`T0` if unscheduled).
- Time sibling: **`timer`** / **`interval`**.
- You can “add time” by zipping with a time source or scheduling.

## Practical samples
- `samples/fizz-buzz/index.html`: classic FizzBuzz with `range(1, 100)`.
- `samples/timed-range/index.html`: space `range` values in time using `timer + take`.

## Real-world uses
- Generating indices, mock IDs, deterministic test data.
- Driving loops in a functional/stream pipeline.