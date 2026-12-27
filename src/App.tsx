import { Fragment, useContext, useEffect, useLayoutEffect, useRef, useState } from "react";
import { getBaseLanguage, type Language } from "./content";
import FunctioningPageV2 from "./FunctioningPageV2";
import AnalysesPageV2 from "./AnalysesPageV2";
import TutorialsPageV2 from "./TutorialsPageV2";
import InstallerPageV2 from "./InstallerPageV2";
import CitationPage from "./CitationPage";
import FaqPage from "./FaqPage";
import { languageOptions, observeTranslations, saveLanguage } from "./siteI18n";
import { SiteLanguage, SiteLink } from "./SiteLink";
import { ReleaseButton, ReleaseNotice, ReleaseProvider, useRelease } from "./release";
import { Icon, type IconName } from "./Icon";
import { Img, logoIcon, type ImageName } from "./Img";
import { Lightbox, Zoom } from "./Zoom";
import { sitePath, type Route } from "./routes";

// Screenshot of the application shown at the top of the home page. To change it,
// replace the PNG in images/app-previews/ and run `npm run images`.
const HOME_SCREENSHOT: ImageName = "screen-home-current";

function Brand({ language }: { language: Language }) {
  return (
    <SiteLink className="brand" to="/" aria-label={language === "fr" ? "BarCodeR — accueil du site" : "BarCodeR — website home"}>
      <img className="brand-mark" src={logoIcon} width="135" height="135" alt="" />
      <span className="brand-wordmark"><strong>BarCodeR</strong></span>
    </SiteLink>
  );
}

function Header({ language, setLanguage, route }: { language: Language; setLanguage: (language: Language) => void; route: string }) {
  const [open, setOpen] = useState(false);
  const c = language === "fr" ? {
    home: "Accueil", functioning: "Fonctionnement", analyses: "Analyses", tutorials: "Tutoriels", citation: "Citation", download: "Installation", faq: "FAQ"
  } : {
    home: "Home", functioning: "How it works", analyses: "Analyses", tutorials: "Tutorials", citation: "Citation", download: "Installation", faq: "FAQ"
  };

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  const navLink = (to: Route, label: string, className = "") => (
    <SiteLink className={`${className} ${route === to ? "active" : ""}`.trim()} aria-current={route === to ? "page" : undefined} to={to}>{label}</SiteLink>
  );

  return (
    <header className="site-header">
      <Brand language={language} />
      <button className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="site-navigation" aria-label={language === "fr" ? (open ? "Fermer le menu" : "Ouvrir le menu") : (open ? "Close menu" : "Open menu")}>
        <span /><span />
      </button>
      <nav id="site-navigation" className={open ? "primary-nav open" : "primary-nav"} aria-label={language === "fr" ? "Navigation principale" : "Main navigation"}>
        {navLink("/", c.home)}
        {navLink("/functioning", c.functioning)}
        {navLink("/analyses", c.analyses)}
        {navLink("/tutorials", c.tutorials)}
        {navLink("/citation", c.citation)}
        {navLink("/download", c.download, "nav-install")}
        {navLink("/faq", c.faq)}
        <label className="language-switch">
          <span className="language-switch-code" aria-hidden="true">{languageOptions.find((option) => option.code === language)?.short}</span>
          <select aria-label={language === "fr" ? "Langue" : "Language"} value={language} onChange={(event) => { setLanguage(event.target.value as Language); setOpen(false); }}>
            {languageOptions.map((option) => <option value={option.code} key={option.code}>{option.label}</option>)}
          </select>
        </label>
      </nav>
    </header>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow"><span />{children}</p>;
}

function HomeApplicationVisual({ language }: { language: Language }) {
  const [expanded, setExpanded] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);

  const moveScreenshot = (event: React.PointerEvent<HTMLButtonElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    const computer = event.currentTarget.closest<HTMLElement>(".home-computer-3d");
    computer?.style.setProperty("--screen-x", `${x * 100}%`);
    computer?.style.setProperty("--screen-y", `${y * 100}%`);
    computer?.style.setProperty("--screen-rotate-y", `${-5 + (x - .5) * 5}deg`);
    computer?.style.setProperty("--screen-rotate-x", `${-1 + (.5 - y) * 3}deg`);
  };

  const resetScreenshot = (event: React.PointerEvent<HTMLButtonElement>) => {
    const computer = event.currentTarget.closest<HTMLElement>(".home-computer-3d");
    computer?.style.removeProperty("--screen-rotate-x");
    computer?.style.removeProperty("--screen-rotate-y");
  };

  const close = () => {
    setExpanded(false);
    window.setTimeout(() => trigger.current?.focus({ preventScroll: true }));
  };

  return (
    <>
      <div className="home-screen-stage">
        <figure className="home-screenshot-figure">
          <div className="home-computer-3d">
            <div className="home-computer-display">
              <i className="home-computer-camera" aria-hidden="true" />
              <button
                ref={trigger}
                className="home-screenshot-frame"
                type="button"
                onClick={() => setExpanded(true)}
                onPointerMove={moveScreenshot}
                onPointerLeave={resetScreenshot}
                aria-label={language === "fr" ? "Agrandir la capture de BarCodeR" : "Enlarge the BarCodeR screenshot"}
              >
                <Img
                  name={HOME_SCREENSHOT}
                  sizes="(max-width: 760px) 94vw, 1000px"
                  priority
                  alt={language === "fr" ? "Accueil de BarCodeR : le projet ouvert, le dataset actif et la liste des modules" : "BarCodeR home page: the open project, the active dataset and the list of modules"}
                />
                <span>{language === "fr" ? "Explorer l’interface" : "Explore the interface"}<b>↗</b></span>
              </button>
            </div>
            <div className="home-computer-neck" aria-hidden="true" />
            <div className="home-computer-base" aria-hidden="true"><span /></div>
          </div>
          <figcaption>{language === "fr" ? "L’accueil de l’application, avec le jeu public GlobalPatterns." : "The home page of the application, with the public GlobalPatterns dataset."}</figcaption>
        </figure>
      </div>
      {expanded && <Lightbox name={HOME_SCREENSHOT} alt={language === "fr" ? "Interface BarCodeR en grand format" : "Large BarCodeR interface view"} title={language === "fr" ? "Accueil de BarCodeR · vue agrandie" : "BarCodeR home · enlarged view"} onClose={close} />}
    </>
  );
}

