import { useState } from "react";
import { ReleaseButton, ReleaseNotice, useRelease } from "./release";
import { SiteLink } from "./SiteLink";
import { siteOrigin } from "./routes";
import type { Language } from "./content";
import { Icon, type IconName } from "./Icon";
import { logoIcon } from "./Img";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow"><span />{children}</p>;
}

const processIcons: IconName[] = ["download", "archive", "play"];

export default function InstallerPageV2({ language }: { language: Language }) {
  const [copied, setCopied] = useState(false);
  const { release } = useRelease();
  const citation = `BarCodeR. ${release.released ? `v${release.version}. ` : ""}${siteOrigin}/`;

  const copyCitation = async () => {
    try {
      await navigator.clipboard.writeText(citation);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const c = language === "fr" ? {
    k: "Installer BarCodeR",
    title: "Installer BarCodeR sous Windows",
    p: "BarCodeR tient dans un dossier que l’on décompresse et que l’on ouvre. R et les packages sont dedans : vous n’avez rien d’autre à installer.",
    release: "Distribution Windows",
    facts: [["Système", "Windows 64 bits"], ["Format", "Archive ZIP"], ["R et packages", "Inclus"]],
    processK: "Installation",
    processT: "Trois actions suffisent pour lancer BarCodeR.",
    processP: "Suivez ces étapes une fois l’archive disponible. Gardez le dossier complet : l’application a besoin des fichiers qu’il contient.",
    process: [
      ["Télécharger le dossier", "Enregistrez l’archive ZIP proposée sur cette page lorsqu’elle est disponible."],
      ["Décompresser l’archive", "Extrayez-la entièrement dans un dossier accessible en écriture. L’application ne fonctionne pas depuis l’intérieur du ZIP."],
      ["Double-cliquer sur BarCodeR.exe", "Windows peut l’afficher sous le nom BarCodeR. L’application prépare son environnement puis ouvre l’interface."]
    ],
    packagingK: "Une application préparée avec executablePackeR",
    packagingT: "R et ses packages sont déjà dans l’archive.",
    packagingP: "executablePackeR réunit l’application Shiny, R et les packages dans un programme Windows. Leurs versions sont testées ensemble avant chaque publication.",
    included: "Préparé dans la distribution",
    includedItems: ["Environnement R utilisé par BarCodeR", "Packages et dépendances compatibles", "Application Shiny et ressources associées", "Lanceur ouvrant l’interface"],
    user: "Ce qui reste à faire",
    userItems: ["Télécharger l’archive une fois publiée", "Conserver le dossier complet", "Double-cliquer sur l’application", "Télécharger une nouvelle version lors d’une mise à jour"],
    noNeed: "Rien d’autre à installer",
    noNeedItems: [["R", "Déjà dans le dossier"], ["RStudio", "Inutile pour BarCodeR"], ["Packages", "Mis à jour avec chaque version"], ["Compatibilité", "Versions testées ensemble"]],
    updateK: "Mises à jour",
    updateT: "Mettre BarCodeR à jour revient à télécharger une nouvelle version.",
    updateP: "Le nouveau dossier contient aussi R et les packages. Gardez l’ancienne version le temps d’ouvrir une copie de vos projets dans la nouvelle et de vérifier qu’ils fonctionnent.",
    updateSteps: [["01", "Télécharger", "Récupérer le nouveau dossier BarCodeR."], ["02", "Ouvrir", "Lancer la nouvelle application sans modifier l’ancienne."], ["03", "Vérifier", "Ouvrir un projet ou importer un objet de test."], ["04", "Remplacer", "Archiver ou supprimer l’ancienne version lorsque tout est validé."]],
    citeK: "Citer BarCodeR",
    citeT: "Conserver la version utilisée dans les travaux.",
    copy: "Copier la citation",
    copied: "Citation copiée",
    citationPage: "Ouvrir la page Citation",
    seeProcess: "Voir les trois étapes"
  } : {
    k: "Install BarCodeR",
    title: "Install BarCodeR on Windows",
    p: "BarCodeR is a folder that you extract and open. R and the packages are inside: you have nothing else to install.",
    release: "Windows distribution",
    facts: [["System", "64-bit Windows"], ["Format", "ZIP archive"], ["R and packages", "Included"]],
    processK: "Installation",
    processT: "Three actions are enough to launch BarCodeR.",
    processP: "Follow these steps once the archive is available. Keep the whole folder: the application needs the files it contains.",
    process: [
      ["Download the folder", "Save the ZIP archive from this page once it is available."],
      ["Extract the archive", "Extract all of it to a writable folder. The application does not work from inside the ZIP."],
      ["Double-click BarCodeR.exe", "Windows may show it as BarCodeR. The application prepares its environment, then opens the interface."]
    ],
    packagingK: "An application prepared with executablePackeR",
    packagingT: "R and its packages are already in the archive.",
    packagingP: "executablePackeR puts the Shiny application, R and the packages into one Windows program. Their versions are tested together before each release.",
    included: "Prepared in the distribution",
    includedItems: ["R environment used by BarCodeR", "Compatible packages and dependencies", "Shiny application and associated resources", "Launcher that opens the interface"],
    user: "What remains to do",
    userItems: ["Download the archive once released", "Keep the complete folder", "Double-click the application", "Download a new version when an update is released"],
    noNeed: "Nothing else to install",
    noNeedItems: [["R", "Already in the folder"], ["RStudio", "Not needed for BarCodeR"], ["Packages", "Updated with each version"], ["Compatibility", "Versions tested together"]],
    updateK: "Updates",
    updateT: "Updating BarCodeR means downloading a new version.",
    updateP: "The new folder also contains R and the packages. Keep the old version until you have opened a copy of your projects in the new one and checked that they work.",
    updateSteps: [["01", "Download", "Get the new BarCodeR folder."], ["02", "Open", "Launch the new application without changing the old one."], ["03", "Check", "Open a project or import a test object."], ["04", "Replace", "Archive or remove the old version once everything is validated."]],
    citeK: "Cite BarCodeR",
    citeT: "Keep the version used in your work.",
    copy: "Copy citation",
    copied: "Citation copied",
    citationPage: "Open the Citation page",
    seeProcess: "View the three steps"
  };

  return <main className="installer-v2-page">
    <section className="installer-v2-hero"><div className="page-width"><header><Eyebrow>{c.k}</Eyebrow><h1>{c.title}</h1><p>{c.p}</p><div className="installer-v2-hero-actions"><ReleaseButton className="button primary" /><a className="button secondary" href="#installer-process">{c.seeProcess}<span>↓</span></a></div><ReleaseNotice className="release-notice" /></header><aside><div className="installer-v2-app-icon"><img src={logoIcon} width="135" height="135" alt="" /><i /></div><small>{c.release}</small><h2>BarCodeR {release.released && <em>v{release.version}</em>}</h2><dl>{c.facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></aside></div></section>

    <section className="installer-v2-process" id="installer-process"><div className="page-width"><div className="installer-v2-heading"><Eyebrow>{c.processK}</Eyebrow><h2>{c.processT}</h2><p>{c.processP}</p></div><div className="installer-v2-process-flow">{c.process.map(([title, text], index) => <article className="reveal" key={title}><span><Icon name={processIcons[index]} /></span><small>0{index + 1}</small><h3>{title}</h3><p>{text}</p>{index < c.process.length - 1 && <i><em /></i>}</article>)}</div></div></section>

    <section className="installer-v2-packaging"><div className="page-width"><div className="installer-v2-heading reveal"><Eyebrow>{c.packagingK}</Eyebrow><h2>{c.packagingT}</h2><p>{c.packagingP}</p></div><div className="installer-v2-package-grid"><article className="included reveal"><header><span>✓</span><h3>{c.included}</h3></header><ul>{c.includedItems.map(item => <li key={item}>{item}</li>)}</ul></article><div className="installer-v2-package-core reveal"><span>executablePackeR</span><strong>BarCodeR.exe</strong><i><em /></i></div><article className="user reveal"><header><span>→</span><h3>{c.user}</h3></header><ul>{c.userItems.map(item => <li key={item}>{item}</li>)}</ul></article></div><div className="installer-v2-no-need"><h3>{c.noNeed}</h3><div>{c.noNeedItems.map(([title, text]) => <article key={title}><span><Icon name="check" /></span><b>{title}</b><small>{text}</small></article>)}</div></div></div></section>

    <section className="installer-v2-update"><div className="page-width"><div className="installer-v2-heading reveal"><Eyebrow>{c.updateK}</Eyebrow><h2>{c.updateT}</h2><p>{c.updateP}</p></div><div className="installer-v2-update-flow">{c.updateSteps.map(([number, title, text]) => <article className="reveal" key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>

    <section className="installer-v2-citation"><div className="page-width"><div><Eyebrow>{c.citeK}</Eyebrow><h2>{c.citeT}</h2></div><blockquote>{citation}</blockquote><div className="installer-v2-citation-actions"><button type="button" onClick={copyCitation}>{copied ? c.copied : c.copy}</button><SiteLink to="/citation">{c.citationPage}<span>→</span></SiteLink></div></div></section>
  </main>;
}
