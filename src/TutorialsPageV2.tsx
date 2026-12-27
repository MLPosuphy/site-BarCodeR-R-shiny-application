import { useContext } from "react";
import { tx, type Language, type Localized } from "./content";
import { Img } from "./Img";
import { SiteLanguage } from "./SiteLink";
import { Zoom } from "./Zoom";

type Tutorial = {
  id: string;
  title: Localized;
  summary: Localized;
  result: Localized;
  steps: Localized[];
  tabs: Localized[];
};

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow"><span />{children}</p>;
}

const tutorials: Tutorial[] = [
  {
    id: "install",
    title: { fr: "Installer et lancer BarCodeR", en: "Install and launch BarCodeR" },
    summary: { fr: "Après la mise à disposition de BarCodeR, télécharger l’archive, lancer l’exécutable et vérifier que l’interface s’ouvre.", en: "Once BarCodeR is available, download the archive, launch the executable and check that the interface opens." },
    result: { fr: "Une application prête à être utilisée, sans installation de R ou de RStudio.", en: "An application ready to use, without installing R or RStudio." },
    steps: [
      { fr: "Télécharger l’archive ZIP de BarCodeR pour Windows.", en: "Download the BarCodeR ZIP archive for Windows." },
      { fr: "Extraire toute l’archive dans un dossier accessible en écriture.", en: "Extract the whole archive to a writable folder." },
      { fr: "Ouvrir le dossier et double-cliquer sur BarCodeR.exe.", en: "Open the folder and double-click BarCodeR.exe." },
      { fr: "Attendre l’ouverture de la fenêtre et l’initialisation de l’interface.", en: "Wait for the window to open and the interface to initialise." }
    ],
    tabs: [{ fr: "Installation", en: "Installation" }, { fr: "Premier lancement", en: "First launch" }]
  },
  {
    id: "interface",
    title: { fr: "Prendre en main l’interface", en: "Get familiar with the interface" },
    summary: { fr: "Identifier le projet actif, le dataset sélectionné, le menu des onglets et les raccourcis disponibles sur l’accueil.", en: "Identify the active project, selected dataset, tab menu and shortcuts available from the home page." },
    result: { fr: "Les principaux repères de navigation sont identifiés avant l’import des données.", en: "The main navigation landmarks are identified before importing data." },
    steps: [
      { fr: "Repérer le projet actif et son état d’enregistrement dans la barre supérieure.", en: "Locate the active project and its saved state in the top bar." },
      { fr: "Parcourir le menu latéral sans lancer d’analyse.", en: "Browse the side menu without starting an analysis." },
      { fr: "Identifier la zone indiquant le dataset actif.", en: "Identify the area showing the active dataset." },
      { fr: "Revenir à l’accueil et utiliser les raccourcis de reprise.", en: "Return to the home page and use the resume shortcuts." }
    ],
    tabs: [{ fr: "Accueil", en: "Home" }, { fr: "Navigation", en: "Navigation" }, { fr: "Paramètres", en: "Settings" }]
  },
  {
    id: "import",
    title: { fr: "Importer un objet phyloseq ou des tables", en: "Import a phyloseq object or tables" },
    summary: { fr: "Charger un fichier .rds ou .RData, ou créer un dataset à partir de tables CSV ou TSV, puis lire le compte rendu de l’import.", en: "Load an .rds or .RData file, or create a dataset from CSV or TSV tables, then read the import report." },
    result: { fr: "Un dataset vérifié, disponible dans tous les onglets.", en: "A checked dataset, available in every tab." },
    steps: [
      { fr: "Ouvrir l’onglet Input data et choisir un objet phyloseq ou des tables. Seule la table de comptages est obligatoire.", en: "Open the Input data tab and choose a phyloseq object or tables. Only the table of counts is required." },
      { fr: "Vérifier le nom proposé et le contenu détecté, puis charger le dataset.", en: "Check the suggested name and the detected content, then load the dataset." },
      { fr: "Lire le compte rendu : il indique ce qui a été nettoyé et ce qui manque.", en: "Read the report: it says what was cleaned and what is missing." },
      { fr: "Continuer dans Description pour examiner les données avant tout calcul.", en: "Continue in Description to look at the data before any calculation." }
    ],
    tabs: [{ fr: "Input data", en: "Input data" }, { fr: "Datasets", en: "Datasets" }]
  },
  {
    id: "project",
    title: { fr: "Créer, sauvegarder et reprendre un projet", en: "Create, save and resume a project" },
    summary: { fr: "Organiser plusieurs datasets dans une session de travail, sauvegarder le projet et le rouvrir ultérieurement.", en: "Organise several datasets in one work session, save the project and reopen it later." },
    result: { fr: "Une archive de projet contenant les datasets et le contexte de travail disponible.", en: "A project archive containing datasets and the available working context." },
    steps: [
      { fr: "Créer un nouveau projet et lui attribuer un nom explicite.", en: "Create a new project and give it a clear name." },
      { fr: "Importer un ou plusieurs objets phyloseq dans le projet.", en: "Import one or more phyloseq objects into the project." },
      { fr: "Changer de dataset actif et vérifier que chacun reste disponible.", en: "Switch the active dataset and check that each one remains available." },
      { fr: "Exporter le projet en archive .zip, puis l’importer comme nouveau projet dans Datasets.", en: "Export the project as a .zip archive, then import it as a new project in Datasets." }
    ],
    tabs: [{ fr: "Datasets", en: "Datasets" }, { fr: "Projet", en: "Project" }, { fr: "Export", en: "Export" }]
  },
  {
    id: "prepare",
    title: { fr: "Modifier et filtrer un dataset", en: "Edit and filter a dataset" },
    summary: { fr: "Créer un nouvel état de données sans écraser l’objet initial, puis le retrouver dans le projet.", en: "Create a new data state without overwriting the original object, then retrieve it in the project." },
    result: { fr: "Une nouvelle version nommée du dataset, conservée à côté de l’état initial.", en: "A named new version of the dataset retained alongside the original state." },
    steps: [
      { fr: "Sélectionner le dataset à modifier dans le registre du projet.", en: "Select the dataset to edit in the project registry." },
      { fr: "Appliquer une modification ciblée dans Data Edition.", en: "Apply a targeted change in Data Edition." },
      { fr: "Prévisualiser un filtre et consulter le bilan avant/après.", en: "Preview a filter and review the before/after summary." },
      { fr: "Enregistrer le résultat sous un nouveau nom et vérifier sa présence dans Datasets.", en: "Save the result under a new name and check its presence in Datasets." }
    ],
    tabs: [{ fr: "Data Edition", en: "Data Edition" }, { fr: "Filtration", en: "Filtration" }, { fr: "Datasets", en: "Datasets" }]
  },
  {
    id: "figures",
    title: { fr: "Générer, sauvegarder et organiser une figure", en: "Generate, save and organise a figure" },
    summary: { fr: "Utiliser les paramètres d’un module, sauvegarder une figure puis la retrouver et l’organiser dans MultiView.", en: "Use module settings, save a figure, then retrieve and organise it in MultiView." },
    result: { fr: "Une figure sauvegardée, retrouvable dans le projet et intégrée à une composition MultiView.", en: "A saved figure available in the project and included in a MultiView composition." },
    steps: [
      { fr: "Ouvrir Exploration ou Analyse et sélectionner un dataset actif.", en: "Open Exploration or Analysis and select an active dataset." },
      { fr: "Régler les paramètres, puis lancer le calcul.", en: "Set the parameters, then start the calculation." },
      { fr: "Sauvegarder la figure avec un nom permettant de la reconnaître.", en: "Save the figure with a recognisable name." },
      { fr: "Ouvrir MultiView, ajouter la figure et modifier sa taille ou sa position.", en: "Open MultiView, add the figure and change its size or position." }
    ],
    tabs: [{ fr: "Exploration", en: "Exploration" }, { fr: "Analyse", en: "Analysis" }, { fr: "MultiView", en: "MultiView" }]
  },
  {
    id: "openmetabar",
    title: { fr: "Démarrer avec des fichiers FASTQ", en: "Start from FASTQ files" },
    summary: { fr: "Configurer le passage par OpenMetaBar, lancer le traitement et récupérer l’objet phyloseq produit dans le projet.", en: "Configure the OpenMetaBar route, start processing and retrieve the resulting phyloseq object in the project." },
    result: { fr: "Un objet phyloseq structuré, produit à partir des séquences brutes et récupéré dans BarCodeR.", en: "A structured phyloseq object produced from raw sequences and retrieved in BarCodeR." },
    steps: [
      { fr: "Ouvrir OpenMetaBar et renseigner les fichiers et informations demandés.", en: "Open OpenMetaBar and provide the requested files and information." },
      { fr: "Vérifier les paramètres de traitement et la connexion à l’infrastructure configurée.", en: "Check processing settings and the connection to the configured infrastructure." },
      { fr: "Lancer le traitement et suivre son état depuis l’interface.", en: "Start processing and monitor its status from the interface." },
      { fr: "Récupérer l’objet phyloseq produit et l’ajouter au projet actif.", en: "Retrieve the resulting phyloseq object and add it to the active project." }
    ],
    tabs: [{ fr: "OpenMetaBar", en: "OpenMetaBar" }, { fr: "Datasets", en: "Datasets" }]
  }
];

