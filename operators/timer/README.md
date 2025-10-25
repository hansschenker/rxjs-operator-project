# `timer` (time generator)

## What it does
Emits numbers over **time**:
- `timer(due)` → emits a single `0` after `due` ms, then completes.
- `timer(due, period)` → emits `0,1,2,…` starting after `due` ms, every `period` ms.

## TypeScript signature (RxJS 7+)
```ts
export function timer(dueTime: number | Date, period?: number, scheduler?: SchedulerLike): Observable<number>;
```

## `{T, a}` perspective
- `T`-focused (cadence). Values `a` are derived from time (`0,1,2,...`).
- Value sibling: **`range`**.

## Sample
- `samples/ball-5/index.html`: five balls emitted every 500ms, each gliding smoothly from left → right and staying aligned at the right.