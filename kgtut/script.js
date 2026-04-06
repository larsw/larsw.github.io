const foundations = [
  {
    title: "IRI identity",
    copy:
      "<strong>IRIs</strong> give graph entities global identifiers so different datasets can talk about the same thing without guessing at local primary keys.",
  },
  {
    title: "Shared vocabularies",
    copy:
      "<strong>Predicates</strong> and <strong>classes</strong> usually come from published vocabularies such as schema.org, SKOS, DCAT, PROV, FOAF, or domain-specific ontologies.",
  },
  {
    title: "Merge by graph union",
    copy:
      "When two datasets use the same identifiers, their <strong>triples</strong> can be combined directly. The integration step is mostly about <strong>meaning</strong>, not schema plumbing.",
  },
  {
    title: "Open world",
    copy:
      "Missing data does not mean false. RDF systems generally assume the graph may be <strong>incomplete</strong> unless a separate <strong>constraint layer</strong> says otherwise.",
  },
];

const graphRoles = [
  ["Subject", "The <strong>thing being described</strong>, usually an IRI or blank node."],
  ["Predicate", "The <strong>relationship or property</strong>, always an IRI."],
  ["Object", "The <strong>value or linked thing</strong>: IRI, literal, blank node, or RDF-star embedded triple."],
  ["Named graph", "An optional container for <strong>provenance</strong>, <strong>source</strong>, or dataset partitioning."],
  ["Literal", "A value such as a <strong>string</strong>, <strong>language-tagged label</strong>, <strong>date</strong>, <strong>number</strong>, or <strong>boolean</strong>."],
  ["Blank node", "A local existential node when identity is <strong>not globally named</strong>."],
];

const vocabularies = [
  {
    title: "SKOS",
    meta: "Knowledge organization",
    copy:
      "<strong>SKOS</strong> is used for thesauri, taxonomies, subject headings, and controlled vocabularies. It is lighter than full OWL class modeling and is often the right tool for concept schemes. <sup class=\"ref-inline\"><a href=\"#ref-skos\">[9]</a></sup>",
    terms: ["skos:Concept", "skos:prefLabel", "skos:broader", "skos:inScheme"],
  },
  {
    title: "PROV-O",
    meta: "Provenance",
    copy:
      "<strong>PROV-O</strong> captures where data came from, what activity generated it, which agents were involved, and how entities influenced one another. <sup class=\"ref-inline\"><a href=\"#ref-prov-o\">[10]</a></sup>",
    terms: ["prov:Entity", "prov:Activity", "prov:Agent", "prov:wasDerivedFrom"],
  },
  {
    title: "DCAT",
    meta: "Data catalogs",
    copy:
      "<strong>DCAT</strong> is the standard vocabulary for describing datasets, distributions, catalogs, and data services in portals and open-data ecosystems. <sup class=\"ref-inline\"><a href=\"#ref-dcat\">[11]</a></sup>",
    terms: ["dcat:Dataset", "dcat:Distribution", "dcat:Catalog", "dcat:theme"],
  },
  {
    title: "Dublin Core Terms",
    meta: "Descriptive metadata",
    copy:
      "<strong>Dublin Core Terms</strong> provides broad reusable metadata properties such as title, creator, subject, publisher, and issued date across many domains. <sup class=\"ref-inline\"><a href=\"#ref-dcterms\">[12]</a></sup>",
    terms: ["dcterms:title", "dcterms:creator", "dcterms:subject", "dcterms:issued"],
  },
  {
    title: "schema.org",
    meta: "Web-facing structured data",
    copy:
      "<strong>schema.org</strong> is widely used for people, organizations, places, events, creative works, and many other web-facing descriptions. <sup class=\"ref-inline\"><a href=\"#ref-schemaorg\">[13]</a></sup>",
    terms: ["schema:Person", "schema:Organization", "schema:name", "schema:knows"],
  },
  {
    title: "FOAF",
    meta: "People and social graphs",
    copy:
      "<strong>FOAF</strong> was an early widely adopted vocabulary for people, profiles, online accounts, and social relationships in linked data systems. <sup class=\"ref-inline\"><a href=\"#ref-foaf\">[15]</a></sup>",
    terms: ["foaf:Person", "foaf:name", "foaf:knows", "foaf:account"],
  },
  {
    title: "QUDT",
    meta: "Units and quantities",
    copy:
      "<strong>QUDT</strong> models quantities, units, dimensions, and numeric values when graphs need physically meaningful measurements. <sup class=\"ref-inline\"><a href=\"#ref-qudt\">[16]</a></sup>",
    terms: ["qudt:QuantityValue", "qudt:unit", "qudt:numericValue", "unit:Meter"],
  },
  {
    title: "SOSA/SSN",
    meta: "Sensors and observations",
    copy:
      "<strong>SOSA</strong> and <strong>SSN</strong> model sensors, observations, procedures, samples, and deployments for IoT and scientific observation data. <sup class=\"ref-inline\"><a href=\"#ref-sosa-ssn\">[17]</a></sup>",
    terms: ["sosa:Observation", "sosa:Sensor", "sosa:observedProperty", "ssn:Deployment"],
  },
];

