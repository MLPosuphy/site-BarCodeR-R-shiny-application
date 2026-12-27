import { SiteLink } from "./SiteLink";
import type { Route } from "./routes";
import { useEffect, useState } from "react";
import type { Language } from "./content";
import { Icon } from "./Icon";
import { Img, logoIcon, type ImageName } from "./Img";
import { Zoom } from "./Zoom";


type JourneyStep = {
  id: string;
  number: string;
  title: string;
  lead: string;
  details: string[];
  modules: string[];
  outputs: string[];
  image: ImageName;
  imageAlt: string;
  secondaryImage?: ImageName;
  secondaryImageAlt?: string;
  /** Caption of a second image of the same tab: the two are then stacked, not side by side. */
  secondaryCaption?: string;
  tone: "openmeta" | "barcoder" | "repro";
  actionLabel?: string;
  actionHref?: Route;
};

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow"><span />{children}</p>;
}

export default function FunctioningPageV2({ language }: { language: Language }) {
  const [activeStep, setActiveStep] = useState(0);

  const c = language === "fr" ? {
    heroK: "Fonctionnement de BarCodeR",
    heroT: <>De votre fichier de départ <em>aux figures et aux tests, onglet par onglet.</em></>,
    heroP: "BarCodeR accepte des fichiers FASTQ, un objet phyloseq ou des tables CSV et TSV. Les onglets suivent ensuite l’ordre d’une analyse. Rien n’oblige à tous les utiliser, et l’on peut revenir en arrière à tout moment.",
    heroOrbit: [["01A", "Traiter des séquences brutes"], ["01B", "Importer un objet phyloseq ou des tables"], ["02", "Préparer les données"], ["03", "Explorer les données"], ["04", "Analyser les données"], ["05", "Visualiser les données"], ["06", "Exporter les données"]],
    entriesK: "Votre point de départ",
    entriesT: "Le premier onglet à ouvrir dépend de vos données.",
    entriesP: "Avec des séquences brutes, commencez par OpenMetaBar. Avec des données déjà traitées, allez directement dans Input data.",
    storyK: "Les étapes dans l’application",
    storyT: "Un onglet par étape, avec une capture de chacun.",
    rawLabel: "Séquences brutes",
    fastqT: "Traitement à partir de fichiers FASTQ",
    phyloLabel: "Données structurées",
    phyloT: "Import d’un objet phyloseq ou de tables",
    convergence: "Objet phyloseq",
    commonPath: "Parcours commun",
    outputsLabel: "Résultats de l’étape",
    screenLabel: "Aperçu de l’application",
    projectK: "Travailler sous forme de projet",
    projectT: "Un projet garde tout votre travail au même endroit.",
    projectP: "Il contient les objets phyloseq et leurs versions, les figures sauvegardées et les historiques. Vous pouvez le rouvrir plus tard ou l’envoyer à un collègue.",
    datasetStack: ["Dataset importé", "Dataset corrigé", "Dataset filtré"],
    sessionK: "Session de travail",
    sessionT: "Projet BarCodeR",
    sessionItems: ["Datasets", "Figures", "Historiques", "Code R"],
    archiveK: "Archive portable",
    archiveT: "Projet .zip",
    resumeK: "Autre ordinateur",
    resumeT: "Projet repris",
    projectStages: [
      ["01", "Rassembler", "Importez plusieurs datasets dans le même projet."],
      ["02", "Organiser", "Chaque version filtrée reste rattachée à son dataset d’origine."],
      ["03", "Conserver", "Les figures sauvegardées et leurs réglages restent avec les données."],
      ["04", "Transmettre", "L’onglet Datasets exporte le projet en un fichier .zip."],
      ["05", "Reprendre", "Sur l’autre ordinateur, importez le .zip comme nouveau projet, puis ouvrez-le."]
    ]
  } : {
    heroK: "How BarCodeR works",
    heroT: <>From your starting file <em>to figures and tests, tab by tab.</em></>,
    heroP: "BarCodeR accepts FASTQ files, a phyloseq object or CSV and TSV tables. The tabs then follow the order of an analysis. You do not have to use them all, and you can go back at any time.",
    heroOrbit: [["01A", "Process raw sequences"], ["01B", "Import a phyloseq object or tables"], ["02", "Prepare data"], ["03", "Explore data"], ["04", "Analyse data"], ["05", "Visualise data"], ["06", "Export data"]],
    entriesK: "Your starting point",
    entriesT: "The first tab to open depends on your data.",
    entriesP: "With raw sequences, start with OpenMetaBar. With data already processed, go straight to Input data.",
    storyK: "The steps in the application",
    storyT: "One tab per step, with a screenshot of each.",
    rawLabel: "Raw sequences",
    fastqT: "Processing from FASTQ files",
    phyloLabel: "Structured data",
    phyloT: "Phyloseq object or table import",
    convergence: "Phyloseq object",
    commonPath: "Shared journey",
    outputsLabel: "Step outputs",
    screenLabel: "Application preview",
    projectK: "Project-based work",
    projectT: "A project keeps all your work in one place.",
    projectP: "It holds the phyloseq objects and their versions, the saved figures and the histories. You can reopen it later or send it to a colleague.",
    datasetStack: ["Imported dataset", "Corrected dataset", "Filtered dataset"],
    sessionK: "Work session",
    sessionT: "BarCodeR project",
    sessionItems: ["Datasets", "Figures", "Histories", "R code"],
    archiveK: "Portable archive",
    archiveT: ".zip project",
    resumeK: "Another computer",
    resumeT: "Resumed project",
    projectStages: [
      ["01", "Gather", "Import several datasets into the same project."],
      ["02", "Organise", "Each filtered version stays attached to its original dataset."],
      ["03", "Retain", "Saved figures and their settings stay with the data."],
      ["04", "Transfer", "The Datasets tab exports the project as a .zip file."],
      ["05", "Resume", "On the other computer, import the .zip as a new project, then open it."]
    ]
  };

  const steps: JourneyStep[] = language === "fr" ? [
    {
      id: "fastq", number: "01A", title: "Traiter les séquences brutes",
      lead: "OpenMetaBar transforme les fichiers FASTQ en un objet phyloseq. Cette étape ne sert que si vous partez de séquences brutes.",
      details: ["Accès à un cluster de calcul équipé de Slurm", "Suivi des étapes de calcul", "Le calcul continue si vous fermez BarCodeR"],
      modules: ["Onglet OpenMetaBar"], outputs: ["Objet phyloseq", "Ajouté au projet"],
      image: "screen-openmetabar-current", imageAlt: "Onglet OpenMetaBar : les étapes de préparation d’un traitement", tone: "openmeta"
    },
    {
      id: "phyloseq", number: "01B", title: "Importer un objet phyloseq ou des tables",
      lead: "Chargez un objet phyloseq, un projet BarCodeR ou des tables. Seule la table de comptages est obligatoire.",
      details: ["Objet phyloseq (.rds, .RData, .rda) ou tables (.csv, .tsv, .txt)", "Vérification de la cohérence entre les tables", "Noms d’échantillons nettoyés, avec un compte rendu des changements"],
      modules: ["Onglet Input data"], outputs: ["Dataset importé", "Compatibilité contrôlée"],
      image: "screen-input-data", imageAlt: "Onglet Input data : charger un objet phyloseq ou un projet, ou créer un dataset à partir de tables", secondaryImage: "screen-input-tables", secondaryImageAlt: "Import de trois tables CSV, avec le résumé de ce que BarCodeR a compris", secondaryCaption: "Tables CSV ou TSV", tone: "barcoder"
    },
    {
      id: "organize", number: "02", title: "Organiser les datasets (objets phyloseq) en projets",
      lead: "Un projet peut contenir plusieurs datasets. Vous choisissez celui qui est actif dans les autres onglets, et certaines méthodes permettent de les comparer.",
      details: ["Choix du dataset actif", "Dataset d’origine de chaque version", "Export et import du projet"],
      modules: ["Onglet Datasets"], outputs: ["Registre des datasets", "Projet exportable"],
      image: "screen-datasets-current", imageAlt: "Registre des datasets, avec le dataset d’origine de chaque version filtrée", tone: "barcoder"
    },
    {
      id: "describe", number: "03", title: "Vue d’ensemble des données",
      lead: "Regardez ces chiffres avant de lancer un calcul : c’est ici que l’on repère un échantillon presque vide ou une métadonnée absente.",
      details: ["Nombre d’échantillons et de taxons", "Profondeur de séquençage et part de zéros", "Taxonomie et métadonnées disponibles"],
      modules: ["Onglet Description"], outputs: ["Vue d’ensemble du dataset", "Problèmes repérés avant le calcul"],
      image: "screen-description-current", imageAlt: "Vue d’ensemble du dataset GlobalPatterns : dimensions, lectures et part de zéros", tone: "barcoder"
    },
    {
      id: "edit", number: "04", title: "Corriger ou compléter un dataset",
      lead: "Les tables se corrigent directement à l’écran. Le résultat est enregistré sous un nouveau nom, et le dataset d’origine reste intact.",
      details: ["Taxonomie, métadonnées et abondances", "Modification cellule par cellule", "Enregistrement sous un nouveau nom"],
      modules: ["Onglet Data Edition"], outputs: ["Dataset corrigé", "Version d’origine conservée"],
      image: "screen-data-edition", imageAlt: "Table des métadonnées, modifiable cellule par cellule dans l’onglet Data Edition", tone: "barcoder"
    },
    {
      id: "filter", number: "05", title: "Filtrer un dataset",
      lead: "Retirez les taxons hors cible, les ASV trop rares, les échantillons ou les séquences douteuses. Vous pouvez changer l’ordre des filtres.",
      details: ["Filtres taxonomiques et biologiques", "Sélection des échantillons et séquences", "Bilan de ce que chaque étape retire"],
      modules: ["Onglet Filtration"], outputs: ["Dataset filtré", "Bilan de la filtration"],
      image: "screen-filtration-current", imageAlt: "Onglet Filtration : ASV, échantillons et lectures retirés à chaque étape", tone: "barcoder"
    },
    {
      id: "analyse", number: "06", title: "Explorer et analyser les datasets",
      lead: "Exploration décrit les données : composition, diversité, qualité de la taxonomie. Analyse regroupe les tests et les modèles. Un calcul ne part que lorsque vous le demandez.",
      details: ["Réglages du calcul et de la figure", "Analyses d’un seul dataset", "Comparaisons entre datasets"],
      modules: ["Onglet Exploration", "Onglet Analyse"], outputs: ["Figures et diagnostics", "Tableaux de résultats"],
      image: "screen-analyse-current", imageAlt: "Onglet Analyse : ses six modules et la description du dataset analysé", tone: "barcoder",
      secondaryImage: "screen-exploration-current", secondaryImageAlt: "Onglet Exploration : composition par phylum de neuf types d’échantillons",
      actionLabel: "Voir les analyses disponibles", actionHref: "/analyses"
    },
    {
      id: "multiview", number: "07", title: "Comparer les figures dans MultiView",
      lead: "Les figures sauvegardées dans le projet s’y retrouvent toutes. Vous les placez, vous les redimensionnez et vous exportez la planche.",
      details: ["Bibliothèque des figures sauvegardées", "Déplacement et redimensionnement à la souris", "Export de la planche en PNG"],
      modules: ["Onglet MultiView"], outputs: ["Bibliothèque de figures", "Planche de résultats"],
      image: "screen-multiview-current", imageAlt: "Bibliothèque MultiView : douze figures enregistrées, dont quatre sélectionnées", tone: "barcoder"
    },
    {
      id: "repro", number: "08", title: "Retrouver les réglages et le code R",
      lead: "L’historique garde le dataset et les paramètres de chaque figure sauvegardée. La plupart ont aussi un script R qui les redessine hors de BarCodeR.",
      details: ["Historique dans chaque module", "Bouton Code R sur les figures compatibles", "Script à modifier ou à joindre à un article"],
      modules: ["Historiques", "Exports", "Code R"], outputs: ["Historique des figures", "Script R"],
      image: "screen-history-code-current", imageAlt: "Script R d’un barplot, ouvert depuis son historique", tone: "repro"
    }
  ] : [
    { id: "fastq", number: "01A", title: "Process raw sequences", lead: "OpenMetaBar turns FASTQ files into a phyloseq object. You only need this step if you start from raw sequences.", details: ["Access to a computing cluster that runs Slurm", "Progress of the calculation steps", "The calculation continues if you close BarCodeR"], modules: ["OpenMetaBar tab"], outputs: ["Phyloseq object", "Added to the project"], image: "screen-openmetabar-current", imageAlt: "OpenMetaBar tab: the steps that prepare a run", tone: "openmeta" },
    { id: "phyloseq", number: "01B", title: "Import a phyloseq object or tables", lead: "Load a phyloseq object, a BarCodeR project or tables. Only the table of counts is required.", details: ["Phyloseq object (.rds, .RData, .rda) or tables (.csv, .tsv, .txt)", "Check that the tables belong together", "Cleaned sample names, with a report of the changes"], modules: ["Input data tab"], outputs: ["Imported dataset", "Checked compatibility"], image: "screen-input-data", imageAlt: "Input data tab: load a phyloseq object or a project, or create a dataset from tables", secondaryImage: "screen-input-tables", secondaryImageAlt: "Import of three CSV tables, with the summary of what BarCodeR understood", secondaryCaption: "CSV or TSV tables", tone: "barcoder" },
    { id: "organize", number: "02", title: "Organise datasets (phyloseq objects) into projects", lead: "A project can hold several datasets. You choose which one is active in the other tabs, and some methods can compare them.", details: ["Choice of the active dataset", "Original dataset of each version", "Project export and import"], modules: ["Datasets tab"], outputs: ["Dataset registry", "Exportable project"], image: "screen-datasets-current", imageAlt: "Dataset registry, with the original dataset of each filtered version", tone: "barcoder" },
    { id: "describe", number: "03", title: "Data overview", lead: "Look at these figures before running a calculation: this is where you spot an almost empty sample or missing metadata.", details: ["Number of samples and taxa", "Sequencing depth and share of zeros", "Available taxonomy and metadata"], modules: ["Description tab"], outputs: ["Dataset overview", "Problems spotted before the calculation"], image: "screen-description-current", imageAlt: "Overview of the GlobalPatterns dataset: dimensions, reads and share of zeros", tone: "barcoder" },
    { id: "edit", number: "04", title: "Correct or complete a dataset", lead: "Tables are corrected directly on screen. The result is saved under a new name and the original dataset is left unchanged.", details: ["Taxonomy, metadata and abundances", "Cell-by-cell editing", "Saving under a new name"], modules: ["Data Edition tab"], outputs: ["Corrected dataset", "Original version kept"], image: "screen-data-edition", imageAlt: "Metadata table, editable cell by cell in the Data Edition tab", tone: "barcoder" },
    { id: "filter", number: "05", title: "Filter a dataset", lead: "Remove off-target taxa, ASVs that are too rare, samples or doubtful sequences. You can change the order of the filters.", details: ["Taxonomic and biological filters", "Sample and sequence selection", "Account of what each step removes"], modules: ["Filtration tab"], outputs: ["Filtered dataset", "Filtering summary"], image: "screen-filtration-current", imageAlt: "Filtration tab: ASVs, samples and reads removed by each step", tone: "barcoder" },
    { id: "analyse", number: "06", title: "Explore and analyse datasets", lead: "Exploration describes the data: composition, diversity, quality of the taxonomy. Analysis holds the tests and the models. A calculation only starts when you ask for it.", details: ["Calculation and figure settings", "Analyses of a single dataset", "Comparisons between datasets"], modules: ["Exploration tab", "Analysis tab"], outputs: ["Figures and diagnostics", "Result tables"], image: "screen-analyse-current", imageAlt: "Analysis tab: its six modules and the description of the analysed dataset", secondaryImage: "screen-exploration-current", secondaryImageAlt: "Exploration tab: phylum composition of nine sample types", tone: "barcoder", actionLabel: "See the available analyses", actionHref: "/analyses" },
    { id: "multiview", number: "07", title: "Compare figures in MultiView", lead: "All the figures saved in the project are there. You place them, resize them and export the panel.", details: ["Library of saved figures", "Moving and resizing with the mouse", "Panel export as PNG"], modules: ["MultiView tab"], outputs: ["Figure library", "Panel of results"], image: "screen-multiview-current", imageAlt: "MultiView library: twelve saved figures, four of them selected", tone: "barcoder" },
    { id: "repro", number: "08", title: "Find the settings and the R code", lead: "The history keeps the dataset and the settings of each saved figure. Most of them also have an R script that redraws them outside BarCodeR.", details: ["History in each module", "R code button on compatible figures", "Script to edit or attach to a paper"], modules: ["Histories", "Exports", "R code"], outputs: ["Figure history", "R script"], image: "screen-history-code-current", imageAlt: "R script of a bar plot, opened from its history", tone: "repro" }
  ];

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>(".function-v4-chapter"));
    if (!nodes.length) return;
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveStep(Number((visible.target as HTMLElement).dataset.step || 0));
    }, { threshold: [0.2, 0.4, 0.6], rootMargin: "-30% 0px -36%" });
    nodes.forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, [language]);

  useEffect(() => {
    const index = steps.findIndex(step => window.location.hash === `#function-v4-chapter-${step.id}`);
    if (index >= 0) setActiveStep(index);
  }, []);

  const goToStep = (index: number) => {
    setActiveStep(index);
    document.getElementById(`function-v4-chapter-${steps[index].id}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return <main className="function-v4-page">
    <section className="function-v4-hero"><div className="page-width">
      <header className="function-v4-hero-copy reveal"><Eyebrow>{c.heroK}</Eyebrow><h1>{c.heroT}</h1><p>{c.heroP}</p></header>
      <div className="function-v4-hero-visual reveal delay-1">
        <div className="function-v4-orbit-system" aria-label={language === "fr" ? "Étapes principales du parcours BarCodeR" : "Main stages of the BarCodeR journey"}>
          <i className="function-v4-orbit-line orbit-line-1" /><i className="function-v4-orbit-line orbit-line-2" />
          {c.heroOrbit.map(([number, label], index) => <span className="function-v4-orbit-node" style={{ "--orbit-index": index === 0 ? 0 : c.heroOrbit.length - index } as React.CSSProperties} key={number}><b>{number}</b><strong>{label}</strong></span>)}
        </div>
        <div className="function-v4-browser"><div><span /><span /><span /><b>BarCodeR</b></div><Img name="screen-home-current" sizes="(max-width: 1080px) 94vw, 620px" priority alt={language === "fr" ? "Accueil de BarCodeR" : "BarCodeR home"} /></div>
      </div>
    </div></section>

    <section className="function-v4-journey" id="function-v4-journey"><div className="page-width">
      <div className="section-heading home-journey-heading function-v4-entry-heading reveal reveal-left"><div><Eyebrow>{c.entriesK}</Eyebrow><h2>{c.entriesT}</h2></div><aside className="home-journey-context"><p>{c.entriesP}</p></aside></div>
      <div className="function-v4-story-heading reveal"><Eyebrow>{c.storyK}</Eyebrow><h2>{c.storyT}</h2></div>

      <div className="function-v4-journey-grid">
        <aside className="function-v4-pathmap" aria-label={c.storyK}>
          <div className="function-v4-entry-routes">
            <button className={activeStep === 0 ? "active openmeta" : "openmeta"} onPointerEnter={() => setActiveStep(0)} onFocus={() => setActiveStep(0)} onClick={() => goToStep(0)}><span className="route-number">01A</span><small>{c.rawLabel}</small><b>{c.fastqT}</b><em>FASTQ → OpenMetaBar</em></button>
            <button className={activeStep === 1 ? "active" : ""} onPointerEnter={() => setActiveStep(1)} onFocus={() => setActiveStep(1)} onClick={() => goToStep(1)}><span className="route-number">01B</span><small>{c.phyloLabel}</small><b>{c.phyloT}</b><em>.rds · .RData · .csv · .tsv</em></button>
          </div>
          <div className="function-v4-convergence"><i /><span>{c.convergence}</span><i /></div><small className="function-v4-common-label">{c.commonPath}</small>
          <ol>{steps.slice(2).map((step, offset) => { const index = offset + 2; return <li className={activeStep === index ? "active" : activeStep > index ? "passed" : ""} key={step.id}><button onPointerEnter={() => setActiveStep(index)} onFocus={() => setActiveStep(index)} onClick={() => goToStep(index)}><span>{step.number}</span><b>{step.title}</b></button></li>; })}</ol>
        </aside>

        <div className="function-v4-chapters">{steps.map((step, index) => <article id={`function-v4-chapter-${step.id}`} className={`function-v4-chapter ${activeStep === index ? "active" : ""}`} data-step={index} data-tone={step.tone} key={step.id} onPointerEnter={() => setActiveStep(index)}>
          <header><div><div className="function-v4-module-line">{step.id === "fastq" && <Img name="openmetabar-logo" sizes="60px" alt="" />}<small>{step.modules.join(" · ")}</small></div><h3>{step.title}</h3><p>{step.lead}</p></div></header>
          <div className="function-v4-chapter-body"><div className="function-v4-detail-list">{step.details.map((detail, detailIndex) => <p key={detail}><span>0{detailIndex + 1}</span>{detail}</p>)}</div><div className={step.secondaryImage && !step.secondaryCaption ? "function-v4-chapter-figures dual" : "function-v4-chapter-figures"}><figure><figcaption>{c.screenLabel}<b>{step.modules[step.secondaryImage && !step.secondaryCaption ? 1 : 0]}</b></figcaption><div><Img name={step.image} sizes={step.secondaryImage && !step.secondaryCaption ? "(max-width: 760px) 90vw, 400px" : "(max-width: 1080px) 90vw, 800px"} alt={step.imageAlt} /></div><Zoom name={step.image} label={step.imageAlt} /></figure>{step.secondaryImage && <figure><figcaption>{c.screenLabel}<b>{step.secondaryCaption ?? step.modules[0]}</b></figcaption><div><Img name={step.secondaryImage} sizes={step.secondaryCaption ? "(max-width: 1080px) 90vw, 800px" : "(max-width: 760px) 90vw, 400px"} alt={step.secondaryImageAlt ?? ""} /></div><Zoom name={step.secondaryImage} label={step.secondaryImageAlt ?? ""} /></figure>}</div></div>
          {step.actionHref && <SiteLink className="function-v4-analysis-link" to={step.actionHref}>{step.actionLabel}<span>→</span></SiteLink>}
          <div className="function-v4-outcomes"><small><i><Icon name="check" /></i>{c.outputsLabel}</small><div>{step.outputs.map((output, outputIndex) => <span key={output}><b>0{outputIndex + 1}</b><strong>{output}</strong></span>)}</div></div>
        </article>)}</div>
      </div>
    </div></section>

    <section className="function-v4-project"><div className="page-width">
      <div className="section-heading home-journey-heading function-v4-project-heading reveal reveal-left"><div><Eyebrow>{c.projectK}</Eyebrow><h2>{c.projectT}</h2></div><aside className="home-journey-context"><p>{c.projectP}</p></aside></div>

      <div className="function-v4-project-visual reveal reveal-scale">
        <div className="function-v4-dataset-stack"><small>Datasets</small>{c.datasetStack.map((dataset, index) => <span style={{ "--dataset-index": index } as React.CSSProperties} key={dataset}><i><Icon name="table" /></i><b>{dataset}</b></span>)}</div>
        <i className="function-v4-project-link project-link-1"><b /></i>
        <article className="function-v4-session-card"><header><img src={logoIcon} width="135" height="135" loading="lazy" alt="" /><span><small>{c.sessionK}</small><b>{c.sessionT}</b></span></header><div>{c.sessionItems.map(item => <span key={item}>✓ {item}</span>)}</div></article>
        <i className="function-v4-project-link project-link-2"><b /></i>
        <article className="function-v4-archive-card"><span>ZIP</span><small>{c.archiveK}</small><b>{c.archiveT}</b></article>
        <i className="function-v4-project-link project-link-3"><b /></i>
        <article className="function-v4-resume-card"><span><Icon name="screen" /></span><small>{c.resumeK}</small><b>{c.resumeT}</b></article>
      </div>

      <div className="function-v4-project-stages reveal">{c.projectStages.map(([number, title, text]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
    </div></section>
  </main>;
}
