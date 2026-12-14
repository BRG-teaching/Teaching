<script setup>
import Spine from './Spine.vue';
import PresentationSlideshow from './PresentationSlideshow.vue';
import { useCourse } from './useCourse';

const {
  cas, chapters, blocks, project, active, menuOpen, menu, logo, logos, stepAt, cardKeys, cardTitle, segments, mapEl, mapLines, iconBox, inRing
} = useCourse();

// a presentation's address: its label without the word "presentation", or its chapter's name when that leaves nothing
const slug = (text) => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\bpresentation\b/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const route = (c, deck) => slug(deck.label || '') || slug(c.short || c.title);

const ethCas = [
  ['Credits', '12 ECTS is the most common (11 of 17); the range is 10–15'],
  ['Cost', 'about CHF 8,000–9,700 (range CHF 7,000–11,500), plus a CHF 50–150 application fee'],
  ['Duration', 'one semester, 3–6 months, part-time'],
  ['Schedule', 'a 3–5-day teaching block about once a month'],
  ['Workload', 'about 150 contact hours, about 300 hours in total'],
  ['Structure', '4–7 themed modules in a fixed order'],
  ['Deliverable', 'a final applied project (group or individual), presented at the end; no thesis'],
  ['Admission', 'a master\'s degree, often 2–3 years of work experience, a CV and motivation letter, and English or German at C1'],
  ['Intake', 'once a year, with applications about 3–6 months before the start'],
];
</script>