const standards = [
  {
    id: "rdf",
    label: "RDF",
    color: "var(--std-rdf)",
    main: "Defines the graph data model: triples, nodes, literals, and basic semantics.",
    summary:
      "RDF is the substrate. Everything else in this page either writes it down, queries it, constrains it, or enriches it.",
    pairs: "Turtle for syntax, SPARQL for query, RDFS or OWL 2 for semantics, SHACL for constraints.",
    watch: "Do not confuse RDF itself with one concrete syntax file format.",
    examples: ["triples", "IRIs", "literals", "blank nodes"],
    jobs: ["strong", "weak", "weak", "weak", "weak"],
  },
  {
    id: "turtle",
    label: "Turtle",
    color: "var(--std-turtle)",
    main: "Provides a compact human-friendly syntax for RDF graphs and RDF-star forms in the RDF 1.2 direction.",
    summary:
      "Turtle makes graphs writable by humans: prefixes, semicolons, commas, collections, and readable literal forms.",
    pairs: "Pairs directly with RDF because it is a serialization, not a different model.",
    watch: "Readable syntax can still hide semantics mistakes if prefixes and classes are sloppy.",
    examples: ["@prefix", "; and ,", "typed literals", "<< >>"],
    jobs: ["weak", "strong", "weak", "weak", "weak"],
  },
  {
    id: "jsonld",
    label: "JSON-LD",
    color: "var(--std-sparql)",
    main: "Serializes RDF in JSON form with contexts, node objects, and graph containers.",
    summary:
      "JSON-LD is useful when graph data needs to move through JSON-native APIs, clients, and document pipelines.",
    pairs: "Pairs with RDF as another syntax choice and often appears in web APIs or embedded structured data.",
    watch: "Its JSON shape can hide the underlying graph if readers treat it as ordinary nested application JSON.",
    examples: ["@context", "@id", "@type", "@graph"],
    jobs: ["weak", "strong", "weak", "weak", "weak"],
  },
  {
    id: "star",
    label: "RDF-star",
    color: "var(--std-star)",
    main: "Lets you talk about a statement as the object or subject of another statement.",
    summary:
      "RDF-star is useful for provenance, confidence, time intervals, extraction metadata, and annotations on edges.",
    pairs: "Often appears with Turtle-star style authoring and SPARQL-star style query patterns.",
    watch: "Use it for statement metadata, not as a replacement for named graphs in every case.",
    examples: ["embedded triples", "edge provenance", "confidence scores", "source references"],
    jobs: ["weak", "strong", "strong", "weak", "weak"],
  },
  {
    id: "sparql",
    label: "SPARQL",
    color: "var(--std-sparql)",
    main: "Queries RDF graphs by graph pattern matching and graph construction.",
    summary:
      "SPARQL can select bindings, ask boolean questions, construct new graphs, and update stores.",
    pairs: "Depends on RDF data and becomes more powerful when vocabularies are modeled consistently.",
    watch: "A query result is only as good as the graph design and the prefixes in use.",
    examples: ["SELECT", "CONSTRUCT", "ASK", "FILTER"],
    jobs: ["weak", "weak", "strong", "weak", "weak"],
  },
  {
    id: "shacl",
    label: "SHACL",
    color: "var(--std-shacl)",
    main: "Defines validation shapes and constraint rules over RDF data.",
    summary:
      "SHACL answers whether graph nodes conform to a required profile: mandatory properties, datatypes, counts, node kinds, and custom logic.",
    pairs: "Works well with RDF plus domain vocabularies and complements, rather than replaces, OWL semantics.",
    watch: "Conformance is about data quality or application profiles, not open-world truth.",
    examples: ["sh:NodeShape", "minCount", "datatype", "nodeKind"],
    jobs: ["weak", "weak", "weak", "strong", "weak"],
  },
  {
    id: "rdfs",
    label: "RDFS",
    color: "var(--std-rdfs)",
    main: "Adds lightweight schema semantics such as classes, subclasses, domains, and ranges.",
    summary:
      "RDFS is often enough to capture a basic taxonomy and infer type membership through subclass and property declarations.",
    pairs: "Pairs naturally with RDF vocabularies and can be a clean stopping point before OWL 2.",
    watch: "Domain and range create inferred typing; they are not field-level validation rules.",
    examples: ["rdfs:subClassOf", "rdfs:domain", "rdfs:range", "rdfs:label"],
    jobs: ["weak", "weak", "weak", "weak", "strong"],
  },
  {
    id: "owl",
    label: "OWL 2",
    color: "var(--std-owl)",
    main: "Adds richer ontology constructs for identity, equivalence, restrictions, property characteristics, and logical class descriptions.",
    summary:
      "OWL 2 is for cases where stronger machine-interpretable semantics pay off, especially in integration-heavy or reasoning-heavy domains.",
    pairs: "Often builds on RDFS vocabularies; many implementations use profiles such as OWL 2 RL for tractable reasoning.",
    watch: "Richer logic raises modeling and operational cost. Use it intentionally.",
    examples: ["equivalentClass", "inverseOf", "functionalProperty", "restrictions"],
    jobs: ["weak", "weak", "weak", "weak", "strong"],
  },
];

