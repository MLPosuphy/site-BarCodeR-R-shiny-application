import { useContext, useEffect, useState } from "react";
import type { Language } from "./content";
import { Icon } from "./Icon";
import { Img, type ImageName } from "./Img";
import { SiteLanguage } from "./SiteLink";
import { Zoom } from "./Zoom";

type GoalId = "composition" | "alpha" | "structure" | "differential" | "relations";
type AnalysisGoal = { id: GoalId; number: string; nav: string; title: string; question: string; description: string; observe: string[]; methods: string[]; images: { name: ImageName; label: string }[]; module: string; guide: "exploration" | "analyse" };

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow"><span />{children}</p>;
}

export default function AnalysesPageV2({ language }: { language: Language }) {
  const [activeGoal, setActiveGoal] = useState<GoalId>("composition");
  const c = language === "fr" ? {
    heroK: "Analyses dans BarCodeR",
    heroT: <><span>Les analyses de BarCodeR,</span><em>avec des exemples réels.</em></>,
    heroP: "Ces douze figures ont été produites dans BarCodeR avec des jeux de données publics. Cliquez sur l’une d’elles pour l’agrandir.",
    orientK: "Que cherchez-vous à comprendre ?", orientT: "Choisissez une question, voyez les analyses possibles",
    qualities: [["Vous réglez", "Variables, distances, modèles et corrections se choisissent à l’écran."], ["Vous lancez", "Un calcul ne part que lorsque vous le demandez."], ["Vous ajustez", "Couleurs, axes et légendes changent aussitôt, le plus souvent sans nouveau calcul."]],
    canObserve: "Ce que vous pouvez examiner", available: "Analyses disponibles", documentation: "En savoir plus sur ces analyses", figureLabel: "Figures produites dans BarCodeR avec des jeux de données publics",
    centralK: "Résultat et diagnostics", centralT: "Vérifiez un résultat avant de l’interpréter.", centralP: "Autour de la figure principale, chaque module affiche des statistiques et des diagnostics. Voici ceux d’un barplot pour le phylum Acidobacteria : son abondance dans tous les milieux, puis les cinq milieux où il est le plus présent.",
    centralItems: [["Résultat principal", "La figure ou le tableau qui répond à votre question."], ["Analyses secondaires", "Les contrôles propres à la méthode, par exemple la dispersion des groupes après une PERMANOVA."], ["Votre interprétation", "BarCodeR affiche les prérequis et les diagnostics. Il ne dit pas quelle analyse convient à votre plan d’expérience."]],
    centralMain: "Résultat principal", centralDiagnostic: "Analyse secondaire", centralQuality: "Analyses complémentaires",
    compareK: "Un ou plusieurs datasets", compareT: "Analysez vos datasets séparément ou ensemble.", compareP: "Un même projet peut contenir les datasets A et B. Vous les étudiez l’un après l’autre, puis vous les réunissez quand la méthode le permet.",
    compareFlow: [["Dataset A", "Travail indépendant", "Décrire, explorer ou tester les structures propres au premier objet phyloseq."], ["Dataset B", "Travail indépendant", "Appliquer les analyses adaptées au second objet phyloseq, sans le mélanger au premier."], ["Datasets A + B", "Travail simultané", "Mettre les deux datasets en relation dans une analyse inter-datasets compatible."]],
    compareCards: [["Quelles analyses ?", "Les diagrammes de Venn, l’alpha-diversité et la comparaison de matrices acceptent plusieurs datasets."], ["Mêmes échantillons", "Mantel, Procrustes et la co-inertie demandent des échantillons qui portent les mêmes noms dans chaque dataset."], ["Mêmes réglages", "Avant de comparer, appliquez les mêmes filtres et le même rang taxonomique à chaque dataset."]],
    reproK: "Reproductibilité", reproT: "Retrouvez d’où vient chaque résultat.", reproP: "Une figure sauvegardée garde le lien avec son dataset et ses paramètres. Voici ce qui est enregistré à chaque étape, des séquences jusqu’au code R.",
    reproFlow: [
      ["Fichiers FASTQ", "Lorsque le parcours commence avec des séquences brutes, les FASTQ sélectionnés, le design expérimental et les fichiers de référence constituent les entrées identifiées du run OpenMetaBar."],
      ["Run OpenMetaBar", "Au lancement, OpenMetaBar crée un Run ID et enregistre le contexte du traitement : paramètres, pipeline et versions, ressources demandées, chemins de travail, Job ID, chronologie, état du calcul et fichiers produits."],
      ["Import et provenance", "Lorsqu’un phyloseq produit par le run est importé, BarCodeR contrôle sa compatibilité, lui attribue un nom unique et associe à l’objet les informations de provenance du run disponibles. Le dataset et cette provenance rejoignent alors le projet actif."],
      ["Dataset identifié", "L’objet phyloseq obtenu avec OpenMetaBar ou importé directement est enregistré sous un nom explicite. Les états créés par l’édition ou la filtration peuvent être conservés séparément afin d’identifier celui qui entre dans l’analyse."],
      ["Paramètres de l’analyse", "Selon le module, le snapshot enregistre le dataset et sa version, les transformations, filtres, rangs taxonomiques, variables, distances, modèles, permutations, graines et réglages graphiques utilisés."],
      ["Résultats et diagnostics", "Une fois le calcul vérifié puis sauvegardé, l’historique peut réunir résultats, diagnostics, tableaux, journaux, objets de reproduction et versions de packages selon les sorties prévues par le module."],
      ["Figure sauvegardée", "La figure enregistrée est rattachée à l’historique du projet. Lorsqu’elle est compatible, son PNG et ses métadonnées permettent aussi de la retrouver dans MultiView sans perdre son dataset ni ses paramètres d’origine."],
      ["Historique et code R", "Les analyses sauvegardées restent consultables dans leur module. Lorsque le module le permet, le code R associé peut être généré avec les ressources nécessaires pour relire, répéter, adapter ou transmettre le calcul."]
    ],
    reproNote: "Le projet conserve le phyloseq importé et les informations de provenance qui lui sont associées. Les FASTQ, les logs complets, le dossier work et les autres fichiers du cluster ne sont pas copiés automatiquement dans le projet local : ils restent archivés séparément dans l’environnement OpenMetaBar.",
    reproCards: [["Retrouver", "Le dataset, sa version et les réglages d’une figure sauvegardée."], ["Répéter", "La même analyse, avec les mêmes paramètres."], ["Comparer", "Plusieurs essais, par exemple avec et sans un filtre."], ["Transmettre", "Le projet entier, dans un fichier .zip."]]
  } : {
    heroK: "Analyses in BarCodeR",
    heroT: <><span>The analyses in BarCodeR,</span><em>with real examples.</em></>,
    heroP: "These twelve figures were made in BarCodeR with public datasets. Click one of them to enlarge it.",
    orientK: "What are you trying to understand?", orientT: "Pick a question, see the possible analyses",
    qualities: [["You set", "Variables, distances, models and corrections are chosen on screen."], ["You run", "A calculation only starts when you ask for it."], ["You adjust", "Colours, axes and legends change straight away, in most cases without a new calculation."]],
    canObserve: "What you can examine", available: "Available analyses", documentation: "Learn more about these analyses", figureLabel: "Figures produced in BarCodeR with public datasets",
    centralK: "Result and diagnostics", centralT: "Check a result before interpreting it.", centralP: "Around the main figure, each module shows statistics and diagnostics. Here are those of a bar plot for the phylum Acidobacteria: its abundance across all environments, then the five environments where it is most present.",
    centralItems: [["Primary result", "The figure or table that answers your question."], ["Secondary analyses", "The checks specific to the method, for example group dispersion after a PERMANOVA."], ["Your interpretation", "BarCodeR shows requirements and diagnostics. It does not tell you which analysis suits your experimental design."]],
    centralMain: "Primary result", centralDiagnostic: "Secondary analysis", centralQuality: "Complementary analyses",
    compareK: "One or several datasets", compareT: "Analyse your datasets separately or together.", compareP: "One project can hold datasets A and B. You study them one after the other, then bring them together when the method allows it.",
    compareFlow: [["Dataset A", "Independent work", "Describe, explore or test structures specific to the first phyloseq object."], ["Dataset B", "Independent work", "Apply suitable analyses to the second phyloseq object without mixing it with the first."], ["Datasets A + B", "Simultaneous work", "Relate both datasets through a compatible between-dataset analysis."]],
    compareCards: [["Which analyses?", "Venn diagrams, alpha diversity and matrix comparison accept several datasets."], ["Same samples", "Mantel, Procrustes and co-inertia need samples that have the same names in each dataset."], ["Same settings", "Before comparing, apply the same filters and the same taxonomic rank to each dataset."]],
    reproK: "Reproducibility", reproT: "Find out where each result comes from.", reproP: "A saved figure stays linked to its dataset and its settings. Here is what is recorded at each step, from the sequences to the R code.",
    reproFlow: [
      ["FASTQ files", "When the journey starts from raw sequences, selected FASTQ files, the experimental design and reference files form the identified inputs of the OpenMetaBar run."],
      ["OpenMetaBar run", "At launch, OpenMetaBar creates a Run ID and records the processing context: settings, pipeline and versions, requested resources, working paths, Job ID, timeline, calculation status and generated files."],
      ["Import and provenance", "When a phyloseq object generated by the run is imported, BarCodeR checks compatibility, assigns a unique name and associates available run provenance with the object. The dataset and provenance then join the active project."],
      ["Identified dataset", "The phyloseq object obtained through OpenMetaBar or imported directly is saved under an explicit name. States created through editing or filtering can be retained separately to identify the one used in an analysis."],
      ["Analysis settings", "Depending on the module, a snapshot records the dataset and version, transformations, filters, taxonomic ranks, variables, distances, models, permutations, seeds and graphical settings used."],
      ["Results and diagnostics", "Once a calculation has been checked and saved, its history may gather results, diagnostics, tables, logs, reproduction objects and package versions according to the module outputs."],
      ["Saved figure", "A recorded figure is linked to the project history. When compatible, its PNG and metadata also make it available in MultiView without losing the original dataset or settings."],
      ["History and R code", "Saved analyses remain accessible in their module. Where supported, associated R code can be generated with the resources required to review, repeat, adapt or transfer the calculation."]
    ],
    reproNote: "The project retains the imported phyloseq object and its associated provenance. FASTQ files, complete logs, the work directory and other cluster files are not automatically copied into the local project; they remain archived separately in the OpenMetaBar environment.",
    reproCards: [["Retrieve", "The dataset, its version and the settings of a saved figure."], ["Repeat", "The same analysis, with the same settings."], ["Compare", "Several attempts, for example with and without a filter."], ["Transfer", "The whole project, in one .zip file."]]
  };

  const goals: AnalysisGoal[] = language === "fr" ? [
    { id: "composition", number: "01", nav: "Composition", title: "Décrire la composition de vos communautés", question: "Quels taxons composent vos communautés et comment sont-ils répartis dans vos échantillons ?", description: "Explorez la composition de vos datasets à différents rangs taxonomiques, puis comparez les taxons dominants, partagés ou spécifiques entre plusieurs objets.", observe: ["Taxons dominants dans vos échantillons, groupes ou datasets", "Taxons partagés et spécifiques au sein ou entre vos datasets", "Résolution et complétude de vos assignations taxonomiques", "Visualisation de votre composition taxonomique dans un arbre ou un Heat Tree"], methods: ["Barplots", "Venn", "UpSet", "Heat Tree", "Arbres phylogénétiques", "Qualité taxonomique"], images: [{ name: "barplot", label: "Barplots" }, { name: "heat_tree", label: "Heat Tree" }, { name: "diagramme_venn", label: "Venn / UpSet" }], module: "Exploration", guide: "exploration" },
    { id: "alpha", number: "02", nav: "Diversité", title: "Étudier la diversité au sein de vos échantillons", question: "La richesse ou la diversité de vos échantillons varie-t-elle entre vos groupes ou vos datasets ?", description: "Choisissez un ou plusieurs indices, puis un test global et des comparaisons post-hoc. L’indice Faith PD demande un arbre phylogénétique.", observe: ["Richesse observée et estimée dans vos échantillons", "Diversité tenant compte des abondances", "Diversité phylogénétique si votre dataset contient un arbre", "Comparaisons au sein et entre vos datasets"], methods: ["Indices d’alpha-diversité", "Statistiques descriptives associées", "Tests globaux", "Comparaisons post-hoc", "Diversité phylogénétique (Faith PD)"], images: [{ name: "alpha_diversite", label: "Alpha-diversité" }, { name: "qualite_assignation_taxonomique", label: "Diagnostics" }], module: "Exploration", guide: "exploration" },
    { id: "structure", number: "03", nav: "Structure", title: "Comparer la structure de vos communautés", question: "Vos communautés s’organisent-elles selon une condition ou une variable environnementale ?", description: "Une ordination montre comment les échantillons s’organisent. La PERMANOVA teste l’effet des variables, et PERMDISP vérifie que les groupes ont une dispersion comparable.", observe: ["Organisation globale de vos échantillons dans chaque dataset", "Concordance des structures entre vos datasets", "Variables associées aux principaux gradients de vos données", "Différences de centroïdes et de dispersion entre vos groupes"], methods: ["PCA", "PCoA", "NMDS", "CCA", "RDA", "dbRDA", "PERMANOVA", "PERMDISP"], images: [{ name: "ordinations", label: "Ordinations" }, { name: "permanova_dispersion", label: "PERMANOVA / dispersion" }], module: "Analyse", guide: "analyse" },
    { id: "differential", number: "04", nav: "Taxons associés", title: "Identifier les taxons associés à vos conditions", question: "Quels taxons de vos datasets présentent une association avec le facteur étudié ?", description: "Cinq moteurs d’abondance différentielle sont disponibles. Ils n’ont pas les mêmes hypothèses et ne donnent pas toujours les mêmes taxons : lancez-en plusieurs et comparez leurs résultats.", observe: ["Taxons significativement associés dans chacun de vos datasets", "Direction des associations estimées", "Résultats propres aux méthodes que vous avez retenues", "Concordances entre vos méthodes ou vos datasets"], methods: ["ANCOM-BC2", "LinDA", "ALDEx2", "corncob", "MaAsLin 3"], images: [{ name: "analyses_differentielles", label: "Analyses différentielles" }, { name: "heat_tree", label: "Résultats taxonomiques" }], module: "Analyse", guide: "analyse" },
    { id: "relations", number: "05", nav: "Relations", title: "Explorer les relations et concordances de vos datasets", question: "Vos datasets ou vos groupes de taxons révèlent-ils une organisation commune ?", description: "Comparez des matrices appariées, cherchez des regroupements ou construisez un réseau. Une arête indique une association statistique, pas la preuve d’une interaction biologique.", observe: ["Concordance entre vos marqueurs ou vos datasets", "Échantillons responsables des accords ou désaccords", "Regroupements de vos échantillons ou taxons", "Associations statistiques et stabilité des arêtes"], methods: ["Mantel", "Procrustes", "PROTEST", "Co-inertie", "MCOA", "Clustering", "SPIEC-EASI", "SparCC", "Proportionnalité"], images: [{ name: "comparaison_matrices", label: "Comparaison de matrices" }, { name: "reseaux_associations", label: "Réseaux d’associations" }, { name: "clustering", label: "Clustering" }], module: "Analyse", guide: "analyse" }
  ] : [
    { id: "composition", number: "01", nav: "Composition", title: "Describe community composition", question: "Which taxa compose the communities and how are they distributed?", description: "Explore within-dataset composition across taxonomic ranks, then compare dominant, shared or specific taxa across datasets.", observe: ["Dominant taxa by sample, group or dataset", "Shared and specific taxa within or across datasets", "Taxonomic resolution and completeness", "Taxonomic composition displayed in a tree or Heat Tree"], methods: ["Bar plots", "Venn", "UpSet", "Heat Tree", "Phylogenetic trees", "Taxonomic quality"], images: [{ name: "barplot", label: "Bar plots" }, { name: "heat_tree", label: "Heat Tree" }, { name: "diagramme_venn", label: "Venn / UpSet" }], module: "Exploration", guide: "exploration" },
    { id: "alpha", number: "02", nav: "Diversity", title: "Study diversity within samples", question: "Does within-sample richness or diversity vary among groups or datasets?", description: "Choose one or more indices, then a global test and post-hoc comparisons. The Faith PD index needs a phylogenetic tree.", observe: ["Observed and estimated richness", "Abundance-aware diversity", "Phylogenetic diversity when a tree is available", "Within- and between-dataset comparisons"], methods: ["Alpha-diversity indices", "Associated descriptive statistics", "Global tests", "Post-hoc comparisons", "Phylogenetic diversity (Faith PD)"], images: [{ name: "alpha_diversite", label: "Alpha diversity" }, { name: "qualite_assignation_taxonomique", label: "Diagnostics" }], module: "Exploration", guide: "exploration" },
    { id: "structure", number: "03", nav: "Structure", title: "Compare community structure", question: "Are communities organised according to a condition or environmental variable?", description: "An ordination shows how samples are organised. PERMANOVA tests the effect of the variables, and PERMDISP checks that the groups have a comparable dispersion.", observe: ["Overall sample organisation in each dataset", "Structural agreement across datasets", "Variables associated with main gradients", "Centroid and dispersion differences"], methods: ["PCA", "PCoA", "NMDS", "CCA", "RDA", "dbRDA", "PERMANOVA", "PERMDISP"], images: [{ name: "ordinations", label: "Ordinations" }, { name: "permanova_dispersion", label: "PERMANOVA / dispersion" }], module: "Analysis", guide: "analyse" },
    { id: "differential", number: "04", nav: "Associated taxa", title: "Identify taxa associated with a condition", question: "Which taxa are associated with the studied factor?", description: "Five differential abundance engines are available. They rest on different assumptions and do not always return the same taxa: run several and compare their results.", observe: ["Significantly associated taxa in each dataset", "Direction of association", "Method-specific results", "Agreement among methods or datasets"], methods: ["ANCOM-BC2", "LinDA", "ALDEx2", "corncob", "MaAsLin 3"], images: [{ name: "analyses_differentielles", label: "Differential analyses" }, { name: "heat_tree", label: "Taxonomic results" }], module: "Analysis", guide: "analyse" },
    { id: "relations", number: "05", nav: "Relationships", title: "Explore relationships, groups and agreement", question: "Do several datasets or taxon groups reveal a shared organisation?", description: "Compare matched matrices, look for groups or build a network. An edge is a statistical association, not proof of a biological interaction.", observe: ["Agreement across markers or datasets", "Samples responsible for agreement or disagreement", "Sample or taxon groupings", "Statistical associations and edge stability"], methods: ["Mantel", "Procrustes", "PROTEST", "Co-inertia", "MCOA", "Clustering", "SPIEC-EASI", "SparCC", "Proportionality"], images: [{ name: "comparaison_matrices", label: "Matrix comparison" }, { name: "reseaux_associations", label: "Association networks" }, { name: "clustering", label: "Clustering" }], module: "Analysis", guide: "analyse" }
  ];

  // A link such as /analyses#analysis-tab-alpha opens the matching question.
  useEffect(() => {
    const goal = goals.find(({ id }) => window.location.hash === `#analysis-tab-${id}`);
    if (goal) setActiveGoal(goal.id);
  }, []);

  const moveTab = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const index = goals.findIndex(goal => goal.id === activeGoal);
    const next = goals[(index + step + goals.length) % goals.length];
    setActiveGoal(next.id);
    document.getElementById(`analysis-tab-${next.id}`)?.focus();
  };

  const selected = goals.find(goal => goal.id === activeGoal) || goals[0];
  const guidePath = `/documentation/${useContext(SiteLanguage)}/${selected.guide}/guides-methodologiques`;
  const mosaic: [ImageName, string][] = language === "fr" ? [
    ["barplot", "Composition taxonomique"],
    ["alpha_diversite", "Alpha-diversité"],
    ["diagramme_venn", "Venn / UpSet"],
    ["heat_tree", "Heat Tree"],
    ["arbre_phylogenetique", "Arbre phylogénétique"],
    ["qualite_assignation_taxonomique", "Qualité taxonomique"],
    ["analyses_differentielles", "Analyses différentielles"],
    ["ordinations", "Ordinations"],
    ["comparaison_matrices", "Comparaison de matrices"],
    ["reseaux_associations", "Réseaux d’associations"],
    ["permanova_dispersion", "PERMANOVA / dispersion"],
    ["clustering", "Clustering"]
  ] : [
    ["barplot", "Taxonomic composition"],
    ["alpha_diversite", "Alpha diversity"],
    ["diagramme_venn", "Venn / UpSet"],
    ["heat_tree", "Heat Tree"],
    ["arbre_phylogenetique", "Phylogenetic tree"],
    ["qualite_assignation_taxonomique", "Taxonomic quality"],
    ["analyses_differentielles", "Differential analyses"],
    ["ordinations", "Ordinations"],
    ["comparaison_matrices", "Matrix comparison"],
    ["reseaux_associations", "Association networks"],
    ["permanova_dispersion", "PERMANOVA / dispersion"],
    ["clustering", "Clustering"]
  ];

  return <main className="analysis-v2-page">
    <section className="analysis-v2-hero"><div className="page-width">
      <header className="analysis-v2-hero-copy reveal"><Eyebrow>{c.heroK}</Eyebrow><h1>{c.heroT}</h1><p className="lead">{c.heroP}</p></header>
      <div className="analysis-v2-mosaic reveal delay-1">{mosaic.map(([name, label], index) => <figure className={`mosaic-${index + 1}`} key={name}><Img name={name} sizes="(max-width: 760px) 46vw, 300px" priority={index < 4} alt={label} /><figcaption>{label}</figcaption><Zoom name={name} label={label} /></figure>)}</div>
    </div></section>

    <section className="analysis-v2-orient page-width" id="analysis-v2-orient">
      <div className="analysis-v2-orient-heading reveal"><Eyebrow>{c.orientK}</Eyebrow><h2>{c.orientT}</h2></div>
      <div className="analysis-v2-qualities reveal">{c.qualities.map(([title, text], index) => <article key={title}><span><Icon name={(["sliders", "play", "cursor"] as const)[index]} /></span><div><b>{title}</b><p>{text}</p></div></article>)}</div>
      <div className="analysis-v2-tabs reveal" role="tablist" aria-label={c.orientK} onKeyDown={moveTab}>{goals.map(goal => <button type="button" role="tab" id={`analysis-tab-${goal.id}`} aria-controls="analysis-v2-goal" tabIndex={activeGoal === goal.id ? 0 : -1} aria-selected={activeGoal === goal.id} className={activeGoal === goal.id ? "active" : ""} onClick={() => setActiveGoal(goal.id)} key={goal.id}><span>{goal.number}</span><b>{goal.nav}</b><i>→</i></button>)}</div>
      <article className="analysis-v2-goal" id="analysis-v2-goal" role="tabpanel" aria-labelledby={`analysis-tab-${selected.id}`} key={selected.id}>
        <div className="analysis-v2-goal-copy"><small>{selected.module}</small><h3>{selected.title}</h3><p className="analysis-v2-question">{selected.question}</p><p>{selected.description}</p><div className="analysis-v2-observe"><b>{c.canObserve}</b><ul>{selected.observe.map(item => <li key={item}>{item}</li>)}</ul></div><div className="analysis-v2-methods"><b>{c.available}</b><div>{selected.methods.map(method => <span key={method}>{method}</span>)}</div></div><nav><a href={guidePath} target="_blank" rel="noreferrer">{c.documentation}<span>↗</span></a></nav></div>
        <div className={`analysis-v2-goal-figures figures-${selected.images.length}`}><small>{c.figureLabel}</small>{selected.images.map((image, index) => <figure className={`figure-${index + 1}`} key={image.name}><Img name={image.name} sizes="(max-width: 1080px) 90vw, 620px" alt={image.label} /><figcaption>{image.label}</figcaption><Zoom name={image.name} label={image.label} /></figure>)}</div>
      </article>
    </section>

    <section className="analysis-v2-central"><div className="page-width"><div className="analysis-v2-feature-heading reveal"><Eyebrow>{c.centralK}</Eyebrow><h2>{c.centralT}</h2><p>{c.centralP}</p></div><div className="analysis-v2-reading-flow reveal"><span>Question</span><i><em /></i><strong>{c.centralMain}</strong><i><em /></i><span>Diagnostics</span><i><em /></i><span>{language === "fr" ? "Interprétation" : "Interpretation"}</span></div><div className="analysis-v2-central-grid"><figure className="analysis-v2-central-main reveal"><Img name="analyse_principale" sizes="(max-width: 760px) 90vw, 760px" alt={language === "fr" ? "Résultat principal : composition par phylum selon le type d’échantillon" : "Primary result: phylum composition by sample type"} /><figcaption><b>01</b>{c.centralMain}</figcaption><Zoom name="analyse_principale" label={c.centralMain} /></figure><figure className="analysis-v2-central-side reveal"><Img name="analyses_secondaires_1" sizes="(max-width: 760px) 90vw, 460px" alt={language === "fr" ? "Analyse complémentaire : abondance et présence des Acidobacteria" : "Complementary analysis: abundance and presence of Acidobacteria"} /><figcaption><b>02</b>{c.centralDiagnostic}</figcaption><Zoom name="analyses_secondaires_1" label={c.centralDiagnostic} /></figure><figure className="analysis-v2-central-side reveal"><Img name="analyses_secondaires_2" sizes="(max-width: 760px) 90vw, 460px" alt={language === "fr" ? "Analyse complémentaire : les cinq milieux les plus riches en Acidobacteria" : "Complementary analysis: the five environments richest in Acidobacteria"} /><figcaption><b>03</b>{c.centralQuality}</figcaption><Zoom name="analyses_secondaires_2" label={c.centralQuality} /></figure></div><div className="analysis-v2-feature-cards">{c.centralItems.map(([title, text], index) => <article className="reveal" key={title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>

    <section className="analysis-v2-comparison" id="analysis-v2-comparison"><div className="page-width"><div className="analysis-v2-feature-heading reveal"><Eyebrow>{c.compareK}</Eyebrow><h2>{c.compareT}</h2><p>{c.compareP}</p></div><div className="analysis-v2-comparison-flow reveal">{c.compareFlow.map(([title, mode, text], index) => <article className={index === 2 ? "result" : ""} key={title}><span>{String(index + 1).padStart(2, "0")}</span><div><small>{mode}</small><b>{title}</b><p>{text}</p></div>{index < c.compareFlow.length - 1 && <i><em /></i>}</article>)}</div><div className="analysis-v2-feature-cards">{c.compareCards.map(([title, text], index) => <article className="reveal" key={title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>

    <section className="analysis-v2-repro"><div className="page-width"><div className="analysis-v2-feature-heading reveal"><Eyebrow>{c.reproK}</Eyebrow><h2>{c.reproT}</h2><p>{c.reproP}</p></div><div className="analysis-v2-repro-flow reveal">{c.reproFlow.map(([title, text], index) => <article key={title}><span>{String(index + 1).padStart(2, "0")}</span><div><b>{title}</b><p>{text}</p></div>{index < c.reproFlow.length - 1 && <i><em /></i>}</article>)}</div><aside className="analysis-v2-repro-note reveal"><span>i</span><p>{c.reproNote}</p></aside><div className="analysis-v2-repro-cards">{c.reproCards.map(([title, text], index) => <article className="reveal" key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
  </main>;
}
