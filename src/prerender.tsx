import { renderToString } from "react-dom/server";
import App from "./App";
import es from "./locales/es.json";
import hi from "./locales/hi.json";
import zh from "./locales/zh.json";
import type { Language } from "./content";
import type { Route } from "./routes";
import { setDictionary } from "./siteI18n";

setDictionary("es", es);
setDictionary("zh", zh);
setDictionary("hi", hi);

export * from "./routes";
export { translatePhrase, translatedAttributes } from "./siteI18n";

export function renderPage(route: Route | null, language: Language) {
  return renderToString(<App route={route} language={language} setLanguage={() => {}} />);
}