const entityOptions = {
  people: {
    subject: [":ada", ":grace", ":libraryGraph"],
    predicate: ["schema:knows", "schema:worksFor", "dcterms:creator"],
    object: [":grace", ":wikidata", "\"knowledge graphs\"@en"],
    mode: "triple",
  },
  catalog: {
    subject: [":dataset1", ":record42", ":publisherA"],
    predicate: ["a", "dcat:theme", "dcterms:publisher"],
    object: ["dcat:Dataset", ":open-data", ":publisherA"],
    mode: "triple",
  },
  provenance: {
    subject: [":ada", ":graphBuild1", ":dataset1"],
    predicate: ["schema:knows", "prov:wasDerivedFrom", "prov:generatedAtTime"],
    object: [":grace", ":interview", "\"2026-04-06\"^^xsd:date"],
    mode: "star",
  },
};

const syntaxExamples = {
  turtle: {
    title: "Compact Turtle authoring",
    code: `@prefix : <https://example.org/> .
@prefix schema: <https://schema.org/> .

:ada a schema:Person ;
  schema:name "Ada Lovelace"@en ;
  schema:knows :grace .`,
    notes: [
      "Prefixes shorten IRIs so the graph stays readable.",
      "The semicolon reuses the same subject for another predicate.",
      "The period ends the statement block.",
    ],
  },
  star: {
    title: "RDF-star statement metadata",
    code: `@prefix : <https://example.org/> .
@prefix prov: <http://www.w3.org/ns/prov#> .

<<:ada :knows :grace>>
  prov:wasDerivedFrom :oral-history ;
  :confidence 0.91 .`,
    notes: [
      "The embedded triple is treated as a first-class node for annotation.",
      "This keeps provenance close to the statement it qualifies.",
      "It is useful when edge metadata matters more than document-level provenance.",
    ],
  },
  collections: {
    title: "Lists, blank nodes, and shapes",
    code: `@prefix sh: <http://www.w3.org/ns/shacl#> .
@prefix ex: <https://example.org/> .

ex:PersonShape
  a sh:NodeShape ;
  sh:targetClass ex:Person ;
  sh:property [
    sh:path ex:name ;
    sh:minCount 1 ;
  ] .`,
    notes: [
      "Blank nodes are common in SHACL property constraints.",
      "The shape graph is itself RDF.",
      "Collections and blank nodes are syntax conveniences over the same graph model.",
    ],
  },
};

