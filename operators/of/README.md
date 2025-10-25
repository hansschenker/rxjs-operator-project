# `of` (creation)

> Category: **Creation** • Observable kind: **cold** • Higher-order: **no** • Deterministic: **yes**

## TypeScript type definition (RxJS 7+)
```ts
// Simplified inference-friendly signature
export function of<A extends readonly unknown[]>(...values: A): Observable<A[number]>;

// Notes on schedulers
// - In RxJS 7, passing a scheduler as the last argument was deprecated.
// - Prefer using `scheduled([...values], scheduler)` if you need to control delivery timing.
//   e.g. scheduled([1,2,3], asyncScheduler)
```

## TL;DR
- **What it does**: Creates an Observable that synchronously emits each argument you pass, in order, then **completes**.
- **When to use**: Seed a stream with known values, emit a single config/constant, or coerce literals to an Observable.
- **Common pitfalls**: `of(promise)` emits the **promise object**, not its resolved value (use `from(promise)`); the scheduler argument is deprecated—use `scheduled` instead.

## Detailed explanation
`of` is the simplest creation function. It does **no** transformation and **no** timing by itself:
- On **subscription**, it iterates the given arguments (`values`) and calls `next(value)` for each, then `complete()`.
- Errors do not occur unless your observer throws. (Use `throwError` to create erroring Observables.)
- Because it is **synchronous by default**, emitting many values can block the event loop. Use `scheduled([...values], asyncScheduler)` to yield between tasks if needed.

## `{T, a}` perspective
- **Value (`a`)**: Exactly the arguments you provide.
- **Time (`T`)**: All emissions happen at subscription time (same tick) unless you use a scheduler or combine with a time source.
- **Time twin(s)**: Pair `of` with `timer`/`interval` (via `zip`, `concatMap`, etc.) when cadence matters.

## Async?
**No (by default).** It emits synchronously during subscription.  
**Yes (if scheduled):** Use `scheduled([...], asyncScheduler)` to deliver on future macrotasks.

## Does it complete?
**Yes.** Always completes after emitting all provided values.  
`of()` (with **no values**) completes **immediately** without emitting.

## Preconditions to start emitting
**None.** It emits immediately on subscribe. (Contrast with `combineLatest`, `zip`, etc., which have multi-source requirements.)

## Gotchas
- **`of(promise)` vs `from(promise)`:** `of(Promise.resolve(1))` emits a **Promise**; `from(Promise.resolve(1))` emits **1**.
- **Arrays:** `of([1,2,3])` emits **one** value (the array). `from([1,2,3])` emits **three** values (1, 2, 3).
- **Schedulers deprecated:** The old `of(...values, scheduler)` form is deprecated. Use `scheduled` if you need a scheduler.
- **Large argument lists:** Synchronous emission can block; consider `from(iterable)` or `scheduled` to avoid jank.

## Examples
### 1) Minimal usage
```ts
import { of } from 'rxjs';

of(1, 2, 3).subscribe({
  next: v => console.log(v),
  complete: () => console.log('done')
});
// 1 2 3 'done'
```

### 2) Seed a pipeline (config snapshot)
```ts
import { of } from 'rxjs';
import { map } from 'rxjs/operators';

interface Config { featureFlag: boolean; retries: number; }

of<Config>({ featureFlag: true, retries: 3 })
  .pipe(map(c => c.retries * 2))
  .subscribe(console.log); // 6
```

### 3) Timed variant via `scheduled` (yield between items)
```ts
import { scheduled, asyncScheduler } from 'rxjs';

scheduled([1, 2, 3], asyncScheduler).subscribe(console.log);
// logs 1,2,3 over async macrotasks
```

### 4) Pair values with time for UI demos
```ts
import { of, timer, zip } from 'rxjs';
import { take } from 'rxjs/operators';

const values$ = of('A', 'B', 'C', 'D', 'E');
const ticks$  = timer(0, 500).pipe(take(5));
zip(values$, ticks$).subscribe(([label]) => renderBall(label));
```

## Type-level notes
- `of<A extends readonly unknown[]>(...values: A): Observable<A[number]>` infers a **union** of the literal types passed in, e.g. `of('a', 1)` → `Observable<'a' | 1>`.
- To ensure a **single** object emission, wrap it: `of({…})`, not `from({…})` (which iterates object keys!).
- Prefer `scheduled([...values], scheduler)` when you need a `SchedulerLike`.

## Related operators
- **`from`** (turn arrays/iterables/promises into streams)
- **`timer`**, **`interval`** (time-based creation)
- **`startWith`** (prepend values to an existing stream)

## References
- RxJS docs: creation functions, scheduler deprecation notes
- Learn RxJS: `of` operator

---

### Checklist before publishing
- [x] Signature updated to current RxJS
- [x] `{T, a}` explained with time/value twin(s)
- [x] Completion and preconditions documented
- [x] Runnable sample included
- [x] Gotchas with concrete edge cases