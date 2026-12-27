import { createContext, useContext, type ComponentPropsWithoutRef } from "react";
import type { Language } from "./content";
import { sitePath, type Route } from "./routes";

export const SiteLanguage = createContext<Language>("en");

/** `hash` is the id of a section of the target page. */
export function SiteLink({ to, hash, ...props }: Omit<ComponentPropsWithoutRef<"a">, "href"> & { to: Route; hash?: string }) {
  return <a {...props} href={sitePath(to, useContext(SiteLanguage)) + (hash ? `#${hash}` : "")} />;
}
