# `<operatorName>`

> Category: `<category>` • Observable kind: `<coldOrHot>` • Higher-order: `<higherOrder>` • Deterministic: `<deterministic>`

## TypeScript type definition
```ts
// Replace with the exact RxJS signature(s) and overloads
<signature>
```

## TL;DR
- **What it does**: <one-liner>
- **When to use**: <primary use cases>
- **Common pitfalls**: <top 2–3 gotchas>

## Detailed explanation
Explain how the operator processes the stream. Include how it handles:
- **Subscription time** (lazy? immediate side effects?)
- **Emission semantics** (when does it emit? exactly once? many? possibly none?)
- **Error handling** (propagates? swallows? maps?)
- **Completion** (completes when? conditions?)
- **Resource management** (teardown, inner subscriptions for higher-order)

## `{T, a}` perspective
- **Value (`a`)**: <how values are transformed/combined>
- **Time (`T`)**: <how time affects emissions (debounce, throttle, delay, schedule, etc.)>
- **Time twin(s)**: <related time-focused operator(s) if this one is value-focused, or vice versa>

## Async?
`<yes/no/depends>` — Explain why (e.g., uses scheduler/time; relies on microtasks/macrotasks; inner async sources).

## Does it complete?
`<yes/no/depends>` — Specify completion conditions and edge cases.

## Preconditions to start emitting
Document any requirements before the first emission (esp. combination operators):
- **combineLatest**-style: each source must have emitted at least once.
- **withLatestFrom**: primary emits immediately (if others have latest), otherwise waits.
- **forkJoin**: all sources must complete; emits once with last values.
- **zip**: waits for pairwise tuples; completes when the shortest completes.
(Replace with the relevant rules for `<operatorName>`.)

## Gotchas
- <gotcha 1>
- <gotcha 2>
- <gotcha 3>

## Examples
### 1) Minimal usage
```ts
// code
```

### 2) Practical usage
```ts
// code
```

### 3) Timed variant (if applicable)
```ts
// code
```

> See runnable samples in `samples/` for this operator.

## Type-level notes
- Input type(s): `<T...>` → Output type(s): `<R...>`
- Variance / Overloads worth noting
- Inference quirks (e.g., tuple widening, union distributions)

## Related operators
- `<seeAlso1>`, `<seeAlso2>` — when to choose which

## References
- Official docs: <link>
- Source code: <link>
- Notes/posts: <links>

---

### Checklist before publishing
- [ ] Signature and overloads copied from the current RxJS version
- [ ] `{T, a}` explained with time/value twin(s)
- [ ] Completion, error, and preconditions clearly documented
- [ ] At least 1 runnable sample
- [ ] Gotchas section with concrete edge cases

## 5-ball visualization
A standard interactive demo lives in `samples/ball-5/index.html` for each operator.
- It shows five balls labeled with the emitted values, moving left → right on a 550×200 board.
- Edit the **VALUE pipeline** in the sample to apply `<operatorName>` (or import time-based variants).
- The animation uses `timer(0, 500)` (T) and your operator transforms values (a).

**Run it:**
Open `samples/ball-5/index.html` in your browser.