<template>
  <aside class="menu" :class="{ open: menuOpen, onhero: active === 'top' }" aria-label="Course sections">
    <button class="menu-toggle" type="button" :aria-expanded="String(menuOpen)" aria-controls="menu-list" @click="menuOpen = !menuOpen">
      <span aria-hidden="true">{{ menuOpen ? '✕' : '☰' }}</span><span class="sr">{{ menuOpen ? 'Close menu' : 'Open menu' }}</span>
    </button>
    <nav id="menu-list" class="menu-panel">
      <a href="#top" class="menu-brand" :class="{ on: active === 'top' }" @click="menuOpen = false">CAS <span>Computational Form-finding</span></a>
      <a v-for="m in menu" :key="m.id" :href="m.href || '#' + m.id" :class="{ on: active === m.id, ch: m.n || m.study, out: m.href, 'study-first': m.first }"
         :style="m.color ? { '--c': m.color } : null" @click="menuOpen = false">
        <i v-if="m.n || m.study" class="dot">{{ m.n }}</i><span>{{ m.label }}</span>
      </a>
    </nav>
  </aside>


  <section id="top" class="hero" :style="{ backgroundImage: 'url(' + cas.hero + ')' }">
    <div class="veil"></div>
    <div class="wrap hero-in">
      <p class="org">{{ cas.org }}</p>
      <h1>CAS<br>{{ cas.title }}</h1>
      <spine :fill="chapters.length" dark></spine>
      <ul class="facts">
        <li v-for="f in cas.facts" :key="f.unit"><b>{{ f.value }}</b> {{ f.unit }}</li>
      </ul>
    </div>
    <a class="cue" href="#contents">Contents <span aria-hidden="true">↓</span></a>
  </section>

  <main class="main">
  <section id="eth-cas" class="wrap block">
    <h2>Typical ETH CAS</h2>
    <p class="note">Based on the 17 CAS in the ETH SCE Environment, Infrastructure &amp; Architecture cluster · <a href="https://sce.ethz.ch/en/programmes-and-courses/search-current-courses.html?cluster=EIA" target="_blank" rel="noopener">See all current CAS</a></p>
    <ol class="toc eth-cas">
      <li v-for="f in ethCas" :key="f[0]" >
        <div class="eth-row">
          <span class="eth-k">{{ f[0] }}</span>
          <span class="eth-v">{{ f[1] }}</span>
        </div>
      </li>
    </ol>
  </section>

  <section id="contents" class="wrap block">
    <h2>Contents</h2>
    <ol class="toc">
      <li v-for="c in chapters" :key="c.n" :style="{ '--c': c.color }">
        <a :href="'#ch' + c.n">
          <spine :fill="c.n"></spine>
          <span class="toc-t"><span class="toc-n">{{ c.study ? 'Study' : 'Ch ' + c.n }}</span>{{ c.title }}</span>
          <span class="toc-m">{{ c.ects ? `${c.ects} ECTS · ${c.hours} h` : c.weeks }}</span>
        </a>
      </li>
    </ol>
  </section>

  <section id="map" class="wrap block">
    <h2>Course map</h2>
    <div class="map-wrap" ref="mapEl">
    <svg class="map-lines" aria-hidden="true"><line v-for="(l, i) in mapLines" :key="i" :x1="l[0]" :y1="l[1]" :x2="l[2]" :y2="l[3]"></line></svg>
    <ol class="map">
      <li v-for="c in chapters" :key="c.n" :style="{ '--c': c.color }">
        <a :href="'#ch' + c.n">
          <span class="ring map-ring"><img :src="logo(c.logo)" alt="" :style="inRing(c.logo, 'map')"></span>
          <span class="label"><span class="eyebrow">{{ c.study ? 'Study case' : 'Chapter ' + c.n }}</span><span class="name">{{ c.short || c.title }}</span></span>
        </a>
      </li>
    </ol>
    </div>
  </section>

  <section id="timeline" class="wrap block">
    <h2>Course timeline</h2>
    <p class="note">10 ECTS ≈ 31–38 full working days = 4 months at half workload · each block = 2 weeks</p>
    <div class="tl-scroll">
      <div class="tl">
        <div class="tl-label">Teaching</div>
        <div class="tl-row">
          <div v-for="(b, w) in blocks" :key="w" class="tl-block">
            <a v-for="c in b" :key="c.n" class="tl-cell" :href="'#ch' + c.n" :style="{ '--c': c.color }">
              <span class="ring sm"><img :src="logo(c.logo)" alt="" :style="inRing(c.logo)"></span>
              <span class="tl-name">{{ c.short || c.title }}</span>
            </a>
          </div>
        </div>
        <div class="tl-row weeks">
          <span v-for="w in 8" :key="w">Weeks {{ 2 * w - 1 }}–{{ 2 * w }}</span>
        </div>
        <div class="tl-row bars">
          <span v-for="(b, w) in blocks" :key="w" class="tl-block"><i v-for="c in b" :key="c.n" :style="{ background: c.color }"></i></span>
        </div>
        <div class="tl-row bars"><i v-for="w in 8" :key="w" class="project"></i></div>
        <div class="tl-row">
          <template v-for="w in 8" :key="w">
            <span class="tl-cell" :style="{ '--c': project.color }">
              <template v-if="stepAt(w)">
                <span class="ring sm"><img v-for="l in logos(stepAt(w))" :key="l" :src="logo(l)" alt="" :style="inRing(l)"></span>
                <span class="tl-name">{{ stepAt(w).label }}</span>
              </template>
            </span>
          </template>
        </div>
        <div class="tl-label">Personal work</div>
      </div>
    </div>
  </section>

  <section v-for="c in chapters" :key="c.n" :id="'ch' + c.n" class="chapter" :style="{ '--c': c.color, '--c-soft': c.color + '1f', '--c-mid': c.color + '38' }">
    <div class="wrap block">
      <spine :fill="c.n"></spine>
      <p class="eyebrow">{{ c.study ? 'Study case · no credits' : 'Chapter ' + c.n }}<template v-if="c.ects"> · {{ c.ects }} ECTS · {{ c.hours }} h</template><template v-if="c.steps"> · runs across the full course</template></p>
      <h2>{{ c.title }}</h2>
      <ul class="parts"><li>Introduction</li><li>Tutorials</li><li>Exercises</li></ul>

      <div v-if="c.focus" class="focus" :class="'n' + c.focus.length">
        <figure v-for="f in c.focus" :key="f.label">
          <div class="art"><img v-for="l in logos(f)" :key="l" :src="logo(l)" :alt="logos(f).length === 1 ? f.label : ''" :style="iconBox(l)"></div>
          <figcaption>
            <b>{{ f.label }}</b>
            <span v-for="s in f.sub || []" :key="s">{{ s }}</span>
          </figcaption>
        </figure>
      </div>

      <figure v-if="c.mcp" class="mcp-figure">
        <div class="mcp-diagram">
          <div class="mcp-node mcp-client"><strong>{{ c.mcp.client.title }}</strong></div>
          <div class="mcp-connector" aria-hidden="true"></div>
          <div class="mcp-node mcp-protocol"><strong>{{ c.mcp.protocol.title }}</strong></div>
        </div>
      </figure>

      <ol v-if="c.steps" class="steps">
        <li v-for="(s, i) in c.steps" :key="s.label">
          <div class="art"><img v-for="l in logos(s)" :key="l" :src="logo(l)" alt="" :style="iconBox(l)"></div>
          <span class="num">{{ String(i + 1).padStart(2, '0') }}</span>
          <b>{{ s.label }}</b>
          <span v-if="s.sub" class="sub">{{ s.sub }}</span>
        </li>
      </ol>

      <div class="cards">
        <details v-for="k in cardKeys(c)" :key="k" class="card" :class="[k, { 'notebook-submission': c[k].notebookResources }]">
          <summary><span>{{ cardTitle[k] }}</span><i class="pm" aria-hidden="true"></i></summary>
          <div class="card-body">
            <p class="lead">{{ c[k].lead }}</p>
            <div v-if="c[k].notebookResources" class="notebook-references">
              <p>{{ c[k].notebookResources.text }}</p>
              <ol v-if="c[k].notebookResources.tutorials" class="notebook-tutorials" aria-label="Course notebook tutorials">
                <li v-for="tutorial in c[k].notebookResources.tutorials" :key="tutorial.id">
                  <a :href="'library.html#/notebook/' + tutorial.id">{{ tutorial.title }}</a>
                  <small v-if="tutorial.section === 'extension'">Extension</small>
                  <p>{{ tutorial.summary }}</p>
                </li>
              </ol>
              <nav class="system-links" aria-label="COMPAS notebook references">
                <a v-for="link in c[k].notebookResources.links" :key="link.url" :href="link.url"
                   :target="link.url.startsWith('https://') ? '_blank' : null" rel="noopener">{{ link.label }}</a>
              </nav>
            </div>
            <ul class="sq">
              <li v-if="c[k].presentation" class="presentation-item"><PresentationSlideshow v-bind="c[k].presentation" :route="route(c, c[k].presentation)" :home="'ch' + c.n" /></li>
              <li v-for="extra in c[k].presentations || []" :key="extra.label" class="presentation-item"><PresentationSlideshow v-bind="extra" :route="route(c, extra)" :home="'ch' + c.n" /></li>
              <li v-for="t in c[k].items" :key="t"><template v-for="(seg, i) in segments(t)" :key="i"><a v-if="seg.url" :href="seg.url" :target="seg.url.startsWith('http') ? '_blank' : null" rel="noopener">{{ seg.text }}</a><template v-else>{{ seg.text }}</template></template></li>
            </ul>
          </div>
        </details>
      </div>

      <details v-if="c.steps" class="grading">
        <summary><span>What each chapter submits</span><i class="pm" aria-hidden="true"></i></summary>
        <ol>
          <li v-for="g in cas.grading" :key="g.ch" :style="{ '--c': chapters.find((c) => c.n === g.ch).color }">
            <span class="w">Ch {{ g.ch }} · {{ g.weight }}</span>
            <span>{{ g.what }}</span>
          </li>
        </ol>
      </details>
    </div>
  </section>

  </main>

  <footer class="wrap foot">
    <span>{{ cas.org }}</span>
    <span>Working draft · <a href="library.html">Library</a> · <a href="library.html#/notebook">Notebook</a> · <a href="../CAS%20Computational%20Form-Finding.pptx">Download the slides (PowerPoint)</a></span>
  </footer>
</template>
