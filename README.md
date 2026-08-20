# EdgeCaseForge

**Adversarial input generator for algorithms.** Inspect code structure and generate worst-path test ideas: absent targets, dense graphs, recursion depth, pathological ordering, and scale sweeps.

Live integration: https://umairdanish.com/software/edgecase-forge/

## What it does

- Runs entirely in the browser; pasted/uploaded source is not transmitted.
- Exposes static-analysis evidence and confidence rather than returning an opaque label.
- Ships with 34 deterministic regression fixtures and a registry of 28 public code benchmarks.
- Distinguishes labelled complexity datasets (CodeComplex, CoRCoD) from general compatibility corpora.

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Test

```bash
node tests/test.js
```

## Scope

The engine is strongest on Python and recognizes common Java, JavaScript, C and C++ loop idioms. Exact asymptotic behavior is undecidable for arbitrary programs; output is therefore an inspectable static estimate, not a formal proof.

## Public benchmark sources

See `public-benchmarks.json`. Accuracy claims must only use sources that publish ground-truth complexity labels.

## License

MIT.