function SiteScrollProgress({ route }: { route: string }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)) : 0);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [route]);

  return <div className="home-scroll-progress site-scroll-progress" aria-hidden="true"><span style={{ width: `${progress}%` }} /></div>;
}

const strengthIcons: IconName[] = ["sliders", "chart", "cursor", "history", "code", "folder"];
// Section of the Analyses page that answers each question of the home page, in the same order.
const questionTargets = [
  "composition", "composition", "alpha", "composition", "composition", "alpha", "alpha", "structure", "structure", "structure",
  "differential", "differential", "relations", "relations", "relations", "relations", "composition",
].map(goal => `analysis-tab-${goal}`).concat("analysis-v2-comparison");

function Landing({ language }: { language: Language }) {
  const [activePath, setActivePath] = useState<1 | 2 | null>(null);
  const [allQuestions, setAllQuestions] = useState(false);
  const c = language === "fr" ? {
    badge: "Application R/Shiny pour les données de métabarcoding",
    title: <>Analysez vos données de métabarcoding<br /><em>sans écrire de code.</em></>,
    intro: "BarCodeR est une application pour Windows. Elle part de fichiers FASTQ, de tables ou d’un objet phyloseq. Vous y filtrez vos données, tracez vos figures, lancez les tests statistiques et comparez plusieurs jeux de données.",
    workflowAction: "Voir comment ça marche",
    journeysK: "Commencer avec vos données",
    journeysT: "Partez de vos FASTQ ou de données déjà traitées.",
    journeysP: "Avec des séquences brutes, OpenMetaBar produit d’abord un objet phyloseq. Il faut pour cela un accès à un cluster de calcul équipé de Slurm. Avec un objet phyloseq ou des tables CSV ou TSV, l’import est direct. La suite est la même.",
    phyloseqTag: "Import direct",
    phyloseqAction: "Voir l’import des données",
    componentsTag: "Séquences brutes",
    componentsAction: "Découvrir l’onglet OpenMetaBar",
    questionsK: "Questions scientifiques",
    questionsT: "Quelles questions pouvez-vous explorer avec BarCodeR ?",
    questions: [
      ["Composition", "Quels taxons sont les plus abondants dans mes échantillons ?", "Décrire la composition relative à différents rangs taxonomiques.", ["Barplots", "Heat Tree"]],
      ["Taxon ciblé", "L’abondance d’un taxon varie-t-elle entre mes groupes ?", "Visualiser le taxon choisi et comparer sa distribution entre groupes.", ["Barplots", "Comparaisons entre groupes"]],
      ["Diversité alpha", "La richesse ou la diversité diffère-t-elle entre mes groupes ?", "Comparer les indices adaptés, puis réaliser les tests globaux et post-hoc.", ["Alpha-diversité", "Tests globaux", "Tests post-hoc", "Faith PD si arbre"]],
      ["Intersections", "Quels taxons ou séquences sont partagés ou spécifiques ?", "Comparer des ensembles définis avec les mêmes règles de présence et d’agrégation.", ["Venn", "UpSet"]],
      ["Taxonomie", "Jusqu’à quel rang mes séquences sont-elles assignées ?", "Quantifier la résolution taxonomique et repérer la part restant peu assignée.", ["Qualité taxonomique", "Barplots", "Heat Tree"]],
      ["Séquençage", "Mon effort de séquençage couvre-t-il correctement mes échantillons ?", "Examiner la profondeur et la tendance des courbes de raréfaction sans les confondre avec une preuve d’exhaustivité.", ["Courbes de raréfaction", "Profondeur de séquençage"]],
      ["Échantillons", "Certains échantillons présentent-ils un profil atypique ?", "Repérer les écarts de profondeur, richesse ou dominance avant de décider s’ils sont biologiques ou techniques.", ["Détection d’outliers", "Profondeur", "Richesse", "Dominance"]],
      ["Organisation", "Comment mes échantillons s’organisent-ils selon leur composition ?", "Représenter les distances ou la structure multivariée avec une méthode adaptée aux données préparées.", ["PCoA", "NMDS", "PCA", "Ordinations 2D/3D"]],
      ["Groupes", "La composition globale diffère-t-elle entre mes groupes ?", "Visualiser la structure, tester les différences de position et contrôler séparément la dispersion.", ["Ordination", "PERMANOVA", "PERMDISP", "Tests pairwise"]],
      ["Environnement", "Quelles variables sont associées à la structure des communautés ?", "Utiliser une ordination contrainte ou ajuster les variables sur une ordination selon l’hypothèse étudiée.", ["RDA/CCA/dbRDA", "envfit", "Biplots"]],
      ["Différentiel", "Quels taxons sont associés à une condition ?", "Estimer les associations en tenant compte du plan d’étude et des hypothèses propres à chaque méthode.", ["ANCOM-BC2", "LinDA", "ALDEx2", "corncob", "MaAsLin 3"]],
      ["Concordance", "Quels taxons sont retrouvés par plusieurs méthodes différentielles ?", "Comparer les résultats sans considérer automatiquement leur intersection comme une vérité biologique.", ["Comparaison de méthodes", "MultiView"]],
      ["Réseaux", "Quelles associations statistiques apparaissent entre les taxons ?", "Estimer puis explorer des associations, sans les interpréter directement comme des interactions biologiques.", ["SPIEC-EASI", "SparCC", "Proportionnalité", "Bootstrap"]],
      ["Clustering", "Des groupes non supervisés d’échantillons ou de taxons émergent-ils ?", "Construire les regroupements et examiner leur séparation ainsi que leur stabilité.", ["Clustering hiérarchique", "Silhouette", "Indice de Dunn", "Bootstrap"]],
      ["Deux matrices", "Deux jeux de données appariés décrivent-ils une structure concordante ?", "Comparer des matrices portant sur les mêmes échantillons et interpréter séparément corrélation et superposition.", ["Mantel", "Procrustes", "PROTEST"]],
      ["Plusieurs matrices", "Plusieurs jeux de données partagent-ils une structure commune ?", "Rechercher une organisation commune entre plusieurs matrices appariées.", ["Co-inertie", "MCOA"]],
      ["Phylogénie", "Comment la diversité se répartit-elle dans l’arbre phylogénétique ?", "Explorer la position des taxons et calculer une diversité phylogénétique lorsque l’arbre est disponible.", ["Arbre phylogénétique", "Faith PD"]],
      ["Sensibilité", "Mes résultats changent-ils selon la préparation des données ?", "Répéter la même analyse sur des versions documentées du dataset et comparer les sorties obtenues.", ["Versions de datasets", "Analyses répétées", "MultiView"]]
    ] as Array<[string, string, string, string[]]>,
    questionsAction: "Découvrir les analyses disponibles",
    strengthsK: "Pourquoi utiliser BarCodeR",
    strengthsT: "Ce que vous pouvez faire dans l’application.",
    strengths: [
      ["01", "Travailler dans des menus, pas dans un script", "Vous choisissez les variables, les filtres et les méthodes à l’écran. R est fourni avec l’application et fait les calculs derrière.", "Aucune base en R requise"],
      ["02", "Lancer les tests courants en écologie microbienne", "Alpha-diversité, ordinations, PERMANOVA, abondance différentielle, réseaux, comparaison de matrices et clustering, avec leurs diagnostics.", "Analyses & diagnostics"],
      ["03", "Régler une figure en la regardant", "Les couleurs, les axes et les légendes changent aussitôt, le plus souvent sans relancer le calcul.", "Figures interactives"],
      ["04", "Retrouver comment un résultat a été obtenu", "L’historique garde le dataset et les paramètres de chaque figure sauvegardée. Vous pouvez donc refaire la même analyse plus tard.", "Historique des figures"],
      ["05", "Récupérer le code R d’une figure", "La plupart des figures sauvegardées sont accompagnées de leur code R. Ce script redessine la figure hors de BarCodeR et permet d’en modifier librement l’apparence.", "Code R associé à la figure"],
      ["06", "Tout garder dans un même projet", "Un projet réunit les datasets, leurs versions filtrées, les figures et leur historique. Il s’exporte en un seul fichier .zip.", "Projet exportable"]
    ],
    proofK: "Comparer et restituer",
    proofT: "Comparez vos figures côte à côte dans MultiView.",
    proofP: "MultiView réunit les figures sauvegardées dans les différents modules. Choisissez-en quelques-unes, placez-les et redimensionnez-les sur une planche, puis exportez-la en PNG.",
    proofLibrary: "Bibliothèque de figures",
    proofComposition: "Composition de plusieurs résultats",
    proofAction: "Découvrir MultiView",
    projectK: "Travail en équipe",
    projectT: "Envoyez votre projet à un collègue, qui reprend là où vous en étiez.",
    projectP: "Le projet contient les datasets, leurs versions, les figures sauvegardées et les historiques. Votre collègue l’importe dans BarCodeR, sur son ordinateur, et continue le travail.",
    projectSteps: [
      ["01", "Organiser", "Réunir les données, les versions préparées, les figures et les historiques dans un même projet."],
      ["02", "Transmettre", "Exporter le projet complet dans une archive .zip, avec les figures déjà sauvegardées."],
      ["03", "Reprendre", "Importer l’archive comme nouveau projet et retrouver les avancées sur une autre installation."]
    ],
    projectNote: "Les fichiers FASTQ ne sont pas dans l’archive : ils restent sur le cluster.",
    finalK: "Se former puis installer",
    finalT: "Par où commencer ?",
    finalP: "L’application contient un tutoriel, dont le premier parcours dure 10 minutes. Elle est faite pour Windows ; sous macOS ou Linux, il faut passer par une machine virtuelle Windows.",
    finalInstallLabel: "Installation Windows",
    finalInstallMeta: "Distribution autonome et prérequis",
    finalDownload: "Consulter les étapes",
    finalTutorialLabel: "Commencer ici",
    finalTutorialMeta: "Tutoriel intégré, guides et jeux de données publics",
    finalTutorial: "Voir les tutoriels",
    platforms: [
      ["Version autonome", "Windows", "Un dossier à décompresser, avec R et les packages dedans"],
      ["Via Windows", "macOS", "Utilisation possible dans une machine virtuelle exécutant Windows"],
      ["Via Windows", "Linux", "Utilisation possible dans une machine virtuelle exécutant Windows"]
    ]
  } : {
    badge: "R/Shiny application for metabarcoding data",
    title: <>Analyse your metabarcoding data<br /><em>without writing code.</em></>,
    intro: "BarCodeR is a Windows application. It starts from FASTQ files, tables or a phyloseq object. You filter your data, draw your figures, run the statistical tests and compare several datasets.",
    workflowAction: "See how it works",
    journeysK: "Start with your data",
    journeysT: "Start from FASTQ files or from data already processed.",
    journeysP: "With raw sequences, OpenMetaBar first produces a phyloseq object. This requires access to a computing cluster that runs Slurm. With a phyloseq object, or CSV or TSV tables, the import is direct. What follows is the same.",
    phyloseqTag: "Direct import",
    phyloseqAction: "View data import",
    componentsTag: "Raw sequences",
    componentsAction: "Discover the OpenMetaBar tab",
    questionsK: "Scientific questions",
    questionsT: "Which questions can you explore with BarCodeR?",
    questions: [
      ["Composition", "Which taxa are most abundant in my samples?", "Describe relative composition at different taxonomic ranks.", ["Barplots", "Heat Tree"]],
      ["Target taxon", "Does the abundance of one taxon vary among my groups?", "Visualise the selected taxon and compare its distribution among groups.", ["Barplots", "Group comparisons"]],
      ["Alpha diversity", "Do richness or diversity differ among my groups?", "Compare suitable indices, followed by global and post-hoc tests.", ["Alpha diversity", "Global tests", "Post-hoc tests", "Faith PD with a tree"]],
      ["Intersections", "Which taxa or sequences are shared or specific?", "Compare sets defined using the same presence and aggregation rules.", ["Venn", "UpSet"]],
      ["Taxonomy", "To which rank are my sequences assigned?", "Quantify taxonomic resolution and identify the share that remains poorly assigned.", ["Taxonomic quality", "Barplots", "Heat Tree"]],
      ["Sequencing", "Does sequencing effort adequately cover my samples?", "Inspect depth and rarefaction-curve trends without treating them as proof of exhaustiveness.", ["Rarefaction curves", "Sequencing depth"]],
      ["Samples", "Do some samples have an atypical profile?", "Identify unusual depth, richness or dominance before deciding whether the cause is biological or technical.", ["Outlier detection", "Depth", "Richness", "Dominance"]],
      ["Organisation", "How are my samples organised by community composition?", "Represent distances or multivariate structure using a method suited to the prepared data.", ["PCoA", "NMDS", "PCA", "2D/3D ordinations"]],
      ["Groups", "Does overall composition differ among my groups?", "Visualise structure, test location differences and assess dispersion separately.", ["Ordination", "PERMANOVA", "PERMDISP", "Pairwise tests"]],
      ["Environment", "Which variables are associated with community structure?", "Use constrained ordination or fit variables onto an ordination according to the hypothesis.", ["RDA/CCA/dbRDA", "envfit", "Biplots"]],
      ["Differential", "Which taxa are associated with a condition?", "Estimate associations while accounting for the study design and each method’s assumptions.", ["ANCOM-BC2", "LinDA", "ALDEx2", "corncob", "MaAsLin 3"]],
      ["Agreement", "Which taxa are recovered by several differential methods?", "Compare results without automatically treating their intersection as biological truth.", ["Method comparison", "MultiView"]],
      ["Networks", "Which statistical associations appear among taxa?", "Estimate and explore associations without directly interpreting them as biological interactions.", ["SPIEC-EASI", "SparCC", "Proportionality", "Bootstrap"]],
      ["Clustering", "Do unsupervised groups of samples or taxa emerge?", "Build clusters and examine their separation and stability.", ["Hierarchical clustering", "Silhouette", "Dunn index", "Bootstrap"]],
      ["Two matrices", "Do two matched datasets describe a concordant structure?", "Compare matrices measured on the same samples and interpret correlation and superimposition separately.", ["Mantel", "Procrustes", "PROTEST"]],
      ["Several matrices", "Do several datasets share a common structure?", "Search for a common organisation among several matched matrices.", ["Co-inertia", "MCOA"]],
      ["Phylogeny", "How is diversity distributed across the phylogenetic tree?", "Explore taxon positions and calculate phylogenetic diversity when a tree is available.", ["Phylogenetic tree", "Faith PD"]],
      ["Sensitivity", "Do my results change with data preparation?", "Repeat the same analysis on documented dataset versions and compare the resulting outputs.", ["Dataset versions", "Repeated analyses", "MultiView"]]
    ] as Array<[string, string, string, string[]]>,
    questionsAction: "Discover available analyses",
    strengthsK: "Why use BarCodeR",
    strengthsT: "What you can do in the application.",
    strengths: [
      ["01", "Work in menus, not in a script", "You choose the variables, filters and methods on screen. R comes with the application and runs the calculations behind it.", "No knowledge of R needed"],
      ["02", "Run the usual tests in microbial ecology", "Alpha diversity, ordinations, PERMANOVA, differential abundance, networks, matrix comparison and clustering, with their diagnostics.", "Analyses & diagnostics"],
      ["03", "Adjust a figure while looking at it", "Colours, axes and legends change straight away, in most cases without running the calculation again.", "Interactive figures"],
      ["04", "Find out how a result was obtained", "The history keeps the dataset and the settings of each saved figure, so you can run the same analysis again later.", "Figure history"],
      ["05", "Get the R code of a figure", "Most saved figures come with their R code. This script redraws the figure outside BarCodeR, where its appearance can be freely changed.", "R code linked to the figure"],
      ["06", "Keep everything in one project", "A project holds the datasets, their filtered versions, the figures and their history. It is exported as a single .zip file.", "Exportable project"]
    ],
    proofK: "Compare and report",
    proofT: "Compare your figures side by side in MultiView.",
    proofP: "MultiView gathers the figures saved in the different modules. Pick a few, place and resize them on a panel, then export it as PNG.",
    proofLibrary: "Figure library",
    proofComposition: "Multi-result composition",
    proofAction: "Discover MultiView",
    projectK: "Team workflow",
    projectT: "Send your project to a colleague, who picks up where you left off.",
    projectP: "The project holds the datasets, their versions, the saved figures and the histories. Your colleague imports it into BarCodeR on another computer and continues the work.",
    projectSteps: [
      ["01", "Organise", "Keep data, prepared versions, figures and histories together in one project."],
      ["02", "Transfer", "Export the complete project as a .zip archive, including saved figures."],
      ["03", "Resume", "Import the archive as a new project and continue the work on another installation."]
    ],
    projectNote: "FASTQ files are not in the archive: they stay on the cluster.",
    finalK: "Learn, then install",
    finalT: "Where to start?",
    finalP: "The application includes a tutorial whose first track takes 10 minutes. It is made for Windows; on macOS or Linux, you need a Windows virtual machine.",
    finalInstallLabel: "Windows installation",
    finalInstallMeta: "Standalone application and requirements",
    finalDownload: "View the installation steps",
    finalTutorialLabel: "Start here",
    finalTutorialMeta: "Built-in tutorial, guides and public datasets",
    finalTutorial: "View tutorials",
    platforms: [
      ["Standalone version", "Windows", "A folder to extract, with R and the packages inside"],
      ["Through Windows", "macOS", "Available through a virtual machine running Windows"],
      ["Through Windows", "Linux", "Available through a virtual machine running Windows"]
    ]
  };

  const resultOutputs: [ImageName, string][] = language === "fr" ? [
    ["barplot", "Composition taxonomique"],
    ["alpha_diversite", "Alpha-diversité"],
    ["diagramme_venn", "Venn et UpSet"],
    ["heat_tree", "Heat Tree"],
    ["arbre_phylogenetique", "Arbres phylogénétiques"],
    ["qualite_assignation_taxonomique", "Qualité taxonomique"],
    ["analyses_differentielles", "Analyses différentielles"],
    ["ordinations", "Ordinations"],
    ["comparaison_matrices", "Comparaison de matrices"],
    ["reseaux_associations", "Réseaux d’associations"],
    ["permanova_dispersion", "PERMANOVA et dispersion"],
    ["clustering", "Clustering"]
  ] : [
    ["barplot", "Taxonomic composition"],
    ["alpha_diversite", "Alpha diversity"],
    ["diagramme_venn", "Venn and UpSet"],
    ["heat_tree", "Heat Tree"],
    ["arbre_phylogenetique", "Phylogenetic trees"],
    ["qualite_assignation_taxonomique", "Taxonomic quality"],
    ["analyses_differentielles", "Differential analyses"],
    ["ordinations", "Ordinations"],
    ["comparaison_matrices", "Matrix comparison"],
    ["reseaux_associations", "Association networks"],
    ["permanova_dispersion", "PERMANOVA and dispersion"],
    ["clustering", "Clustering"]
  ];

  const trackQuestionGlow = (event: React.PointerEvent<HTMLElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--question-x", `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty("--question-y", `${event.clientY - bounds.top}px`);
  };

  return <main className="home-page">
    <section className="hero home-hero page-width">
      <div className="hero-copy reveal reveal-rise">
        <Eyebrow>{c.badge}</Eyebrow>
        <h1>{c.title}</h1>
        <p className="lead">{c.intro}</p>
        <div className="hero-actions">
          <SiteLink className="button primary" to="/functioning">{c.workflowAction}<span>→</span></SiteLink>
          <ReleaseButton className="button secondary" />
        </div>
        <ReleaseNotice className="release-notice" />
      </div>
      <div className="hero-media reveal reveal-scale delay-1">
        <HomeApplicationVisual language={language} />
      </div>
    </section>

    <section className="home-value-section" id="home-value"><div className="page-width">
      <div className="section-heading home-value-heading reveal reveal-left"><div><Eyebrow>{c.strengthsK}</Eyebrow><h2>{c.strengthsT}</h2></div></div>
      <div className="home-value-cards">{c.strengths.map(([number, title, text, proof], index) => <article className="home-value-card reveal reveal-pop" style={{ "--delay": `${index * 70}ms` } as React.CSSProperties} key={title}><div className="home-value-card-head"><span>{number}</span><i><Icon name={strengthIcons[index]} /></i></div><h3>{title}</h3><p>{text}</p><small>{proof}</small></article>)}</div>
      <div className="home-value-proof reveal reveal-scale"><div className="home-proof-visuals"><figure className="home-proof-visual home-proof-library"><Img name="screen-multiview-current" sizes="(max-width: 1080px) 94vw, 640px" alt={language === "fr" ? "Bibliothèque de figures sauvegardées dans MultiView" : "Saved figure library in MultiView"} /><figcaption>{c.proofLibrary}</figcaption><Zoom name="screen-multiview-current" label={c.proofLibrary} /></figure><figure className="home-proof-visual home-proof-composition"><Img name="screen-multiview-composition" sizes="(max-width: 1080px) 88vw, 560px" alt={language === "fr" ? "Composition MultiView réunissant plusieurs résultats" : "MultiView composition combining several results"} /><figcaption>{c.proofComposition}</figcaption><Zoom name="screen-multiview-composition" label={c.proofComposition} /></figure></div><div className="home-value-proof-copy"><Eyebrow>{c.proofK}</Eyebrow><h3>{c.proofT}</h3><p>{c.proofP}</p><div className="home-proof-actions"><SiteLink className="button secondary" to="/functioning" hash="function-v4-chapter-multiview">{c.proofAction}<span>↗</span></SiteLink></div></div></div>
    </div></section>

    <section className="section home-journeys page-width" id="home-data">
      <div className="section-heading home-journey-heading reveal reveal-left"><div><Eyebrow>{c.journeysK}</Eyebrow><h2>{c.journeysT}</h2></div><aside className="home-journey-context"><span aria-hidden="true">02</span><p>{c.journeysP}</p></aside></div>
      <div className="data-pathway reveal reveal-scale" data-active-path={activePath ?? undefined} onPointerLeave={() => setActivePath(null)} aria-label={language === "fr" ? "Deux parcours de données convergent vers BarCodeR" : "Two data paths converge into BarCodeR"}>
        <div className="pathway-route-labels">
          <span className="pathway-route-one" onPointerEnter={() => setActivePath(1)}><b>{language === "fr" ? "Voie 1" : "Path 1"}</b>{language === "fr" ? "Je pars de fichiers FASTQ" : "I start from FASTQ files"}</span>
          <span className="pathway-route-two" onPointerEnter={() => setActivePath(2)}><b>{language === "fr" ? "Voie 2" : "Path 2"}</b>{language === "fr" ? "J’importe des données déjà traitées" : "I import data already processed"}</span>
        </div>
        <div className="pathway-stage pathway-inputs">
          <SiteLink className="pathway-node pathway-fastq pathway-route-one" onPointerEnter={() => setActivePath(1)} to="/functioning" hash="function-v4-chapter-fastq"><small>{c.componentsTag}</small><h3>FASTQ</h3><p>{language === "fr" ? "Séquences brutes issues du séquenceur" : "Raw sequences from the sequencer"}</p></SiteLink>
          <SiteLink className="pathway-node pathway-existing pathway-route-two" onPointerEnter={() => setActivePath(2)} to="/functioning" hash="function-v4-chapter-phyloseq"><small>{c.phyloseqTag}</small><h3>{language === "fr" ? "Objet phyloseq ou tables" : "Phyloseq object or tables"}</h3><p>{language === "fr" ? "Fichier .rds ou .RData, ou tables CSV et TSV" : ".rds or .RData file, or CSV and TSV tables"}</p></SiteLink>
        </div>
        <div className="pathway-lane-links" aria-hidden="true"><i className="pathway-route-one" /><i className="pathway-route-two" /></div>
        <div className="pathway-stage pathway-actions">
          <SiteLink className="pathway-node pathway-openmetabar pathway-route-one" onPointerEnter={() => setActivePath(1)} to="/functioning" hash="function-v4-chapter-fastq"><small>{language === "fr" ? "Traitement des séquences" : "Sequence processing"}</small><div className="pathway-openmetabar-brand"><Img name="openmetabar-logo" sizes="80px" alt="" /><h3>OpenMetaBar</h3></div><p>{language === "fr" ? "Prépare les séquences et produit les tables nécessaires" : "Prepares sequences and produces the required tables"}</p><b>{c.componentsAction}<span>↗</span></b></SiteLink>
          <SiteLink className="pathway-node pathway-import pathway-route-two" onPointerEnter={() => setActivePath(2)} to="/functioning" hash="function-v4-chapter-phyloseq"><small>{language === "fr" ? "Données déjà préparées" : "Data already prepared"}</small><h3>{language === "fr" ? "Import direct" : "Direct import"}</h3><p>{language === "fr" ? "Ajoute vos données au projet sans retraiter les séquences" : "Adds your data to the project without reprocessing sequences"}</p><b>{c.phyloseqAction}<span>↗</span></b></SiteLink>
        </div>
        <div className="pathway-merge" aria-hidden="true">
          <svg viewBox="0 0 1000 120" preserveAspectRatio="none">
            <path className="pathway-merge-track openmeta" d="M250 0 C250 56 500 45 500 120" />
            <path className="pathway-merge-track direct" d="M750 0 C750 56 500 45 500 120" />
            <circle className="pathway-merge-particle openmeta" r="7"><animateMotion dur="2.35s" repeatCount="indefinite" path="M250 0 C250 56 500 45 500 120" /></circle>
            <circle className="pathway-merge-particle openmeta secondary" r="5"><animateMotion begin="-1.18s" dur="2.35s" repeatCount="indefinite" path="M250 0 C250 56 500 45 500 120" /></circle>
            <circle className="pathway-merge-particle direct" r="7"><animateMotion dur="2.35s" repeatCount="indefinite" path="M750 0 C750 56 500 45 500 120" /></circle>
            <circle className="pathway-merge-particle direct secondary" r="5"><animateMotion begin="-1.18s" dur="2.35s" repeatCount="indefinite" path="M750 0 C750 56 500 45 500 120" /></circle>
          </svg>
          <span className="pathway-merge-point" />
        </div>
        <div className="pathway-hub"><small>{language === "fr" ? "Point de convergence" : "Convergence point"}</small><strong>{language === "fr" ? "Objet phyloseq" : "Phyloseq object"}</strong><p>{language === "fr" ? "Abondances · taxonomie · métadonnées" : "Abundances · taxonomy · metadata"}</p></div>
        <div className="pathway-vertical-link" aria-hidden="true"><i /></div>
        <article className="pathway-barcoder"><div><img src={logoIcon} width="135" height="135" loading="lazy" alt="" /><span><small>{language === "fr" ? "Un environnement commun" : "One shared environment"}</small><strong>BarCodeR</strong></span></div><p>{language === "fr" ? "Une fois les données structurées, explorez-les et choisissez les analyses adaptées à votre question." : "Once the data are structured, explore them and select analyses suited to your question."}</p><div><span>{language === "fr" ? "Explorer" : "Explore"}</span><span>{language === "fr" ? "Analyser" : "Analyse"}</span><span>{language === "fr" ? "Visualiser" : "Visualise"}</span><span>{language === "fr" ? "Exporter" : "Export"}</span></div></article>
        <div className="pathway-vertical-link pathway-to-results" aria-hidden="true"><i /></div>
        <div className="pathway-results">
          <div className="pathway-results-copy"><small>{language === "fr" ? "Exemples de sorties" : "Example outputs"}</small><strong>{language === "fr" ? "Des figures produites avec des jeux de données publics" : "Figures made with public datasets"}</strong><p>{language === "fr" ? "Explorez les résultats dans l’interface, sauvegardez les figures utiles et retrouvez leur code R." : "Explore results in the interface, save useful figures and retrieve their R code."}</p></div>
          <div className="pathway-results-grid pathway-results-unified">{resultOutputs.map(([image, label], index) => <figure style={{ "--result-delay": `${index * 55}ms` } as React.CSSProperties} key={label}><div><Img name={image} sizes="(max-width: 560px) 88vw, (max-width: 1080px) 44vw, 300px" alt={language === "fr" ? `Exemple de sortie : ${label}` : `Example output: ${label}`} /></div><figcaption>{label}</figcaption><Zoom name={image} label={label} /></figure>)}</div>
        </div>
      </div>
    </section>

    <section className="section section-tint home-questions" id="home-questions"><div className="page-width"><div className="section-heading home-question-heading reveal reveal-left"><div><Eyebrow>{c.questionsK}</Eyebrow><h2>{c.questionsT}</h2></div></div><div className={allQuestions ? "question-grid expanded" : "question-grid"} id="question-grid">{c.questions.map(([label, question, detail, analyses], index) => <article className="question-card reveal reveal-pop" onPointerMove={trackQuestionGlow} style={{ "--delay": `${(index % 3) * 65}ms`, "--question-hue": `${248 + (index % 6) * 8}` } as React.CSSProperties} key={question}><span>{String(index + 1).padStart(2, "0")} · {label}</span><i className="question-card-arrow" aria-hidden="true"><Icon name="arrow" /></i><h3><SiteLink to="/analyses" hash={questionTargets[index]}>{question}</SiteLink></h3><p>{detail}</p><div className="question-analysis"><small>{language === "fr" ? "Analyses proposées" : "Suggested analyses"}</small><div>{analyses.map((analysis, analysisIndex) => <b style={{ "--tag-delay": `${analysisIndex * 35}ms` } as React.CSSProperties} key={analysis}>{analysis}</b>)}</div></div></article>)}</div>{!allQuestions && <button type="button" className="button secondary question-more" aria-expanded="false" aria-controls="question-grid" onClick={() => setAllQuestions(true)}>{language === "fr" ? "Afficher toutes les questions" : "Show all questions"}</button>}<div className="section-action question-actions reveal"><SiteLink className="button primary" to="/analyses">{c.questionsAction}<span>→</span></SiteLink></div></div></section>

    <section className="home-project-section"><div className="page-width home-project-shell reveal reveal-scale"><div className="home-project-copy"><div><Eyebrow>{c.projectK}</Eyebrow><h2>{c.projectT}</h2></div><div><p>{c.projectP}</p><small>{c.projectNote}</small></div></div><div className="home-project-flow">{c.projectSteps.map(([number, title, text], index) => <Fragment key={title}><article><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div></article>{index < c.projectSteps.length - 1 && <i aria-hidden="true"><b /></i>}</Fragment>)}</div></div></section>

    <section className="home-start-band" id="home-start"><div className="page-width home-start-inner"><span className="home-start-number" aria-hidden="true">04</span><div className="home-start-copy reveal reveal-left"><Eyebrow>{c.finalK}</Eyebrow><h2>{c.finalT}</h2><p>{c.finalP}</p></div><div className="home-start-options"><SiteLink className="featured training" to="/tutorials"><span className="home-start-step">01</span><small>{c.finalTutorialLabel}</small><b>{c.finalTutorialMeta}</b><strong>{c.finalTutorial}<span>→</span></strong></SiteLink><SiteLink className="installation" to="/download"><span className="home-start-step">02</span><small>{c.finalInstallLabel}</small><b>{c.finalInstallMeta}</b><strong>{c.finalDownload}<span>→</span></strong></SiteLink></div><div className="home-platform-grid">{c.platforms.map(([status, platform, detail], index) => <article className="reveal reveal-pop" style={{ "--delay": `${index * 90}ms` } as React.CSSProperties} key={platform}><small><i aria-hidden="true" />{status}</small><h3>{platform}</h3><p>{detail}</p></article>)}</div></div></section>
  </main>;
}

