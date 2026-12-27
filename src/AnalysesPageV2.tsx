import { useContext, useState } from "react";
import type { Language } from "./content";
import { Img, type ImageName } from "./Img";
import { SiteLanguage } from "./SiteLink";

type GoalId = "composition" | "alpha" | "structure" | "differential" | "relations";
type AnalysisGoal = { id: GoalId; number: string; nav: string; title: string; question: string; description: string; observe: string[]; methods: string[]; images: { name: ImageName; label: string }[]; module: string; guide: "exploration" | "analyse" };

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow"><span />{children}</p>;
}

export default function AnalysesPageV2({ language }: { language: Language }) {
  const [activeGoal, setActiveGoal] = useState<GoalId>("composition");
  const c = language === "fr" ? {
    heroK: "Analyses dans BarCodeR",
    heroT: <><span>Exploration et analyse interactives</span><em>de données de métabarcoding.</em></>,
    heroP: "De la description des communautés aux comparaisons entre datasets, BarCodeR réunit des analyses paramétrables et des visualisations réactives dans un même environnement.",
    orientK: "Que cherchez-vous à comprendre ?", orientT: "Couvrez un large spectre de questions scientifiques",
    qualities: [["Simple", "Des choix lisibles pour configurer rapidement chaque analyse."], ["Interactif", "Des figures manipulables pour explorer les résultats en profondeur."], ["Réactif", "L’apparence des figures change aussitôt. Un nouveau calcul n’est lancé que sur demande."]],
    canObserve: "Ce que vous pouvez examiner (et bien plus encore)", available: "Analyses disponibles (non exhaustives)", documentation: "En savoir plus sur ces analyses", figureLabel: "Aperçus des analyses",
    centralK: "Une analyse principale soutenue par des analyses complémentaires", centralT: "Validez le résultat avant de l’interpréter.", centralP: "Chaque module met en avant le résultat qui répond directement à la question scientifique. Les analyses secondaires, indicateurs et figures diagnostiques servent ensuite à contrôler les hypothèses, la qualité et la robustesse de ce résultat avant de construire l’interprétation.",
    centralItems: [["Résultat principal", "La sortie centrale répond directement à la question scientifique posée."], ["Analyses secondaires", "Les diagnostics et contrôles nécessaires vérifient les conditions d’interprétation du résultat."], ["Interprétation consolidée", "Résultat, paramètres et analyses complémentaires forment un ensemble cohérent et explicable."]],
    centralMain: "Résultat principal", centralDiagnostic: "Analyse secondaire", centralQuality: "Analyses complémentaires",
    compareK: "Analyses intra- et inter-datasets", compareT: "Trois façons complémentaires de mobiliser les datasets.", compareP: "Un même projet peut servir à étudier séparément le dataset A, séparément le dataset B, puis à réunir A et B dans une analyse comparative lorsque la méthode le permet.",
    compareFlow: [["Dataset A", "Travail indépendant", "Décrire, explorer ou tester les structures propres au premier objet phyloseq."], ["Dataset B", "Travail indépendant", "Appliquer les analyses adaptées au second objet phyloseq, sans le mélanger au premier."], ["Datasets A + B", "Travail simultané", "Mettre les deux datasets en relation dans une analyse inter-datasets compatible."]],
    compareCards: [["Au sein d’un dataset", "Décrire, explorer et tester les structures propres à chaque objet phyloseq."], ["En parallèle", "Appliquer une même lecture à plusieurs datasets réunis dans un projet."], ["Entre datasets", "Comparer marqueurs, domaines, distances ou configurations avec les méthodes compatibles."]],
    reproK: "Reproductibilité", reproT: "Chaque résultat reste relié à tout ce qui l’a produit.", reproP: "BarCodeR organise la traçabilité à chaque niveau du parcours. Les informations disponibles sur le traitement des séquences, le dataset réellement utilisé, les paramètres de calcul, les diagnostics et les sorties sauvegardées restent reliés dans le projet afin de pouvoir retrouver précisément l’origine d’un résultat.",
    reproFlow: [
      ["Fichiers FASTQ", "Lorsque le parcours commence avec des séquences brutes, les FASTQ sélectionnés, le design expérimental et les fichiers de référence constituent les entrées identifiées du run OpenMetaBar."],
      ["Run OpenMetaBar", "Au lancement, OpenMetaBar crée un Run ID et enregistre le contexte du traitement : paramètres, pipeline et versions, ressources demandées, chemins de travail, Job ID, chronologie, état du calcul et fichiers produits."],
      ["Import et provenance", "Lorsqu’un phyloseq produit par le run est importé, BarCodeR contrôle sa compatibilité, lui attribue un nom unique et associe à l’objet les informations de provenance du run disponibles. Le dataset et cette provenance rejoignent alors le projet actif."],
      ["Dataset identifié", "L’objet phyloseq obtenu avec OpenMetaBar ou importé directement est enregistré sous un nom explicite. Les états créés par l’édition ou la filtration peuvent être conservés séparément afin d’identifier celui qui entre dans l’analyse."],
      ["Paramètres de l’analyse", "Selon le module, le snapshot enregistre le dataset et sa version, les transformations, filtres, rangs taxonomiques, variables, distances, modèles, permutations, graines et réglages graphiques utilisés."],
      ["Résultats et diagnostics", "Une fois le calcul vérifié puis sauvegardé, l’historique peut réunir résultats, diagnostics, tableaux, journaux, objets de reproduction et versions de packages selon les sorties prévues par le module."],
      ["Figure sauvegardée", "La figure enregistrée est rattachée à l’historique du projet. Lorsqu’elle est compatible, son PNG et ses métadonnées permettent aussi de la retrouver dans MultiView sans perdre son dataset ni ses paramètres d’origine."],
      ["Historique et code R", "Les analyses sauvegardées restent consultables dans leur module. Lorsque le module le permet, le code R associé peut être généré avec les ressources nécessaires pour relire, répéter, adapter ou transmettre le calcul."]
    ],
    reproNote: "Le projet conserve le phyloseq importé et les informations de provenance qui lui sont associées. Les FASTQ, les logs complets, le dossier work et les autres fichiers du cluster ne sont pas copiés automatiquement dans le projet local : ils restent archivés séparément dans l’environnement OpenMetaBar.",
    reproCards: [["Retrouver", "Identifier le dataset, sa version et les réglages utilisés pour produire chaque résultat sauvegardé."], ["Répéter", "Relancer l’analyse avec les mêmes paramètres ou repartir d’un état antérieur sans reconstruire le parcours de mémoire."], ["Comparer", "Conserver plusieurs essais pour confronter les choix de préparation, de calcul ou de représentation."], ["Transmettre", "Exporter le projet avec son contexte afin qu’un autre utilisateur puisse reprendre et comprendre le travail."]]
  } : {
    heroK: "Analyses in BarCodeR",
    heroT: <><span>Interactive exploration and analysis</span><em>of metabarcoding data.</em></>,
    heroP: "From community description to comparisons across datasets, BarCodeR brings configurable analyses and responsive visualisations together in one environment.",
    orientK: "What are you trying to understand?", orientT: "Address a broad spectrum of scientific questions",
    qualities: [["Simple", "Clear choices make every analysis quick to configure."], ["Interactive", "Manipulable figures support in-depth result exploration."], ["Responsive", "Figure styling changes straight away. A new calculation runs only when requested."]],
    canObserve: "What you can examine (and much more)", available: "Available analyses (non-exhaustive)", documentation: "Learn more about these analyses", figureLabel: "Analysis previews",
    centralK: "A primary analysis supported by complementary analyses", centralT: "Validate the result before interpreting it.", centralP: "Each module foregrounds the result that directly addresses the scientific question. Secondary analyses, indicators and diagnostic figures then check assumptions, quality and robustness before the interpretation is developed.",
    centralItems: [["Primary result", "The central output directly addresses the scientific question."], ["Secondary analyses", "Required diagnostics and checks verify the conditions under which the result can be interpreted."], ["Consolidated interpretation", "The result, settings and complementary analyses form one coherent and explainable whole."]],
    centralMain: "Primary result", centralDiagnostic: "Secondary analysis", centralQuality: "Complementary analyses",
    compareK: "Within- and between-dataset analyses", compareT: "Three complementary ways to use datasets.", compareP: "The same project can be used to study dataset A separately, dataset B separately, then combine A and B in a comparative analysis whenever the method supports it.",
    compareFlow: [["Dataset A", "Independent work", "Describe, explore or test structures specific to the first phyloseq object."], ["Dataset B", "Independent work", "Apply suitable analyses to the second phyloseq object without mixing it with the first."], ["Datasets A + B", "Simultaneous work", "Relate both datasets through a compatible between-dataset analysis."]],
    compareCards: [["Within one dataset", "Describe, explore and test structures specific to each phyloseq object."], ["In parallel", "Apply the same reading to several datasets gathered in one project."], ["Across datasets", "Compare markers, domains, distances or configurations with compatible methods."]],
    reproK: "Reproducibility", reproT: "Every result remains connected to everything that produced it.", reproP: "BarCodeR organises traceability throughout the journey. Available information about sequence processing, the dataset actually used, calculation settings, diagnostics and saved outputs remains connected within the project so the exact origin of a result can be recovered.",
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
    reproCards: [["Retrieve", "Identify the dataset, its version and the settings used to produce each saved result."], ["Repeat", "Rerun an analysis with the same parameters or resume from an earlier state without rebuilding the journey from memory."], ["Compare", "Keep several attempts to compare preparation, computation or representation choices."], ["Transfer", "Export the project with its context so another user can resume and understand the work."]]
  };

  const goals: AnalysisGoal[] = language === "fr" ? [
    { id: "composition", number: "01", nav: "Composition", title: "Décrire la composition de vos communautés", question: "Quels taxons composent vos communautés et comment sont-ils répartis dans vos échantillons ?", description: "Explorez la composition de vos datasets à différents rangs taxonomiques, puis comparez les taxons dominants, partagés ou spécifiques entre plusieurs objets.", observe: ["Taxons dominants dans vos échantillons, groupes ou datasets", "Taxons partagés et spécifiques au sein ou entre vos datasets", "Résolution et complétude de vos assignations taxonomiques", "Visualisation de votre composition taxonomique dans un arbre ou un Heat Tree"], methods: ["Barplots", "Venn", "UpSet", "Heat Tree", "Arbres phylogénétiques", "Qualité taxonomique"], images: [{ name: "barplot", label: "Barplots" }, { name: "heat_tree", label: "Heat Tree" }, { name: "diagramme_venn", label: "Venn / UpSet" }], module: "Exploration", guide: "exploration" },
    { id: "alpha", number: "02", nav: "Diversité", title: "Étudier la diversité au sein de vos échantillons", question: "La richesse ou la diversité de vos échantillons varie-t-elle entre vos groupes ou vos datasets ?", description: "Calculez plusieurs dimensions complémentaires de la diversité, visualisez-les simplement et comparez leurs distributions au sein d’un dataset ou entre plusieurs datasets.", observe: ["Richesse observée et estimée dans vos échantillons", "Diversité tenant compte des abondances", "Diversité phylogénétique si votre dataset contient un arbre", "Comparaisons au sein et entre vos datasets"], methods: ["Indices d’alpha-diversité", "Statistiques descriptives associées", "Tests globaux", "Comparaisons post-hoc", "Diversité phylogénétique (Faith PD)"], images: [{ name: "alpha_diversite", label: "Alpha-diversité" }, { name: "qualite_assignation_taxonomique", label: "Diagnostics" }], module: "Exploration", guide: "exploration" },
    { id: "structure", number: "03", nav: "Structure", title: "Comparer la structure de vos communautés", question: "Vos communautés s’organisent-elles selon une condition ou une variable environnementale ?", description: "Représentez interactivement les distances entre vos échantillons et datasets, évaluez l’ordination et testez les différences de position et de dispersion.", observe: ["Organisation globale de vos échantillons dans chaque dataset", "Concordance des structures entre vos datasets", "Variables associées aux principaux gradients de vos données", "Différences de centroïdes et de dispersion entre vos groupes"], methods: ["PCA", "PCoA", "NMDS", "CCA", "RDA", "dbRDA", "PERMANOVA", "PERMDISP"], images: [{ name: "ordinations", label: "Ordinations" }, { name: "permanova_dispersion", label: "PERMANOVA / dispersion" }], module: "Analyse", guide: "analyse" },
    { id: "differential", number: "04", nav: "Taxons associés", title: "Identifier les taxons associés à vos conditions", question: "Quels taxons de vos datasets présentent une association avec le facteur étudié ?", description: "Appliquez simplement un ou plusieurs moteurs à chacun de vos datasets, ajustez les paramètres de façon réactive puis confrontez la significativité et la direction des effets.", observe: ["Taxons significativement associés dans chacun de vos datasets", "Direction des associations estimées", "Résultats propres aux méthodes que vous avez retenues", "Concordances entre vos méthodes ou vos datasets"], methods: ["ANCOM-BC2", "LinDA", "ALDEx2", "corncob", "MaAsLin 3"], images: [{ name: "analyses_differentielles", label: "Analyses différentielles" }, { name: "heat_tree", label: "Résultats taxonomiques" }], module: "Analyse", guide: "analyse" },
    { id: "relations", number: "05", nav: "Relations", title: "Explorer les relations et concordances de vos datasets", question: "Vos datasets ou vos groupes de taxons révèlent-ils une organisation commune ?", description: "Comparez vos matrices appariées, explorez des regroupements ou construisez des réseaux d’associations grâce à des paramétrages interactifs et réactifs.", observe: ["Concordance entre vos marqueurs ou vos datasets", "Échantillons responsables des accords ou désaccords", "Regroupements de vos échantillons ou taxons", "Associations statistiques et stabilité des arêtes"], methods: ["Mantel", "Procrustes", "PROTEST", "Co-inertie", "MCOA", "Clustering", "SPIEC-EASI", "SparCC", "Proportionnalité"], images: [{ name: "comparaison_matrices", label: "Comparaison de matrices" }, { name: "reseaux_associations", label: "Réseaux d’associations" }, { name: "clustering", label: "Clustering" }], module: "Analyse", guide: "analyse" }
  ] : [
    { id: "composition", number: "01", nav: "Composition", title: "Describe community composition", question: "Which taxa compose the communities and how are they distributed?", description: "Explore within-dataset composition across taxonomic ranks, then compare dominant, shared or specific taxa across datasets.", observe: ["Dominant taxa by sample, group or dataset", "Shared and specific taxa within or across datasets", "Taxonomic resolution and completeness", "Taxonomic composition displayed in a tree or Heat Tree"], methods: ["Bar plots", "Venn", "UpSet", "Heat Tree", "Phylogenetic trees", "Taxonomic quality"], images: [{ name: "barplot", label: "Bar plots" }, { name: "heat_tree", label: "Heat Tree" }, { name: "diagramme_venn", label: "Venn / UpSet" }], module: "Exploration", guide: "exploration" },
    { id: "alpha", number: "02", nav: "Diversity", title: "Study diversity within samples", question: "Does within-sample richness or diversity vary among groups or datasets?", description: "Calculate complementary dimensions of diversity, visualise them simply and compare distributions within one dataset or across several datasets.", observe: ["Observed and estimated richness", "Abundance-aware diversity", "Phylogenetic diversity when a tree is available", "Within- and between-dataset comparisons"], methods: ["Alpha-diversity indices", "Associated descriptive statistics", "Global tests", "Post-hoc comparisons", "Phylogenetic diversity (Faith PD)"], images: [{ name: "alpha_diversite", label: "Alpha diversity" }, { name: "qualite_assignation_taxonomique", label: "Diagnostics" }], module: "Exploration", guide: "exploration" },
    { id: "structure", number: "03", nav: "Structure", title: "Compare community structure", question: "Are communities organised according to a condition or environmental variable?", description: "Interactively represent distances among samples and datasets, assess ordination and test differences in location and dispersion.", observe: ["Overall sample organisation in each dataset", "Structural agreement across datasets", "Variables associated with main gradients", "Centroid and dispersion differences"], methods: ["PCA", "PCoA", "NMDS", "CCA", "RDA", "dbRDA", "PERMANOVA", "PERMDISP"], images: [{ name: "ordinations", label: "Ordinations" }, { name: "permanova_dispersion", label: "PERMANOVA / dispersion" }], module: "Analysis", guide: "analyse" },
    { id: "differential", number: "04", nav: "Associated taxa", title: "Identify taxa associated with a condition", question: "Which taxa are associated with the studied factor?", description: "Apply one or several engines to each dataset, adjust parameters responsively and compare significance and effect direction.", observe: ["Significantly associated taxa in each dataset", "Direction of association", "Method-specific results", "Agreement among methods or datasets"], methods: ["ANCOM-BC2", "LinDA", "ALDEx2", "corncob", "MaAsLin 3"], images: [{ name: "analyses_differentielles", label: "Differential analyses" }, { name: "heat_tree", label: "Taxonomic results" }], module: "Analysis", guide: "analyse" },
    { id: "relations", number: "05", nav: "Relationships", title: "Explore relationships, groups and agreement", question: "Do several datasets or taxon groups reveal a shared organisation?", description: "Compare matched matrices across datasets, explore groupings or build association networks through interactive, responsive settings.", observe: ["Agreement across markers or datasets", "Samples responsible for agreement or disagreement", "Sample or taxon groupings", "Statistical associations and edge stability"], methods: ["Mantel", "Procrustes", "PROTEST", "Co-inertia", "MCOA", "Clustering", "SPIEC-EASI", "SparCC", "Proportionality"], images: [{ name: "comparaison_matrices", label: "Matrix comparison" }, { name: "reseaux_associations", label: "Association networks" }, { name: "clustering", label: "Clustering" }], module: "Analysis", guide: "analyse" }
  ];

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
      <div className="analysis-v2-mosaic reveal delay-1">{mosaic.map(([name, label], index) => <figure className={`mosaic-${index + 1}`} key={name}><Img name={name} sizes="(max-width: 760px) 46vw, 300px" priority={index < 4} alt={label} /><figcaption>{label}</figcaption></figure>)}</div>
    </div></section>

    <section className="analysis-v2-orient page-width" id="analysis-v2-orient">
      <div className="analysis-v2-orient-heading reveal"><Eyebrow>{c.orientK}</Eyebrow><h2>{c.orientT}</h2></div>
      <div className="analysis-v2-qualities reveal">{c.qualities.map(([title, text]) => <article key={title}><span>✦</span><div><b>{title}</b><p>{text}</p></div></article>)}</div>
      <div className="analysis-v2-tabs reveal" role="tablist" aria-label={c.orientK} onKeyDown={moveTab}>{goals.map(goal => <button type="button" role="tab" id={`analysis-tab-${goal.id}`} aria-controls="analysis-v2-goal" tabIndex={activeGoal === goal.id ? 0 : -1} aria-selected={activeGoal === goal.id} className={activeGoal === goal.id ? "active" : ""} onClick={() => setActiveGoal(goal.id)} key={goal.id}><span>{goal.number}</span><b>{goal.nav}</b><i>→</i></button>)}</div>
      <article className="analysis-v2-goal" id="analysis-v2-goal" role="tabpanel" aria-labelledby={`analysis-tab-${selected.id}`} key={selected.id}>
        <div className="analysis-v2-goal-copy"><small>{selected.module}</small><h3>{selected.title}</h3><p className="analysis-v2-question">{selected.question}</p><p>{selected.description}</p><div className="analysis-v2-observe"><b>{c.canObserve}</b><ul>{selected.observe.map(item => <li key={item}>{item}</li>)}</ul></div><div className="analysis-v2-methods"><b>{c.available}</b><div>{selected.methods.map(method => <span key={method}>{method}</span>)}</div></div><nav><a href={guidePath} target="_blank" rel="noreferrer">{c.documentation}<span>↗</span></a></nav></div>
        <div className={`analysis-v2-goal-figures figures-${selected.images.length}`}><small>{c.figureLabel}</small>{selected.images.map((image, index) => <figure className={`figure-${index + 1}`} key={image.name}><Img name={image.name} sizes="(max-width: 1080px) 90vw, 620px" alt={image.label} /><figcaption><span>✦</span>{image.label}</figcaption></figure>)}</div>
      </article>
    </section>

    <section className="analysis-v2-central"><div className="page-width"><div className="analysis-v2-feature-heading reveal"><Eyebrow>{c.centralK}</Eyebrow><h2>{c.centralT}</h2><p>{c.centralP}</p></div><div className="analysis-v2-reading-flow reveal"><span>Question</span><i><em /></i><strong>{c.centralMain}</strong><i><em /></i><span>Diagnostics</span><i><em /></i><span>{language === "fr" ? "Interprétation" : "Interpretation"}</span></div><div className="analysis-v2-central-grid"><figure className="analysis-v2-central-main reveal"><Img name="analyse_principale" sizes="(max-width: 760px) 90vw, 760px" alt={language === "fr" ? "Résultat principal : composition taxonomique" : "Primary result: taxonomic composition"} /><figcaption><b>01</b>{c.centralMain}</figcaption></figure><figure className="analysis-v2-central-side reveal"><Img name="analyses_secondaires_1" sizes="(max-width: 760px) 90vw, 460px" alt={language === "fr" ? "Analyse complémentaire : statistiques globales" : "Complementary analysis: global statistics"} /><figcaption><b>02</b>{c.centralDiagnostic}</figcaption></figure><figure className="analysis-v2-central-side reveal"><Img name="analyses_secondaires_2" sizes="(max-width: 760px) 90vw, 460px" alt={language === "fr" ? "Analyse complémentaire : échantillons dominants" : "Complementary analysis: dominant samples"} /><figcaption><b>03</b>{c.centralQuality}</figcaption></figure></div><div className="analysis-v2-feature-cards">{c.centralItems.map(([title, text], index) => <article className="reveal" key={title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>

    <section className="analysis-v2-comparison"><div className="page-width"><div className="analysis-v2-feature-heading reveal"><Eyebrow>{c.compareK}</Eyebrow><h2>{c.compareT}</h2><p>{c.compareP}</p></div><div className="analysis-v2-comparison-flow reveal">{c.compareFlow.map(([title, mode, text], index) => <article className={index === 2 ? "result" : ""} key={title}><span>{String(index + 1).padStart(2, "0")}</span><div><small>{mode}</small><b>{title}</b><p>{text}</p></div>{index < c.compareFlow.length - 1 && <i><em /></i>}</article>)}</div><div className="analysis-v2-feature-cards">{c.compareCards.map(([title, text], index) => <article className="reveal" key={title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>

    <section className="analysis-v2-repro"><div className="page-width"><div className="analysis-v2-feature-heading reveal"><Eyebrow>{c.reproK}</Eyebrow><h2>{c.reproT}</h2><p>{c.reproP}</p></div><div className="analysis-v2-repro-flow reveal">{c.reproFlow.map(([title, text], index) => <article key={title}><span>{String(index + 1).padStart(2, "0")}</span><div><b>{title}</b><p>{text}</p></div>{index < c.reproFlow.length - 1 && <i><em /></i>}</article>)}</div><aside className="analysis-v2-repro-note reveal"><span>i</span><p>{c.reproNote}</p></aside><div className="analysis-v2-repro-cards">{c.reproCards.map(([title, text], index) => <article className="reveal" key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
  </main>;
}
