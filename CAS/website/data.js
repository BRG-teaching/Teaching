// Content of the CAS Computational Form-finding site.
// The page layout lives in website/src/CourseApp.vue and website/src/useCourse.js.
window.CAS = {
  title: 'Computational Form-finding',
  org: 'Block Research Group · ITA · D-ARCH · ETH Zürich',
  facts: [
    { value: '10', unit: 'ECTS' },
    { value: '40', unit: 'work days' },
    { value: '3–12', unit: 'months' },
    { value: '300 h', unit: 'student work ≈ 100 h contact' },
  ],
  hero: '../project/uploads/image.imageformat.1286.dpr2.2077283015.jpg',

  chapters: [
    {
      n: 1, color: '#3057b1', ects: 1, hours: 30, weeks: 'Weeks 1–2',
      title: 'LLM for BRG',
      logo: 'slide03-icon09.svg',
      mcp: {
        client: { title: 'LLM' },
        protocol: { title: 'BRG' },
      },
      contents: {
        lead: 'A practical LLM layer over BRG knowledge and the COMPAS ecosystem.',
        presentation: {
          label: 'Presentation',
          slides: [
            { src: 'presentations/mcp/slide-1.png', alt: 'Laptop showing structural form and force diagrams beside a source-grounded study notebook chat.' },
            { src: 'presentations/mcp/slide-2.png?v=15', alt: 'Books in German, French and English, a laptop showing scripts and an LLM study notebook, and a tablet with graphic statics notes.' },
            {
              key: 'applications-papers',
              alt: 'brg_papers highlighted among the four BRG pillars, showcasing the BRG publications website chatbot querying 154 papers and PhD theses.',
              applications: {
                groups: [
                  { title: 'brg_papers', emphasis: true },
                  { title: 'brg_theory' },
                  { title: 'brg_framework' },
                  { title: 'brg_presentation' },
                ],
                laptopFrame: 'presentations/mcp/laptop-frame.png?v=6',
                singleLaptop: {
                  screen: 'presentations/mcp/brg-web-chatbot.jpg?v=5',
                  url: 'library.html#/papers',
                  title: 'Open BRG Papers & PhD Theses in Library',
                },
              },
            },
            {
              key: 'applications-theory',
              alt: 'brg_theory highlighted among the four BRG pillars, showing historical Graphic Statics books turned into a searchable MCP resource.',
              applications: {
                groups: [
                  { title: 'brg_papers' },
                  { title: 'brg_theory', emphasis: true },
                  { title: 'brg_framework' },
                  { title: 'brg_presentation' },
                ],
                booksResource: {
                  books: [
                    { author: 'Bow', year: '1873', short: 'Diagrams of Forces', cover: 'presentations/mcp/gs-books/bow-1873.jpg', href: 'library.html#/b/framed-structures-bow' },
                    { author: 'Cremona', year: '1879', short: 'Reciprocal Figures', cover: 'presentations/mcp/gs-books/cremona-1879.jpg', href: 'library.html#/b/cremona-graphical-calculus-part-2' },
                    { author: 'Henneberg', year: '1911', short: 'Graphische Statik', cover: 'presentations/mcp/gs-books/henneberg-1911.jpg', href: 'library.html#/b/graphic-statics-henneberg' },
                    { ellipsis: true },
                    { author: 'Föppl', year: '1920', short: 'Graphische Statik', cover: 'presentations/mcp/gs-books/foeppl-1920.jpg', href: 'library.html#/b/graphic-statics-foeppl' },
                    { author: 'Trefftz', year: '1936', short: 'Graphostatik', cover: 'presentations/mcp/gs-books/trefftz-1936.jpg', href: 'library.html#/b/graphostatics-trefftz' },
                  ],
                  pipeline: [
                    { title: 'Scans', sub: 'PDFs & plates' },
                    { title: 'OCR & LaTeX', sub: 'Equations & layout' },
                    { title: 'Translation', sub: 'Proofread Markdown & figures' },
                    { title: 'Cloudflare R2', sub: 'LIBRARY.md & chapters' },
                    { title: 'MCP', sub: 'books-mcp resource', emphasis: true },
                  ],
                },
              },
            },
            {
              key: 'applications-framework',
              alt: 'brg_framework highlighted among the four BRG pillars, showcased across Chatbot, Terminal and VS Code.',
              applications: {
                groups: [
                  { title: 'brg_papers' },
                  { title: 'brg_theory' },
                  { title: 'brg_framework', emphasis: true },
                  { title: 'brg_presentation' },
                ],
                laptopFrame: 'presentations/mcp/laptop-frame.png?v=6',
                demos: [
                  { title: 'Chatbot', gif: 'presentations/mcp/chatbot.gif?v=2', url: 'https://www.youtube.com/watch?v=rVgoINY87DU' },
                  { title: 'Terminal', gif: 'presentations/mcp/terminal.gif?v=2', url: 'https://www.youtube.com/watch?v=yalyvv4nIP0' },
                  { title: 'VS Code', gif: 'presentations/mcp/vscode.gif?v=2', url: 'https://www.youtube.com/watch?v=qY66eiRa6Og' },
                ],
              },
            },
            {
              key: 'applications-presentation',
              alt: 'brg_presentation highlighted among the four BRG pillars, showing closed-joint kinematics and the compas_pr3d open-source workflow inside the laptop.',
              applications: {
                groups: [
                  { title: 'brg_papers' },
                  { title: 'brg_theory' },
                  { title: 'brg_framework' },
                  { title: 'brg_presentation', emphasis: true },
                ],
                laptopFrame: 'presentations/mcp/laptop-frame.png?v=6',
                singleLaptop: {
                  screen: 'presentations/mcp/brg-presentation.gif?v=2',
                },
              },
            },
            { src: 'presentations/mcp/slide-4.png?v=4', alt: 'LLM for BRG architecture: Context layers (MCP and Memory first, followed by Hooks, Skills, Agents) connected to BRG and the Context, Parsing, Storage, Indexing and LLM pipeline.' },
            { src: 'presentations/mcp/slide-5.png?v=3', alt: 'Method focus across four subjects: FD (Force Density, highlighted), DR (Dynamic Relaxation), TNA (Thrust Network Analysis) and AGS (Algebraic Graphic Statics).' },
            { src: 'presentations/mcp/slide-6.png?v=5', alt: 'Folder structure of brg_framework MCP for the Force Density (FD) method.' },
            {
              key: 'interactive-drawing-fd',
              alt: 'Interactive Force Density presentations (5 clickable decks) and 02-question.yaml stage format, displayed beside a large clickable laptop.',
              interactiveDrawing: {
                methodTitle: 'FD · Interactive Drawings',
                methodSub: '5 decks',
                presentations: [
                  { title: 'Static Equilibrium (Cosines)', url: 'https://petrasvestartas.github.io/session/?stage=equilibrium' },
                  { title: 'Single-Node & 5-Node Equations', url: 'https://petrasvestartas.github.io/session/?stage=force-density', active: true },
                  { title: 'Force Density Matrices', url: 'https://petrasvestartas.github.io/session/?stage=force-density-matrices' },
                  { title: 'Jacobian & Matrix Derivation', url: 'https://petrasvestartas.github.io/session/?stage=force-density-derivation' },
                  { title: 'Materialization & Cut Lengths', url: 'https://petrasvestartas.github.io/session/?stage=force-density-materialization' },
                ],
                specTitle: '02-question.yaml',
                yaml: `title: QUESTION
camera: { yaw: -58, pitch: 26 }
net:
  fixed: { n1: [0,0,0], n2: [5,0,3] }
  free: { n0: [3.6, 3.4, 1.9] }
  cables: { e0: [n0, n1], e1: [n0, n2] }
  q: 1
slides:
  - title: POSITION OF FREE NODE n0
    steps:
      - say: 'Four fixed nodes...'
        show: net`,
                laptopFrame: 'presentations/mcp/laptop-frame.png?v=6',
                gif: 'presentations/mcp/fd-interactive.gif?v=1',
                url: 'https://petrasvestartas.github.io/session/?stage=force-density',
                hint: 'Click to open FD interactive viewer ↗',
              },
            },
            { src: 'presentations/mcp/slide-5-tna.png?v=1', alt: 'Method focus across four subjects: FD (Force Density), DR (Dynamic Relaxation), TNA (Thrust Network Analysis, highlighted) and AGS (Algebraic Graphic Statics).' },
            { src: 'presentations/mcp/slide-6-tna.png?v=2', alt: 'Folder structure of brg_framework MCP for the Thrust Network Analysis (TNA) method.' },
            {
              key: 'interactive-drawing-tna',
              alt: 'Interactive Thrust Network Analysis presentations (5 clickable decks) and YAML stage format, displayed beside a large clickable laptop.',
              interactiveDrawing: {
                methodTitle: 'TNA · Interactive Drawings',
                methodSub: '5 decks',
                presentations: [
                  { title: 'Single-Node Thrust Equilibrium', url: 'https://petrasvestartas.github.io/session/?stage=thrust-network_analysis_one_node' },
                  { title: 'Horizontal Equilibrium (Γ & Γ*)', url: 'https://petrasvestartas.github.io/session/?stage=thrust-network_analysis_horizontal_equilibrium', active: true },
                  { title: 'Five Horizontal Equilibrium Methods', url: 'https://petrasvestartas.github.io/session/?stage=thrust-network_analysis_horizontal_methods' },
                  { title: 'Vertical Equilibrium & Heights', url: 'https://petrasvestartas.github.io/session/?stage=thrust-network_analysis_vertical_equilibrium' },
                  { title: 'Compression Plans & 3D Vaults', url: 'https://petrasvestartas.github.io/session/?stage=thrust-network_analysis_geometries' },
                ],
                specTitle: '01-force-diagram.yaml',
                yaml: `title: THE FORCE DIAGRAM
split: 0.5
camera: { view: top, fit: [LO, HI] }
slides:
  - title: NODES CLOSE POLYGONS
    steps:
      - say: 'Four bars push on node 1.'
        do:
          - add: [{ id: b0, line: [s1, n1] }]`,
                laptopFrame: 'presentations/mcp/laptop-frame.png?v=6',
                gif: 'presentations/mcp/tna-interactive.gif?v=1',
                url: 'https://petrasvestartas.github.io/session/?stage=thrust-network_analysis_horizontal_equilibrium',
                hint: 'Click to open TNA interactive viewer ↗',
              },
            },
            {
              key: 'workspace-slide',
              alt: 'Zero-install browser workspace combining the BRG Library, BRG Terminal, and JupyterLite in one screen with Claude, Gemini, and Kimi support.',
              workspaceSlide: {
                laptopFrame: 'presentations/mcp/laptop-frame.png?v=6',
                screen: 'presentations/mcp/workspace-screen.jpg?v=2',
                url: 'library.html#/notebook',
              },
            },
            { src: 'presentations/mcp/slide-12.png?v=7', alt: 'Connect (App, Terminal, VS Code) → Ground (brg_papers, brg_theory, brg_framework, brg_presentation) → Reproduce (COMPAS code implementations, connection with your own workflow, learning using Jupyter notebooks, new research lines).' },
          ],
        },
        items: [
          'LLM fundamentals: prompts, context, tools and agents',
          'Model Context Protocol (MCP): clients, tools and resources',
          'BRG library and knowledge as grounded context',
          'COMPAS geometry and structural solvers as callable tools',
          'Notebook generation and reproducible computational workflows',
          'Evaluation, limitations and responsible use',
        ],
      },
      resources: {
        lead: 'The existing BRG and COMPAS infrastructure.',
        items: [
          'BRG Library: books, chapters and figures',
          'BRG MCP server: searchable knowledge and structural tools',
          'COMPAS core: geometry, data structures and exchange',
          'compas_ags, compas_fd, compas_dr and compas_tna',
          'Jupyter + BRG: browser notebooks and terminal',
        ],
      },
      submission: {
        lead: 'A working LLM workflow grounded in BRG and COMPAS.',
        items: [
          'A question answered from traceable BRG sources',
          'A structural object generated through MCP tools',
          'A runnable Jupyter notebook with reproducible results',
          'A short evaluation of accuracy and limitations',
        ],
      },
    },
    {
      n: 2, color: '#5552bb', ects: 1, hours: 30, weeks: 'Weeks 3–4',
      title: 'Computational Structural Design with COMPAS',
      short: 'Computational Structural Design',
      logo: 'slide03-icon03.svg',
      focus: [
        { logo: 'slide06-icon01.svg', label: 'COMPAS', sub: ['Primitives', 'Data', 'Data Exchange', 'Geometry', 'Data Structures'] },
        { logo: 'slide06-icon02.svg', label: 'AEC Formats', sub: ['IFC', 'Model'] },
        { logo: 'slide06-icon03.svg', label: 'Solvers', sub: ['Matrix Decomposition', 'Optimization Solvers'] },
        { logo: 'slide06-icon04.svg', label: 'AI Connectors', sub: ['LLM', 'Agents', 'MCP', 'Skills'] },
      ],
      contents: {
        lead: 'Mathematical and geometrical foundations, and why each one is needed.',
        items: [
          'Mathematical and geometrical foundations',
          'Math versus freeform geometrical descriptions',
          'Algorithms: how a design intent becomes a procedure',
          'Mesh with connectivity, and its matrices',
          'Dot and cross products, and where they are used',
          'Matrix decomposition inside solvers',
          'Graphs: when to use one, and how it is formulated',
          'Optimisation solvers and automatic differentiation',
        ],
      },
      resources: {
        lead: 'One course repo, one framework, one installation guide.',
        items: [
          'GKR course repo: lectures, assignments, roadmap',
          'compas.dev: getting started + API reference',
          'Installation guide, this repo',
          'Python cheat sheet & reference',
          'Book: Geometric Computation',
          'Rhino Python guide / RhinoCommon API',
          'BRG-teaching workshops',
        ],
      },
      submission: {
        lead: 'The hand-drawn 2D topics, now coded.',
        notebookResources: {
          text: 'Run these Python tutorials in the embedded Jupyter + BRG workspace. Start with small COMPAS examples, then work through data exchange, geometry, data structures and solvers. Structural exercises extend the foundations.',
          tutorials: window.CAS_NOTEBOOKS || [],
          links: [
            { label: 'Open COMPAS notebook workspace', url: 'library.html#/notebook' },
            { label: 'Official COMPAS notebook examples', url: 'https://compas.dev/compas-jupyterlite/lab/index.html' },
          ],
        },
        items: [
          'Warm-ups: brick wall, point grid',
          'Funicular line through 2–3 points',
          'Truss builder with member force data',
          'Final project: one classic construction as a parametric script',
        ],
      },
    },
    {
      n: 3, color: '#7750c1', ects: 1, hours: 30, weeks: 'Weeks 5–6',
      title: 'Graphic Statics',
      logo: 'slide03-icon04.svg',
      focus: [
        { logo: 'slide07-icon01.svg', label: 'Cables and arches' },
        { logo: 'slide07-icon02.svg', label: 'Trusses' },
        { logo: 'slide07-icon03.svg', label: 'compas_ags' },
      ],
      contents: {
        lead: 'The hand constructions rebuilt as code.',
        items: [
          'Form and force diagrams, reciprocity in code',
          'Equilibrium set up from graph data',
          'Forces and geometry modified, force diagrams computed',
          'Strut-and-tie thinking for load paths',
        ],
      },
      resources: {
        lead: 'Packages, plugins and GitBooks.',
        items: [
          'compas_ags: algebraic graphic statics',
          'compas-IGS: graphic statics in Rhino',
          'Gitbook: Computational Graphic Statics',
          'eQUILIBRIUM views as starter code',
        ],
      },
      submission: {
        lead: 'Drawn by hand first, then reproduced and verified in code.',
        items: [
          'Three eQUILIBRIUM views re-implemented as scripts',
          'An arch or truss sized for given loads',
        ],
      },
    },
    {
      n: 4, color: '#934abd', ects: 1, hours: 30, weeks: 'Weeks 7–8',
      title: 'Form Finding',
      logo: 'slide03-icon05.svg',
      focus: [
        { logo: 'slide08-icon01.svg', label: 'Force density' },
        { logo: 'slide08-icon02.svg', label: 'Dynamic relaxation' },
        { logo: 'slide08-icon03.svg', label: 'Form finding' },
      ],
      contents: {
        lead: 'Nets and membranes.',
        presentation: {
          label: 'Force density and HiLo presentation',
          slides: [
            {
              key: 'fd-history',
              alt: 'Historical references of the force density method from Shell Structures for Architecture: the cable net roofs of the Munich Olympic Park of 1972, a soap film form finding model by Frei Otto, the Multihalle in Mannheim and its first linear force density result by Gründig and Schek.',
              gallery: {
                title: 'Origins',
                rows: [2, 2],
                items: [
                  { image: 'presentations/fd/book/munich-olympic-roofs.jpg', width: 958, height: 638, caption: 'Munich Olympic roofs, 1972' },
                  { image: 'presentations/fd/book/otto-soap-film.jpg', width: 969, height: 587, caption: 'Frei Otto, soap film model' },
                  { image: 'presentations/fd/book/multihalle.jpg', width: 963, height: 645, caption: 'Multihalle Mannheim, 1975' },
                  { image: 'presentations/fd/book/multihalle-linear.jpg', width: 856, height: 888, caption: 'First linear force density net, 1974' },
                ],
                credit: 'Adriaenssens, Block, Veenendaal and Williams (eds.), Shell Structures for Architecture, 2014: Figs. 0.5, 4.9, 12.1 and 12.12.',
              },
            },
            {
              key: 'fd-formfinder-gitbook',
              alt: 'The COMPAS FormFinder manual on GitBook, shown on a clickable laptop, with direct links to its theory, tutorial and examples pages.',
              interactiveDrawing: {
                methodTitle: 'COMPAS FormFinder GitBook',
                methodSub: 'manual',
                presentations: [
                  { title: 'Force density method: theory', url: 'https://blockresearchgroup.gitbook.io/compas-fofin/theoretical-background/force-densities-method' },
                  { title: 'Tutorial', url: 'https://blockresearchgroup.gitbook.io/compas-fofin/introduction/tutorial', active: true },
                  { title: 'Examples: tensile, prestressed', url: 'https://blockresearchgroup.gitbook.io/compas-fofin/examples-basic/tensile-form-active/mechanically-prestressed' },
                  { title: 'Examples: compressive', url: 'https://blockresearchgroup.gitbook.io/compas-fofin/examples-basic/compressive-form-active' },
                  { title: 'Advanced: curve and line constraints', url: 'https://blockresearchgroup.gitbook.io/compas-fofin/examples-advanced/curve-constraints-geometry-generation' },
                ],
                laptopFrame: 'presentations/mcp/laptop-frame.png?v=6',
                gif: 'presentations/fd/fofin/formfinder-screen.jpg',
                url: 'https://blockresearchgroup.gitbook.io/compas-fofin',
                hint: 'blockresearchgroup.gitbook.io/compas-fofin ↗',
              },
            },
            {
              key: 'fd-topologies',
              alt: 'Topologies form found with force densities in COMPAS FormFinder: a hypar, a conical net, a wave, hanging catenary cables, a corrugated catenary arch, and a shell found with curve constraints.',
              gallery: {
                title: 'Topologies',
                rows: [3, 3],
                items: [
                  { image: 'presentations/fd/fofin/hypar.jpg', width: 755, height: 434, caption: 'Hypar' },
                  { image: 'presentations/fd/fofin/conical.jpg', width: 755, height: 581, caption: 'Conical' },
                  { image: 'presentations/fd/fofin/wave.jpg', width: 755, height: 526, caption: 'Wave' },
                  { image: 'presentations/fd/fofin/catenary-cables.jpg', width: 2000, height: 767, caption: 'Catenary cables' },
                  { image: 'presentations/fd/fofin/corrugated-arch.jpg', width: 2000, height: 1436, caption: 'Corrugated arch' },
                  { image: 'presentations/fd/fofin/curve-constraints.jpg', width: 2000, height: 1936, caption: 'Curve constraints' },
                ],
                credit: 'COMPAS FormFinder manual, Block Research Group, 2025.',
              },
            },
            {
              key: 'hilo-case-study',
              alt: 'A rendering of the HiLo unit on top of the NEST building in Dübendorf, beside four points on how its cable net formwork was found with force densities.',
              caseStudy: {
                image: 'presentations/fd/hilo/nest-render.jpg',
                imageAlt: 'Rendering of the HiLo research unit with its doubly curved shell roof on top of the NEST building.',
                credit: 'Méndez Echenagucia et al., Structures, 2019: Fig. 1.',
                title: 'HiLo, NEST, Dübendorf',
                points: [
                  'Concrete sandwich shell, 7 by 17 m, five supports',
                  'Formwork: reusable cable net and fabric',
                  'Net form found from eleven force densities',
                  'Prototype 2017, roof 2021',
                ],
              },
            },
            {
              key: 'hilo-net',
              alt: 'HiLo: the force densities interpolated from eleven values, the cable net pattern, and the net rebuilt with compas_fd from the HiLo CAD model, every cable coloured by its force.',
              gallery: {
                title: 'HiLo: the net',
                items: [
                  { image: 'presentations/fd/hilo/force-densities.jpg', width: 787, height: 892, caption: 'Eleven force densities, 1.9 to 19.6 kN/m' },
                  { image: 'presentations/fd/hilo/cable-net.jpg', width: 2001, height: 1029, caption: 'Cable net' },
                  { image: 'presentations/fd/hilo/fd-scheme.png?v=2', width: 1846, height: 1078, caption: 'Rebuilt with compas_fd, coloured by force: 0.9 to 107.6 kN' },
                ],
                credit: 'Veenendaal et al., Journal of the IASS, 2017: Fig. 8. Méndez Echenagucia et al., Structures, 2019: Fig. 5. Rebuild from the HiLo CAD model: brg_framework, fd example 16_hilo_roof.',
              },
            },
            {
              key: 'hilo-construction',
              alt: 'HiLo construction: a cable net mock-up, the 2017 prototype shell on props, the cable net on the NEST roof seen from above, the tensioned fabric on the net, the roof shell with its formwork removed, and the finished unit.',
              gallery: {
                title: 'HiLo: construction',
                rows: [3, 3],
                items: [
                  { image: 'presentations/fd/hilo/net-mockup.jpg', width: 1920, height: 1080, caption: 'Cable net mock-up' },
                  { image: 'presentations/fd/hilo/prototype-shell.jpg', width: 2000, height: 1335, caption: 'Prototype shell, 2017' },
                  { image: 'presentations/fd/hilo/net-drone.jpg', width: 2000, height: 1334, caption: 'Cable net on the NEST roof' },
                  { image: 'presentations/fd/hilo/fabric-formwork.jpg', width: 1730, height: 1153, caption: 'Fabric on the tensioned net' },
                  { image: 'presentations/fd/hilo/roof-shell.jpg', width: 2000, height: 1333, caption: 'Roof shell, formwork removed' },
                  { image: 'presentations/fd/hilo/finished.jpg', width: 2000, height: 1125, caption: 'HiLo, 2021' },
                ],
                credit: 'Block Research Group, ETH Zurich. Photos: Michael Lyrenmann (prototype shell), Juney Lee (net from above).',
              },
            },
            {
              key: 'knitcandela',
              alt: 'KnitCandela, Mexico City, 2018: the tensioned cable net and knitted textile formwork on minimal scaffolding, the finished shell in the MUAC courtyard, and a top view showing its radial symmetry.',
              gallery: {
                title: 'KnitCandela, Mexico City, 2018',
                items: [
                  { image: 'presentations/fd/knitcandela/formwork.jpg', width: 1845, height: 1059, caption: 'Cable net and knitted formwork' },
                  { image: 'presentations/fd/knitcandela/shell.jpg', width: 1893, height: 1896, caption: 'Finished shell' },
                  { image: 'presentations/fd/knitcandela/fd-scheme.png', width: 1073, height: 820, caption: 'Rebuilt with compas_fd, coloured by force: 0.1 to 1.1 kN' },
                ],
                credit: 'Popescu et al., Structures, 2021: Fig. 14 (photo Maria Verhulst). Popescu et al., FABRICATE 2020: Fig. 1. Rebuild: brg_framework, fd example 17_knitcandela.',
              },
            },
            {
              key: 'fd-references',
              alt: 'References for the force density method, HiLo and the BRG prototypes, with links to the library, the papers, the manuals and the code.',
              references: {
                title: 'References',
                groups: [
                  { title: 'Origins', items: [
                    { title: 'Shell Structures for Architecture, ch. 6: Force density method, design of a timber shell', source: 'Linkwitz, in Adriaenssens, Block, Veenendaal and Williams (eds.), 2014', url: 'library.html#/b/force-density-linkwitz/01-force-density-method.md' },
                    { title: 'Shell Structures for Architecture, ch. 12: Nonlinear force density method', source: 'Linkwitz and Veenendaal, 2014', url: 'library.html#/b/force-density-linkwitz/112-chapter-12-nonlinear-force-density-method.md' },
                    { title: 'The force density method for form finding and computation of general networks', source: 'Schek, CMAME 3, 1974', url: 'https://doi.org/10.1016/0045-7825(74)90045-0' },
                    { title: 'Einige Bemerkungen zur Berechnung von vorgespannten Seilnetzkonstruktionen', source: 'Linkwitz and Schek, Ingenieur-Archiv 40, 1971', url: 'https://doi.org/10.1007/BF00532146' },
                  ] },
                  { title: 'HiLo & KnitCandela', items: [
                    { title: 'Structural design of the flexibly formed, mesh reinforced concrete sandwich shell roof of NEST HiLo', source: 'Veenendaal et al., Journal of the IASS, 2017', url: 'library.html#/b/brg-publications/papers/paper-2017-veenendaal-structural-design-of-the-flexibly-formed-mesh-reinforced-con/paper.md' },
                    { title: 'A cable net and fabric formwork system for the construction of concrete shells: a full scale prototype', source: 'Méndez Echenagucia et al., Structures, 2019', url: 'library.html#/b/brg-publications/papers/paper-2019-mendez-echenagucia-a-cable-net-and-fabric-formwork-system-for-the-construction/paper.md' },
                    { title: 'Structural design, digital fabrication and construction of the KnitCandela shell', source: 'Popescu et al., Structures, 2021', url: 'library.html#/b/brg-publications/papers/paper-2021-popescu-structural-design-digital-fabrication-and-construction-of-th/paper.md' },
                    { title: 'KnitCandela: challenging the construction, logistics, waste and economy of concrete shell formworks', source: 'Popescu et al., FABRICATE, 2020', url: 'library.html#/b/brg-publications/papers/paper-2020-popescu-knitcandela-challenging-the-construction-logistics-waste-and/paper.md' },
                  ] },
                  { title: 'Manual & code', items: [
                    { title: 'COMPAS FormFinder manual (gitbook)', source: 'Block Research Group', url: 'https://blockresearchgroup.gitbook.io/compas-fofin' },
                    { title: 'compas_fd', source: 'Block Research Group, GitHub', url: 'https://github.com/BlockResearchGroup/compas_fd' },
                    { title: 'HiLo roof cable net, force density rebuild', source: 'brg_framework, GitHub', url: 'https://github.com/petrasvestartas/brg_framework/blob/main/server/src/brg_mcp/fd/10_compas/16_hilo_roof.md' },
                    { title: 'KnitCandela cable net, force density rebuild', source: 'brg_framework, GitHub', url: 'https://github.com/petrasvestartas/brg_framework/blob/main/server/src/brg_mcp/fd/10_compas/17_knitcandela.md' },
                  ] },
                ],
              },
            },
          ],
        },
        presentations: [
          {
            label: 'Force density method, interactive',
            slides: [
                {
                  key: 'fd-interactive',
                  alt: 'Interactive Force Density presentations (5 clickable decks) displayed beside a large clickable laptop.',
                  interactiveDrawing: {
                    methodTitle: 'FD · Interactive Drawings',
                    methodSub: '5 decks',
                    presentations: [
                      { title: 'Static Equilibrium (Cosines)', url: 'https://petrasvestartas.github.io/session/?stage=equilibrium' },
                      { title: 'Single-Node & 5-Node Equations', url: 'https://petrasvestartas.github.io/session/?stage=force-density', active: true },
                      { title: 'Force Density Matrices', url: 'https://petrasvestartas.github.io/session/?stage=force-density-matrices' },
                      { title: 'Jacobian & Matrix Derivation', url: 'https://petrasvestartas.github.io/session/?stage=force-density-derivation' },
                      { title: 'Materialization & Cut Lengths', url: 'https://petrasvestartas.github.io/session/?stage=force-density-materialization' },
                    ],
                    laptopFrame: 'presentations/mcp/laptop-frame.png?v=6',
                    gif: 'presentations/mcp/fd-interactive.gif?v=1',
                    url: 'https://petrasvestartas.github.io/session/?stage=force-density',
                    hint: 'Click to open FD interactive viewer ↗',
                  },
                },
            ],
          },
        ],
        items: [
          'Force density method, Schek 1974: force-length ratios',
          'Boundary conditions and constraints',
          'Dynamic relaxation with kinetic damping',
          'When to use which solver',
          'Tensile surfaces and cable-net formworks',
        ],
      },
      resources: {
        lead: 'Packages, plugins and GitBooks.',
        items: [
          'compas_fd: force density',
          'compas_dr: dynamic relaxation',
          'compas-FoFin: FormFinder in Rhino',
          'Gitbook: COMPAS FormFinder',
          'BRG demonstrator case material: KnitCandela, HiLo',
        ],
      },
      submission: {
        lead: 'A form-found tension structure, with the solver choice justified.',
        items: [
          'A saddle net and a cable-net canopy',
          'FD and DR compared on the same problem',
          'Equilibrium verified in code, in a notebook',
        ],
      },
    },
    {
      n: 5, color: '#ae4bb2', ects: 1, hours: 30, weeks: 'Weeks 9–10',
      title: 'Thrust Network Analysis',
      logo: 'slide03-icon06.svg',
      focus: [
        { logo: 'slide09-icon01.svg', label: 'Thrust Network Analysis' },
        { logo: 'slide09-icon02.svg', label: 'Thrust Network Optimization' },
        { logo: 'slide09-icon03.svg', label: 'Discrete Element Modelling' },
      ],
      contents: {
        lead: 'From thrust network to buildable vault.',
        presentation: {
          label: 'MADA tile vault presentation',
          slides: [
            {
              key: 'history-references',
              alt: 'Historical references of tile vaulting: a Catalan mason building a tile stair, a Guastavino apartment building section with tile floors, Guastavino on a new arch at the Boston Public Library, tile rib arches under construction in Madrid around 1945, and the Guastavino Rib and Dome System cross section of 1902.',
              gallery: {
                title: 'Tile vaulting: historical references',
                items: [
                  { image: 'presentations/tna/history/catalan-stair.jpg', width: 391, height: 567, caption: 'Catalan mason, tile stair, ca. 1951' },
                  { image: 'presentations/tna/history/manhattan-apartments-section.jpg', width: 496, height: 368, caption: 'Guastavino apartments, New York, 1883' },
                  { image: 'presentations/tna/history/boston-public-library.jpg', width: 920, height: 752, caption: 'Guastavino on an arch, Boston, 1889' },
                  { image: 'presentations/tna/history/moya-cross-arch-ribs.jpg', width: 877, height: 668, caption: 'Tile rib arches built first, Luis Moya, Madrid, ca. 1945' },
                  { image: 'presentations/tna/history/guastavino-rib-dome.jpg', width: 680, height: 344, caption: 'Guastavino Rib and Dome System, cross section, New York, 1902' },
                ],
                rows: [3, 2],
                credit: 'Truñó ca. 1951, in López López et al. 2019, Fig. 1. Brickbuilder 1901, in Tarragó (ed.), Guastavino Co., 2002, Fig. 26. Ochsendorf, Guastavino Vaulting, 2010, Fig. 2.9. Guastavino/Collins Collection, Avery Library, in Block et al. 2010. Huerta 2019, Guastavino Tile Vaults: The Long Migration of a Building Technique, Fig. 14.',
              },
            },
            {
              key: 'mada-ribbed-tile-vault',
              alt: 'The MADA ribbed tile vault in Melbourne beside the steps that take it from a TNA form diagram in plan to falsework, ribs and tile layers.',
              caseStudy: {
                image: 'presentations/tna/mada-vault.jpg',
                imageAlt: 'The MADA ribbed tile vault: red tile ribs and vaulted fills springing from the floor and a wall in an exhibition space.',
                credit: 'MADA vault, Melbourne, 2013. Photo: Peter Bennetts. Block et al., FABRICATE 2014.',
                title: 'Thrust Network Analysis in the MADA vault',
                points: [
                  'Compression-only form found with TNA in RhinoVAULT',
                  'Form diagram drawn in plan, projected to the ground',
                  'Ribs straight in plan, each in a vertical plane',
                  'Springing from the floor and a wall, two open octagons',
                  'Vertical stud-wall falsework set on a 1:1 plan',
                  'Ribs first: three tile layers on the falsework',
                  'Fills: two thin tile layers built in space',
                ],
              },
            },
            {
              key: 'mada-tna-compas-viewer',
              alt: 'compas_viewer showing the MADA thrust network over its form diagram, and the force diagram beside it, every edge coloured by its horizontal force.',
              step: {
                title: 'The MADA thrust network in compas_viewer',
                image: 'presentations/tna/mada-tna-compas-viewer.png',
                link: { label: '01_tna_form_finding.py', url: 'https://github.com/petrasvestartas/template_tiling/blob/main/examples/mada/01_tna_form_finding.py' },
              },
            },
            { key: 'mada-step-form_on_floor', alt: 'MADA vault: form diagram on the floor.', step: { title: 'Form diagram on the floor', image: 'presentations/tna/steps/02a_form_on_floor.jpg?v=9' } },
            { key: 'mada-step-network_in_3d', alt: 'MADA vault: thrust network lifted from the plan.', step: { title: 'Thrust network lifted from the plan', image: 'presentations/tna/steps/02b_network_in_3d.jpg?v=9' } },
            { key: 'mada-step-arches', alt: 'MADA vault: rib arches.', step: { title: 'Rib arches', image: 'presentations/tna/steps/02c_arches.jpg?v=9' } },
            { key: 'mada-step-falsework', alt: 'MADA vault: falsework.', step: { title: 'Falsework', image: 'presentations/tna/steps/02d_falsework.jpg?v=9' } },
            { key: 'mada-step-ribs', alt: 'MADA vault: ribs.', step: { title: 'Ribs', image: 'presentations/tna/steps/03_ribs.jpg?v=9' } },
            { key: 'mada-step-surface_between', alt: 'MADA vault: surfaces between the ribs.', step: { title: 'Surfaces between the ribs', image: 'presentations/tna/steps/04_surface_between.jpg?v=9' } },
            { key: 'mada-step-surface_on_top', alt: 'MADA vault: surface on top of the ribs.', step: { title: 'Surface on top of the ribs', image: 'presentations/tna/steps/05_surface_on_top.jpg?v=9' } },
            { key: 'mada-step-field_between', alt: 'MADA vault: one-way flush-start course fields between the ribs.', step: { title: 'Field between the ribs', image: 'presentations/tna/steps/06_field_between.jpg?v=14' } },
            { key: 'mada-step-field_on_top', alt: 'MADA vault: globally smooth seam-free course field on top of the ribs.', step: { title: 'Field on top of the ribs', image: 'presentations/tna/steps/07_field_on_top.jpg?v=14' } },
            { key: 'mada-step-stripes_between', alt: 'MADA vault: one-way parallel course stripes between the ribs.', step: { title: 'Stripes between the ribs', image: 'presentations/tna/steps/08_stripes_between.jpg?v=14' } },
            { key: 'mada-step-stripes_on_top', alt: 'MADA vault: continuous seam-free course stripes on top of the ribs.', step: { title: 'Stripes on top of the ribs', image: 'presentations/tna/steps/09_stripes_on_top.jpg?v=14' } },
            { key: 'mada-step-tiles_layer_1', alt: 'MADA vault: tile layer 1 with smooth rib bends and symmetric mitred nodes.', step: { title: 'Tile layer 1', image: 'presentations/tna/steps/10_tiles_layer_1.jpg?v=14' } },
            { key: 'mada-step-tiles_layer_2', alt: 'MADA vault: tile layer 2 with smooth rib nodes, over-extended courses and flush corner closer pieces.', step: { title: 'Tile layer 2', image: 'presentations/tna/steps/11_tiles_layer_2.jpg?v=14' } },
            { key: 'mada-step-tiles_layer_3', alt: 'MADA vault: tile layer 3 with globally smooth seam-free arch courses, over-extended boundaries and zero missing corner triangles.', step: { title: 'Tile layer 3', image: 'presentations/tna/steps/12_tiles_layer_3.jpg?v=14' } },
            { key: 'mada-step-tiles_all', alt: 'MADA vault: all three tile layers assembled on falsework (6,074 tiles, 0 collisions).', step: { title: 'All tiles', image: 'presentations/tna/steps/13_tiles_all.jpg?v=14' } },
            {
              key: 'mada-mesh-abc',
              alt: 'MADA ribbed tile vault mesh workflow in orthographic view: (a) welded CGAL triangulated mesh, (b) smooth opening-closed C2 unit-speed arch course field and stripes, (c) 3-layer collision-free masonry tiling (6,074 tiles, 0 collisions).',
              step: {
                title: 'MADA vault (mesh workflow): welded mesh, smooth seam-free course field & 3-layer tiling',
                image: 'presentations/tna/catalan/04_mada_mesh_abc.jpg?v=15',
                link: { label: '04_tiling.py', url: 'https://github.com/petrasvestartas/template_tiling/blob/main/examples/mada/04_tiling.py' },
              },
            },
            {
              key: 'mada-layers-angles',
              alt: 'MADA ribbed tile vault brick layers inspected from four orthographic views: 3/4 front orthographic, underside soffit view showing mitred ribs and one-way flush-start infills, exploded 3-layer stack, and orthographic plan view showing both openings and all five flat floor feet.',
              step: {
                title: 'MADA pavilion brick layers — orthographic front, soffit, exploded stack & plan view',
                image: 'presentations/tna/catalan/09_mada_layers_angles.jpg?v=15',
              },
            },
            {
              key: 'catalan-gallery-nurbs',
              alt: 'Catalan and Guastavino masonry gallery (a): 17 rational and bicubic NURBS surfaces with (u, v) isocurves and trimmed outlines.',
              step: {
                title: 'Catalan & Guastavino gallery — (a) underlying NURBS surfaces',
                image: 'presentations/tna/catalan/01_gallery_nurbs.jpg?v=15',
                link: { label: '07_catalan_vault_gallery.py', url: 'https://github.com/petrasvestartas/template_tiling/blob/main/examples/mada/07_catalan_vault_gallery.py' },
              },
            },
            {
              key: 'catalan-gallery-fields',
              alt: 'Catalan and Guastavino masonry gallery (b): course scalar fields, red user-controlled borders, ribs, mitres, oculus and step guides, and course stripes.',
              step: {
                title: 'Catalan & Guastavino gallery — (b) course fields, user controls & stripes',
                image: 'presentations/tna/catalan/02_gallery_fields_controls.jpg?v=15',
              },
            },
            {
              key: 'catalan-gallery-tiling',
              alt: 'Catalan and Guastavino masonry gallery (c): 16,385 collision-free masonry tiles across all 17 vaults and stairs.',
              step: {
                title: 'Catalan & Guastavino gallery — (c) 16,385 collision-free masonry tiles',
                image: 'presentations/tna/catalan/03_gallery_tiling.jpg?v=15',
              },
            },
            {
              key: 'catalan-groin-cloister-abc',
              alt: 'Cross groin vault (#5) and cloister pavilion vault (#6): (a) NURBS webs, (b) border-aligned fields and 45 degree mitre seams, (c) 5.8 mm mitred tiling.',
              step: {
                title: 'Cross groin & cloister vaults — (a) NURBS, (b) border fields & mitre seams, (c) tiling',
                image: 'presentations/tna/catalan/05_groin_cloister_abc.jpg?v=15',
              },
            },
            {
              key: 'catalan-gothic-sail-abc',
              alt: 'Gothic ribbed Catalan vault (#10) and catenary sail vault (#3): (a) NURBS surfaces, (b) fields, ribs and boundary lips, (c) 2-layer tiling.',
              step: {
                title: 'Gothic ribbed & catenary sail vaults — (a) NURBS, (b) fields & ribs, (c) tiling',
                image: 'presentations/tna/catalan/06_gothic_sail_abc.jpg?v=15',
              },
            },
            {
              key: 'catalan-stairs-abc',
              alt: 'Catalan and Guastavino stairs (#8 helicoidal, #16 parabolic 1886 patent, #17 U-turn): (a) NURBS soffits, (b) fields and step planes, (c) soffit tiles, brick risers, spandrel and treads.',
              step: {
                title: 'Catalan & Guastavino stairs — (a) NURBS soffits, (b) fields & step planes, (c) masonry assembly',
                image: 'presentations/tna/catalan/07_stairs_abc.jpg?v=15',
              },
            },
            {
              key: 'guastavino-stairs-atlas-9',
              alt: 'Complete 9-topology Guastavino and Catalan masonry staircase atlas: Patent 336,047 cellular ramp, St. Paul L-turn pendentive, Second Battery 3-flight spring-arch, Baker Hall racetrack balustrade, Batllo 360-degree square well, Union Club circular helicoid, St. John tight 540-degree spiral, Buffalo elliptical helicoid, and Bristol imperial bifurcated stair.',
              step: {
                title: 'Guastavino & Catalan stair atlas — all 9 historical topologies (NURBS & 0-collision masonry)',
                image: 'presentations/tna/catalan/14_guastavino_stairs_atlas_9.jpg?v=15',
                link: { label: 'guastavino_stairs.py', url: 'https://github.com/petrasvestartas/template_tiling/blob/main/tools/tiling/stereotomy/guastavino_stairs.py' },
              },
            },
            {
              key: 'catalan-freeform-domes-abc',
              alt: 'Funicular pavilion (#9) and herringbone dome (#11): (a) NURBS shells, (b) geodesic and chevron fields with oculus rim control, (c) 2-layer tiling.',
              step: {
                title: 'Funicular pavilion & herringbone dome — (a) NURBS shells, (b) fields & controls, (c) tiling',
                image: 'presentations/tna/catalan/08_freeform_domes_abc.jpg?v=15',
              },
            },
            {
              key: 'tiling-algorithms-comparison',
              alt: 'Visual comparison of four surface-tiling algorithms: Boundary First Flattening (BFF), Signed Heat Method (SHM), PoliBrick curve and alphabetic grammar, and Chebyshev geodesic brick marching.',
              step: {
                title: 'Surface-tiling algorithms compared — BFF, Signed Heat, PoliBrick & Geodesic Marching',
                image: 'presentations/tna/catalan/10_algorithms_comparison.jpg?v=15',
                link: { label: '06_bff_comparison.py', url: 'https://github.com/petrasvestartas/template_tiling/blob/main/examples/mada/06_bff_comparison.py' },
              },
            },
            {
              key: 'single-brick-laying-steps',
              alt: 'Step-by-step geometric process of laying a single brick on a curved surface: tangent frame alignment, yaw and tangent-plane parallel transport, arc-length stagger and radial layers, AABB and SAT collision check, bisecting cutting plane, and border clipping.',
              step: {
                title: 'Single-brick laying geometry — 6 steps from tangent frame to border clipping',
                image: 'presentations/tna/catalan/11_single_brick_laying_steps.jpg?v=15',
                link: { label: 'stereotomy/', url: 'https://github.com/petrasvestartas/template_tiling/tree/main/tools/tiling/stereotomy' },
              },
            },
            {
              key: 'brick-laying-paper-diagrams',
              alt: 'Geometric primitives from the brick-laying papers: 16-neighbor relative offset lattice (Rajabzadeh & Sassone Table 1), alphabetic pattern grammar with S gap slots and T/F masks (PoliBrick), bisect vs priority collision cutting modes, and tangent-plane parallel transport on a curved shell.',
              step: {
                title: 'Brick-laying paper primitives — 16-neighbor lattice, grammar, cutting modes & transport',
                image: 'presentations/tna/catalan/13_paper_diagrams_brick_laying.jpg?v=15',
                link: { label: '01_polibrick_and_brickpattern_gallery.py', url: 'https://github.com/petrasvestartas/template_tiling/blob/main/examples/stereotomy/01_polibrick_and_brickpattern_gallery.py' },
              },
            },
            {
              key: 'stereotomy-cpp-family',
              alt: 'C++23 Laika stereotomy family and COMPAS API from simple bonds to multi-layer vaults: Flemish bond, running stretcher bond, hypar saddle herringbone, Novi Ligure 2-layer alphabetic grammar, 4-web cross groin bisect mitres, and closed-ring dome.',
              step: {
                title: 'C++23 Laika stereotomy family & COMPAS API — simple bonds to multi-layer vaults',
                image: 'presentations/tna/catalan/16_stereotomy_cpp_family.jpg?v=18',
                link: { label: 'compas_bridge.py', url: 'https://github.com/petrasvestartas/template_tiling/blob/main/tools/tiling/stereotomy/compas_bridge.py' },
              },
            },
            {
              key: 'sota-curved-tiling',
              alt: 'State-of-the-art curved-surface stereotomy family in C++23 Laika and COMPAS: tapered cut-stone voussoirs on catenary sail vault, Abeille topological interlocking blocks, equal-edge-length Chebyshev net on freeform dome, Lloyd-relaxed hexagonal Voronoi masonry on mixed-curvature wave shell, asymptotic courses on hypar saddle, and principal-curvature courses.',
              step: {
                title: 'State-of-the-art curved stereotomy — voussoirs, Abeille interlocking, Chebyshev, Voronoi & curvature nets',
                image: 'presentations/tna/catalan/17_sota_curved_tiling.jpg?v=18',
                link: { label: 'sota_tiling.cpp', url: 'https://github.com/petrasvestartas/template_tiling/blob/main/tools/tiling/stereotomy/cpp/sota_tiling.cpp' },
              },
            },
            {
              key: 'chayou-tiling-pattern',
              alt: 'Chaoyu Du (IASS 2023) MILP optimal brick-pairing and template-tiling on freeform QuadriFlow shell: recovered 411-quad shell, MILP max-coverage (205 bricks + 1 half-brick), MILP running bond on DR shell (0 interior cuts), MILP herringbone on DR shell (0 interior cuts), geodesic stretcher courses, and C++23 Chebyshev stereotomy.',
              step: {
                title: 'MILP optimal brick-pairing (Du, Van Mele & Block, 2023) — QuadriFlow shell, running bond & herringbone',
                image: 'presentations/tna/catalan/18_chayou_tiling_pattern.jpg?v=18',
                link: { label: '01_chayou_tiling_pattern_gallery.py', url: 'https://github.com/petrasvestartas/template_tiling/blob/main/examples/chayou_pattern/01_chayou_tiling_pattern_gallery.py' },
              },
            },
            {
              key: 'materialisation-chayou-mesh',
              alt: 'Rhino/Grasshopper funnel-vault materialisation study: 551-vertex triangulated funnel shell, 287 custom CGAL-dual voussoirs from materialisation.gh, standardized 2:1 Chaoyu MILP running bond and herringbone with smooth-surface tapered extrusion, Signed-Heat geodesic courses, and 3DM hypar saddle MILP herringbone.',
              step: {
                title: 'Funnel-vault materialisation — custom CGAL-dual voussoirs vs. standardized 2:1 MILP & Signed-Heat masonry',
                image: 'presentations/tna/catalan/19_materialisation_chayou_mesh.jpg?v=18',
                link: { label: '02_materialisation_3dm_tiling.py', url: 'https://github.com/petrasvestartas/template_tiling/blob/main/examples/chayou_pattern/02_materialisation_3dm_tiling.py' },
              },
            },
            {
              key: 'tiling-geometric-edge-cases',
              alt: 'Four geometric edge cases in curved masonry tiling: positive vs negative Gaussian curvature convergence and divergence, groin seam gaps vs 45-degree mitre clipping, skewed edge slivers vs border-aligned starts, and inward intrados pinching vs outward extrados fan-out.',
              step: {
                title: 'Geometric edge cases — curvature, seam mitres, border alignment & thick-brick fan-out',
                image: 'presentations/tna/catalan/12_geometric_edge_cases.jpg?v=15',
              },
            },
            {
              key: 'gif-cpp-stereotomy-params',
              alt: 'Animated sensitivity sweep of C++23 stereotomy parameters in orthographic view: (a) course yaw angle from 0 to 90 degrees, (b) bond grammar, brick unit dimensions and mortar joint width, and (c) groin vault collision culling modes and helicoidal, principal-curvature and asymptotic streamlines.',
              step: {
                title: 'Animated parameter sweep (C++23 stereotomy) — course yaw, bond grammar, unit scale & collision culling',
                image: 'presentations/tna/catalan/20_gif_cpp_stereotomy_params.gif?v=18',
                link: { label: 'generate_parameter_gifs.py', url: 'https://github.com/petrasvestartas/template_tiling/blob/main/examples/gifs/generate_parameter_gifs.py' },
              },
            },
            {
              key: 'gif-sdf-sources-sweep',
              alt: 'Animated sweep of Signed Distance and Signed Heat source placements on the two-lobed MADA shell: single west wall, single foot, dual south feet, all five supports (global Signed Heat), skylight opening rims, partitioned 5-support Voronoi fans, sharp 4-arm guides, and C2 vector-diffused 4-arm guides.',
              step: {
                title: 'Animated source sensitivity (Signed Distance & Signed Heat) — boundary guides, seams & C2 eikonal smoothing',
                image: 'presentations/tna/catalan/21_gif_sdf_sources_sweep.gif?v=18',
                link: { label: 'signed_distance.py', url: 'https://github.com/petrasvestartas/template_tiling/blob/main/tools/tiling/mada/signed_distance.py' },
              },
            },
            {
              key: 'gif-bff-flattening-params',
              alt: 'Animated sensitivity sweep of Boundary First Flattening (BFF) parameters: continuous boundary-curvature straightening from free conformal boundary to rectangular domain, 2D UV grid orientation, conformal area-distortion heatmap, and course-aligned joint trim repair.',
              step: {
                title: 'Animated flattening sensitivity (BFF conformal) — boundary straightening, UV orientation & 3D clash repair',
                image: 'presentations/tna/catalan/22_gif_bff_flattening_params.gif?v=18',
                link: { label: 'bff.py', url: 'https://github.com/petrasvestartas/template_tiling/blob/main/tools/tiling/mada/bff.py' },
              },
            },
            {
              key: 'gif-essential-masonry-milp-params',
              alt: 'Animated sweep of essential discrete and multi-layer masonry parameters: force-density Dynamic Relaxation inflation pressure and MILP pairing mode on Chaoyu QuadriFlow shell, quad cell resolution and flush boundary clipping on Rhino funnel vault, and 3-wythe Catalan assembly sequence.',
              step: {
                title: 'Animated masonry & MILP sensitivity — DR funicular pressure, pairing mode, quad scale & 3-wythe assembly',
                image: 'presentations/tna/catalan/23_gif_essential_masonry_milp_params.gif?v=18',
                link: { label: 'milp_pairing.py', url: 'https://github.com/petrasvestartas/template_tiling/blob/main/tools/tiling/chayou_pattern/milp_pairing.py' },
              },
            },
            {
              key: 'tna-references',
              alt: 'References: books, papers and code on tile vaulting, Thrust Network Analysis and the MADA vault, each a link.',
              references: {
                title: 'References',
                groups: [
                  { title: 'Books & Treatises', items: [
                    { title: 'Guastavino Vaulting: The Art of Structural Tile', source: 'Ochsendorf, 2010', url: 'library.html#/b/guastavino-vaulting-ochsendorf' },
                    { title: 'The Old World Builds the New: The Guastavino Company', source: 'Parks and Neumann, 1996', url: 'library.html#/b/guastavino-catalan-vault-parks-neumann' },
                    { title: 'Guastavino Co. (1885–1962): Catalogue of Works', source: 'Tarragó (ed.), 2002', url: 'library.html#/b/guastavino-catalogue-tarrago' },
                    { title: 'Las bóvedas de Guastavino en América', source: 'Huerta (ed.), Instituto Juan de Herrera, 2001', url: 'https://isbnsearch.org/isbn/9788497280075' },
                    { title: 'Construcción de bóvedas tabicadas', source: 'Truñó; ed. Huerta, González & Redondo, 2004', url: 'https://isbnsearch.org/isbn/9788497281300' },
                    { title: 'Arcos, bóvedas y cúpulas: geometría y equilibrio', source: 'Huerta, Instituto Juan de Herrera, 2004', url: 'https://isbnsearch.org/isbn/9788497281294' },
                    { title: 'Shell Structures for Architecture, ch. 6–7: Force density, TNA', source: 'Linkwitz, Block, Lachauer, Rippmann, 2014', url: 'library.html#/b/force-density-linkwitz' },
                  ] },
                  { title: 'Thrust Network Analysis & Tiling Algorithms', items: [
                    { title: 'Thrust Network Analysis: a new methodology for three-dimensional equilibrium', source: 'Block and Ochsendorf, 2007', url: 'library.html#/b/brg-publications/papers/paper-2007-block-thrust-network-analysis-a-new-methodology-for-three-dimensio/paper.md' },
                    { title: 'Three-dimensional funicular analysis of masonry vaults', source: 'Block and Lachauer, 2014', url: 'library.html#/b/brg-publications/papers/paper-2014-block-three-dimensional-funicular-analysis-of-masonry-vaults/paper.md' },
                    { title: 'RhinoVAULT: interactive vault design', source: 'Rippmann et al., 2012', url: 'library.html#/b/brg-publications/papers/paper-2012-rippmann-rhinovault-interactive-vault-design/paper.md' },
                    { title: 'A Heat Method for Generalized Signed Distance', source: 'Feng and Crane, ACM Trans. Graph. (SIGGRAPH), 2024', url: 'https://doi.org/10.1145/3658220' },
                    { title: 'Boundary First Flattening (BFF)', source: 'Sawhney and Crane, ACM Trans. Graph., 2017', url: 'https://doi.org/10.1145/3132705' },
                    { title: 'PoliBrick plugin as a parametric tool for digital stereotomy modelling', source: 'Pourfouladi, Pingaro and Valente, Computers & Structures, 2025', url: 'https://doi.org/10.1016/j.compstruc.2025.107722' },
                    { title: 'Brick Patterning on Free-Form Surfaces', source: 'Rajabzadeh and Sassone, Nexus Network Journal, 2017', url: 'https://doi.org/10.1007/s00004-016-0305-9' },
                    { title: 'Computational Tessellation of Freeform, Cut-Stone Vaults', source: 'Rippmann and Block, Nexus Network Journal, 2018', url: 'https://doi.org/10.1007/s00004-018-0383-y' },
                    { title: 'Designing Unreinforced Masonry Models', source: 'Panozzo, Block and Sorkine-Hornung, ACM Trans. Graph. (SIGGRAPH), 2013', url: 'https://doi.org/10.1145/2461912.2461958' },
                    { title: 'Design and Structural Optimization of Topological Interlocking Assemblies', source: 'Wang, Song, Isvoranu and Pauly, ACM Trans. Graph. (SIGGRAPH Asia), 2019', url: 'https://doi.org/10.1145/3355089.3356489' },
                    { title: 'Stripe Patterns on Surfaces', source: 'Knöppel, Crane, Pinkall and Schröder, ACM Trans. Graph. (SIGGRAPH), 2015', url: 'https://doi.org/10.1145/2767000' },
                    { title: 'Wire Mesh Design (Chebyshev Nets)', source: 'Garg et al., ACM Trans. Graph. (SIGGRAPH), 2014', url: 'https://doi.org/10.1145/2601097.2601106' },
                    { title: 'Tile patterning on free-form surfaces that reduces tile cutting', source: 'Du, Van Mele and Block, IASS, 2023', url: 'https://www.researchgate.net/publication/372692059' },
                    { title: 'Similarity-driven topology finding of surface patterns for structural design', source: 'Oval, Mesnil, Van Mele, Baverel and Block, Computer-Aided Design, 2024', url: 'https://doi.org/10.1016/j.cad.2024.103711' },
                  ] },
                  { title: 'Tile vaulting, Huerta & the MADA vault', items: [
                    { title: 'Guastavino Tile Vaults: The Long Migration of a Building Technique', source: 'Huerta, in Migration und Baukultur, Birkhäuser, 2019', url: 'https://doi.org/10.1515/9783035618419-013' },
                    { title: 'The Mechanics of Timbrel Vaults: A Historical Outline', source: 'Huerta, in Essays on the History of Mechanics, Birkhäuser, 2003', url: 'https://doi.org/10.1007/978-3-0348-8091-6_5' },
                    { title: 'Ribbed tile vaulting: innovation through two design-build workshops', source: 'Block et al., FABRICATE 2014', url: 'library.html#/b/brg-publications/papers/paper-2014-block-ribbed-tile-vaulting-innovation-through-two-design-build-wor/paper.md' },
                    { title: 'Pass me the mixing bucket: the Ribbed Catalan studio', source: 'Bayl-Smith et al., 2013', url: 'library.html#/b/brg-publications/papers/paper-2013-bayl-smith-pass-me-the-mixing-bucket-the-ribbed-catalan-studio-as-a-des/paper.md' },
                    { title: 'Tile vaulted systems for low-cost construction in Africa', source: 'Block et al., 2010', url: 'library.html#/b/brg-publications/papers/paper-2010-block-tile-vaulted-systems-for-low-cost-construction-in-africa/paper.md' },
                    { title: 'The Catalan vault: a historical structural principle with a bright future', source: 'Block and Rippmann, 2013', url: 'library.html#/b/brg-publications/papers/paper-2013-block-the-catalan-vault-a-historical-structural-principle-with-a-b/paper.md' },
                    { title: 'Innovative funicular tile vaulting: a prototype in Switzerland', source: 'Davis et al., 2012', url: 'library.html#/b/brg-publications/papers/paper-2012-davis-innovative-funicular-tile-vaulting-a-prototype-in-switzerlan/paper.md' },
                    { title: 'Tile vaulting in the 21st century', source: 'López López et al., 2016', url: 'library.html#/b/brg-publications/papers/paper-2016-lopez-lopez-d-tile-vaulting-in-the-21st-century/paper.md' },
                    { title: 'The combination of tile vaults with reinforcement and concrete', source: 'López López et al., 2019', url: 'library.html#/b/brg-publications/papers/paper-2019-lopez-lopez-the-combination-of-tile-vaults-with-reinforcement-and-concre/paper.md' },
                  ] },
                  { title: 'Code', items: [
                    { title: 'compas_tna', source: 'Block Research Group, GitHub', url: 'https://github.com/BlockResearchGroup/compas_tna' },
                    { title: 'MADA steps: TNA, formwork, ribs, tiling', source: 'template_tiling, GitHub', url: 'https://github.com/petrasvestartas/template_tiling/tree/main/tools/mada_steps' },
                    { title: 'Catalan & Guastavino vault & stair tiling gallery (17 topologies)', source: 'template_tiling, GitHub', url: 'https://github.com/petrasvestartas/template_tiling/blob/main/examples/mada/07_catalan_vault_gallery.py' },
                    { title: 'Parametric stereotomy: PoliBrick, Brick Pattern & 9 Guastavino stairs', source: 'template_tiling, GitHub', url: 'https://github.com/petrasvestartas/template_tiling/tree/main/tools/tiling/stereotomy' },
                    { title: 'MILP optimal brick-pairing & Rhino/GH materialisation (Du, Van Mele & Block, 2023)', source: 'template_tiling, GitHub', url: 'https://github.com/petrasvestartas/template_tiling/tree/main/tools/tiling/chayou_pattern' },
                  ] },
                ],
              },
            },
          ],
        },
        presentations: [
          {
            label: 'Thrust Network Analysis presentation',
            slides: [
              {
                key: 'tna-interactive',
                alt: 'Interactive Thrust Network Analysis presentations (5 clickable decks) displayed beside a large clickable laptop.',
                interactiveDrawing: {
                  methodTitle: 'TNA · Interactive Drawings',
                  methodSub: '5 decks',
                  presentations: [
                    { title: 'Single-Node Thrust Equilibrium', url: 'https://petrasvestartas.github.io/session/?stage=thrust-network_analysis_one_node' },
                    { title: 'Horizontal Equilibrium (Γ & Γ*)', url: 'https://petrasvestartas.github.io/session/?stage=thrust-network_analysis_horizontal_equilibrium', active: true },
                    { title: 'Five Horizontal Equilibrium Methods', url: 'https://petrasvestartas.github.io/session/?stage=thrust-network_analysis_horizontal_methods' },
                    { title: 'Vertical Equilibrium & Heights', url: 'https://petrasvestartas.github.io/session/?stage=thrust-network_analysis_vertical_equilibrium' },
                    { title: 'Compression Plans & 3D Vaults', url: 'https://petrasvestartas.github.io/session/?stage=thrust-network_analysis_geometries' },
                  ],
                  laptopFrame: 'presentations/mcp/laptop-frame.png?v=6',
                  gif: 'presentations/mcp/tna-interactive.gif?v=1',
                  url: 'https://petrasvestartas.github.io/session/?stage=thrust-network_analysis_horizontal_equilibrium',
                  hint: 'Click to open TNA interactive viewer ↗',
                },
              },
              {
                key: 'tna-diagrams',
                alt: 'Thrust Network Analysis: a thrust network above its form diagram beside the reciprocal force diagram; thrust lines of least and greatest thrust in an arch and in a cross vault.',
                gallery: {
                  title: 'Form and force diagrams',
                  items: [
                    { image: 'presentations/armadillo/tna-form-force-thrust.jpg', width: 899, height: 416, caption: 'Thrust network G, form diagram Γ, force diagram Γ*' },
                    { image: 'presentations/armadillo/tno-arch.jpg', width: 2778, height: 1232, caption: 'Arch: least and greatest thrust' },
                    { image: 'presentations/armadillo/tno-cross-vault.jpg', width: 4718, height: 1990, caption: 'Cross vault: least and greatest thrust' },
                  ],
                  rows: [1, 2],
                  credit: 'compas_tna documentation, Block Research Group. compas_tno documentation, Maia Avelino.',
                },
              },
              {
                key: 'tna-references',
                alt: 'References: the book chapter, papers and code of Thrust Network Analysis, each a link.',
                references: {
                  title: 'References',
                  groups: [
                    { title: 'Book', items: [
                      { title: 'Shell Structures for Architecture, ch. 7: Thrust network analysis', source: 'Block, Lachauer, Rippmann, 2014', url: 'library.html#/b/force-density-linkwitz/04-thrust-network-analysis.md' },
                    ] },
                    { title: 'Thrust Network Analysis', items: [
                      { title: 'Thrust Network Analysis: a new methodology for three-dimensional equilibrium', source: 'Block and Ochsendorf, 2007', url: 'library.html#/b/brg-publications/papers/paper-2007-block-thrust-network-analysis-a-new-methodology-for-three-dimensio/paper.md' },
                      { title: 'Three-dimensional funicular analysis of masonry vaults', source: 'Block and Lachauer, 2014', url: 'library.html#/b/brg-publications/papers/paper-2014-block-three-dimensional-funicular-analysis-of-masonry-vaults/paper.md' },
                      { title: 'Best-fit Thrust Network Analysis', source: 'Van Mele et al., 2014', url: 'library.html#/b/brg-publications/papers/paper-2014-van-mele-best-fit-thrust-network-analysis-rationalization-of-freeform/paper.md' },
                      { title: 'RhinoVAULT: interactive vault design', source: 'Rippmann et al., 2012', url: 'library.html#/b/brg-publications/papers/paper-2012-rippmann-rhinovault-interactive-vault-design/paper.md' },
                    ] },
                    { title: 'Code', items: [
                      { title: 'compas_tna', source: 'Block Research Group, GitHub', url: 'https://github.com/BlockResearchGroup/compas_tna' },
                      { title: 'compas_tno', source: 'Maia Avelino, Block Research Group, GitHub', url: 'https://github.com/BlockResearchGroup/compas_tno' },
                    ] },
                  ],
                },
              },
            ],
          },
          {
            label: 'Armadillo vault presentation',
            slides: [
              {
                key: 'armadillo-intro',
                alt: 'The Armadillo vault under assembly: limestone voussoirs laid on falsework between the brick columns of the Corderie dell’Arsenale in Venice.',
                caseStudy: {
                  image: 'presentations/armadillo/armadillo-assembly.jpg',
                  imageAlt: 'Masons in hard hats placing limestone voussoirs on the timber falsework of the Armadillo vault, between brick columns.',
                  credit: 'Armadillo vault under assembly on falsework, Venice, 2016. Block Research Group.',
                  title: 'The Armadillo vault',
                  points: [
                    'Venice Biennale 2016, Block Research Group',
                    '399 dry-laid limestone voussoirs, 75 m², spans over 15 m',
                    '5 cm thick, 8 cm at the linear supports, 12 cm at the central one',
                    'Compression only: best-fit Thrust Network Analysis under self-weight',
                  ],
                },
              },
              {
                key: 'armadillo-history',
                alt: 'Historical references for cut-stone vaults: Willis’s drawing of the Lady Chapel vaults, Gothic construction with ropes and counterweights, and Poncelet’s graphic analysis of a vault.',
                gallery: {
                  title: 'Cut-stone vaults',
                  items: [
                    { image: 'presentations/armadillo/willis-lady-chapel.jpg', width: 2020, height: 1579, caption: 'Henry VII Lady Chapel vaults, Willis, 1842' },
                    { image: 'presentations/armadillo/fitchen-ropes.jpg', width: 1000, height: 837, caption: 'Building without centering, after Fitchen' },
                    { image: 'presentations/armadillo/poncelet-half-vault.jpg', width: 1004, height: 989, caption: 'Stability of a vault, Poncelet, 1835' },
                  ],
                  rows: [1, 2],
                  credit: 'Block, Van Mele, Rippmann, Paulson, Beyond Bending, 2017, pp. 91 and 94. Poncelet, Solution graphique … stabilité des voûtes, 1835, Pl. III, Fig. 1.',
                },
              },
              {
                key: 'armadillo-rhinovault',
                alt: 'The RhinoVAULT gitbook, shown on a large clickable laptop, with its web address.',
                interactiveDrawing: {
                  methodTitle: 'RhinoVAULT gitbook',
                  methodSub: 'tools',
                  presentations: [
                    { title: 'RhinoVAULT · blockresearchgroup.gitbook.io/rhinovault', url: 'https://blockresearchgroup.gitbook.io/rhinovault', active: true },
                  ],
                  laptopFrame: 'presentations/mcp/laptop-frame.png?v=6',
                  gif: 'presentations/armadillo/gitbook-rhinovault.jpg',
                  url: 'https://blockresearchgroup.gitbook.io/rhinovault',
                  hint: 'blockresearchgroup.gitbook.io/rhinovault ↗',
                },
              },
              {
                key: 'armadillo-geometry',
                alt: 'The Armadillo vault as built: plan, section, and the steel ties that take its thrust.',
                gallery: {
                  title: 'Geometry',
                  items: [
                    { image: 'presentations/armadillo/armadillo-plan.jpg', width: 1028, height: 813, caption: 'Plan' },
                    { image: 'presentations/armadillo/armadillo-ties.jpg', width: 1064, height: 910, caption: 'Steel ties (red) and inner triangle (green) take the thrust' },
                    { image: 'presentations/armadillo/armadillo-section.jpg', width: 1045, height: 720, caption: 'Section' },
                  ],
                  rows: [2, 1],
                  credit: 'Block et al., Structural design, fabrication and construction of the Armadillo vault, 2018, Figs. 2, 3 and 14.',
                },
              },
              {
                key: 'armadillo-form-force',
                alt: 'Form diagram and force diagram of the Armadillo vault, with the resulting thickness and stress plots.',
                gallery: {
                  title: 'Form and force diagrams',
                  items: [
                    { image: 'presentations/armadillo/armadillo-form-force.jpg', width: 1110, height: 1029, caption: 'a form diagram (1 m), b force diagram (5 kN), c thickness 5–12 cm, d stress 0.006–0.096 MPa' },
                  ],
                  rows: [1],
                  credit: 'Block et al., Armadillo vault: an extreme discrete stone shell, DETAIL 10/2016, Fig. 7.',
                },
              },
              {
                key: 'armadillo-tna-compas-viewer',
                alt: 'compas_viewer showing the Armadillo thrust network over its form diagram, and the force diagram beside it, every edge coloured by its horizontal force.',
                step: {
                  title: 'TNA rebuild: thrust network and force diagram, coloured by horizontal force',
                  image: 'presentations/armadillo/armadillo-tna-compas-viewer.jpg?v=2',
                  link: { label: '01_tna_form_finding.py', url: 'https://github.com/petrasvestartas/template_tiling/blob/main/examples/armadillo/01_tna_form_finding.py' },
                },
              },
              {
                key: 'armadillo-tessellation',
                alt: 'From thrust surface to stones: force-aligned quad mesh, courses, cut lines and the final tessellation of 399 voussoirs.',
                gallery: {
                  title: 'Tessellation',
                  items: [
                    { image: 'presentations/armadillo/armadillo-tessellation.jpg', width: 1110, height: 1029, caption: 'a force-aligned quad mesh, b courses, c cut lines, d 399 voussoirs' },
                  ],
                  rows: [1],
                  credit: 'Block et al., Armadillo vault: an extreme discrete stone shell, DETAIL 10/2016, Fig. 10.',
                },
              },
              {
                key: 'armadillo-tna-stones',
                alt: 'The thrust network of our TNA rebuild inside the grey as-built stone shell of the Armadillo vault.',
                step: {
                  title: 'Thrust network inside the as-built stones',
                  image: 'presentations/armadillo/armadillo-tna-stones.png',
                  link: { label: '01_tna_form_finding.py', url: 'https://github.com/petrasvestartas/template_tiling/blob/main/examples/armadillo/01_tna_form_finding.py' },
                },
              },
              {
                key: 'armadillo-references',
                alt: 'References: books and papers on cut-stone vaults and the Armadillo vault, each a link.',
                references: {
                  title: 'References',
                  groups: [
                    { title: 'Books', items: [
                      { title: 'Beyond Bending: reimagining compression shells', source: 'Block, Van Mele, Rippmann, Paulson, 2017', url: 'library.html#/b/beyond-bending-block' },
                      { title: 'Solution graphique … sur la stabilité des voûtes', source: 'Poncelet, 1835', url: 'library.html#/b/stability-of-vaults-poncelet' },
                      { title: 'La statique graphique, part IV: masonry structures', source: 'Lévy, 1888', url: 'library.html#/b/graphic-statics-levy-part-4' },
                    ] },
                    { title: 'The Armadillo vault', items: [
                      { title: 'The Armadillo vault: computational design and digital fabrication of a freeform stone shell', source: 'Rippmann et al., 2016', url: 'library.html#/b/brg-publications/papers/paper-2016-rippmann-the-armadillo-vault-computational-design-and-digital-fabrica/paper.md' },
                      { title: 'Form finding and structural analysis of a freeform stone vault', source: 'Van Mele et al., 2016', url: 'library.html#/b/brg-publications/papers/paper-2016-van-mele-form-finding-and-structural-analysis-of-a-freeform-stone-vau/paper.md' },
                      { title: 'Computer-controlled fabrication of a freeform stone vault', source: 'Calvo Barentin et al., 2016', url: 'library.html#/b/brg-publications/papers/paper-2016-calvo-barentin-computer-controlled-fabrication-of-a-freeform-stone-vault/paper.md' },
                      { title: 'Armadillo vault: an extreme discrete stone shell', source: 'Block et al., 2016', url: 'library.html#/b/brg-publications/papers/paper-2016-block-armadillo-vault-an-extreme-discrete-stone-shell/paper.md' },
                      { title: 'The Armadillo vault: balancing computation and traditional craft', source: 'Block et al., 2017', url: 'library.html#/b/brg-publications/papers/paper-2017-block-the-armadillo-vault-balancing-computation-and-traditional-cr/paper.md' },
                      { title: 'Structural design, fabrication and construction of the Armadillo vault', source: 'Block et al., 2018', url: 'library.html#/b/brg-publications/papers/paper-2018-block-structural-design-fabrication-and-construction-of-the-armadi/paper.md' },
                    ] },
                    { title: 'Stereotomy', items: [
                      { title: 'Computational tessellation of freeform, cut-stone vaults', source: 'Rippmann and Block, 2018', url: 'library.html#/b/brg-publications/papers/paper-2018-rippmann-computational-tessellation-of-freeform-cut-stone-vaults/paper.md' },
                      { title: 'Digital stereotomy: voussoir geometry for freeform masonry-like vaults', source: 'Rippmann and Block, 2011', url: 'library.html#/b/brg-publications/papers/paper-2011-rippmann-digital-stereotomy-voussoir-geometry-for-freeform-masonry-li/paper.md' },
                      { title: 'New design and fabrication methods for freeform stone vaults based on ruled surfaces', source: 'Rippmann and Block, 2011', url: 'library.html#/b/brg-publications/papers/paper-2011-rippmann-new-design-and-fabrication-methods-for-freeform-stone-vaults/paper.md' },
                    ] },
                    { title: 'Code', items: [
                      { title: 'examples/armadillo', source: 'Rebuild scripts, template_tiling, GitHub', url: 'https://github.com/petrasvestartas/template_tiling/tree/main/examples/armadillo' },
                      { title: 'compas_tna', source: 'Block Research Group, GitHub', url: 'https://github.com/BlockResearchGroup/compas_tna' },
                      { title: 'compas_dem', source: 'As-built stones (armadillo.obj), Block Research Group, GitHub', url: 'https://github.com/BlockResearchGroup/compas_dem' },
                    ] },
                  ],
                },
              },
            ],
          },
          {
            label: 'Striatus and Phoenix bridges presentation',
            slides: [
              {
                key: 'striatus-intro',
                alt: 'The Striatus bridge in the Giardini della Marinaressa in Venice: a grey arched footbridge of 3D-printed concrete blocks with wooden steps, among trees.',
                caseStudy: {
                  image: 'presentations/striatus/striatus-bridge.jpg',
                  imageAlt: 'Striatus: a light grey 3D-printed concrete arch bridge with leaning balustrade arches, standing on a lawn in Venice.',
                  credit: 'Striatus, Giardini della Marinaressa, Venice, 2021. Photo: Naaro. Dell’Endice et al. 2024, Fig. 3.',
                  title: 'The Striatus bridge',
                  points: [
                    'Venice 2021, Block Research Group and ZHA CODE, with incremental3D and Holcim',
                    '53 dry-assembled, unreinforced 3D-printed concrete blocks, 16 m span',
                    'Pure compression, form found with best-fit TNA; steel ties take the thrust',
                  ],
                },
              },
              {
                key: 'striatus-history',
                alt: 'Three compression-only structures of the Block Research Group: the Armadillo vault in stone, 2016, the Striatus bridge in printed concrete, 2021, and the Phoenix bridge, 2023.',
                gallery: {
                  title: 'From stone to printed concrete',
                  items: [
                    { image: 'presentations/armadillo/armadillo-vault.jpg', width: 1625, height: 1040, caption: 'Armadillo vault, cut stone, Venice 2016' },
                    { image: 'presentations/striatus/striatus-bridge.jpg', width: 2250, height: 1266, caption: 'Striatus, printed concrete, Venice 2021' },
                    { image: 'presentations/striatus/phoenix-bridge.jpg', width: 1257, height: 1040, caption: 'Phoenix, recycled Striatus concrete, Lyon 2023' },
                  ],
                  rows: [3],
                  credit: 'Photos: Iwan Baan (Block et al. 2017, Fig. 1), Naaro (Dell’Endice et al. 2024, Fig. 3), Alessandro Dell’Endice (Dell’Endice et al. 2024, Fig. 1).',
                },
              },
              {
                key: 'striatus-rhinovault',
                alt: 'The RhinoVAULT gitbook, shown on a large clickable laptop, with its web address.',
                interactiveDrawing: {
                  methodTitle: 'RhinoVAULT gitbook',
                  methodSub: 'tools',
                  presentations: [
                    { title: 'RhinoVAULT · blockresearchgroup.gitbook.io/rhinovault', url: 'https://blockresearchgroup.gitbook.io/rhinovault', active: true },
                  ],
                  laptopFrame: 'presentations/mcp/laptop-frame.png?v=6',
                  gif: 'presentations/armadillo/gitbook-rhinovault.jpg',
                  url: 'https://blockresearchgroup.gitbook.io/rhinovault',
                  hint: 'blockresearchgroup.gitbook.io/rhinovault ↗',
                },
              },
              {
                key: 'striatus-geometry',
                alt: 'Striatus as built: plan and elevations, the structural principles of deck and balustrade arches, and the steel footings with their tension ties.',
                gallery: {
                  title: 'Geometry',
                  items: [
                    { image: 'presentations/striatus/striatus-plan-elevations.jpg?v=2', width: 2400, height: 1136, caption: 'a plan 16.6 × 11.7 m, b–d elevation and sections' },
                    { image: 'presentations/striatus/striatus-structural-principles.jpg?v=2', width: 2400, height: 1397, caption: 'a deck arches, b–c leaning balustrade arches held by the deck, d–e thrust and tension ties' },
                    { image: 'presentations/striatus/striatus-supports-ties.jpg', width: 542, height: 369, caption: 'Five steel footings tied along the spine' },
                  ],
                  rows: [1, 2],
                  credit: 'Bhooshan et al. 2022, Figs. 2 and 5. Dell’Endice et al. 2023, Fig. 25.',
                },
              },
              {
                key: 'striatus-form-force',
                alt: 'Shape design of Striatus from a spine graph to a subdivided mesh, and its TNA form finding: thrust network, form diagram and force diagram.',
                gallery: {
                  title: 'Form and force diagrams',
                  items: [
                    { image: 'presentations/striatus/striatus-shape-design.jpg?v=2', width: 2400, height: 986, caption: 'a spine graph, b coarse mesh, c–f subdivided and form-found mesh, g with balustrades' },
                    { image: 'presentations/striatus/striatus-tna-form-force.jpg', width: 607, height: 285, caption: 'a thrust network, b form diagram, c force diagram' },
                  ],
                  rows: [1, 1],
                  credit: 'Bhooshan et al. 2022, Fig. 9. Dell’Endice et al. 2023, Fig. 4.',
                },
              },
              {
                key: 'striatus-tna-model',
                alt: 'Our TNA rebuild of the Striatus deck in compas_viewer: the thrust network beside its force diagram, every edge coloured by its horizontal force.',
                step: {
                  title: 'TNA model: thrust network and force diagram',
                  image: 'presentations/striatus/striatus-tna-force.png',
                  link: { label: '01_tna_form_finding.py', url: 'https://github.com/petrasvestartas/template_tiling/blob/main/examples/striatus/01_tna_form_finding.py' },
                },
              },
              {
                key: 'striatus-tna-blocks',
                alt: 'The thrust network of our TNA rebuild inside the grey as-built deck and balustrade blocks of Striatus.',
                step: {
                  title: 'Thrust network inside the as-built blocks',
                  image: 'presentations/striatus/striatus-tna-blocks.png',
                  link: { label: '01_tna_form_finding.py', url: 'https://github.com/petrasvestartas/template_tiling/blob/main/examples/striatus/01_tna_form_finding.py' },
                },
              },
              {
                key: 'striatus-construction',
                alt: 'Striatus construction: a block printed by the robot at incremental3D, the blocks placed on the timber waffle scaffold, the assembly seen from above, and the finished bridge in the Giardini, Venice.',
                gallery: {
                  title: 'Striatus: construction',
                  rows: [2, 2],
                  items: [
                    { image: 'presentations/striatus/striatus-printing.jpg', width: 2048, height: 1080, caption: 'Printed block, incremental3D' },
                    { image: 'presentations/striatus/striatus-assembly.jpg', width: 2048, height: 1152, caption: 'Dry assembly on the waffle scaffold' },
                    { image: 'presentations/striatus/striatus-assembly-above.jpg', width: 1920, height: 1080, caption: 'Assembly from above' },
                    { image: 'presentations/striatus/striatus-finished.jpg', width: 2048, height: 1365, caption: 'Striatus, Venice 2021' },
                  ],
                  credit: 'Photos: incremental3D (printing), Tom Van Mele (assembly), Alessandro Dell’Endice (from above), naaro (finished).',
                },
              },
              {
                key: 'phoenix-intro',
                alt: 'The Phoenix bridge in Lyon, a shallower 3D-printed concrete footbridge with steel handrails, beside the schematic comparison of Striatus and Phoenix.',
                gallery: {
                  title: 'Phoenix: Striatus 2.0',
                  items: [
                    { image: 'presentations/striatus/phoenix-bridge.jpg', width: 1257, height: 1040, caption: 'Phoenix, Holcim Innovation Center, Lyon, 2023' },
                    { image: 'presentations/striatus/phoenix-striatus-comparison.jpg', width: 486, height: 321, caption: 'Striatus (left) and the shallower Phoenix (right), 17.0 × 12.4 m' },
                  ],
                  rows: [2],
                  credit: 'Dell’Endice et al., The Phoenix bridge, FABRICATE 2024, Figs. 1 and 2. Photo: Alessandro Dell’Endice.',
                },
              },
              {
                key: 'striatus-references',
                alt: 'References: papers on Striatus and Phoenix, the TNA book chapter, and the code, each a link.',
                references: {
                  title: 'References',
                  groups: [
                    { title: 'Striatus and Phoenix', items: [
                      { title: 'The Striatus bridge: computational design and robotic fabrication of an unreinforced, 3D-concrete-printed, masonry arch bridge', source: 'Bhooshan et al., 2022', url: 'library.html#/b/brg-publications/papers/paper-2022-bhooshan-the-striatus-bridge-computational-design-and-robotic-fabrica/paper.md' },
                      { title: 'Structural design and engineering of Striatus, an unreinforced 3D-concrete-printed masonry arch bridge', source: 'Dell’Endice et al., 2023', url: 'library.html#/b/brg-publications/papers/paper-2023-dell-endice-a-structural-design-and-engineering-of-striatus-an-unreinforce/paper.md' },
                      { title: 'The Phoenix bridge: improving circularity of 3D-concrete-printed unreinforced masonry structures', source: 'Dell’Endice et al., 2024', url: 'library.html#/b/brg-publications/papers/paper-2024-dellendice-the-phoenix-bridge-improving-circularity-of-3d-concrete-prin/paper.md' },
                    ] },
                    { title: 'Thrust Network Analysis', items: [
                      { title: 'Shell Structures for Architecture, ch. 7: Thrust network analysis', source: 'Block, Lachauer, Rippmann, 2014', url: 'library.html#/b/force-density-linkwitz/04-thrust-network-analysis.md' },
                      { title: 'Best-fit Thrust Network Analysis', source: 'Van Mele et al., 2014', url: 'library.html#/b/brg-publications/papers/paper-2014-van-mele-best-fit-thrust-network-analysis-rationalization-of-freeform/paper.md' },
                    ] },
                    { title: 'Code', items: [
                      { title: 'examples/striatus', source: 'Rebuild scripts, template_tiling, GitHub', url: 'https://github.com/petrasvestartas/template_tiling/tree/main/examples/striatus' },
                      { title: 'compas_tna', source: 'Block Research Group, GitHub', url: 'https://github.com/BlockResearchGroup/compas_tna' },
                    ] },
                  ],
                },
              },
            ],
          },
        ],
        items: [
          'Thrust networks: horizontal equilibrium of the form diagram',
          'Vertical equilibrium and force densities',
          'Relation to graphic statics: reciprocity in 3D',
          'Funicular shells and masonry vaults: stability, load cases',
          'Interactive form-finding with RhinoVAULT',
          'Scripted workflows with compas_tna, optimisation with compas_tno',
          'Boundaries, openings, thickness, materialisation',
        ],
      },
      resources: {
        lead: 'Packages, plugins and GitBooks.',
        items: [
          'compas_tna: thrust network analysis',
          'compas_tno: optimisation of thrust networks',
          'compas_dem: discrete element modelling',
          'compas-RV / RhinoVAULT in Rhino 8',
          'Gitbook: RhinoVAULT',
          'Study cases: Armadillo Vault, Striatus Bridge',
        ],
      },
      submission: {
        lead: 'A compression-only structure, checked for stability and buildability.',
        items: [
          'A vault form-found from a given plan',
          'The form diagram steered iteratively',
          'A pavilion verified with compas_tna, documented',
        ],
      },
    },
    {
      n: 6, color: '#ca49a4', ects: 1, hours: 30, weeks: 'Weeks 11–12',
      title: 'Materialization / Constructability',
      logo: 'slide03-icon07.svg',
      focus: [
        { logo: 'slide10-icon01.svg', label: 'Materialization' },
        { logo: 'slide10-icon02.svg', label: 'Model' },
        { logos: ['slide10-icon03.svg', 'slide10-icon04.svg', 'slide10-icon05.svg'], label: 'Interactions', sub: ['Additive · Subtractive · Pouring'] },
      ],
      contents: {
        lead: 'From form-found geometry to something that can be built.',
        items: [
          'Discretisation: from surface to blocks and panels',
          'Interfaces, joints and contact surfaces',
          'Tolerance, fabrication constraints, material limits',
          'Assembly sequence, stability during construction',
          'Formwork and falsework strategies',
          'Robotic fabrication and digital workflows',
        ],
      },
      resources: {
        lead: 'Discrete element packages and the fabrication lab.',
        items: [
          'compas_model: model organisation',
          'Robotic Fabrication Laboratory (RFL)',
          'Study cases: Striatus, Phoenix, Armadillo Vault',
        ],
      },
      submission: {
        lead: 'A buildable version of the form found in Ch 3 to 5.',
        items: [
          'Discretised geometry with interfaces resolved',
          'Assembly drawings and sequence',
          'Stability check of the partially built state',
          'A small physical model of the assembly',
        ],
      },
    },
    {
      n: 7, color: '#dc4b8d', ects: 4, hours: 120, weeks: 'Runs across the full course',
      title: 'Individual Project',
      logo: 'slide03-icon08.svg',
      steps: [
        { logo: 'slide11-icon01.svg', label: 'Research question', sub: 'Structural system + sustainability', weeks: 'Weeks 1–2' },
        { logo: 'slide11-icon02.svg', label: 'Physical prototype', weeks: 'Weeks 3–4' },
        { logo: 'slide11-icon03.svg', label: 'Midterm review', sub: 'Presentation to an audience', weeks: 'Weeks 7–8' },
        { logos: ['slide11-icon04.svg', 'slide11-icon05.svg'], label: 'Toolchain', sub: 'At least two tools from the previous chapters', weeks: 'Weeks 9–10' },
        { logo: 'slide11-icon06.svg', label: 'Documented project', sub: 'In a GitHub repository', weeks: 'Weeks 13–14' },
        { logo: 'slide11-icon07.svg', label: 'Final review', sub: 'Presentation to an audience', weeks: 'Weeks 15–16' },
      ],
      contents: {
        lead: 'An own design question, carried through the whole course.',
        items: [
          'Own design question: arch, vault, shell, cable net or strut-and-tie',
          'At least two toolchains, running as code',
          'Proposal · mid-term peer review · final review with external critics',
          'A physical prototype of the form-found design',
          'Public repository · 4–6 page booklet · 15-minute defence',
        ],
      },
      resources: {
        lead: 'The Robotic Fabrication Laboratory.',
        items: [
          'RFL, Arch_Tec_Lab building, Hönggerberg campus',
          'Four six-axis robots on an overhead gantry, working cooperatively',
          'Maximum working volume 43 × 16 × 8 m',
          'Open across disciplines, for full-scale design and construction experiments',
        ],
      },
    },
  ],

  // Names in the card lists that become links (every occurrence, longest name first).
  links: {
    'eQUILIBRIUM platform': 'https://block.arch.ethz.ch/eq/',
    'eQUILIBRIUM views': 'https://brg-teaching.github.io/Teaching/2_computational_form_finding/Equilibrium/drawings/web/gallery.html',
    'Gitbook: Computational Graphic Statics': 'https://sites.gitbook.com/preview/site_gbuez',
    'Model Context Protocol': 'https://modelcontextprotocol.io/',
    'BRG Library': 'library.html',
    'BRG MCP server': 'https://github.com/BRG-research/mcp-server-brg',
    'COMPAS core': 'https://compas.dev/',
    'Jupyter + BRG': 'library.html#/notebook',
    'Library': 'library.html',
    'Course PDF archive': 'https://pub-c082064d3c234b25bcb6abd4240e637c.r2.dev/teaching/equilibrium/files/index.html',
    'compas_ags': 'https://github.com/BlockResearchGroup/compas_ags',
    'compas-IGS': 'https://github.com/BlockResearchGroup/compas-IGS',
    'compas.dev': 'https://compas.dev/#/gettingstarted',
    'Installation guide, this repo': 'https://github.com/BRG-teaching/Teaching#setup',
    'Rhino Python guide': 'https://developer.rhino3d.com/guides/rhinopython/',
    'RhinoCommon API': 'https://developer.rhino3d.com/api/rhinocommon/',
    'BRG-teaching workshops': 'https://github.com/BRG-teaching',
    'compas_fd': 'https://github.com/BlockResearchGroup/compas_fd',
    'compas_dr': 'https://github.com/BlockResearchGroup/compas_dr',
    'compas-FoFin': 'https://github.com/BlockResearchGroup/compas-FoFin',
    'Gitbook: COMPAS FormFinder': 'https://blockresearchgroup.gitbook.io/compas-fofin',
    'compas_tna': 'https://github.com/BlockResearchGroup/compas_tna',
    'compas_tno': 'https://github.com/BlockResearchGroup/compas_tno',
    'compas_dem': 'https://github.com/BlockResearchGroup/compas_dem',
    'compas-RV': 'https://github.com/BlockResearchGroup/compas-RV',
    'Gitbook: RhinoVAULT': 'https://blockresearchgroup.gitbook.io/rhinovault',
    'RhinoVAULT': 'https://blockresearchgroup.gitbook.io/rhinovault',
    'compas_model': 'https://github.com/BlockResearchGroup/compas_model',
    'Robotic Fabrication Laboratory (RFL)': 'https://ita.arch.ethz.ch/archteclab/rfl.html',
    'RFL': 'https://ita.arch.ethz.ch/archteclab/rfl.html',
  },

  grading: [
    { ch: 1, weight: 'ungraded', what: 'LLM workflow, one evaluation' },
    { ch: 2, weight: '10 %', what: 'Notebooks, truss module' },
    { ch: 3, weight: '10 %', what: 'Three views in code' },
    { ch: 4, weight: '10 %', what: 'Net and canopy, FD vs DR' },
    { ch: 5, weight: '5 %', what: 'Vault and pavilion' },
    { ch: 6, weight: '5 %', what: 'Assembly drawings, physical model' },
    { ch: 7, weight: '60 %', what: 'Repository, booklet, physical prototype, defence' },
  ],

};
