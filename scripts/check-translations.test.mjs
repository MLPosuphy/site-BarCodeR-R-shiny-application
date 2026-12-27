// Every English sentence of the interface must have a Spanish, Chinese and Hindi
// translation, and the dictionaries must not keep sentences the site no longer uses.
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import ts from "typescript";
import { parse } from "parse5";
import { translatedAttributes, translatePhrase } from "../.prerender/prerender.js";

const languages = ["es", "zh", "hi"];
const files = readdirSync("src").filter(file => /\.tsx?$/.test(file));
// Values that are not sentences: identifiers, file names, addresses, symbols.
const technicalKeys = new Set(["id", "image", "secondaryImage", "name", "tone", "actionHref", "guide", "number", "className", "key", "to", "sizes", "file", "href", "src"]);
// Product and method names kept in every language, and identifiers never displayed.
const { names, identifiers } = JSON.parse(readFileSync("scripts/untranslated.json", "utf8"));
const dictionaries = Object.fromEntries(languages.map(language => [language, JSON.parse(readFileSync(`src/locales/${language}.json`, "utf8"))]));

function englishTexts(file) {
  const found = new Set();
  const source = ts.createSourceFile(file, readFileSync(`src/${file}`, "utf8"), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const collect = node => {
    if (ts.isPropertyAssignment(node) && technicalKeys.has(node.name.getText())) return;
    if (ts.isJsxAttribute(node) && technicalKeys.has(node.name.getText())) return;
    if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) found.add(node.text.trim());
    if (ts.isJsxText(node)) found.add(node.text.replace(/\s+/g, " ").trim());
    ts.forEachChild(node, collect);
  };
  const visit = node => {
    if (ts.isConditionalExpression(node) && /anguage === "fr"$/.test(node.condition.getText())) return collect(node.whenFalse);
    if (ts.isPropertyAssignment(node) && node.name.getText() === "en" && ts.isStringLiteral(node.initializer)) return collect(node.initializer);
    ts.forEachChild(node, visit);
  };
  visit(source);
  return found;
}

const texts = new Set(files.filter(file => file !== "release.tsx").flatMap(file => [...englishTexts(file)]));
const sentences = [...texts].filter(text => /[A-Za-z]{2}/.test(text) && !/^[a-z0-9]+(_[a-z0-9]+)+$/.test(text)
  && !names.includes(text) && !identifiers.includes(text));

for (const language of languages) {
  test(`every sentence is translated: ${language}`, () => {
    assert.deepEqual(sentences.filter(text => !(text in dictionaries[language])), []);
    assert.equal(translatePhrase("Home", language), dictionaries[language].Home);
  });
}

test("the three dictionaries hold the same sentences, all used by the site", () => {
  const code = files.map(file => readFileSync(`src/${file}`, "utf8")).join("\n");
  const reference = Object.keys(dictionaries.es).sort();
  for (const language of languages) assert.deepEqual(Object.keys(dictionaries[language]).sort(), reference, language);
  assert.deepEqual(reference.filter(key => !code.includes(key)), []);
});

test("translations keep file names, products and units", () => {
  const fixed = /BarCodeR(?:\.exe)?|OpenMetaBar|MultiView|\.\w{2,5}\b|phyloseq|FASTQ|PERMANOVA|Run ID|Job ID|\d+ MiB|\b(?:ZIP|CSV|TSV|PNG|RDS)\b/g;
  for (const language of languages) {
    for (const [english, translated] of Object.entries(dictionaries[language])) {
      for (const [token] of english.matchAll(fixed)) {
        assert.ok(translated.toLowerCase().includes(token.toLowerCase()), `${language}: ${token} missing in "${translated}"`);
      }
    }
  }
});

// Texts written once for all languages in the code only show up in the pages.
test("the translated pages hold no forgotten English text", () => {
  const kept = [...names, ...identifiers, "BarCodeR", "FASTQ", "EN", "FR", "ES", "English", "Français", "Español", "executablePackeR", "URL", "ZIP",
    "phyloseq", "microbiome", "GlobalPatterns", "enterotype", "soilrep", "esophagus", "atlas1006", "dietswap",
    // Written in the five languages in src/release.tsx.
    "The Windows application will be available for download soon.", "Institut Sophia Agrobiotech · PHYBAC"];
  const technical = /https?:|\.(?:rds|RData|rda|csv|exe)\b|^\d+ (?:KB|MB)$|^FASTQ →/;
  for (const page of ["index", "functioning", "analyses", "download", "tutorials", "faq", "citation"]) {
    const texts = new Set();
    const walk = node => {
      if (["script", "style", "noscript"].includes(node.nodeName) || node.attrs?.some(({ name }) => name === "data-i18n-skip")) return;
      if (node.nodeName === "#text") texts.add(node.value.trim());
      for (const { name, value } of node.attrs ?? []) if (translatedAttributes.includes(name)) texts.add(value.trim());
      node.childNodes?.forEach(walk);
    };
    walk(parse(readFileSync(`dist/${page}.html`, "utf8")).childNodes.find(({ nodeName }) => nodeName === "html").childNodes.find(({ nodeName }) => nodeName === "body"));
    const visible = [...texts].filter(text => /[A-Za-z]{2}/.test(text) && !kept.includes(text) && !technical.test(text));
    for (const language of languages) {
      assert.deepEqual(visible.filter(text => translatePhrase(text, language) === text && !(text in dictionaries[language])), [], `${language} ${page}`);
    }
  }
});