const jsonldExamples = {
  default: {
    title: "Default graph in JSON-LD",
    code: `{
  "@context": {
    "schema": "https://schema.org/",
    "name": "schema:name",
    "knows": {
      "@id": "schema:knows",
      "@type": "@id"
    }
  },
  "@id": "https://example.org/ada",
  "@type": "schema:Person",
  "name": "Ada Lovelace",
  "knows": "https://example.org/grace"
}`,
    notes: [
      "This document describes nodes in the default graph.",
      "`@context` maps short JSON keys onto RDF IRIs.",
      "`@id` and `@type` expose the graph identity and class directly.",
      "A plain property like `name` becomes one or more RDF predicates after context expansion.",
      "A property declared with `@type: @id`, like `knows`, tells JSON-LD to treat the value as a linked node rather than a string literal.",
      "Even though the document looks nested and object-oriented, the RDF result is still a set of triples in one unnamed default graph.",
      "If two separate JSON-LD documents use the same expanded IRIs, their triples can merge just like Turtle or N-Triples data.",
    ],
  },
  named: {
    title: "Named graphs in JSON-LD",
    code: `{
  "@context": {
    "schema": "https://schema.org/",
    "prov": "http://www.w3.org/ns/prov#"
  },
  "@graph": [
    {
      "@id": "https://example.org/graphs/people",
      "@graph": [
        {
          "@id": "https://example.org/ada",
          "@type": "schema:Person",
          "schema:name": "Ada Lovelace"
        }
      ]
    },
    {
      "@id": "https://example.org/graphs/provenance",
      "@graph": [
        {
          "@id": "https://example.org/assertion/1",
          "prov:wasDerivedFrom": {
            "@id": "https://example.org/interview"
          }
        }
      ]
    }
  ]
}`,
    notes: [
      "The outer `@graph` contains graph objects, each identified with its own `@id`.",
      "Each inner `@graph` holds the triples that belong to that named graph.",
      "This is how JSON-LD can carry dataset structure beyond just the default graph.",
      "The graph named `https://example.org/graphs/people` and the graph named `https://example.org/graphs/provenance` are separate graph scopes, not just two top-level JSON objects.",
      "A processor can treat this as an RDF dataset: one or more named graphs, plus optionally a default graph if present outside those graph containers.",
      "Named graphs are useful for source separation, provenance partitions, access-control boundaries, or query scoping in SPARQL datasets.",
      "The JSON nesting is only a transport shape. The semantic result is still a dataset of graph names paired with sets of RDF triples.",
    ],
  },
};

const queryPresets = [
  {
    id: "people",
    title: "Find people and their labels",
    summary: "Match instances of schema:Person and optional names.",
    color: "var(--std-sparql)",
    code: `PREFIX schema: <https://schema.org/>
SELECT ?person ?name
WHERE {
  ?person a schema:Person .
  OPTIONAL { ?person schema:name ?name . }
}`,
    headers: ["person", "name"],
    rows: [
      [":ada", "\"Ada Lovelace\"@en"],
      [":grace", "\"Grace Hopper\"@en"],
    ],
  },
  {
    id: "themes",
    title: "Find datasets by theme",
    summary: "Filter datasets that carry the open-data theme.",
    color: "var(--std-turtle)",
    code: `PREFIX dcat: <http://www.w3.org/ns/dcat#>
SELECT ?dataset
WHERE {
  ?dataset a dcat:Dataset ;
    dcat:theme :open-data .
}`,
    headers: ["dataset"],
    rows: [[":dataset1"], [":dataset2"]],
  },
  {
    id: "star",
    title: "Query statement provenance",
    summary: "Match RDF-star annotations on a relationship.",
    color: "var(--std-star)",
    code: `PREFIX prov: <http://www.w3.org/ns/prov#>
SELECT ?source
WHERE {
  <<:ada :knows :grace>> prov:wasDerivedFrom ?source .
}`,
    headers: ["source"],
    rows: [[":oral-history"], [":interview"]],
  },
  {
    id: "construct",
    title: "Construct a lighter view",
    summary: "Build a graph of just creators and datasets.",
    color: "var(--std-rdf)",
    code: `PREFIX dcterms: <http://purl.org/dc/terms/>
CONSTRUCT {
  ?dataset dcterms:creator ?creator .
}
WHERE {
  ?dataset dcterms:creator ?creator .
}`,
    headers: ["constructed triple"],
    rows: [
      [":dataset1 dcterms:creator :ada"],
      [":dataset2 dcterms:creator :grace"],
    ],
  },
];