const tracks: Array<{ title: Localized; duration: Localized; audience: Localized }> = [
  { title: { fr: "Découverte", en: "Discovery" }, duration: { fr: "10 minutes", en: "10 minutes" }, audience: { fr: "Une première visite", en: "A first visit" } },
  { title: { fr: "Parcours complet", en: "Complete course" }, duration: { fr: "60 minutes", en: "60 minutes" }, audience: { fr: "Voir tous les onglets, un chapitre à la fois", en: "Seeing every tab, one chapter at a time" } },
  { title: { fr: "Relecture scientifique", en: "Scientific review" }, duration: { fr: "20 minutes", en: "20 minutes" }, audience: { fr: "Évaluer BarCodeR : résultats connus d’avance, code R, garde-fous et limites", en: "Assessing BarCodeR: results known in advance, R code, safeguards and limits" } }
];

// Sizes and contents read from the objects themselves (phyloseq and microbiome packages).
const phyloseqData = "https://github.com/joey711/phyloseq";
const microbiomeData = "https://github.com/microbiome/microbiome";
const datasets: Array<{ name: string; marker: Localized; repository: string; samples: number; taxa: number; file: string; size: string; description: Localized }> = [
  { name: "GlobalPatterns", marker: { fr: "16S", en: "16S" }, repository: phyloseqData, samples: 26, taxa: 19216, file: "GlobalPatterns.RData", size: "425 KB", description: { fr: "Échantillons de milieux variés, avec taxonomie, métadonnées et arbre. Le plus complet pour découvrir l’interface.", en: "Samples from varied environments, with taxonomy, metadata and a tree. The most complete one for discovering the interface." } },
  { name: "enterotype", marker: { fr: "Métagénome et 16S", en: "Metagenome and 16S" }, repository: phyloseqData, samples: 280, taxa: 553, file: "enterotype.RData", size: "191 KB", description: { fr: "Microbiote intestinal humain, au niveau du genre. Contient des proportions : ne pas l’utiliser pour les analyses qui demandent des comptages.", en: "Human gut microbiota at genus level. It holds proportions: do not use it for analyses that need counts." } },
  { name: "soilrep", marker: { fr: "16S", en: "16S" }, repository: phyloseqData, samples: 56, taxa: 16825, file: "soilrep.RData", size: "105 KB", description: { fr: "Étude de reproductibilité sur des microbiomes du sol. Sans taxonomie : les regroupements par rang ne sont pas possibles.", en: "Reproducibility study on soil microbiomes. No taxonomy: grouping by rank is not possible." } },
  { name: "esophagus", marker: { fr: "16S", en: "16S" }, repository: phyloseqData, samples: 3, taxa: 58, file: "esophagus.RData", size: "2 KB", description: { fr: "Très petit objet avec un arbre, sans taxonomie ni métadonnées. Pratique pour vérifier rapidement un import.", en: "A very small object with a tree, without taxonomy or metadata. Handy for a quick import check." } },
  { name: "atlas1006", marker: { fr: "HITChip", en: "HITChip" }, repository: microbiomeData, samples: 1151, taxa: 130, file: "atlas1006.rda", size: "127 KB", description: { fr: "Profils du microbiote intestinal au niveau genre pour 1 006 adultes occidentaux sans complication de santé rapportée.", en: "Genus-level gut microbiota profiles from 1,006 Western adults with no reported health complications." } },
  { name: "dietswap", marker: { fr: "HITChip", en: "HITChip" }, repository: microbiomeData, samples: 222, taxa: 130, file: "dietswap.rda", size: "28 KB", description: { fr: "Étude de deux semaines comparant des groupes africains et afro-américains au cours d’un échange alimentaire.", en: "Two-week diet-swap study comparing African and African American groups." } }
];