function Footer({ language, route }: { language: Language; route: Route | null }) {
  const current = useContext(SiteLanguage);
  const { release } = useRelease();
  const c = language === "fr" ? {
    description: "Application R/Shiny pour préparer, explorer et analyser des données de métabarcoding.",
    discover: "Découvrir", learn: "Prendre en main", project: "Utiliser et citer",
    signals: ["Windows", "Sans R ni RStudio", "Projets exportables", "Documentation intégrée"]
  } : {
    description: "An R/Shiny application to prepare, explore and analyse metabarcoding data.",
    discover: "Discover", learn: "Get started", project: "Use and cite",
    signals: ["Windows", "No R or RStudio", "Exportable projects", "Built-in documentation"]
  };

  return <footer className="site-footer">
    <div className="footer-core page-width"><div className="footer-brand-block"><Brand language={language} /><p>{c.description}</p></div><nav className="footer-nav-group"><b>{c.discover}</b><SiteLink to="/">{language === "fr" ? "Accueil" : "Home"}</SiteLink><SiteLink to="/functioning">{language === "fr" ? "Fonctionnement" : "How it works"}</SiteLink><SiteLink to="/analyses">Analyses</SiteLink></nav><nav className="footer-nav-group"><b>{c.learn}</b><SiteLink to="/tutorials">{language === "fr" ? "Tutoriels" : "Tutorials"}</SiteLink><SiteLink to="/faq">FAQ</SiteLink><a href="/documentation/">Documentation</a></nav><nav className="footer-nav-group"><b>{c.project}</b><SiteLink to="/download">Installation</SiteLink><SiteLink to="/citation">Citation</SiteLink></nav></div>
    <div className="footer-signals page-width">{c.signals.map((signal, index) => <span key={signal}><i><Icon name={(["screen", "code", "folder", "book"] as const)[index]} /></i>{signal}</span>)}</div>
    {/* Search engines follow these links, not the language menu of the header. */}
    <nav className="footer-languages page-width" aria-label={language === "fr" ? "Langue" : "Language"}>{languageOptions.map(({ code, label }) => <a href={sitePath(route ?? "/", code)} hrefLang={code} lang={code} aria-current={code === current ? "true" : undefined} onClick={() => saveLanguage(code)} key={code}>{label}</a>)}</nav>
    <div className="footer-bottom page-width"><span>BarCodeR{release.released && ` · v${release.version}`}</span><a href="https://github.com/MLPosuphy/site-BarCodeR-R-shiny-application/blob/main/LICENSE-CONTENT.md" target="_blank" rel="noreferrer">{language === "fr" ? "Contenus du site : CC BY 4.0" : "Website content: CC BY 4.0"}</a><a href="https://github.com/MLPosuphy/site-BarCodeR-R-shiny-application/issues" target="_blank" rel="noreferrer">{language === "fr" ? "Signaler une erreur sur le site" : "Report an error on this website"}</a><span>Institut Sophia Agrobiotech · PHYBAC</span></div>
  </footer>;
}