const semanticsModes = [
  {
    id: "vocab",
    label: "RDFS vocabulary",
    color: "var(--std-rdfs)",
    lines: [
      ["Declare", ":Researcher rdfs:subClassOf schema:Person"],
      ["State", ":ada a :Researcher"],
      ["Infer", ":ada a schema:Person"],
    ],
  },
  {
    id: "domain",
    label: "Domain and range",
    color: "var(--std-rdf)",
    lines: [
      ["Declare", ":authorOf rdfs:domain schema:Person"],
      ["State", ":ada :authorOf :paper1"],
      ["Infer", ":ada a schema:Person"],
    ],
  },
  {
    id: "identity",
    label: "OWL 2 identity",
    color: "var(--std-owl)",
    lines: [
      ["Declare", ":orcid owl:inverseFunctionalProperty true"],
      ["State", ":ada :orcid \"0000-0001\" ; :grace :orcid \"0000-0001\""],
      ["Reason", "identity semantics become much stronger and more delicate"],
    ],
  },
  {
    id: "restrictions",
    label: "OWL 2 restrictions",
    color: "var(--std-shacl)",
    lines: [
      ["Declare", ":DatasetWithPublisher equivalentClass restriction on dcterms:publisher"],
      ["State", ":dataset1 dcterms:publisher :publisherA"],
      ["Infer", ":dataset1 a :DatasetWithPublisher"],
    ],
  },
];

const shapeProfiles = {
  person: {
    title: "PersonShape",
    focus: "People must have at least one name and may have at most one birth date.",
  },
  dataset: {
    title: "DatasetShape",
    focus: "Datasets must have a publisher and a theme, and the publisher must be an IRI.",
  },
};

const shapeNodes = {
  good: {
    label: ":ada",
    person: {
      ok: true,
      bullets: [
        "Has schema:name with a string literal.",
        "Has exactly one schema:birthDate.",
        "Meets PersonShape target expectations.",
      ],
    },
    dataset: {
      ok: false,
      bullets: [
        "This node is not a dataset-shaped resource.",
        "No dcterms:publisher present.",
        "No dcat:theme present.",
      ],
    },
  },
  broken: {
    label: ":datasetBroken",
    person: {
      ok: false,
      bullets: [
        "Missing schema:name.",
        "Contains two birthDate values, violating maxCount 1.",
        "Would be reported by a SHACL validator as non-conformant.",
      ],
    },
    dataset: {
      ok: false,
      bullets: [
        "Publisher is a plain string instead of an IRI node.",
        "Theme is missing.",
        "Fails the intended application profile.",
      ],
    },
  },
  dataset1: {
    label: ":dataset1",
    person: {
      ok: false,
      bullets: [
        "No person-oriented required name property.",
        "Not intended for PersonShape.",
        "Targeting matters in SHACL.",
      ],
    },
    dataset: {
      ok: true,
      bullets: [
        "Has dcterms:publisher as an IRI.",
        "Has dcat:theme.",
        "Conforms to the simplified DatasetShape profile.",
      ],
    },
  },
};

const foundationGrid = document.querySelector("#foundationGrid");
const graphRoleGrid = document.querySelector("#graphRoleGrid");
const vocabularyGrid = document.querySelector("#vocabularyGrid");
const standardsLegend = document.querySelector("#standardsLegend");
const standardDetail = document.querySelector("#standardDetail");
const standardExamples = document.querySelector("#standardExamples");
const subjectSelect = document.querySelector("#subjectSelect");
const predicateSelect = document.querySelector("#predicateSelect");
const objectSelect = document.querySelector("#objectSelect");
const composerSummary = document.querySelector("#composerSummary");
const composerBreakdown = document.querySelector("#composerBreakdown");
const syntaxSample = document.querySelector("#syntaxSample");
const syntaxReading = document.querySelector("#syntaxReading");
const jsonldSample = document.querySelector("#jsonldSample");
const jsonldReading = document.querySelector("#jsonldReading");
const queryGrid = document.querySelector("#queryGrid");
const queryDetail = document.querySelector("#queryDetail");
const queryCode = document.querySelector("#queryCode");
const queryResults = document.querySelector("#queryResults");
const semanticsStrip = document.querySelector("#semanticsStrip");
const semanticsPreview = document.querySelector("#semanticsPreview");
const shapeNodeSelect = document.querySelector("#shapeNodeSelect");
const shapeSummary = document.querySelector("#shapeSummary");
const shapeBreakdown = document.querySelector("#shapeBreakdown");

