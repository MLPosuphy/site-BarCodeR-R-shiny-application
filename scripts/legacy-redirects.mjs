// Builds the redirect pages that replace the former GitHub Pages website.
// GitHub Pages cannot answer with a 301. Google treats an immediate refresh as
// a permanent redirect, and the canonical link names the page to index.
import { mkdir, rm, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const targetOrigin = "https://site-barcoder-r-shiny-application.pages.dev";
const legacyBase = "/site-BarCodeR-R-shiny-application/";
const output = ".legacy-pages";

// Pages of the last version published on GitHub Pages, in August 2026.
const languages = ["en", "fr", "es", "zh", "hi"];
const modules = ["openmetabar", "input-data", "datasets", "description", "data-edition", "filtration", "exploration", "analyse", "multiview"];
const sections = ["guides-methodologiques", "references-techniques"];

export const legacyPages = new Map([
  ["index.html", "/"],
  ["documentation/index.html", "/documentation/"],
  ...languages.flatMap(language => modules.flatMap(module => sections.map(section => {
    const path = `documentation/${language}/${module}/${section}`;
    return [`${path}.html`, `/${path}`];
  }))),
]);

function page(url, script, canonical = "") {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>BarCodeR has moved</title>
${canonical}<script>${script}</script>
<meta http-equiv="refresh" content="0; url=${url}">
</head>
<body><p>The BarCodeR website has moved: <a href="${url}">${url}</a></p></body>
</html>
`;
}

// The script keeps the query and the anchor. The refresh works without script.
export function redirectPage(path) {
  const url = targetOrigin + path;
  return page(url, `location.replace(${JSON.stringify(url)} + location.search + location.hash);`,
    `<link rel="canonical" href="${url}">\n`);
}

export function notFoundPage() {
  return page(`${targetOrigin}/`, `location.replace(${JSON.stringify(`${targetOrigin}/`)}
  + location.pathname.slice(${legacyBase.length}) + location.search + location.hash);`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await rm(output, { recursive: true, force: true });
  for (const [file, path] of legacyPages) {
    await mkdir(dirname(`${output}/${file}`), { recursive: true });
    await writeFile(`${output}/${file}`, redirectPage(path));
  }
  await writeFile(`${output}/404.html`, notFoundPage());
  console.log(`${legacyPages.size} redirect pages written to ${output}/`);
}
