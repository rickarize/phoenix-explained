# Spans All the Way Down

> **Disclaimer.** This is **Fable-generated educational content** — written by an AI
> model as an independent, unofficial explainer. It is **not** endorsed by, affiliated
> with, or reviewed by Arize or the Phoenix maintainers, and **no assumption should be
> made about its correctness**. Treat every claim as unverified and check it against the
> [Phoenix source](https://github.com/Arize-ai/phoenix) before relying on it.

**Live site:** https://rickarize.github.io/phoenix-explained/

A standalone, five-part interactive explainer on the Phoenix tracing data model:
sessions, turns, traces, root spans, and spans; OTel compliance and its costs;
competitor mental models; interface/panel organization; and a multi-agent addendum.

Deliberately independent of the Phoenix app — plain HTML/CSS/JS, no build step,
no dependencies (fonts load from Google Fonts but everything degrades to system
fonts offline).

## Run it

```sh
cd explainer
python3 -m http.server 8123
# open http://localhost:8123
```

(Opening the files directly with `file://` also works.)

## Edit it

- Each page is one self-contained HTML file; widgets are inline `<script>` at the
  bottom of their page.
- `style.css` — shared design system (light + dark via `prefers-color-scheme`).
- `shared.js` — series nav, prev/next pager, and segmented-control wiring.
  Add/retitle/reorder pages by editing the `PAGES` array.

## Pages

| File | Part |
|---|---|
| `index.html` | Overview + the "one dataset, four projections" widget |
| `model.html` | 1 · What Phoenix actually stores (code-grounded) |
| `otel.html` | 2 · The price of speaking OTel |
| `landscape.html` | 3 · How everyone else models it |
| `interface.html` | 4 · Panels for a three-level world (wireframes) |
| `multiagent.html` | 5 · When one agent becomes forty |

Claims about Phoenix behavior cite `src/phoenix/...` file:line as of July 2026
(branch `rick/panel-organization`); re-verify before quoting elsewhere.
