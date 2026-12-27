import { useContext, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Icon } from "./Icon";
import { Img, type ImageName } from "./Img";
import { SiteLanguage } from "./SiteLink";

/** Enlarged view of an image, above the page. Closed with Escape, the cross or a click outside. */
export function Lightbox({ name, alt, title, onClose }: { name: ImageName; alt: string; title: string; onClose: () => void }) {
  const language = useContext(SiteLanguage);
  const close = useRef(onClose);
  close.current = onClose;

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") close.current();
    };
    // The page behind the enlarged view cannot be reached with the keyboard.
    const shell = document.querySelector<HTMLElement>(".site-shell")!;
    shell.inert = true;
    document.body.classList.add("screenshot-open");
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      shell.inert = false;
      document.body.classList.remove("screenshot-open");
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  return createPortal(
    <div className="screenshot-lightbox" role="dialog" aria-modal="true" aria-label={title} onClick={onClose}>
      <div className="screenshot-lightbox-panel" onClick={event => event.stopPropagation()}>
        <div className="screenshot-lightbox-bar">
          <span>{title}</span>
          <button type="button" autoFocus onClick={onClose} aria-label={language === "fr" ? "Fermer" : "Close"}>×</button>
        </div>
        <div className="screenshot-lightbox-canvas"><Img name={name} sizes="(max-width: 1900px) 100vw, 1900px" priority alt={alt} /></div>
      </div>
    </div>,
    document.body
  );
}

/** Placed inside a <figure>: the whole figure opens its image in large format. */
export function Zoom({ name, label, alt = label }: { name: ImageName; label: string; alt?: string }) {
  const language = useContext(SiteLanguage);
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const close = () => {
    setOpen(false);
    window.setTimeout(() => trigger.current?.focus({ preventScroll: true }));
  };
  return <>
    <button ref={trigger} type="button" className="zoom-button" aria-label={`${language === "fr" ? "Agrandir l’image" : "Enlarge the image"} — ${label}`} onClick={() => setOpen(true)}><i><Icon name="expand" /></i></button>
    {open && <Lightbox name={name} alt={alt} title={label} onClose={close} />}
  </>;
}