export default function TutorialsPageV2({ language }: { language: Language }) {
  const siteLanguage = useContext(SiteLanguage);
  const number = (value: number) => value.toLocaleString(siteLanguage);
  const c = language === "fr" ? {
    k: "Tutoriels BarCodeR", title: "Apprendre à utiliser BarCodeR pas à pas.", p: "BarCodeR s’apprend dans l’application, avec un tutoriel intégré. Cette page présente ses parcours, les étapes des actions essentielles et des jeux de données publics pour s’exercer.",
    path: [["01", "Installer"], ["02", "Ouvrir"], ["03", "Importer"], ["04", "Travailler"], ["05", "Sauvegarder"]],
    builtInK: "Dans l’application", builtInT: "Un tutoriel qui vous guide dans les vrais onglets.",
    builtInP: "L’onglet Tutoriel montre où cliquer et vérifie que l’action est faite. Il utilise un petit jeu d’exemple inventé, dans un projet à part : vos autres projets ne changent pas. Il fonctionne sans connexion.",
    firstSteps: "Lire le guide Premiers pas",
    libraryK: "Guides pas à pas", libraryT: "Les étapes des actions essentielles.",
    result: "Résultat attendu", steps: "Étapes", tabs: "Onglets utilisés",
    dataK: "Objets phyloseq publics", dataT: "Télécharger des jeux de données prêts à importer.", dataP: "Ces objets publics sont distribués dans les packages phyloseq et microbiome. Commencez par GlobalPatterns, le plus complet.",
    samples: "Échantillons", taxa: "Taxons", download: "Télécharger l’objet", source: "Voir la source officielle", format: "Fichier", package: "Package R"
  } : {
    k: "BarCodeR tutorials", title: "Learn to use BarCodeR step by step.", p: "BarCodeR is learnt inside the application, with a built-in tutorial. This page presents its tracks, the steps of the essential actions and public datasets to practise with.",
    path: [["01", "Install"], ["02", "Open"], ["03", "Import"], ["04", "Work"], ["05", "Save"]],
    builtInK: "In the application", builtInT: "A tutorial that guides you through the real tabs.",
    builtInP: "The Tutorial tab shows where to click and checks that the action is done. It uses a small invented example dataset, in a separate project: your other projects do not change. It works offline.",
    firstSteps: "Read the First steps guide",
    libraryK: "Step-by-step guides", libraryT: "The steps of the essential actions.",
    result: "Expected result", steps: "Steps", tabs: "Tabs used",
    dataK: "Public phyloseq objects", dataT: "Download datasets ready to import.", dataP: "These public objects are distributed in the phyloseq and microbiome packages. Start with GlobalPatterns, the most complete one.",
    samples: "Samples", taxa: "Taxa", download: "Download object", source: "View official source", format: "File", package: "R package"
  };

  return <main className="tutorial-v3-page">
    <section className="tutorial-v3-hero"><div className="page-width"><header><Eyebrow>{c.k}</Eyebrow><h1>{c.title}</h1><p>{c.p}</p></header><div className="tutorial-v3-path">{c.path.map(([number, label], index) => <article key={number}><span>{number}</span><b>{label}</b>{index < c.path.length - 1 && <i><em /></i>}</article>)}</div></div></section>

    <section className="tutorial-v3-builtin"><div className="page-width">
      <div className="tutorial-v3-heading reveal"><Eyebrow>{c.builtInK}</Eyebrow><h2>{c.builtInT}</h2><p>{c.builtInP}</p></div>
      <div className="tutorial-v3-tracks">{tracks.map(track => <article className="reveal" key={track.title.en}><small>{tx(track.duration, language)}</small><h3>{tx(track.title, language)}</h3><p>{tx(track.audience, language)}</p></article>)}</div>
      <figure className="tutorial-v3-screen reveal"><Img name="screen-tutorial" sizes="(max-width: 1240px) 92vw, 1180px" alt={language === "fr" ? "Onglet Tutoriel de BarCodeR : trois parcours, avec leur durée et leur avancement" : "BarCodeR Tutorial tab: three tracks, with their duration and progress"} /><Zoom name="screen-tutorial" label={language === "fr" ? "Onglet Tutoriel" : "Tutorial tab"} /></figure>
      <a className="button secondary" href={`/documentation/${siteLanguage}/first-steps/guides-methodologiques`}>{c.firstSteps}<span>→</span></a>
    </div></section>

    <section className="tutorial-v3-library"><div className="page-width"><div className="tutorial-v3-heading"><Eyebrow>{c.libraryK}</Eyebrow><h2>{c.libraryT}</h2></div><div className="tutorial-v3-grid">{tutorials.map((tutorial, index) => <article className="tutorial-v3-card reveal" key={tutorial.id}>
      <header><span>{String(index + 1).padStart(2, "0")}</span></header>
      <h3>{tx(tutorial.title, language)}</h3>
      <p>{tx(tutorial.summary, language)}</p>
      <ol aria-label={c.steps}>{tutorial.steps.map(step => <li key={step.en}>{tx(step, language)}</li>)}</ol>
      <div className="tutorial-v3-result"><b>✓ {c.result}</b><span>{tx(tutorial.result, language)}</span></div>
      <footer><small>{c.tabs}</small><div>{tutorial.tabs.map(tab => <span key={tab.en}>{tx(tab, language)}</span>)}</div></footer>
    </article>)}</div></div></section>

    <section className="tutorial-v3-datasets"><div className="page-width"><div className="tutorial-v3-dataset-heading"><Eyebrow>{c.dataK}</Eyebrow><h2>{c.dataT}</h2><p>{c.dataP}</p></div><div className="tutorial-v3-dataset-grid">{datasets.map((dataset, index) => <article className="reveal" key={dataset.name}>
      <header><span>{String(index + 1).padStart(2, "0")}</span><b>{tx(dataset.marker, language)}</b></header>
      <h3>{dataset.name}</h3>
      <p>{tx(dataset.description, language)}</p>
      <dl><div><dt>{c.samples}</dt><dd>{number(dataset.samples)}</dd></div><div><dt>{c.taxa}</dt><dd>{number(dataset.taxa)}</dd></div><div><dt>{c.package}</dt><dd>{dataset.repository.split("/").pop()}</dd></div><div><dt>{c.format}</dt><dd>{dataset.file} · {dataset.size}</dd></div></dl>
      <a className="primary" href={`${dataset.repository}/raw/master/data/${dataset.file}`}>{c.download}<span>↓</span></a>
      <a className="source" href={`${dataset.repository}/blob/master/data/${dataset.file}`} target="_blank" rel="noreferrer">{c.source}<span>↗</span></a>
    </article>)}</div></div></section>
  </main>;
}
