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
          label: 'Force density presentation',
          slides: [
            {
              key: 'fd-formfinder-gitbook',
              alt: 'COMPAS FormFinder in Rhino on a clickable laptop, its viewport showing the HiLo cable net coloured by force, with direct links to the theory, tutorial and examples pages of its GitBook manual.',
              interactiveDrawing: {
                methodTitle: 'COMPAS FormFinder',
                presentations: [
                  { title: 'Theory', url: 'https://blockresearchgroup.gitbook.io/compas-fofin/theoretical-background/force-densities-method' },
                  { title: 'Tutorial', url: 'https://blockresearchgroup.gitbook.io/compas-fofin/introduction/tutorial', active: true },
                  { title: 'Tensile examples', url: 'https://blockresearchgroup.gitbook.io/compas-fofin/examples-basic/tensile-form-active/mechanically-prestressed' },
                  { title: 'Compressive examples', url: 'https://blockresearchgroup.gitbook.io/compas-fofin/examples-basic/compressive-form-active' },
                  { title: 'Curve constraints', url: 'https://blockresearchgroup.gitbook.io/compas-fofin/examples-advanced/curve-constraints-geometry-generation' },
                ],
                laptopFrame: 'presentations/mcp/laptop-frame.png?v=6',
                gif: 'presentations/fd/fofin/formfinder-hilo.jpg?v=2',
                url: 'https://blockresearchgroup.gitbook.io/compas-fofin',
                hint: 'Open the manual ↗',
              },
            },
            {
              key: 'fd-ratios',
              alt: 'The Hypar of the COMPAS FormFinder manual: a 10 by 10 mesh grid on its four corners, two of them raised, drawn as a mesh with its visible cables coloured by force (blue low, red high). Left: boundary edges with five times the force density of the net, stiff edge cables and a wide saddle. Right: boundary edges with half the force density of the net, the edges pulled in towards the diagonal.',
              gallery: {
                title: 'Hypar: edge cables',
                items: [
                  { image: 'presentations/fd/basics/hypar-q-5.png', width: 2020, height: 1340, caption: 'Edge q x 5' },
                  { image: 'presentations/fd/basics/hypar-q-05.png', width: 2020, height: 1340, caption: 'Edge q x 0.5' },
                ],
                credit: 'FormFinder Hypar; Linkwitz 2014, Fig. 6.6',
              },
            },
            {
              key: 'fd-loads',
              alt: 'The same Hypar with edge cables q x 5, coloured by force. Left: no load, an anticlastic saddle. Right: the same upward load on every free node, the net bulges into a synclastic dome, which read upside down is a compression shell.',
              gallery: {
                title: 'Hypar: saddle to dome',
                items: [
                  { image: 'presentations/fd/basics/hypar-no-load.png', width: 2020, height: 1470, caption: 'No load' },
                  { image: 'presentations/fd/basics/hypar-load.png', width: 2020, height: 1470, caption: 'Load' },
                ],
                credit: 'FormFinder Hypar; Linkwitz 2014, Fig. 6.7',
              },
            },
            {
              key: 'fd-interpolated',
              alt: 'The Wave of the COMPAS FormFinder manual: a 20 by 20 mesh grid on ten anchors, low and high in turn on two opposite sides, coloured by force. Left: one force density everywhere, no clear ridges and valleys. Middle: the five edge loops between opposite anchors q x 10, the ridge and valley wave of the manual. Right: force densities interpolated from five values over the whole net, as the HiLo net was steered by a few values.',
              gallery: {
                title: 'Wave: force densities',
                rows: [3],
                phoneRows: [1, 1, 1],
                items: [
                  { image: 'presentations/fd/basics/wave-uniform.png', width: 2204, height: 1369, caption: 'Uniform q' },
                  { image: 'presentations/fd/basics/wave-loops.png', width: 2204, height: 1369, caption: 'Edge loops q x 10' },
                  { image: 'presentations/fd/basics/wave-interpolated.png', width: 2204, height: 1369, caption: 'Interpolated q' },
                ],
                credit: 'FormFinder Wave; Veenendaal, Bakker, Block 2017, Fig. 8',
              },
            },
            {
              key: 'fd-references',
              alt: 'References for the force density method, with links to the library, the papers, the manuals and the code.',
              references: {
                title: 'References',
                groups: [
                  { title: 'Origins', items: [
                    { title: 'Linkwitz 2014, force density method', url: 'library.html#/b/force-density-linkwitz/01-force-density-method.md' },
                    { title: 'Linkwitz and Veenendaal 2014, nonlinear force density', url: 'library.html#/b/force-density-linkwitz/112-chapter-12-nonlinear-force-density-method.md' },
                    { title: 'Schek 1974', url: 'https://doi.org/10.1016/0045-7825(74)90045-0' },
                    { title: 'Linkwitz and Schek 1971', url: 'https://doi.org/10.1007/BF00532146' },
                  ] },
                  { title: 'Code', items: [
                    { title: 'COMPAS FormFinder manual', url: 'https://blockresearchgroup.gitbook.io/compas-fofin' },
                    { title: 'compas_fd', url: 'https://github.com/BlockResearchGroup/compas_fd' },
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
          'Study case: Armadillo Vault',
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
    {
      n: 8, color: '#dc4b8d', weeks: 'Case study', study: true,
      title: 'Tile Vaulting',
      logo: 'tile-chapter.svg',
      focus: [
        { logo: 'tile-network.svg', label: 'Thrust network' },
        { logo: 'tile-falsework.svg', label: 'Ribs on falsework' },
        { logo: 'tile-flat.svg', label: 'Tile layers' },
      ],
      contents: {
        lead: 'From a funicular vault to every tile on it.',
        presentation: {
          label: 'Tile vaulting presentation',
          slides: [
            {
              key: 'mada-ribbed-tile-vault',
              alt: 'The MADA ribbed tile vault in Melbourne beside the goals of the project: thrust network analysis, form diagram creation with ribs straight in plan, projection of the thrust network for the falsework, rib and fill surfaces, surface striping, tiling in crossing flat tile layers, and the construction sequence.',
              caseStudy: {
                image: 'presentations/tna/mada-vault.jpg',
                imageAlt: 'The MADA ribbed tile vault: red tile ribs and vaulted fills springing from the floor and a wall in an exhibition space.',
                title: 'GOALS (what we learn)',
                numbered: true,
                points: [
                  'Thrust Network Analysis: form and force diagrams, a compression-only form',
                  'Form diagram creation: ribs straight in plan, quad patches between them',
                  'Projection of the thrust network for the falsework: stud walls under the ribs only',
                  'Rib and fill surfaces from the network',
                  'Surface striping: course fields, courses one tile wide',
                  'Tiling: flat tile layers crossing each other, cut at the outline',
                  'Construction sequence: ribs on the falsework, fills without formwork, decentring',
                ],
              },
            },
            {
              key: 'mada-as-built',
              alt: 'As-built drawings of the MADA vault from the paper, front, side and top view in the gallery, beside the site and fabrication details.',
              caseStudy: {
                image: 'presentations/tiling/fabrication/mada_as_built_fig6.jpg?v=1',
                imageAlt: 'As-built drawings of the MADA vault: front and side sections through the gallery and the plan with the vault between the columns.',
                credit: 'Block et al., FABRICATE 2014, Fig. 6',
                title: 'Site and tiles',
                points: [
                  'Built inside a gallery, springing from its floor and a wall',
                  'Hollow clay tiles, three cuts each for clean edges',
                  'Dental plaster for the first layer, setting in about 10 s',
                  'Quad patches between straight ribs: little tile cutting in the fills',
                ],
              },
            },
            {
              key: 'mada-falsework-photo',
              alt: 'The MADA vault under construction: tile ribs on the timber stud-wall falsework with the first fills built in space, beside the exploded construction scheme of the ribs on the falsework.',
              gallery: {
                title: 'Ribs on the falsework, fills built in space',
                credit: 'López López, Van Mele and Block, Informes de la Construcción, 2016, Fig. 7',
                items: [
                  { image: 'presentations/tiling/fabrication/mada_falsework_lopez_fig7.jpg?v=1', width: 1775, height: 579, caption: 'Under construction, and the exploded falsework and construction scheme' },
                ],
              },
            },
            {
              key: 'mada-time-lapse',
              alt: 'Construction time lapse of the MADA vault in 24 frames: floor sheets, falsework walls, ribs, fills and the finished vault after decentring.',
              gallery: {
                title: 'Construction: falsework, ribs, fills, decentring',
                credit: 'Photos: Dean Lau Tim Ling, in Block et al., FABRICATE 2014, Fig. 7',
                items: [
                  { image: 'presentations/tiling/fabrication/mada_time_lapse_fig7.jpg?v=1', width: 1528, height: 548, caption: 'Time lapse, the 24 frames in order' },
                ],
              },
            },
            {
              key: 'mada-construction',
              alt: 'Original exploded drawing of the UTS (a) and MADA (b) ribbed tile vaults, from top: force diagram, thrust network, tile fills, tile ribs, falsework. For MADA the falsework is a grid of planar timber stud walls under the ribs only.',
              caseStudy: {
                image: 'presentations/tna/mada-falsework-exploded.png',
                imageAlt: 'Exploded axonometric of two ribbed tile vaults: force diagram, thrust network, fills, ribs and falsework, UTS on the left, MADA on the right.',
                imageMax: 620,
                credit: 'Block et al., Ribbed tile vaulting, FABRICATE 2014, Fig. 2: (a) UTS 2012, (b) MADA 2013.',
                title: 'MADA: falsework and construction',
                points: [
                  'Ribs straight in plan, so the falsework is a grid of planar timber stud walls',
                  'Falsework only under the ribs; two masonite rib profiles screwed to the studs',
                  'Stud lengths and rib cutting sheets exported from the model; 1:1 plan printed and taped on the floor',
                  'Ribs first: tiles laid long side to long side along the falsework, three layers',
                  'Fills built in space without formwork, fast-setting mortar, two layers',
                  'Every layer at another angle to the one below',
                  'Decentring only after the whole vault was closed',
                ],
              },
            },
            {
              key: 'uts-vault',
              alt: 'The UTS ribbed tile vault in Sydney, 2012, the first of the two workshops, beside what was hard there and what MADA changed.',
              caseStudy: {
                image: 'presentations/tiling/fabrication/uts_vault_bayl_smith_fig11.jpg?v=1',
                imageAlt: 'The UTS ribbed tile vault: hexagonal strips of tile ribs on the floor of an old brick hall.',
                credit: 'UTS vault, Sydney 2012. Photo: Michael Ford, in Bayl-Smith et al. 2013, Fig. 11',
                title: 'The first workshop: UTS, 2012',
                points: [
                  'Hexagonal strips of ribs, curved in plan and section, touching, not crossing',
                  'Falsework of EPS foam blocks and cardboard profiles, also the access steps',
                  'Concrete roof tiles cut in quarters; U-shaped ribs of three tiles',
                  'Ribs decentred before the fills; much custom tile cutting',
                  'MADA, May 2013 (Block, Bellamy, Schork, Van Horne): ribs straight in plan to make all of this simple',
                ],
              },
            },
            {
              key: 'mada-form-finding-stages',
              alt: 'The finished MADA vault beside its form diagram, force diagram and thrust network, with the two stages of its form finding: ribs alone on a coarse grid, then curves through the nodes, ribs straightened in plan.',
              caseStudy: {
                image: 'presentations/tiling/fabrication/mada_form_finding_lopez_fig4.jpg?v=1',
                imageAlt: 'The MADA vault (photo) and its RhinoVAULT form diagram, force diagram and thrust network.',
                credit: 'López López, Van Mele and Block 2016, Fig. 4 (photo: Peter Bennetts)',
                title: 'Ribs make the form',
                points: [
                  'A spatial rib network drives the form: Gothic net vault, Catalan building, TNA',
                  'Stage 1: equilibrium of the ribs alone, a coarse stretched grid in plan',
                  'One subdivision: a node mid-rib and one in each quad patch',
                  'Stage 2: curves through the nodes give the rib and fill surfaces',
                  'Ribs straightened in plan: the thrust stays inside the rib width',
                  'Ribs follow the surface and twist: two profiles on each stud wall',
                ],
              },
            },
            {
              key: 'tile-vault-principle',
              alt: 'A Catalan mason building a tile stair in space, beside how a tile vault stands while it is built: thin tiles, a first layer in fast-setting plaster as lost formwork, later layers at other angles, compression only.',
              caseStudy: {
                image: 'presentations/tna/history/catalan-stair.jpg',
                imageAlt: 'A Catalan mason laying a tile stair without formwork.',
                imageMax: 360,
                credit: 'Truñó ca. 1951, in López López et al. 2019, Fig. 1',
                title: 'How a tile vault stands while it is built',
                points: [
                  'Thin tiles, about 24 x 12 x 2 cm, in two or three layers',
                  'First layer: fast-setting plaster on two thin edges, each tile cantilevers in space',
                  'That first layer is the lost formwork for the next ones',
                  'Later layers in normal mortar, each at another angle to the one below',
                  'No tension: the shape must come from form finding',
                ],
              },
            },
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
                image: 'presentations/tna/catalan/04_mada_mesh_abc.jpg?v=16',
                link: { label: '04_tiling.py', url: 'https://github.com/petrasvestartas/template_tiling/blob/main/examples/mada/04_tiling.py' },
              },
            },
            {
              key: 'mada-layers-angles',
              alt: 'MADA ribbed tile vault brick layers inspected from four orthographic views: 3/4 front orthographic, underside soffit view showing mitred ribs and one-way flush-start infills, exploded 3-layer stack, and orthographic plan view showing both openings and all five flat floor feet.',
              step: {
                title: 'MADA pavilion brick layers — orthographic front, soffit, exploded stack & plan view',
                image: 'presentations/tna/catalan/09_mada_layers_angles.jpg?v=16',
              },
            },
            {
              key: 'catalan-gallery-nurbs',
              alt: 'Catalan and Guastavino masonry gallery (a): 17 rational and bicubic NURBS surfaces with (u, v) isocurves and trimmed outlines.',
              step: {
                title: 'Catalan & Guastavino gallery — (a) underlying NURBS surfaces',
                image: 'presentations/tna/catalan/01_gallery_nurbs.jpg?v=16',
                link: { label: '07_catalan_vault_gallery.py', url: 'https://github.com/petrasvestartas/template_tiling/blob/main/examples/mada/07_catalan_vault_gallery.py' },
              },
            },
            {
              key: 'catalan-gallery-fields',
              alt: 'Catalan and Guastavino masonry gallery (b): course scalar fields, red user-controlled borders, ribs, mitres, oculus and step guides, and course stripes.',
              step: {
                title: 'Catalan & Guastavino gallery — (b) course fields, user controls & stripes',
                image: 'presentations/tna/catalan/02_gallery_fields_controls.jpg?v=16',
              },
            },
            {
              key: 'catalan-gallery-tiling',
              alt: 'Catalan and Guastavino masonry gallery (c): 16,385 collision-free masonry tiles across all 17 vaults and stairs.',
              step: {
                title: 'Catalan & Guastavino gallery — (c) 16,385 collision-free masonry tiles',
                image: 'presentations/tna/catalan/03_gallery_tiling.jpg?v=24',
              },
            },
            {
              key: 'catalan-groin-cloister-abc',
              alt: 'Cross groin vault (#5) and cloister pavilion vault (#6): (a) NURBS webs, (b) border-aligned fields and 45 degree mitre seams, (c) 5.8 mm mitred tiling.',
              step: {
                title: 'Cross groin & cloister vaults — (a) NURBS, (b) border fields & mitre seams, (c) tiling',
                image: 'presentations/tna/catalan/05_groin_cloister_abc.jpg?v=22',
              },
            },
            {
              key: 'catalan-gothic-sail-abc',
              alt: 'Gothic ribbed Catalan vault (#10) and catenary sail vault (#3): (a) NURBS surfaces, (b) fields, ribs and boundary lips, (c) 2-layer tiling.',
              step: {
                title: 'Gothic ribbed & catenary sail vaults — (a) NURBS, (b) fields & ribs, (c) tiling',
                image: 'presentations/tna/catalan/06_gothic_sail_abc.jpg?v=23',
              },
            },
            {
              key: 'catalan-stairs-abc',
              alt: 'Catalan and Guastavino stairs (#8 helicoidal, #16 parabolic 1886 patent, #17 U-turn): (a) NURBS soffits, (b) fields and step planes, (c) soffit tiles, brick risers, spandrel and treads.',
              step: {
                title: 'Catalan & Guastavino stairs — (a) NURBS soffits, (b) fields & step planes, (c) masonry assembly',
                image: 'presentations/tna/catalan/07_stairs_abc.jpg?v=22',
              },
            },
            {
              key: 'guastavino-stairs-atlas-9',
              alt: 'Complete 9-topology Guastavino and Catalan masonry staircase atlas: Patent 336,047 cellular ramp, St. Paul L-turn pendentive, Second Battery 3-flight spring-arch, Baker Hall racetrack balustrade, Batllo 360-degree square well, Union Club circular helicoid, St. John tight 540-degree spiral, Buffalo elliptical helicoid, and Bristol imperial bifurcated stair.',
              step: {
                title: 'Guastavino & Catalan stair atlas — all 9 historical topologies (NURBS & 0-collision masonry)',
                image: 'presentations/tna/catalan/14_guastavino_stairs_atlas_9.jpg?v=21',
                link: { label: 'guastavino_stairs.py', url: 'https://github.com/petrasvestartas/template_tiling/blob/main/tools/tiling/stereotomy/guastavino_stairs.py' },
              },
            },
            {
              key: 'catalan-freeform-domes-abc',
              alt: 'Funicular pavilion (#9) and herringbone dome (#11): (a) NURBS shells, (b) geodesic and chevron fields with oculus rim control, (c) flat 280 x 140 x 15 mm tiles, laid past the outline and cut at it.',
              step: {
                title: 'Funicular pavilion & herringbone dome — (a) NURBS shells, (b) fields & controls, (c) tiling',
                image: 'presentations/tna/catalan/08_freeform_domes_abc.jpg?v=30',
              },
            },
            {
              key: 'tiling-algorithms-comparison',
              alt: 'Visual comparison of four surface-tiling algorithms: Boundary First Flattening (BFF), Signed Heat Method (SHM), PoliBrick curve and alphabetic grammar, and Chebyshev geodesic brick marching.',
              step: {
                title: 'Surface-tiling algorithms compared — BFF, Signed Heat, PoliBrick & Geodesic Marching',
                image: 'presentations/tna/catalan/10_algorithms_comparison.jpg?v=25',
                link: { label: '06_bff_comparison.py', url: 'https://github.com/petrasvestartas/template_tiling/blob/main/examples/mada/06_bff_comparison.py' },
              },
            },
            {
              key: 'single-brick-laying-steps',
              alt: 'Step-by-step geometric process of laying a single brick on a curved surface: tangent frame alignment, yaw and tangent-plane parallel transport, arc-length stagger and radial layers, AABB and SAT collision check, bisecting cutting plane, and border clipping.',
              step: {
                title: 'Single-brick laying geometry — 6 steps from tangent frame to border clipping',
                image: 'presentations/tna/catalan/11_single_brick_laying_steps.jpg?v=16',
                link: { label: 'stereotomy/', url: 'https://github.com/petrasvestartas/template_tiling/tree/main/tools/tiling/stereotomy' },
              },
            },
            {
              key: 'brick-laying-paper-diagrams',
              alt: 'Geometric primitives from the brick-laying papers: 16-neighbor relative offset lattice (Rajabzadeh & Sassone Table 1), alphabetic pattern grammar with S gap slots and T/F masks (PoliBrick), bisect vs priority collision cutting modes, and tangent-plane parallel transport on a curved shell.',
              step: {
                title: 'Brick-laying paper primitives — 16-neighbor lattice, grammar, cutting modes & transport',
                image: 'presentations/tna/catalan/13_paper_diagrams_brick_laying.jpg?v=16',
                link: { label: '01_polibrick_and_brickpattern_gallery.py', url: 'https://github.com/petrasvestartas/template_tiling/blob/main/examples/stereotomy/01_polibrick_and_brickpattern_gallery.py' },
              },
            },
            {
              key: 'stereotomy-cpp-family',
              alt: 'Flat 140 x 65 x 20 mm tiles with 6 mm joints on six vaults: running bond on a sail vault and a barrel vault, herringbone on a hypar saddle, two crossed layers on a barrel, a groin vault with mitred groins and a dome in closed rings. Every course is laid past the outline and each tile that crosses it is cut exactly at it.',
              step: {
                title: 'Flat tiles laid past the outline and cut at it — six vault types',
                image: 'presentations/tna/catalan/16_stereotomy_cpp_family.jpg?v=26',
                link: { label: 'catalan_slides.py', url: 'https://github.com/petrasvestartas/template_tiling/blob/main/examples/gifs/catalan_slides.py' },
              },
            },
            {
              key: 'sota-curved-tiling',
              alt: 'Curved stereotomy: tapered cut-stone voussoirs, Abeille interlocking blocks and a hexagonal Voronoi wave shell, beside three flat-tile vaults in 140 x 65 x 20 mm tiles laid past the outline and cut at it: a sail vault in stack bond at 45 degrees, a hypar with courses along its straight lines, and an elliptic dome with long-axis courses.',
              step: {
                title: 'Curved stereotomy — voussoirs, Abeille, Voronoi, and flat tiles on sail, hypar and elliptic dome',
                image: 'presentations/tna/catalan/17_sota_curved_tiling.jpg?v=26',
                link: { label: 'sota_tiling.cpp', url: 'https://github.com/petrasvestartas/template_tiling/blob/main/tools/tiling/stereotomy/cpp/sota_tiling.cpp' },
              },
            },
            {
              key: 'mada-brick-matching',
              alt: 'The top layer of the MADA vault in flat 140 x 65 x 20 mm tiles with 6 mm joints, laid by brick matching on a quad mesh: the layer surface grown past its outline and remeshed by Instant Meshes, neighbouring quads paired into bricks by an integer program, a whole tile on every pair, a half tile on a single quad and a cut closer where a cell is not a quad; the tiles settle into even joints with their neighbours turned parallel, and at the foot in the right opening, where the layer runs down into the floor as a tight cone, they are laid in level rings round the foot; every tile rests flat on its own bed, a tile that would rock is laid as two halves, a pocket too small for a closer is left to the mortar, every tile that crosses the outline, an opening or a valley is cut exactly at it, and no two tiles touch or lie over each other.',
              step: {
                title: 'Brick matching on a quad mesh (Du, Van Mele & Block, 2023) — the MADA top layer',
                image: 'presentations/tna/catalan/18_mada_brick_matching.jpg?v=31',
                link: { label: '08_brick_matching.py', url: 'https://github.com/petrasvestartas/template_tiling/blob/main/examples/mada/08_brick_matching.py' },
              },
            },
            {
              key: 'funnel-oculus-courses',
              alt: 'The funnel vault of the materialisation study (3 x 3 m, an oculus whose rim comes down to the floor) in flat 140 x 65 x 20 mm tiles with 6 mm joints, laid in courses around the oculus: a course every 71 mm of geodesic distance from the rim, whole tiles in running bond along every course, the joints opened as wedges where the throat folds so no two tiles touch, and only the tiles that cross the outline, the oculus or the floor cut, across their own plane.',
              step: {
                title: 'The funnel vault in courses around the oculus — whole tiles, cut only at the edges',
                image: 'presentations/tna/catalan/19_funnel_oculus_courses.jpg?v=29',
                link: { label: 'flat_tiles.py', url: 'https://github.com/petrasvestartas/template_tiling/blob/main/tools/tiling/stereotomy/flat_tiles.py' },
              },
            },
            {
              key: 'tiling-geometric-edge-cases',
              alt: 'Four geometric edge cases in flat-tile vaulting (140 x 65 x 20 mm tiles laid past the outline and cut at it): a sail vault and a hypar, groin webs not cut (tiles overlap) vs cut at 45-degree mitres, skewed courses leaving small slivers vs border-aligned courses, and thick curved bricks pinching on the intrados vs fanning on the extrados.',
              step: {
                title: 'Geometric edge cases — curvature, groin mitres, course direction at the border & thick bricks',
                image: 'presentations/tna/catalan/12_geometric_edge_cases.jpg?v=24',
              },
            },
            {
              key: 'gif-cpp-stereotomy-params',
              alt: 'Animation of flat 140 x 65 x 20 mm tiles with 6 mm joints: (a) the course angle on a sail vault swept from 0 to 90 degrees, (b) half, third and stack bond, a grammar of whole and half tiles and herringbone on a barrel vault, (c) six vault types. Every course is laid past the outline and each tile that crosses it is cut exactly at it.',
              step: {
                title: 'Animated sweep — course angle, bond and vault, every border cut at the outline',
                image: 'presentations/tna/catalan/20_gif_cpp_stereotomy_params.gif?v=26',
                link: { label: 'catalan_slides.py', url: 'https://github.com/petrasvestartas/template_tiling/blob/main/examples/gifs/catalan_slides.py' },
              },
            },
            {
              key: 'gif-sdf-sources-sweep',
              alt: 'Animated sweep of the course source on the two-lobed MADA shell: west wall, one foot, both south feet, all five feet, the skylight rims, one fan per foot, and four arm edges sharp and smoothed. Flat 140 x 65 x 20 mm tiles follow the courses, laid past the outline and cut at it and at the floor.',
              step: {
                title: 'Animated sweep — where the courses start, flat tiles cut at the outline and the floor',
                image: 'presentations/tna/catalan/21_gif_sdf_sources_sweep.gif?v=22',
                link: { label: 'generate_parameter_gifs.py', url: 'https://github.com/petrasvestartas/template_tiling/blob/main/examples/gifs/generate_parameter_gifs.py' },
              },
            },
            {
              key: 'gif-bff-flattening-params',
              alt: 'Animated sweep of Boundary First Flattening on a sail vault: free and straightened boundary, tile grid at 0, 22.5 and 45 degrees. The flattened patch runs past the outline; flat 140 x 65 x 20 mm tiles are laid on it, mapped back and cut at the outline. The grid pitch keeps every joint at least 6 mm, so joints open to about 29 mm where the map compresses.',
              step: {
                title: 'Animated sweep — flatten, tile, map back: flat tiles cut at the outline',
                image: 'presentations/tna/catalan/22_gif_bff_flattening_params.gif?v=22',
                link: { label: 'bff.py', url: 'https://github.com/petrasvestartas/template_tiling/blob/main/tools/tiling/mada/bff.py' },
              },
            },
            {
              key: 'movie-mada-brick-matching',
              alt: 'Video: the MADA top layer in flat 140 x 65 x 20 mm tiles with 6 mm joints, seen close in by a perspective camera that turns across its front and back. Every 0.6 seconds Instant Meshes starts again from a new random point, its quads are paired into bricks and the tiles are laid again, settled into even joints, in level rings round the foot in the right opening, cut exactly at the outline, the openings and the valleys, no two touching or lying over each other; each new tiling sweeps across the vault in a soft front. The circle at the top right shows the logic underneath, square on: the quads in white, inside the dark outline of the brick they are paired into. A click pauses the video.',
              step: {
                title: 'Twenty-four random starts — the bond rearranges, the tile stays the same',
                image: 'presentations/tna/catalan/23_mada_brick_matching.jpg?v=31',
                video: 'presentations/tna/catalan/23_mada_brick_matching.mp4?v=31',
                link: { label: 'quad_bricks.py', url: 'https://github.com/petrasvestartas/template_tiling/blob/main/tools/tiling/mada/quad_bricks.py' },
              },
            },
            {
              key: 'movie-three-methods-vaults',
              alt: 'Video: seventeen Catalan vaults and stairs and the MADA vault, each tiled three ways side by side in flat tiles cut at the outline: Instant Meshes, QuadriFlow and courses of a distance field. Each vault first shows its field in colour, then the quads, then the tiles. A click pauses the video.',
              step: {
                title: 'Instant Meshes, QuadriFlow and distance-field courses on 18 vaults',
                image: 'presentations/tiling/three_methods_vaults.jpg?v=1',
                video: 'presentations/tiling/three_methods_vaults.mp4?v=1',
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
      },
      resources: {
        lead: 'Key technique: Thrust Network Analysis.',
        items: [
          'compas_tna: the vault',
          'template_tiling: courses, quads and tiles',
        ],
      },
      submission: {
        lead: 'A vault, tiled.',
        items: [
          'Courses on the vault surface',
          'Flat tiles, cut only at the outline',
        ],
      },
    },
    {
      n: 9, color: '#dc4b8d', weeks: 'Case study', study: true, short: 'Armadillo',
      title: 'Armadillo Vault',
      logo: 'armadillo-chapter.svg',
      focus: [
        { logo: 'armadillo-network.svg', label: 'Form and force diagrams' },
        { logo: 'armadillo-courses.svg', label: 'Geodesic courses' },
        { logo: 'armadillo-stones.svg', label: 'Cut stones' },
      ],
      contents: {
        lead: 'A stone vault: thrust network, courses, stones.',
        presentation: {
          label: 'Armadillo vault presentation',
          slides: [
            {
              key: 'armadillo-intro',
              alt: 'The Armadillo vault under assembly: limestone voussoirs laid on falsework between the brick columns of the Corderie dell’Arsenale in Venice.',
              caseStudy: {
                image: 'presentations/armadillo/armadillo-assembly.jpg',
                imageAlt: 'Masons in hard hats placing limestone voussoirs on the timber falsework of the Armadillo vault, between brick columns.',
                title: 'Goals: what we learn',
                points: [
                  'Practical application of Thrust Network Analysis',
                  'Form diagram creation: force patterns, singularities, supports',
                  'Thrust network optimisation: best fit to a target surface',
                  'Thickness and stress: from thrust surface to stone envelope',
                  'Discretization: courses along the force flow, staggered voussoirs',
                  'Fabrication strategies: voussoir geometry, falsework, decentering',
                  'Structural assessment: stability under other loads (DEM)',
                ],
              },
            },
            {
              key: 'armadillo-brief',
              alt: 'The finished Armadillo vault seen from the front between the brick columns of the Corderie dell’Arsenale.',
              caseStudy: {
                image: 'presentations/armadillo/armadillo-brief.jpg?v=1',
                imageAlt: 'The Armadillo vault from the front between the historic columns.',
                title: 'Brief and constraints',
                points: [
                  'Protected building: no anchoring, no cranes',
                  'Floor limit 600 kg/m², 65 kPa under the footings',
                  '5 months from design to opening',
                  '23.7 t shallow shell, thrust taken by ties',
                  'Stones 45–135 kg, set by hand',
                ],
              },
            },
            {
              key: 'armadillo-stone-cutting',
              alt: 'Stone cutting of the Armadillo voussoirs: a five-axis circular saw cuts parallel channels into a limestone block; the thin fins left between the channels are broken off by hand with a hammer, leaving the rough intrados that follows the force flow.',
              gallery: {
                title: 'Stone cutting: 5-axis saw channels → fins broken off by hand',
                items: [
                  { image: 'presentations/armadillo/armadillo-stone-saw.jpg', width: 2048, height: 1363, caption: 'Flat extrados and bearing faces, channels in the intrados' },
                  { image: 'presentations/armadillo/armadillo-stone-fins.jpg', width: 2048, height: 1363, caption: 'Fins hammered off: rough intrados' },
                ],
                rows: [2],
              },
            },
            {
              key: 'armadillo-falsework',
              alt: 'Assembly of the Armadillo vault: an aerial view of the voussoirs laid from the supports upward on timber formwork grillages carried by height-adjustable scaffolding towers, and a top view of masons placing one voussoir.',
              gallery: {
                title: 'Falsework: scaffold towers + timber grillages → keystones last → decentring',
                items: [
                  { image: 'presentations/armadillo/armadillo-falsework-aerial.jpg', width: 2048, height: 1152, caption: 'Voussoirs laid from the supports up on the falsework' },
                  { image: 'presentations/armadillo/armadillo-falsework-placing.jpg', width: 2048, height: 1152, caption: 'Placing a voussoir on wooden shims' },
                ],
                rows: [2],
              },
            },
            {
              key: 'armadillo-as-built-supports',
              alt: 'The finished Armadillo vault in the Corderie dell’Arsenale: the springing stones sit on black finned steel support boxes on the floor; the ties run under low steel ramps.',
              gallery: {
                title: 'As built: finned steel supports on grout, ties under floor ramps',
                items: [
                  { image: 'presentations/armadillo/armadillo-as-built-supports.jpg', width: 2048, height: 1152, caption: '' },
                ],
                rows: [1],
              },
            },
            {
              key: 'armadillo-stone-anatomy',
              alt: 'Visitors standing on the finished Armadillo vault; the stepped flat extrados of the stones is visible.',
              caseStudy: {
                image: 'presentations/armadillo/armadillo-stone-anatomy.jpg?v=1',
                imageAlt: 'People on top of the vault, showing the flat stepped extrados.',
                title: 'Stone anatomy and tolerances',
                points: [
                  'Flat extrados with 2–5 cm steps: anticlastic areas cannot be tiled with flat, convex, connected faces',
                  'Ruled bearing faces with notches, planar non-bearing faces',
                  'Intrados cuts follow the force flow; 55 blank sizes; wire saw → 3-axis → 5-axis',
                  '±0.4 mm; edge arches first, keystone rows cut last from measurements',
                  'Falsework 3 cm low on shims; test build in Texas, Venice in < 3 weeks',
                ],
              },
            },
            {
              key: 'armadillo-history',
              alt: 'Historical reference for cut-stone vaults: Willis’s drawing of the Henry VII Lady Chapel vaults.',
              gallery: {
                title: 'Cut-stone vaults',
                items: [
                  { image: 'presentations/armadillo/willis-lady-chapel.jpg', width: 2020, height: 1579, caption: 'Henry VII Lady Chapel vaults, Willis, 1842' },
                ],
                rows: [1],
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
              key: 'armadillo-workflow',
              alt: 'Design-to-fabrication workflow of the Armadillo vault: form finding with form and force diagrams, tessellation, voussoir geometry and structural analysis, then CAM, fabrication, assembly on falsework and decentering.',
              gallery: {
                title: 'From form finding to assembly',
                items: [
                  { image: 'presentations/armadillo/armadillo-workflow.jpg', width: 2048, height: 1152, caption: '' },
                ],
                rows: [1],
                credit: 'Rippmann et al., The Armadillo vault: computational design and digital fabrication of a freeform stone shell, AAG 2016, Fig. 2.',
              },
            },
            {
              key: 'armadillo-tna-compas-viewer',
              alt: 'Best-fit thrust network inside the grey as-built stones of the Armadillo vault, beside its force diagram, drawn as in RhinoVAULT: pipes with section and colour by horizontal force.',
              step: {
                title: 'Best-fit thrust network inside the stones, and its force diagram',
                image: 'presentations/armadillo/armadillo-best-fit-tna.jpg?v=7',
                link: { label: '03_best_fit_tna.py', url: 'https://github.com/petrasvestartas/template_tiling/blob/main/examples/armadillo/03_best_fit_tna.py' },
              },
            },
            {
              key: 'armadillo-stones',
              alt: 'The 399 as-built limestone voussoirs of the Armadillo vault in grey, loaded in compas_viewer from the compas_dem example.',
              step: {
                title: 'The 399 as-built stones in compas_viewer',
                image: 'presentations/armadillo/armadillo-stones.jpg',
                link: { label: 'dem_armadillo.py', url: 'https://blockresearchgroup.github.io/compas_dem/latest/examples/dem_armadillo.html' },
              },
            },
            {
              key: 'armadillo-stones-3d',
              alt: 'The 399 as-built stones of the Armadillo vault in grey, without supports: a 3D view from the side and the plan from below.',
              step: {
                title: 'The vault: 399 cut stones',
                image: 'presentations/armadillo/armadillo-stones-3d.jpg?v=1',
              },
            },
            {
              key: 'armadillo-supports',
              alt: 'The 399 as-built stones in grey on four open steel support boxes (dark grey) with triangular stiffener fins, a baseplate on a grout bed and an inclined bearing plate under the springing stones; steel ties under floor ramps run from the outer boxes to a steel triangle in the middle.',
              step: {
                title: 'Supports: finned steel boxes, six ties and the inner steel triangle',
                image: 'presentations/armadillo/armadillo-supports-ties.jpg?v=4',
                link: { label: 'The Structural Engineer 2018, Fig. 14', url: 'library.html#/b/brg-publications/papers/paper-2018-block-structural-design-fabrication-and-construction-of-the-armadi/paper.md' },
              },
            },
            {
              key: 'armadillo-discretization',
              alt: 'Discretization of the Armadillo thrust surface in three steps: a few given lines that bound the strips (red), course lines generated inside each strip as blends of its two ends (black), and the staggered voussoirs, all in grey.',
              step: {
                title: 'Discretization: strips → course lines → staggered voussoirs',
                image: 'presentations/armadillo/armadillo-discretization.jpg?v=1',
                link: { label: '04_tessellation.py', url: 'https://github.com/petrasvestartas/template_tiling/blob/main/examples/armadillo/04_tessellation.py' },
              },
            },
            {
              key: 'armadillo-discretization-courses',
              alt: 'Staggered course voussoirs on four RhinoVAULT vaults: the creases and drop-downs examples, the vault with lips and the Calgary 2025 workshop vault. Smooth course lines run from the supports up to a keystone at every summit (rings round the opening of the drop-downs vault); each course is cut into voussoirs staggered against the course below, all in grey.',
              step: {
                title: 'Smooth courses on RhinoVAULT vaults: supports to crown → staggered voussoirs',
                image: 'presentations/armadillo/rhinovault-vaults-staggered-courses.jpg?v=3',
                link: { label: '10_two_tilings_of_rhinovault_vaults.py', url: 'https://github.com/petrasvestartas/template_tiling/blob/main/examples/armadillo/10_two_tilings_of_rhinovault_vaults.py' },
              },
            },
            {
              key: 'armadillo-discretization-courses-from-edges',
              alt: 'Courses from several edges (red): all sides of the creases vault, the opening and the outer rim of the drop-downs vault, the free edges of the lips and Calgary vaults, one vault per column. Top row: curved courses offset from the selected edges (red) with staggered head joints. Middle row: the same voussoirs welded into one tiling, each block a polygon of its junctions with straight edges. Bottom row: block shapes regularized toward circles on the vault surface, no triangles; all in grey.',
              step: {
                title: 'Courses from several edges: curved → straight → regularized',
                image: 'presentations/armadillo/rhinovault-courses-several-edges-curved-straight-regular.jpg?v=6',
                link: { label: '11_courses_from_selected_edges.py', url: 'https://github.com/petrasvestartas/template_tiling/blob/main/examples/armadillo/11_courses_from_selected_edges.py' },
              },
            },
            {
              key: 'armadillo-discretization-planar-blocks',
              alt: 'Uniform planar blocks on the same four RhinoVAULT vaults: one row of blocks along every free edge and support, mostly hexagonal cells of equal size inside, every block with a flat top, a flat bottom and flat joints shared with its neighbours, all in grey.',
              step: {
                title: 'Uniform planar blocks on RhinoVAULT vaults: uniform cells → planar blocks',
                image: 'presentations/armadillo/rhinovault-vaults-dual-blocks.jpg?v=12',
                link: { label: '10_two_tilings_of_rhinovault_vaults.py', url: 'https://github.com/petrasvestartas/template_tiling/blob/main/examples/armadillo/10_two_tilings_of_rhinovault_vaults.py' },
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
                    { title: 'RhinoVAULT manual: examples', source: 'Block Research Group, gitbook', url: 'https://blockresearchgroup.gitbook.io/rhinovault' },
                      { title: 'Smooth courses and uniform planar blocks on RhinoVAULT vaults', source: '10_two_tilings_of_rhinovault_vaults.py, template_tiling, GitHub', url: 'https://github.com/petrasvestartas/template_tiling/blob/main/examples/armadillo/10_two_tilings_of_rhinovault_vaults.py' },
                      { title: 'Courses from selected edges of RhinoVAULT vaults', source: '11_courses_from_selected_edges.py, template_tiling, GitHub', url: 'https://github.com/petrasvestartas/template_tiling/blob/main/examples/armadillo/11_courses_from_selected_edges.py' },
                      { title: 'RhinoVAULT manual: Materialization', source: 'Block Research Group, gitbook', url: 'https://blockresearchgroup.gitbook.io/rhinovault/next-steps/materialization' },
                    { title: 'compas_tna', source: 'Block Research Group, GitHub', url: 'https://github.com/BlockResearchGroup/compas_tna' },
                    { title: 'compas_dem', source: 'As-built stones (armadillo.obj), Block Research Group, GitHub', url: 'https://github.com/BlockResearchGroup/compas_dem' },
                    { title: 'compas_dem example: Armadillo', source: 'Load the 399 stones as a block model', url: 'https://blockresearchgroup.github.io/compas_dem/latest/examples/dem_armadillo.html' },
                  ] },
                ],
              },
            },
          ],
        },
      },
      resources: {
        lead: 'Key form-finding technique: best-fit Thrust Network Analysis.',
        items: [
          'RhinoVAULT, compas_tna',
        ],
      },
      submission: {
        lead: 'A vault cut into stones.',
        items: [
          'Thrust network, courses and staggered voussoirs',
        ],
      },
    },
    {
      n: 10, color: '#dc4b8d', weeks: 'Case study', study: true, short: 'HiLo',
      title: 'HiLo',
      logo: 'hilo-chapter.svg',
      focus: [
        { logo: 'hilo-net.svg', label: 'Cable net' },
        { logo: 'hilo-strips.svg', label: 'Pattern creation' },
        { logo: 'hilo-unrolled.svg', label: 'Pattern flattening' },
      ],
      contents: {
        lead: 'A built shell on a cable net and fabric formwork.',
        presentation: {
          label: 'HiLo and KnitCandela presentation',
          slides: [
            {
              key: 'hilo',
              alt: 'HiLo, NEST, Dübendorf, 2021: the finished unit with its thin concrete roof shell, on top of the NEST building, beside the goals of the project: practical application of the force density method, pattern creation, force fitting to a target shape, pattern flattening, prestress and cable lengths before casting, and fabrication strategies.',
              caseStudy: {
                image: 'presentations/fd/hilo/finished.jpg',
                imageAlt: 'The finished HiLo unit with its thin concrete roof shell, on top of the NEST building.',
                credit: 'Less embodied and operational energy: a thin shell on a reusable formwork, thin-film PV, hydronic heating and cooling.',
                title: 'GOALS (what we learn)',
                numbered: true,
                points: [
                  'Practical application of the force density method',
                  'Pattern Creation',
                  'Force Fitting to a Target Shape',
                  'Pattern Flattening',
                  'Prestress and Cable Lengths before Casting',
                  'Fabrication Strategies',
                ],
              },
            },
            {
              key: 'hilo-construction',
              alt: 'HiLo construction: the full-scale prototype of 2017 and the finished concrete shell under the weather tent.',
              gallery: {
                title: 'HiLo: construction',
                items: [
                  { image: 'presentations/fd/hilo/prototype-2017.jpg', width: 2048, height: 1152, caption: 'Full-scale prototype, 2017' },
                  { image: 'presentations/fd/hilo/construction-shell.jpg', width: 2048, height: 1365, caption: 'Concrete shell, 2021' },
                ],
                credit: 'Photos: Block Research Group, ETH Zurich; concrete shell: Juney Lee.',
              },
            },
            {
              key: 'hilo-details',
              alt: 'HiLo details and tests, photos: a full-scale mock-up of the roof build-up with concrete, insulation and waterproofing; a load test on a ribbed concrete sandwich specimen; a timber test frame with a tensioned fabric formwork.',
              gallery: {
                title: 'HiLo: roof build-up, tests and formwork',
                rows: [3],
                phoneRows: [1, 2],
                items: [
                  { image: 'presentations/fd/hilo/roof-mockup.jpg', width: 2048, height: 1152, caption: 'Roof build-up mock-up' },
                  { image: 'presentations/fd/hilo/sandwich-load-test.jpg', width: 2048, height: 1152, caption: 'Sandwich shell load test' },
                  { image: 'presentations/fd/hilo/formwork-test-frame.jpg', width: 1920, height: 1080, caption: 'Fabric formwork test frame' },
                ],
                credit: 'Photos: Block Research Group, ETH Zurich. Veenendaal et al., IASS 2015; Méndez Echenagucia et al., Structures 2019.',
              },
            },
            {
              key: 'knitcandela',
              alt: 'KnitCandela, Mexico City, 2018: the concrete shell on its knitted formwork in the MUAC courtyard, and inside, the colourful 3D-knitted shuttering that stayed in place under the concrete.',
              gallery: {
                title: 'KnitCandela, Mexico City, 2018',
                items: [
                  { image: 'presentations/fd/knitcandela/muac.jpg', width: 2048, height: 1836, caption: 'Shell on knitted formwork' },
                  { image: 'presentations/fd/knitcandela/interior.jpg', width: 2048, height: 1536, caption: 'Knitted shuttering' },
                ],
                credit: '55 kg of knit and cable net for 5 t of concrete, the knit stiffened with cement paste. Photos: Angelica Ibarra; Philippe Block',
              },
            },
            {
              key: 'hilo-scaffolding',
              alt: 'The scaffolding and shoring that held the HiLo cable net and the wet concrete. Photos: the tensioned net seen from above on its timber edge beams and blue props; under the roof, the fabric shuttering, a timber edge beam and the props with their diagonal bracing. Model: timber boundary beams along the perimeter anchors of the net, a vertical and a diagonal prop at every beam joint on foot plates on the NEST slab, and the four guyed steel towers at the supports; towers from the HiLo CAD files, beams and props modelled after Méndez Echenagucia et al. 2019.',
              gallery: {
                title: 'HiLo scaffolding and shoring',
                items: [
                  { image: 'presentations/fd/hilo/construction-net.jpg', width: 2048, height: 1153, caption: 'Net on beams and props' },
                  { image: 'presentations/fd/hilo/construction-formwork.jpg', width: 1730, height: 1153, caption: 'Props and bracing' },
                  { image: 'presentations/fd/hilo/scaffold.png', width: 2021, height: 1718, caption: 'Model: beams, props, towers' },
                ],
                credit: 'Photos: Block Research Group, ETH Zurich. Model: towers from the HiLo CAD files, beams and props after Méndez Echenagucia 2019',
              },
            },
            {
              key: 'hilo-sequence',
              alt: 'How the HiLo roof was built, six renders by the Block Research Group: the form-found cable net with its anchor forces; the net tensioned between timber boundary beams on scaffolding props and the steel towers; the fabric shuttering on the net; the first concrete layer sprayed onto the fabric; foam blocks with concrete ribs between them, under the second layer; the finished shell on its supports once the formwork is removed.',
              gallery: {
                title: 'HiLo construction sequence',
                rows: [3, 3],
                phoneRows: [2, 2, 2],
                items: [
                  { image: 'presentations/fd/hilo/sequence-net.jpg', width: 1600, height: 900, caption: 'Cable net' },
                  { image: 'presentations/fd/hilo/sequence-frame.jpg', width: 1600, height: 900, caption: 'Frame and props' },
                  { image: 'presentations/fd/hilo/sequence-fabric.jpg', width: 1600, height: 900, caption: 'Fabric' },
                  { image: 'presentations/fd/hilo/sequence-first-layer.jpg', width: 1600, height: 900, caption: 'First layer' },
                  { image: 'presentations/fd/hilo/sequence-foam-ribs.jpg', width: 1600, height: 900, caption: 'Foam and ribs' },
                  { image: 'presentations/fd/hilo/sequence-shell.jpg', width: 1600, height: 900, caption: 'Shell' },
                ],
                credit: 'Renders: Block Research Group, ETH Zurich',
              },
            },
            {
              key: 'hilo-node-control',
              alt: 'Original paper figure, exploded axonometric of a cable-net node of the HiLo formwork: ring, brackets, ties, pins, clips, a threaded rod with two measurement spheres below and a threaded rod above that clamps the fabric and the reinforcement.',
              caseStudy: {
                image: 'presentations/fd/hilo/cable-net-node.jpg',
                imageAlt: 'Exploded drawing of a steel node with four ties, a central ring and two threaded rods.',
                imageMax: 544,
                credit: 'Méndez Echenagucia et al., A cable-net and fabric formwork system, Structures 2019, Fig. 3: (a) ring, (b) brackets, (c) ties, (d) pins, (e) clips, (f) rod with measurement spheres, (g) rod clamping fabric and reinforcement.',
                title: 'HiLo: cable-net node and shape control',
                points: [
                  'Anticlastic net, non-uniform prestress: it sags into the shell shape under the wet concrete',
                  '2015 uniquely cut cables and rods, 953 nodes, 94 anchors on timber boundary beams',
                  'Each node rod fixes the fabric, holds the reinforcement and marks the concrete depth',
                  'Two spheres per node are measured by photogrammetry, sub-millimetre',
                  'Shape control: boundary rod lengths solved (COMPAS), up to ±25 mm, mean deviation 64 → 45 mm',
                  'Fabric cut slightly small to limit pillowing and its weight, flaps wrap the cables, a plastic layer keeps the water in',
                  'Concrete sprayed from the low supports upwards',
                ],
              },
            },
            {
              key: 'hilo-net',
              alt: 'HiLo form finding with compas_fd, both nets drawn as meshes with only their visible cables and seen from the same camera. Input, before relaxation: the anchors at their real heights and the free nodes flat at the high point, every segment coloured by its force density from 0.5 to 300 kN/m, the anchored boundary in black. Output: the net that fd_numpy finds under the wet concrete, every cable coloured by its force from 0.9 to 108 kN.',
              gallery: {
                title: 'HiLo form finding',
                items: [
                  { image: 'presentations/fd/hilo/fd-before.png', width: 2152, height: 1275, caption: 'Input: q 0.5 to 300 kN/m' },
                  { image: 'presentations/fd/hilo/fd-scheme.png?v=4', width: 2152, height: 1275, caption: 'Output: 0.9 to 108 kN' },
                ],
                credit: 'compas_fd: fd_numpy(vertices, fixed, edges, forcedensities, loads)',
              },
            },
            {
              key: 'knitcandela-net',
              alt: 'KnitCandela form finding with compas_fd, both nets drawn as meshes with only their visible cables. Input: a straight tube of vertical cables at 3 kN/m and ring cables at 0.5 kN/m between the anchored touchdowns, arches and rim, in black. Output: the net that fd_numpy finds under the weight of the shell, every cable coloured by its force from 0.1 to 1.1 kN.',
              gallery: {
                title: 'KnitCandela form finding',
                items: [
                  { image: 'presentations/fd/knitcandela/fd-input.png?v=2', width: 1988, height: 1532, caption: 'Input: rings 0.5 (prestress), verticals 3 kN/m (load)' },
                  { image: 'presentations/fd/knitcandela/fd-scheme.png?v=3', width: 1988, height: 1532, caption: 'Output: 0.1 to 1.1 kN' },
                ],
                credit: 'compas_fd: fd_numpy(vertices, fixed, edges, forcedensities, loads)',
              },
            },
            {
              key: 'hilo-pattern',
              alt: 'The HiLo cable net from the same camera as the form finding slide: all 98 cables of the built net, 998 nodes, faces tinted by the five patches, one per support, with the main ties of the spine between them in black.',
              gallery: {
                title: 'HiLo pattern',
                items: [
                  { image: 'presentations/fd/hilo/pattern-full.png?v=2', width: 2152, height: 1275, caption: 'Full net: 98 cables' },
                ],
                credit: 'Shape optimised for mass, buckling, net fit and glazing; facade cables straight in plan (Veenendaal 2015; Méndez Echenagucia 2019)',
              },
            },
            {
              key: 'hilo-strips',
              alt: 'HiLo membrane strips. Left: every patch of the net is a fan of straight strips one face wide that run out of its support, 95 strips with no pieces left over, in two alternating bright yellows, like the cutting pattern of the roof membrane of HiLo. Right: every strip unrolled on its minimal triangulation, each quad split along its shorter diagonal and laid flat triangle by triangle so that no edge changes length, upright with its support end down; the three towers above, the west and south supports below.',
              gallery: {
                title: 'HiLo membrane strips',
                items: [
                  { image: 'presentations/fd/hilo/strips-3d.png?v=2', width: 2152, height: 1275, caption: '95 strips' },
                  { image: 'presentations/fd/hilo/strips-flat.png?v=2', width: 2152, height: 1021, caption: 'Unrolled' },
                ],
                credit: 'After the HiLo roof membrane cutting pattern, 2021',
              },
            },
          ],
        },
      },
      resources: {
        lead: 'Key form-finding technique: force density.',
        items: [
          'compas_fd, compas-FoFin',
        ],
      },
      submission: {
        lead: 'A cable net, cut into strips.',
        items: [
          'Patches and straight strips, unrolled',
        ],
      },
    },
    {
      n: 11, color: '#dc4b8d', weeks: 'Case study', study: true, short: 'Striatus',
      title: 'Striatus and Phoenix Bridges',
      logo: 'striatus-chapter.svg',
      focus: [
        { logo: 'striatus-formforce.svg', label: 'Form and force diagrams' },
        { logo: 'striatus-deckblocks.svg', label: 'Deck blocks' },
        { logo: 'striatus-detailing.svg', label: 'Balustrades, shoes and ties' },
      ],
      contents: {
        lead: 'A 3D-printed masonry bridge rebuilt with compas_tna.',
        presentation: {
          label: 'Striatus and Phoenix bridges presentation',
          slides: [
            {
              key: 'striatus-intro',
              alt: 'The Striatus bridge of 53 dry-assembled 3D-printed concrete blocks, Venice 2021, beside the goals of the project: thrust network analysis, form diagram creation using a skeleton, discretization into staggered blocks, structural verification of the blocks, fabrication strategies, and assembly and circularity.',
              caseStudy: {
                image: 'presentations/striatus/striatus-bridge.jpg',
                imageAlt: 'Striatus in the Giardini della Marinaressa, Venice: 53 unreinforced 3D-printed concrete blocks, 16 m span.',
                title: 'GOALS (what we learn)',
                numbered: true,
                points: [
                  'Practical application of the Thrust Network Analysis: form finding and best fit',
                  'Form Diagram Creation using Skeleton: graph, coarse mesh, subdivision',
                  'Discretization: staggered deck and balustrade blocks, planar joints',
                  'Structural Verification of the blocks: contact forces and friction (DEM)',
                  'Fabrication Strategies: print layers perpendicular to the thrust, hollow sections',
                  'Assembly and Circularity: falsework, tension ties, dry joints, reuse (Phoenix)',
                ],
              },
            },
            {
              key: 'striatus-construction',
              alt: 'Striatus construction: a block printed by the robot at incremental3D, the blocks placed on the timber waffle scaffold, the assembly seen from above, and the Phoenix bridge printed with recycled Striatus concrete, Lyon 2023.',
              gallery: {
                title: 'Striatus: construction, and Phoenix',
                rows: [2, 2],
                items: [
                  { image: 'presentations/striatus/striatus-printing.jpg', width: 2048, height: 1080, caption: 'Printed block, incremental3D' },
                  { image: 'presentations/striatus/striatus-assembly.jpg', width: 2048, height: 1152, caption: 'Dry assembly on the waffle scaffold' },
                  { image: 'presentations/striatus/striatus-assembly-above.jpg', width: 1920, height: 1080, caption: 'Assembly from above' },
                  { image: 'presentations/striatus/phoenix-bridge.jpg?v=2', width: 2048, height: 1365, caption: 'Phoenix, 104 blocks with recycled Striatus concrete, Lyon 2023' },
                ],
                credit: 'Photos: incremental3D (printing), Tom Van Mele (assembly), Alessandro Dell’Endice (from above, Phoenix).',
              },
            },
            {
              key: 'striatus-fabrication-assembly',
              alt: 'Striatus fabrication and assembly, original paper figure: (a) a block printed by the robot, (b) prepared for transport, (c, d, e) shipped and stored on site in Venice, (f) the timber waffle falsework with a spider crane, (g) deck blocks placed, (h) the keystone balustrade block placed.',
              caseStudy: {
                image: 'presentations/striatus/striatus-fabrication-assembly.jpg?v=hr',
                imageAlt: 'Eight photos: robotic printing, transport by forklift and boat, storage on site, the timber waffle scaffold, deck blocks and the keystone balustrade block being placed.',
                credit: 'Bhooshan et al., The Striatus bridge, Architecture, Structures and Construction 2022, Fig. 28.',
                title: 'Striatus: printing, supports and assembly',
                points: [
                  '53 blocks, 7883 print planes, 58 km of print path, 84 h on one 6-axis robot; 200 to 800 kg each, 24.5 t in all',
                  'Joints: plastic foil on a sacrificial printed raft, top faces sanded, laser-cut neoprene pads between blocks',
                  'Concrete pads cast first, then DOKA scaffold towers carrying a laser-cut OSB waffle',
                  'Steel footings placed, tension ties bolted on, footings still free to slide outwards',
                  'Deck blocks first, then balustrade arches, each from the feet to the keystone',
                  'Decentring in two steps: the deck takes its load first, then the balustrade arches',
                  'One spider crane, five people, 35 days on site',
                ],
              },
            },
            {
              key: 'striatus-block-sections',
              alt: 'Striatus printed test blocks, original paper figure: hollow printed blocks with two outer walls and a zigzag stiffener between them, a caliper measuring a printed wall.',
              gallery: {
                title: 'Striatus: hollow printed blocks',
                rows: [1],
                items: [
                  { image: 'presentations/striatus/striatus-print-tests.jpg?v=hr', width: 4800, height: 1118, caption: 'Hollow blocks: two outer walls with a zigzag stiffener between them, layers inclined across the force flow, unreinforced' },
                ],
                credit: 'Bhooshan et al., The Striatus bridge, Architecture, Structures and Construction 2022, Fig. 25: material testing and prototyping.',
              },
            },
            {
              key: 'striatus-phoenix',
              alt: 'The Phoenix bridge at the Holcim Innovation Center in Lyon, 2023, beside the changes made after Striatus.',
              caseStudy: {
                image: 'presentations/striatus/phoenix-bridge.jpg?v=2',
                imageAlt: 'The Phoenix bridge, a printed concrete arch footbridge with balustrade arches, in Lyon.',
                credit: 'Phoenix, Lyon 2023. Photo: Alessandro Dell’Endice. Dell’Endice et al., The Phoenix bridge, FABRICATE 2024.',
                title: 'Phoenix: lessons from Striatus',
                points: [
                  'Striatus: blocks too big to handle, keystone gaps, falsework errors, 90 MPa concrete',
                  'Shallower arch, no steps; 104 smaller blocks, about 25 t',
                  'Vertical stiffeners only, single 48 mm print layers, no raft, 67 h of printing',
                  '50 MPa ink, a third recycled, including crushed Striatus blocks',
                  'Reusable falsework: standard scaffold and steel beams, blocks set in cassettes',
                ],
              },
            },
            {
              key: 'striatus-geometry',
              alt: 'Striatus: plan and elevations as built, and its shape design from a spine graph to the subdivided, form-found mesh.',
              gallery: {
                title: 'Geometry and shape design',
                items: [
                  { image: 'presentations/striatus/striatus-plan-elevations.jpg?v=hr', width: 4800, height: 2271, caption: 'a plan 16.6 × 11.7 m, b–d elevation and sections' },
                  { image: 'presentations/striatus/striatus-shape-design.jpg?v=hr', width: 4800, height: 1972, caption: 'a spine graph, b coarse mesh, c–f subdivided and form-found mesh, g with balustrades' },
                ],
                rows: [1, 1],
                credit: 'Bhooshan et al. 2022, Figs. 2 and 9 (original vector figures).',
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
              key: 'striatus-skeleton',
              alt: 'The Striatus form diagram made with compas_skeleton: the spine graph in black and the coarse mesh in grey under the subdivided form diagram, the thrust network above it and the force diagram beside it, every edge coloured by its horizontal force.',
              caseStudy: {
                image: 'presentations/striatus/striatus-skeleton.png',
                imageAlt: 'Spine graph, coarse mesh, form diagram, thrust network and force diagram of Striatus from compas_skeleton and compas_tna.',
                title: 'compas_skeleton: from spine graph to form diagram',
                points: [
                  'Skeleton(lines): 7 spine lines, 3 branch nodes, 5 feet',
                  'node_width offsets the loops around the graph: 14-quad coarse mesh',
                  'density: creased subdivision, 224-quad form diagram',
                  'TNA: feet as supports, relax_boundary_openings, horizontal_nodal, vertical_from_zmax (2.2 m rise)',
                ],
              },
            },
            {
              key: 'striatus-tna-model',
              alt: 'Our TNA rebuild of Striatus in compas_viewer: the thrust network, form diagram and force diagram coloured by horizontal force from 0 to 27.6 kN, and the 16 deck blocks cut from the deck as built above the same blocks rebuilt from the thrust network.',
              gallery: {
                title: 'TNA rebuild: thrust network and blocks',
                items: [
                  { image: 'presentations/striatus/striatus-tna-force.png?v=3', width: 1825, height: 717, caption: 'As-built plan: thrust network, form and force diagrams, 0.11 m RMS from the deck as built' },
                  { image: 'presentations/striatus/striatus-blocks-rebuilt.png?v=3', width: 2522, height: 1606, caption: 'The 53 printed blocks, 16 deck and 37 balustrade, as built (top) and rebuilt on the thrust network (bottom), 0.13 m RMS' },
                ],
                rows: [2],
                credit: 'compas_tna, compas_viewer. Code: template_tiling, examples/striatus/01_tna_form_finding.py and 02_blocks.py.',
              },
            },
            {
              key: 'striatus-stereotomy-dem',
              alt: 'How the Striatus blocks are cut and checked: walks of 4 edges along the spine of the deck and of each balustrade, the balustrade walks shifted by 2 so the blocks are staggered; then the discrete element model of the blocks with contact forces, displacements and a 45 kN load test.',
              gallery: {
                title: 'Discretization and structural verification',
                rows: [1, 1],
                items: [
                  { image: 'presentations/striatus/striatus-stereotomy.png?v=hr', width: 4800, height: 2565, caption: 'Stereotomy: blocks every 4 edges along the spines, balustrades shifted by 2 (staggered), thickened, joints planarised' },
                  { image: 'presentations/striatus/striatus-dem.png?v=hr', width: 4800, height: 1132, caption: 'Discrete element model: (a) contact forces at the joints, (b) self-weight displacements, (c) 45 kN load test' },
                ],
                credit: 'Bhooshan et al. 2022, Figs. 10 and 23. Dry joints with neoprene pads, friction angle 25°; shear checked at every interface (Dell’Endice et al. 2023).',
              },
            },
            {
              key: 'striatus-two-systems',
              alt: 'Original paper figure: a cross-section of Striatus at mid-span with the force of the balustrade on the deck, its normal and shear components, for the first deck-balustrade joint angle (a) and the reversed angle that was built (b).',
              caseStudy: {
                image: 'presentations/striatus/striatus-deck-balustrade-interface.jpg',
                imageAlt: 'Two cross-sections of the bridge with force arrows at the joints between deck and balustrades.',
                imageMax: 607,
                credit: 'Dell’Endice et al., Structural design and engineering of Striatus, Engineering Structures 2023, Fig. 11: green force, red normal, cyan shear; (a) first joint angle, (b) as built.',
                title: 'Striatus: two structural systems',
                points: [
                  'TNA gives a shell spanning both ways, but the blocks cut across the arch carry it one way only',
                  'The deck is stable on its own',
                  'The inclined balustrade arches lean on the deck for lateral stability',
                  'Deck-balustrade joint angle reversed to cut the shear (friction angle 25°)',
                  'Pentagonal blocks at the branch nodes turn the forces to the supports',
                  'Neoprene pads 6 mm, 8 mm at the supports and pentagonal blocks',
                  'Settlement capacity 0.17 m outwards, 0.25 m down: safety factor 17',
                  'Designed for 5 kN/m²; sandbag load test, the bridge springs back',
                ],
              },
            },
            {
              key: 'striatus-foundations',
              alt: 'Original paper figure of the Striatus foundation system: five steel footings on concrete pads, connected by steel tension ties along the skeleton of the bridge, the blocks drawn faintly above.',
              caseStudy: {
                image: 'presentations/striatus/striatus-foundations.jpg',
                imageAlt: 'Five steel supports on concrete pads joined by thin tension ties meeting at three nodes.',
                imageMax: 542,
                credit: 'Dell’Endice et al., Structural design and engineering of Striatus, Engineering Structures 2023, Fig. 25.',
                title: 'Striatus: foundations and ties',
                points: [
                  'Concrete pads 15 to 20 cm, six ground screws each (poor soil, archaeology)',
                  'Steel footings shaped to the last block, square to the self-weight thrust',
                  'Steel-band tension ties along the skeleton close the tied arch',
                  'Ties activated by the thrust through slotted holes, then the nuts tightened',
                  'Tension and compression kept apart, ties left visible',
                ],
              },
            },
            {
              key: 'striatus-reconstruction',
              alt: 'Striatus rebuilt from its spine graph as 53 NURBS solids, seen from six angles: four perspectives, the plan and the side.',
              gallery: {
                title: 'Striatus rebuilt from a few guide curves',
                rows: [1],
                items: [
                  { image: 'presentations/striatus/striatus-rebuilt-views.png?v=6', width: 5100, height: 2300, caption: '53 NURBS solids from a few guide curves' },
                ],
                credit: 'compas_skeleton, compas_tna, laika. Code: template_tiling, examples/striatus/07_reconstruction.py.',
              },
            },
            {
              key: 'striatus-reconstruction-plan',
              alt: 'Plan view of the rebuilt Striatus: 16 deck blocks with straight joints and the balustrades running as continuous smooth arcs along every free edge.',
              gallery: {
                title: 'Striatus rebuilt, seen from the top',
                rows: [1],
                items: [
                  { image: 'presentations/striatus/striatus-rebuilt-plan.png?v=6', width: 2091, height: 1723, caption: 'Plan: walkway of constant width, as built' },
                ],
                credit: 'compas_tna, laika. Code: template_tiling, examples/striatus/07_reconstruction.py.',
              },
            },
            {
              key: 'striatus-reconstruction-views',
              alt: 'The rebuilt Striatus in perspective, a close-up of one foot, and a side elevation.',
              gallery: {
                title: 'Striatus rebuilt: perspective, foot and side',
                rows: [2, 1],
                items: [
                  { image: 'presentations/striatus/striatus-rebuilt-perspective.png?v=6', width: 1614, height: 1464, caption: 'Perspective' },
                  { image: 'presentations/striatus/striatus-rebuilt-foot.png?v=6', width: 1415, height: 1672, caption: 'Foot' },
                  { image: 'presentations/striatus/striatus-rebuilt-side.png?v=6', width: 1722, height: 574, caption: 'Side' },
                ],
                credit: 'compas_tna, laika. Code: template_tiling, examples/striatus/07_reconstruction.py.',
              },
            },
            {
              key: 'striatus-reconstruction-exploded',
              alt: 'Exploded view of the rebuilt Striatus from two sides: the 16 deck blocks spread apart below, the 37 balustrade blocks lifted above them.',
              gallery: {
                title: 'Striatus rebuilt: components',
                rows: [2],
                items: [
                  { image: 'presentations/striatus/striatus-rebuilt-exploded.png?v=5', width: 1536, height: 1350, caption: '16 deck blocks below, 37 balustrade blocks above' },
                  { image: 'presentations/striatus/striatus-rebuilt-exploded2.png?v=5', width: 1647, height: 1329, caption: 'Other side' },
                ],
                credit: 'compas_tna, laika. Code: template_tiling, examples/striatus/07_reconstruction.py.',
              },
            },
            {
              key: 'striatus-skeleton-topologies',
              alt: 'Six thrust networks generated with compas_skeleton and TNA from different spine graphs, each above its graph and coloured by horizontal force: a Y, an X, an H and three open trees.',
              gallery: {
                title: 'Other topologies from a skeleton',
                rows: [1],
                items: [
                  { image: 'presentations/striatus/striatus-skeleton-topologies.png?v=11', width: 4425, height: 1474, caption: 'Six spine graphs, thrust networks by TNA, coloured by horizontal force' },
                ],
                credit: 'compas_skeleton, compas_tna, compas_viewer. Code: template_tiling, examples/striatus/04_skeleton_topologies.py.',
              },
            },
            {
              key: 'striatus-skeleton-bridges',
              alt: 'The six skeleton topologies built as bridges the way Striatus was: one deck block per subdivision zone of the skeleton, three blocks in a Y at every node, flat joints, and hollow balustrade blocks on the free edges, cut on the deck joints.',
              gallery: {
                title: 'Skeleton topologies as bridges',
                rows: [1, 1],
                items: [
                  { image: 'presentations/striatus/striatus-skeleton-bridges.png?v=31', width: 3900, height: 2000, caption: 'Six topologies, built like Striatus' },
                  { image: 'presentations/striatus/striatus-skeleton-bridges-plan.png?v=3', width: 3900, height: 2000, caption: 'Plan' },
                ],
                credit: 'compas_skeleton, compas_tna, laika. Code: template_tiling, examples/striatus/08_topology_variants.py.',
              },
            },
            {
              key: 'striatus-letters',
              alt: 'Six bridges whose plans read C, L, A, U, D, E, built like Striatus from letter-shaped spine graphs: every node joins three lines, every corner of a letter has one extra leg, and every leaf is a foot.',
              gallery: {
                title: 'Letters as bridges',
                rows: [6, 6, 6],
                phoneRows: [3, 3, 3, 3, 3, 3],
                items: [
                  { image: 'presentations/striatus/striatus-letter-c-low.png?v=3', width: 2371, height: 1204, caption: '' },
                  { image: 'presentations/striatus/striatus-letter-l-low.png?v=3', width: 2377, height: 1211, caption: '' },
                  { image: 'presentations/striatus/striatus-letter-a-low.png?v=3', width: 3115, height: 1000, caption: '' },
                  { image: 'presentations/striatus/striatus-letter-u-low.png?v=3', width: 2947, height: 1047, caption: '' },
                  { image: 'presentations/striatus/striatus-letter-d-low.png?v=3', width: 2703, height: 1163, caption: '' },
                  { image: 'presentations/striatus/striatus-letter-e-low.png?v=3', width: 2613, height: 1185, caption: '' },
                  { image: 'presentations/striatus/striatus-letter-c-mid.png?v=3', width: 2357, height: 1805, caption: '' },
                  { image: 'presentations/striatus/striatus-letter-l-mid.png?v=3', width: 2389, height: 1754, caption: '' },
                  { image: 'presentations/striatus/striatus-letter-a-mid.png?v=3', width: 3117, height: 1465, caption: '' },
                  { image: 'presentations/striatus/striatus-letter-u-mid.png?v=3', width: 2945, height: 1558, caption: '' },
                  { image: 'presentations/striatus/striatus-letter-d-mid.png?v=3', width: 2701, height: 1687, caption: '' },
                  { image: 'presentations/striatus/striatus-letter-e-mid.png?v=3', width: 2593, height: 1765, caption: '' },
                  { image: 'presentations/striatus/striatus-letter-c-high.png?v=3', width: 2357, height: 3009, caption: '' },
                  { image: 'presentations/striatus/striatus-letter-l-high.png?v=3', width: 2365, height: 2989, caption: '' },
                  { image: 'presentations/striatus/striatus-letter-a-high.png?v=3', width: 3099, height: 2525, caption: '' },
                  { image: 'presentations/striatus/striatus-letter-u-high.png?v=3', width: 2929, height: 2669, caption: '' },
                  { image: 'presentations/striatus/striatus-letter-d-high.png?v=3', width: 2705, height: 2819, caption: '' },
                  { image: 'presentations/striatus/striatus-letter-e-high.png?v=3', width: 2591, height: 2866, caption: '' },
                ],
                credit: 'compas_skeleton, compas_tna, laika. Code: template_tiling, examples/striatus/09_letters.py.',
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
                    { title: 'Equilibrium-aware shape design for concrete printing', source: 'Bhooshan et al., Design Modelling Symposium 2017', url: 'library.html#/b/brg-publications/papers/paper-2018-bhooshan-equilibrium-aware-shape-design-for-concrete-printing/paper.md' },
                    { title: 'The Phoenix bridge: improving circularity of 3D-concrete-printed unreinforced masonry structures', source: 'Dell’Endice et al., 2024', url: 'library.html#/b/brg-publications/papers/paper-2024-dellendice-the-phoenix-bridge-improving-circularity-of-3d-concrete-prin/paper.md' },
                  ] },
                  { title: 'Thrust Network Analysis', items: [
                    { title: 'Shell Structures for Architecture, ch. 7: Thrust network analysis', source: 'Block, Lachauer, Rippmann, 2014', url: 'library.html#/b/force-density-linkwitz/04-thrust-network-analysis.md' },
                    { title: 'Best-fit Thrust Network Analysis', source: 'Van Mele et al., 2014', url: 'library.html#/b/brg-publications/papers/paper-2014-van-mele-best-fit-thrust-network-analysis-rationalization-of-freeform/paper.md' },
                  ] },
                  { title: 'Code', items: [
                    { title: 'examples/striatus', source: 'Rebuild scripts, template_tiling, GitHub', url: 'https://github.com/petrasvestartas/template_tiling/tree/main/examples/striatus' },
                    { title: 'compas_tna', source: 'Block Research Group, GitHub', url: 'https://github.com/BlockResearchGroup/compas_tna' },
                    { title: 'compas_skeleton', source: 'Block Research Group, GitHub', url: 'https://github.com/BlockResearchGroup/compas_skeleton' },
                  ] },
                ],
              },
            },
          ],
        },
        items: [
          'Skeleton graph to thrust network',
          'Deck and balustrade blocks with planar joints',
        ],
      },
      resources: {
        lead: 'Key form-finding technique: Thrust Network Analysis from a skeleton graph.',
        items: [
          'compas_tna, compas_skeleton',
        ],
      },
      submission: {
        lead: 'A bridge from a skeleton graph.',
        items: [
          'Thrust network and blocks with planar joints',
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