let activeStandard = "rdf";
let activePreset = "people";
let statementMode = "triple";
let activeSyntax = "turtle";
let activeJsonld = "default";
let activeQuery = "people";
let activeSemantics = "vocab";
let activeShapeProfile = "person";
let activeShapeNode = "good";

function renderFoundations() {
  foundationGrid.innerHTML = foundations
    .map(
      (item) => `
        <article class="foundation-card">
          <h3 class="foundation-title">${item.title}</h3>
          <p class="foundation-copy">${item.copy}</p>
        </article>
      `
    )
    .join("");

  graphRoleGrid.innerHTML = graphRoles
    .map(
      ([title, copy]) => `
        <article class="role-card">
          <p class="role-title">${title}</p>
          <p class="role-copy">${copy}</p>
        </article>
      `
    )
    .join("");
}

function renderVocabularies() {
  vocabularyGrid.innerHTML = vocabularies
    .map(
      (item) => `
        <section class="vocabulary-card content-subsection">
          <p class="vocabulary-meta">${item.meta}</p>
          <h3 class="vocabulary-title">${item.title}</h3>
          <p class="vocabulary-copy">${item.copy}</p>
          <p class="vocabulary-terms">
            ${item.terms.map((term) => `<code>${term}</code>`).join(" · ")}
          </p>
        </section>
      `
    )
    .join("");
}

function buildStandardsLegend() {
  standardsLegend.innerHTML = "";
  standards.forEach((standard) => {
    const button = document.createElement("button");
    button.className = "range-card";
    button.dataset.standard = standard.id;
    button.innerHTML = `
      <code>${standard.label}</code>
      <span class="range-title">${standard.main}</span>
      <span class="range-summary">${standard.summary}</span>
    `;
    button.addEventListener("click", () => {
      activeStandard = standard.id;
      renderStandardsLegend();
      renderStandardDetail();
    });
    standardsLegend.appendChild(button);
  });
}

function renderStandardsLegend() {
  standardsLegend.querySelectorAll(".range-card").forEach((button) => {
    const standard = standards.find((item) => item.id === button.dataset.standard);
    const isActive = button.dataset.standard === activeStandard;
    button.style.borderColor = isActive ? "transparent" : standard.color;
    button.style.background = isActive
      ? standard.color
      : "linear-gradient(180deg, rgba(255,255,255,0.9), rgba(255,255,255,0.74))";
    button.style.color = isActive ? "#fff" : "var(--ink)";
    const summary = button.querySelector(".range-summary");
    if (summary) {
      summary.style.color = isActive ? "rgba(255,255,255,0.86)" : "var(--muted)";
    }
  });
}

function renderStandardDetail() {
  const standard = standards.find((item) => item.id === activeStandard);
  standardDetail.querySelector("h3").textContent = standard.label;
  standardDetail.querySelector(".detail-summary").textContent = standard.summary;
  const details = standardDetail.querySelectorAll(".detail-list dd");
  details[0].textContent = standard.main;
  details[1].textContent = standard.pairs;
  details[2].textContent = standard.watch;
  standardExamples.innerHTML = "";
  standard.examples.forEach((item) => {
    const tag = document.createElement("div");
    tag.className = "detail-tag";
    tag.textContent = item;
    standardExamples.appendChild(tag);
  });
}

function populateComposerOptions(presetKey) {
  const preset = entityOptions[presetKey];
  [subjectSelect, predicateSelect, objectSelect].forEach((select) => {
    select.innerHTML = "";
  });

  preset.subject.forEach((value) => {
    subjectSelect.add(new Option(value, value));
  });
  preset.predicate.forEach((value) => {
    predicateSelect.add(new Option(value, value));
  });
  preset.object.forEach((value) => {
    objectSelect.add(new Option(value, value));
  });

  statementMode = preset.mode;
  document.querySelectorAll("#statementModeToggle button").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.value === statementMode);
  });
}

