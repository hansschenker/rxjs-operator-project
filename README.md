# Rxjs-Operators

A structured, hands-on exploration of **RxJS operators**.  
For each operator we provide:
- a thorough explanation (behavior, TypeScript signature, edge cases)
- how it fits the `{T, a}` mental model (time vs value)
- practical samples you can run in the browser
- notes on real-world usage and pitfalls

> This repository is co-authored with significant help from **ChatGPT (GPT-5 Thinking)** for explanations and code samples.

## Structure

```
operators/
  range/
    README.md
    samples/
      fizz-buzz/
        index.html
      timed-range/
        index.html
  timer/
    README.md
    samples/
      ball-5/
        index.html
  map/
    README.md
    samples/
      map-x2/
        index.html
  filter/
    README.md
    samples/
      filter-evens/
        index.html
```

## Running samples

Most samples are single-file HTML that import RxJS via ESM from a CDN.  
Simply open the `index.html` in a browser, or serve the folder with a static server, e.g.:

```bash
npx serve operators/range/samples/fizz-buzz
```

## Contributing / Adding an operator

1. Create `operators/<name>/README.md` describing behavior, signature, and `{T, a}` relationship.
2. Add one or more runnable samples under `operators/<name>/samples/<sample-name>/index.html`.
3. Reference related operators (value vs time).

## License

MIT (see `LICENSE`).

## Template & generator

A Markdown template lives at `templates/OPERATOR_README_TEMPLATE.md` to standardize how we document each operator
(sections include: Type Definition, Detailed Explanation, Gotchas, Async?, Completion, Preconditions, `{T, a}`, Examples, Type-level notes).

To scaffold a new operator folder (with README from the template + a basic sample), run:

```bash
node scripts/new-operator.mjs <operatorName> [sampleName]
# e.g.
node scripts/new-operator.mjs of basic
node scripts/new-operator.mjs mergeMap threads
```


### Standard 5-ball demo
Every operator folder includes `samples/ball-5/` — a visual demo where five labeled balls move left → right.
Edit the `values$` pipeline in that HTML to apply the operator under study and observe values (`a`)
while time (`T`) is driven by `timer(0, 500)`.
