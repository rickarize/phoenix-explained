/* Shared chrome for the second series: nav + prev/next pager, injected so each
   page stays a single self-contained HTML file. Edit PAGES to add/retitle/reorder.
   Companion series ("Spans All the Way Down") lives one directory up. */

const PAGES = [
  { file: "index.html", n: "0", short: "Overview", title: "The second write path" },
  { file: "annotations.html", n: "1", short: "The annotation", title: "Judgment as a row" },
  { file: "evaluators.html", n: "2", short: "The evaluator", title: "The evaluator becomes a row" },
  { file: "construction.html", n: "3", short: "The builder", title: "Building a judge in the browser" },
  { file: "online.html", n: "4", short: "Online", title: "The project is a firehose" },
  { file: "scopes.html", n: "5", short: "Scopes", title: "What may the judge read, and mark?" },
];

const here = location.pathname.split("/").pop() || "index.html";
const idx = PAGES.findIndex((p) => p.file === here);

function el(tag, attrs = {}, html = "") {
  const e = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v));
  e.innerHTML = html;
  return e;
}

/* top nav */
const nav = el("nav", { class: "site-nav", "aria-label": "Series" });
nav.appendChild(
  el(
    "div",
    { class: "site-nav__inner" },
    `<a class="site-nav__home" href="index.html">the-second-write-path</a>
     <ul class="site-nav__parts">
       ${PAGES.slice(1)
         .map(
           (p) =>
             `<li><a href="${p.file}" ${p.file === here ? 'aria-current="page"' : ""}>
                <span class="n">${p.n}</span>${p.short}</a></li>`
         )
         .join("")}
       <li style="margin-left:auto"><a href="../index.html" title="Companion series: the tracing data model">↩ spans-all-the-way-down</a></li>
     </ul>`
  )
);
document.body.prepend(nav);

/* prev/next pager at the end of <main> */
if (idx >= 0) {
  const prev = PAGES[idx - 1];
  const next = PAGES[idx + 1];
  const pager = el("div", { class: "pager" });
  if (prev)
    pager.appendChild(
      el(
        "a",
        { href: prev.file, class: "prev" },
        `<span class="dir">← ${prev.n === "0" ? "series" : "part " + prev.n}</span><span class="t">${prev.title}</span>`
      )
    );
  if (next)
    pager.appendChild(
      el(
        "a",
        { href: next.file, class: "next" },
        `<span class="dir">part ${next.n} →</span><span class="t">${next.title}</span>`
      )
    );
  document.querySelector("main")?.appendChild(pager);
  const colophon = el(
    "p",
    { class: "colophon" },
    `The Second Write Path · a field guide to Phoenix's evaluator and annotation layer · companion to <a href="../index.html">Spans All the Way Down</a> · claims about Phoenix behavior cite the code they come from.`
  );
  document.querySelector("main")?.appendChild(colophon);
}

/* segmented controls: any .seg with buttons[data-mode] toggles aria-pressed and
   dispatches "modechange" on the .seg element */
document.querySelectorAll(".seg").forEach((seg) => {
  seg.addEventListener("click", (ev) => {
    const btn = ev.target.closest("button[data-mode]");
    if (!btn) return;
    seg.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
    seg.dispatchEvent(new CustomEvent("modechange", { detail: btn.dataset.mode }));
  });
});