function renderComposer() {
  const s = subjectSelect.value;
  const p = predicateSelect.value;
  const o = objectSelect.value;
  const triple = `${s} ${p} ${o} .`;
  const starTriple =
    statementMode === "star"
      ? `<<${s} ${p} ${o}>>\n  prov:wasDerivedFrom :sourceNote ;\n  :confidence 0.92 .`
      : triple;

  composerSummary.innerHTML = `
    <p class="note-kicker">Rendered statement</p>
    <h3>${statementMode === "star" ? "RDF-star annotation" : "Plain RDF triple"}</h3>
    <p>${statementMode === "star"
      ? "The base statement becomes a node that can carry metadata."
      : "This is the minimal graph statement: one edge between two nodes or a node and a literal."}</p>
    <div class="query-code"><pre>${starTriple}</pre></div>
  `;

  composerBreakdown.innerHTML = `
    <p class="note-kicker">Interpretation</p>
    <h3>What each part is doing</h3>
    <ul>
      <li><code>${s}</code> is the subject being described.</li>
      <li><code>${p}</code> is the relationship or property IRI.</li>
      <li><code>${o}</code> is the object value or linked node.</li>
      <li>${statementMode === "star"
        ? "RDF-star keeps edge metadata close to the claim instead of forcing an intermediate reification pattern."
        : "If you need provenance on the statement itself, switch to RDF-star mode."}</li>
    </ul>
  `;
}

function renderSyntax() {
  const example = syntaxExamples[activeSyntax];
  syntaxSample.innerHTML = `
    <p class="note-kicker">${example.title}</p>
    <pre>${example.code}</pre>
  `;
  syntaxReading.innerHTML = `
    <p class="note-kicker">What to notice</p>
    <ul>${example.notes.map((note) => `<li>${note}</li>`).join("")}</ul>
  `;
}

function renderJsonld() {
  const example = jsonldExamples[activeJsonld];
  jsonldSample.innerHTML = `
    <p class="note-kicker">${example.title}</p>
    <pre>${example.code}</pre>
  `;
  jsonldReading.innerHTML = `
    <p class="note-kicker">What to notice</p>
    <ul>${example.notes.map((note) => `<li>${note}</li>`).join("")}</ul>
  `;
}

function buildQueryGrid() {
  queryGrid.innerHTML = "";
  queryPresets.forEach((preset) => {
    const button = document.createElement("button");
    button.className = "query-card";
    button.dataset.query = preset.id;
    button.innerHTML = `
      <strong>${preset.title}</strong>
      <span>${preset.summary}</span>
    `;
    button.addEventListener("click", () => {
      activeQuery = preset.id;
      renderQueryGrid();
      renderQueryDetail();
    });
    queryGrid.appendChild(button);
  });
}

function renderQueryGrid() {
  queryGrid.querySelectorAll(".query-card").forEach((button) => {
    const preset = queryPresets.find((item) => item.id === button.dataset.query);
    const isActive = button.dataset.query === activeQuery;
    button.style.background = isActive ? preset.color : "rgba(255,255,255,0.72)";
    button.style.color = isActive ? "#fff" : "var(--ink)";
    button.style.borderColor = isActive ? "transparent" : preset.color;
  });
}