const notFound = {
  en: ["Page not found", "Return to BarCodeR"],
  fr: ["Page introuvable", "Revenir à BarCodeR"],
  es: ["Página no encontrada", "Volver a BarCodeR"],
  zh: ["找不到页面", "返回 BarCodeR"],
  hi: ["पेज नहीं मिला", "BarCodeR पर लौटें"],
} satisfies Record<Language, string[]>;

export default function App({ route, language, setLanguage }: {
  route: Route | null;
  language: Language;
  setLanguage: (language: Language) => void;
}) {
  const contentLanguage = getBaseLanguage(language);

  useLayoutEffect(() => {
    const observer = observeTranslations(document.body, language);
    return () => observer?.disconnect();
  }, [language]);

  useLayoutEffect(() => {
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const shell = document.querySelector(".site-shell")!;
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.08, rootMargin: "0px 0px -30px" });
    shell.classList.add("animations-ready");
    shell.querySelectorAll(".reveal").forEach(node => observer.observe(node));
    return () => {
      shell.classList.remove("animations-ready");
      observer.disconnect();
    };
  }, []);

  let page: React.ReactNode;
  if (route === "/functioning") page = <FunctioningPageV2 language={contentLanguage} />;
  else if (route === "/analyses") page = <AnalysesPageV2 language={contentLanguage} />;
  else if (route === "/tutorials") page = <TutorialsPageV2 language={contentLanguage} />;
  else if (route === "/citation") page = <CitationPage language={contentLanguage} />;
  else if (route === "/download") page = <InstallerPageV2 language={contentLanguage} />;
  else if (route === "/faq") page = <FaqPage language={contentLanguage} />;
  else if (route === "/") page = <Landing language={contentLanguage} />;
  else page = <main className="section page-width" data-i18n-skip><h1>{notFound[language][0]}</h1><SiteLink to="/">{notFound[language][1]}</SiteLink></main>;

  return <SiteLanguage.Provider value={language}><ReleaseProvider><div className="site-shell"><a className="skip-link" href="#content">{contentLanguage === "fr" ? "Aller au contenu" : "Skip to content"}</a><Header language={language} setLanguage={setLanguage} route={route ?? ""} /><SiteScrollProgress route={route ?? ""} /><div id="content" tabIndex={-1}>{page}</div><Footer language={contentLanguage} route={route} /></div></ReleaseProvider></SiteLanguage.Provider>;
}
