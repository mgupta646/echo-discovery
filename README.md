# Echo Discovery

[Open live demo](https://mgupta646.github.io/echo-discovery/) · [Build and tests](https://github.com/mgupta646/echo-discovery/actions) · [Core logic](src/engine.ts)

**An evidence viewer for product teams sorting customer interviews.** Change the estimated days for collaboration and compare its rank with setup. Open the source comments before assigning work.

## Working with your data

Paste comments or import a text file with one anonymized note per line. Edit effort estimates directly on the board. For a planning meeting, export the reviewable backlog with the original notes.

## Method

Each line represents a comment. Exact duplicates after case and whitespace normalization count once. The baseline compares normalized token vectors with five product themes. The optional [MiniLM encoder](https://huggingface.co/Xenova/all-MiniLM-L6-v2) uses Transformers.js, quantized weights, mean pooling and cosine similarity in the browser. The first inference requires downloading model assets. Comments stay local.

Low similarity routes a comment to review. The remaining themes rank by unique comments divided by estimated engineering days. The estimates are editable assumptions. Export includes supporting evidence and model choice. Changing the text resets inference.

## Limits

These are fictional comments. Mentions do not measure unique customers or willingness to pay. One label can obscure mixed feedback. Similarity is not probability. Tune each method separately on human labels, tracking precision per theme and the share sent to review. The initial English vocabulary and five themes should change with the product.

## Run locally

Use Node.js 24. The application uses TypeScript, React and Vite. No API key is required.

```sh
npm ci
npm test
npm run dev
```

Run `npm run build` for a static bundle. GitHub Actions checks tests and builds before publishing the main branch to Pages.

## More projects by Mehul Gupta

[Kepler Transit Lab](https://github.com/mgupta646/kepler-transit-lab) · [Relay](https://github.com/mgupta646/relay-support-graph) · [Lift Lab](https://github.com/mgupta646/lift-experiment-lab) · [Release Bench](https://github.com/mgupta646/model-release-bench)