function renderQueryDetail() {
  const preset = queryPresets.find((item) => item.id === activeQuery);
  queryDetail.querySelector("h3").textContent = preset.title;
  queryDetail.querySelector(".detail-summary").textContent = preset.summary;
  queryCode.innerHTML = `<pre>${preset.code}</pre>`;

  const table = `
    <table>
      <thead>
        <tr>${preset.headers.map((header) => `<th>${header}</th>`).join("")}</tr>
      </thead>
      <tbody>
        ${preset.rows
          .map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`)
          .join("")}
      </tbody>
    </table>
  `;
  queryResults.innerHTML = `<p class="note-kicker">Bindings</p>${table}`;
}

function buildSemanticsStrip() {
  semanticsStrip.innerHTML = "";
  semanticsModes.forEach((mode) => {
    const button = document.createElement("button");
    button.className = "operator-chip";
    button.dataset.mode = mode.id;
    button.textContent = mode.label;
    button.addEventListener("click", () => {
      activeSemantics = mode.id;
      renderSemanticsStrip();
      renderSemanticsPreview();
    });
    semanticsStrip.appendChild(button);
  });
}

function renderSemanticsStrip() {
  semanticsStrip.querySelectorAll(".operator-chip").forEach((button) => {
    const mode = semanticsModes.find((item) => item.id === button.dataset.mode);
    const isActive = button.dataset.mode === activeSemantics;
    button.classList.toggle("is-active", isActive);
    button.style.background = isActive ? mode.color : "rgba(255,255,255,0.72)";
  });
}

function renderSemanticsPreview() {
  const mode = semanticsModes.find((item) => item.id === activeSemantics);
  semanticsPreview.innerHTML = "";
  mode.lines.forEach(([label, value]) => {
    const line = document.createElement("div");
    line.className = "formula-line";
    line.innerHTML = `
      <code class="formula-opcode">${label}</code>
      <span>${value}</span>
    `;
    semanticsPreview.appendChild(line);
  });
}

function populateShapeNodes() {
  shapeNodeSelect.innerHTML = "";
  Object.entries(shapeNodes).forEach(([key, value]) => {
    shapeNodeSelect.add(new Option(value.label, key));
  });
}

function renderShape() {
  const node = shapeNodes[activeShapeNode];
  const profile = shapeProfiles[activeShapeProfile];
  const report = node[activeShapeProfile];

  shapeSummary.innerHTML = `
    <p class="note-kicker">Validation result</p>
    <h3>${profile.title} on ${node.label}</h3>
    <p>${profile.focus}</p>
    <p><strong>${report.ok ? "Conforms" : "Does not conform"}</strong></p>
  `;

  shapeBreakdown.innerHTML = `
    <p class="note-kicker">Report</p>
    <h3>Why the validator says that</h3>
    <ul>${report.bullets.map((bullet) => `<li>${bullet}</li>`).join("")}</ul>
  `;
}

function bindSegmentedToggle(groupSelector, callback) {
  const group = document.querySelector(groupSelector);
  group.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      group.querySelectorAll("button").forEach((candidate) => {
        candidate.classList.toggle("is-active", candidate === button);
      });
      callback(button.dataset.value);
    });
  });
}

function setupRevealObserver() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        }
      });
    },
    { threshold: 0.15 }
  );

  document.querySelectorAll(".reveal").forEach((node) => observer.observe(node));
}

renderFoundations();
renderVocabularies();
buildStandardsLegend();
renderStandardsLegend();
renderStandardDetail();
populateComposerOptions(activePreset);
renderComposer();
renderSyntax();
renderJsonld();
buildQueryGrid();
renderQueryGrid();
renderQueryDetail();
buildSemanticsStrip();
renderSemanticsStrip();
renderSemanticsPreview();
populateShapeNodes();
renderShape();

[subjectSelect, predicateSelect, objectSelect].forEach((select) => {
  select.addEventListener("change", renderComposer);
});

document.querySelectorAll("[data-preset]").forEach((button) => {
  button.addEventListener("click", () => {
    activePreset = button.dataset.preset;
    populateComposerOptions(activePreset);
    renderComposer();
  });
});

document.querySelectorAll("[data-shape-preset]").forEach((button) => {
  button.addEventListener("click", () => {
    if (button.dataset.shapePreset === "good") {
      activeShapeNode = activeShapeProfile === "person" ? "good" : "dataset1";
    } else {
      activeShapeNode = "broken";
    }
    shapeNodeSelect.value = activeShapeNode;
    renderShape();
  });
});

shapeNodeSelect.addEventListener("change", (event) => {
  activeShapeNode = event.target.value;
  renderShape();
});

bindSegmentedToggle("#statementModeToggle", (value) => {
  statementMode = value;
  renderComposer();
});

bindSegmentedToggle("#syntaxExampleToggle", (value) => {
  activeSyntax = value;
  renderSyntax();
});

bindSegmentedToggle("#jsonldModeToggle", (value) => {
  activeJsonld = value;
  renderJsonld();
});

bindSegmentedToggle("#shapeProfileToggle", (value) => {
  activeShapeProfile = value;
  if (activeShapeProfile === "dataset" && activeShapeNode === "good") {
    activeShapeNode = "dataset1";
    shapeNodeSelect.value = activeShapeNode;
  }
  renderShape();
});

setupRevealObserver();
