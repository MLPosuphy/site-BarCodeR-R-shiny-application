// The former GitHub Pages addresses must lead to pages that still exist.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { siteOrigin } from "../.prerender/prerender.js";
import { legacyPages, notFoundPage, redirectPage, targetOrigin } from "./legacy-redirects.mjs";

test("every former address redirects to a published canonical page", () => {
  assert.equal(targetOrigin, siteOrigin);
  assert.equal(legacyPages.size, 92);
  const sitemap = readFileSync("dist/sitemap.xml", "utf8");
  for (const [file, path] of legacyPages) {
    assert.ok(existsSync(`dist${path.endsWith("/") ? `${path}index` : path}.html`), file);
    assert.ok(sitemap.includes(`<loc>${siteOrigin}${path}</loc>`), file);
    const html = redirectPage(path);
    assert.ok(html.includes(`<link rel="canonical" href="${siteOrigin}${path}">`), file);
    assert.ok(html.includes(`<meta http-equiv="refresh" content="0; url=${siteOrigin}${path}">`), file);
    assert.doesNotMatch(html, /noindex/, file);
  }
});

test("an unknown former address keeps its path on the new site", () => {
  const script = notFoundPage().match(/<script>(.*?)<\/script>/s)[1];
  let target;
  const location = {
    pathname: "/site-BarCodeR-R-shiny-application/fr/faq", search: "?a=1", hash: "#b",
    replace: url => { target = url; },
  };
  new Function("location", script)(location);
  assert.equal(target, `${siteOrigin}/fr/faq?a=1#b`);
});
