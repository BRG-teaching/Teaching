<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';

const props = defineProps({
  label: { type: String, default: 'Presentation' },
  slides: { type: Array, required: true },
  route: { type: String, required: true },
  home: { type: String, default: 'top' },
});

const dialog = ref(null);
const closeButton = ref(null);
const current = ref(0);

// every presentation and every slide has its own address, #/<route>/<slide>, so it can be shared, reloaded and walked with back and forward
const href = (index) => `#/${props.route}/${index + 1}`;
const slideInHash = () => {
  const match = location.hash.match(/^#\/([^/]+)(?:\/(\d+))?\/?$/);
  if (!match || match[1] !== props.route) return null;
  const slide = Number(match[2] || 1) - 1;
  return Math.min(Math.max(slide, 0), props.slides.length - 1);
};
let opened = false;
const show = async (slide) => {
  current.value = slide;
  if (!dialog.value.open) {
    opened = true;
    dialog.value.showModal();
    await nextTick();
    closeButton.value.focus();
  }
};
const follow = () => {
  const slide = slideInHash();
  if (slide !== null) show(slide);
  else if (dialog.value.open) {
    opened = false;
    dialog.value.close();
  }
};
const close = () => dialog.value.close();
const onClose = () => {
  current.value = 0;
  if (!opened) return;
  opened = false;
  if (slideInHash() === null) return;
  history.pushState(null, '', '#' + props.home);
  document.getElementById(props.home)?.scrollIntoView({ block: 'start' });
};
watch(current, (slide) => {
  if (dialog.value?.open && slideInHash() !== slide) history.pushState(null, '', href(slide));
});
onMounted(() => {
  addEventListener('hashchange', follow);
  follow();
});
onBeforeUnmount(() => removeEventListener('hashchange', follow));

const previous = () => { current.value = (current.value + props.slides.length - 1) % props.slides.length; };
const next = () => { current.value = (current.value + 1) % props.slides.length; };
const jumpToGroup = (title) => {
  const idx = props.slides.findIndex((s) => s.applications?.groups?.some((g) => g.title === title && g.emphasis));
  if (idx >= 0) current.value = idx;
};
// gallery: justified rows, each picture whole at its own aspect ratio, the row split whose smallest picture is largest
const galleryBox = ref(null);
const galleryRows = ref([]);
const GALLERY_GAP = 18;
const layoutGallery = () => {
  const gallery = props.slides[current.value]?.gallery;
  const box = galleryBox.value;
  if (!gallery || !box) return;
  const width = box.clientWidth;
  const height = box.clientHeight;
  const GALLERY_CAPTION = width < 600 ? 50 : 44;
  const items = gallery.items.map((item) => ({ ...item, ratio: item.width / item.height }));
  let best = null;
  // fixed rows: phoneRows on a phone-wide slide when given, rows otherwise
  const fixedRows = (width < 600 && gallery.phoneRows) || gallery.rows;
  const fixedMask = fixedRows ? fixedRows.slice(0, -1).reduce((acc, n) => ({ at: acc.at + n, mask: acc.mask | (1 << (acc.at + n - 1)) }), { at: 0, mask: 0 }).mask : null;
  for (let mask = 0; mask < 1 << (items.length - 1); mask++) {
    if (fixedMask !== null && mask !== fixedMask) continue;
    const rows = [[items[0]]];
    for (let i = 1; i < items.length; i++) {
      if (mask & (1 << (i - 1))) rows.push([items[i]]);
      else rows[rows.length - 1].push(items[i]);
    }
    // rows of one common height, a row that would get wider than the slide stays at the slide width
    const maxHeights = rows.map((row) => (width - GALLERY_GAP * (row.length - 1)) / row.reduce((sum, item) => sum + item.ratio, 0));
    const available = height - rows.length * GALLERY_CAPTION - GALLERY_GAP * (rows.length - 1);
    const rowHeights = (target) => maxHeights.map((maxHeight) => Math.min(maxHeight, target));
    let low = 0;
    let high = height;
    for (let step = 0; step < 40; step++) {
      const mid = (low + high) / 2;
      if (rowHeights(mid).reduce((sum, h) => sum + h, 0) <= available) low = mid;
      else high = mid;
    }
    const heights = rowHeights(low);
    const area = Math.min(...rows.flatMap((row, r) => row.map((item) => heights[r] ** 2 * item.ratio)));
    if (!best || area > best.area) best = { area, rows: rows.map((row, r) => row.map((item) => ({ ...item, w: Math.floor(heights[r] * item.ratio), h: Math.floor(heights[r]) }))) };
  }
  galleryRows.value = best.rows;
};
const galleryObserver = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(layoutGallery) : null;
watch(galleryBox, (box, old) => {
  if (old) galleryObserver?.unobserve(old);
  if (box) galleryObserver?.observe(box);
  layoutGallery();
});
watch(current, () => nextTick(layoutGallery));
onBeforeUnmount(() => galleryObserver?.disconnect());

// a step video plays muted in a loop; a click pauses it or plays it on
const toggleVideo = (event) => {
  const video = event.currentTarget;
  if (video.paused) video.play();
  else video.pause();
};

const onKeydown = (event) => {
  if (event.key === 'ArrowLeft') {
    event.preventDefault();
    previous();
  } else if (event.key === 'ArrowRight') {
    event.preventDefault();
    next();
  } else if (event.key === 'Home') {
    event.preventDefault();
    current.value = 0;
  } else if (event.key === 'End') {
    event.preventDefault();
    current.value = props.slides.length - 1;
  }
};
</script>

<template>
  <a class="presentation-link" :href="href(0)">{{ label }}</a>
  <Teleport to="body">
    <dialog ref="dialog" class="presentation-dialog" :aria-label="label" @close="onClose" @keydown="onKeydown">
      <header class="presentation-header">
        <strong>{{ label }}</strong>
        <span aria-live="polite">{{ current + 1 }} / {{ slides.length }}</span>
        <button ref="closeButton" type="button" class="presentation-close" aria-label="Close presentation" @click="close">×</button>
      </header>
      <div class="presentation-stage">
        <!-- Slides 3–6: Central 4 BRG pillars stepping highlight across brg_papers, brg_theory, brg_framework, brg_presentation -->
        <div v-if="slides[current].applications" class="apps-triangle-slide" :aria-label="slides[current].alt">
          <div class="apps-top-center">
            <button v-for="item in slides[current].applications.groups" :key="item.title" type="button"
                    class="apps-node" :class="{ emphasis: item.emphasis }" :aria-pressed="item.emphasis ? 'true' : 'false'"
                    @click="jumpToGroup(item.title)">
              <strong>{{ item.title }}</strong>
            </button>
          </div>

          <template v-if="slides[current].applications.demos">
            <a v-for="(demo, idx) in slides[current].applications.demos" :key="demo.title"
               class="apps-demo" :class="`pos-${idx}`" :href="demo.url" target="_blank" rel="noopener"
               :title="`Watch ${demo.title} video on YouTube`">
              <strong class="apps-demo-label">{{ demo.title }}</strong>
              <div class="apps-laptop">
                <img class="apps-laptop-frame" :src="slides[current].applications.laptopFrame" alt="">
                <img class="apps-laptop-screen" :src="demo.gif" :alt="`${demo.title} showcase`">
              </div>
            </a>
          </template>

          <component :is="slides[current].applications.singleLaptop.url ? 'a' : 'div'"
                     v-else-if="slides[current].applications.singleLaptop"
                     class="apps-single-laptop"
                     :href="slides[current].applications.singleLaptop.url || undefined"
                     :target="slides[current].applications.singleLaptop.url ? '_blank' : undefined"
                     :rel="slides[current].applications.singleLaptop.url ? 'noopener' : undefined"
                     :title="slides[current].applications.singleLaptop.title || undefined">
            <div class="apps-laptop">
              <img class="apps-laptop-frame" :src="slides[current].applications.laptopFrame" alt="">
              <img class="apps-laptop-screen" :src="slides[current].applications.singleLaptop.screen" :alt="slides[current].alt">
            </div>
          </component>

          <div v-else-if="slides[current].applications.booksResource" class="apps-books-body">
            <div class="books-shelf">
              <template v-for="(book, idx) in slides[current].applications.booksResource.books" :key="book.href || idx">
                <div v-if="book.ellipsis" class="books-ellipsis" aria-label="More graphic statics books">· · ·</div>
                <a v-else class="books-card" :href="book.href" target="_blank" rel="noopener">
                  <div class="books-cover-wrap">
                    <img :src="book.cover" :alt="`${book.author} (${book.year})`">
                  </div>
                  <strong>{{ book.author }}</strong>
                  <span>{{ book.year }} · {{ book.short }}</span>
                </a>
              </template>
            </div>
            <div class="books-pipe">
              <template v-for="(step, idx) in slides[current].applications.booksResource.pipeline" :key="step.title">
                <div class="books-pipe-step">
                  <div class="books-pipe-box" :class="{ emphasis: step.emphasis }">
                    <strong>{{ step.title }}</strong>
                  </div>
                  <span>{{ step.sub }}</span>
                </div>
                <div v-if="idx < slides[current].applications.booksResource.pipeline.length - 1" class="books-pipe-arrow" aria-hidden="true"><i></i></div>
              </template>
            </div>
          </div>
        </div>

        <!-- Slides 7 & 8: Interactive Drawings (FD and TNA clickable lists + YAML internals -> Large Clickable Laptop GIF) -->
        <div v-else-if="slides[current].interactiveDrawing" class="idraw-slide" :aria-label="slides[current].alt">
          <div class="idraw-left">
            <div v-if="slides[current].interactiveDrawing.presentations?.length" class="idraw-list-box">
              <div class="idraw-list-head">
                <strong>{{ slides[current].interactiveDrawing.methodTitle }}</strong>
                <span v-if="slides[current].interactiveDrawing.methodSub">{{ slides[current].interactiveDrawing.methodSub }}</span>
              </div>
              <nav class="idraw-list" :aria-label="`${slides[current].interactiveDrawing.methodTitle} presentations`">
                <a v-for="(pres, pIdx) in slides[current].interactiveDrawing.presentations" :key="pres.url"
                   class="idraw-item" :class="{ active: pres.active }" :href="pres.url" target="_blank" rel="noopener">
                  <span class="idraw-item-num">{{ String(pIdx + 1).padStart(2, '0') }}</span>
                  <span class="idraw-item-title">{{ pres.title }}</span>
                  <span class="idraw-item-ext" aria-hidden="true">↗</span>
                </a>
              </nav>
            </div>
            <div v-if="slides[current].interactiveDrawing.yaml" class="idraw-yaml">
              <div class="idraw-yaml-head"><strong>{{ slides[current].interactiveDrawing.specTitle }}</strong></div>
              <pre class="idraw-yaml-code">{{ slides[current].interactiveDrawing.yaml }}</pre>
            </div>
          </div>
          <div class="slide-arrow" aria-hidden="true"><i></i></div>
          <a class="idraw-laptop-link" :href="slides[current].interactiveDrawing.url" target="_blank" rel="noopener"
             :title="`Open live interactive ${slides[current].interactiveDrawing.methodTitle || ''} presentation`">
            <div class="apps-laptop">
              <img class="apps-laptop-frame" :src="slides[current].interactiveDrawing.laptopFrame" alt="">
              <img class="apps-laptop-screen" :src="slides[current].interactiveDrawing.gif" :alt="slides[current].alt">
            </div>
            <span class="idraw-click-hint">{{ slides[current].interactiveDrawing.hint || 'Click to open interactive viewer ↗' }}</span>
          </a>
        </div>

        <!-- Slide 9: Canonical Graphic Statics Books (with ... in between) -> Digital MCP Resource -->
        <div v-else-if="slides[current].booksResource" class="books-slide" :aria-label="slides[current].alt">
          <p v-if="slides[current].booksResource.lead" class="books-lead">{{ slides[current].booksResource.lead }}</p>
          <div class="books-shelf">
            <template v-for="(book, idx) in slides[current].booksResource.books" :key="book.href || idx">
              <div v-if="book.ellipsis" class="books-ellipsis" aria-label="More graphic statics books">· · ·</div>
              <a v-else class="books-card" :href="book.href" target="_blank" rel="noopener">
                <div class="books-cover-wrap">
                  <img :src="book.cover" :alt="`${book.author} (${book.year})`">
                </div>
                <strong>{{ book.author }}</strong>
                <span>{{ book.year }} · {{ book.short }}</span>
              </a>
            </template>
          </div>
          <div class="books-pipe">
            <template v-for="(step, idx) in slides[current].booksResource.pipeline" :key="step.title">
              <div class="books-pipe-step">
                <div class="books-pipe-box" :class="{ emphasis: step.emphasis }">
                  <strong>{{ step.title }}</strong>
                </div>
                <span>{{ step.sub }}</span>
              </div>
              <div v-if="idx < slides[current].booksResource.pipeline.length - 1" class="books-pipe-arrow" aria-hidden="true"><i></i></div>
            </template>
          </div>
        </div>

        <!-- Slide 10: brg_papers + PhD Theses -> BRG Website Chatbot -->
        <div v-else-if="slides[current].papersResource" class="papers-slide" :aria-label="slides[current].alt">
          <div class="papers-col">
            <div class="papers-pill emphasis">
              <strong>{{ slides[current].papersResource.title }}</strong>
              <span>{{ slides[current].papersResource.count }}</span>
            </div>
            <div class="papers-pill">
              <strong>Subjects</strong>
              <span>{{ slides[current].papersResource.subjects }}</span>
            </div>
            <div v-for="use in slides[current].papersResource.uses" :key="use.title" class="papers-pill">
              <strong>{{ use.title }}</strong>
              <span>{{ use.sub }}</span>
            </div>
          </div>
          <div class="slide-arrow" aria-hidden="true"><i></i></div>
          <a class="idraw-laptop-link" :href="slides[current].papersResource.url" target="_blank" rel="noopener"
             title="Open BRG Papers & PhD Theses in Library">
            <div class="apps-laptop">
              <img class="apps-laptop-frame" :src="slides[current].papersResource.laptopFrame" alt="">
              <img class="apps-laptop-screen" :src="slides[current].papersResource.screen" :alt="slides[current].alt">
            </div>
            <span class="idraw-click-hint">{{ slides[current].papersResource.hint || 'Open BRG papers & theses in Library ↗' }}</span>
          </a>
        </div>

        <!-- Slide 11: Zero-install Student Browser Workspace -->
        <div v-else-if="slides[current].workspaceSlide" class="workspace-slide" :aria-label="slides[current].alt">
          <p v-if="slides[current].workspaceSlide.lead" class="books-lead">{{ slides[current].workspaceSlide.lead }}</p>
          <a class="workspace-laptop-link" :href="slides[current].workspaceSlide.url" target="_blank" rel="noopener">
            <div class="apps-laptop">
              <img class="apps-laptop-frame" :src="slides[current].workspaceSlide.laptopFrame" alt="">
              <img class="apps-laptop-screen" :src="slides[current].workspaceSlide.screen" :alt="slides[current].alt">
            </div>
            <span v-if="slides[current].workspaceSlide.hint" class="idraw-click-hint">{{ slides[current].workspaceSlide.hint }}</span>
          </a>
        </div>

        <!-- Case study: a built project with its credit, beside the points of the method it shows -->
        <div v-else-if="slides[current].caseStudy" class="case-slide" :class="{ 'with-code': slides[current].caseStudy.code }" :aria-label="slides[current].alt">
          <figure class="case-figure">
            <img :src="slides[current].caseStudy.image" :alt="slides[current].caseStudy.imageAlt" :style="slides[current].caseStudy.imageMax ? { maxWidth: slides[current].caseStudy.imageMax + 'px', margin: '0 auto' } : null">
            <figcaption>{{ slides[current].caseStudy.credit }}</figcaption>
          </figure>
          <div class="case-points">
            <h3>{{ slides[current].caseStudy.title }}</h3>
            <component :is="slides[current].caseStudy.numbered ? 'ol' : 'ul'" v-if="slides[current].caseStudy.points">
              <li v-for="point in slides[current].caseStudy.points" :key="point">{{ point }}</li>
            </component>
            <div v-if="slides[current].caseStudy.code" class="case-code">
              <a class="case-code-head" :href="slides[current].caseStudy.codeUrl" target="_blank" rel="noopener">{{ slides[current].caseStudy.codeTitle }} ↗</a>
              <pre>{{ slides[current].caseStudy.code }}</pre>
            </div>
          </div>
        </div>

        <!-- Step: one picture under a one-line title -->
        <div v-else-if="slides[current].gallery" class="gallery-slide" :aria-label="slides[current].alt">
          <h3>{{ slides[current].gallery.title }}</h3>
          <div ref="galleryBox" class="gallery-box">
            <div v-for="(row, r) in galleryRows" :key="r" class="gallery-row">
              <figure v-for="item in row" :key="item.image" :style="{ width: item.w + 'px' }">
                <img :src="item.image" :alt="item.caption" :width="item.w" :height="item.h" :style="{ width: item.w + 'px', height: item.h + 'px' }">
                <figcaption :style="{ height: (galleryBox && galleryBox.clientWidth < 600 ? 50 : 44) + 'px' }">{{ item.caption }}</figcaption>
              </figure>
            </div>
          </div>
          <p class="gallery-credit">{{ slides[current].gallery.credit }}</p>
        </div>
        <div v-else-if="slides[current].references" class="references-slide" :aria-label="slides[current].alt">
          <h3>{{ slides[current].references.title }}</h3>
          <div class="references-columns">
            <section v-for="group in slides[current].references.groups" :key="group.title">
              <h4>{{ group.title }}</h4>
              <ul>
                <li v-for="item in group.items" :key="item.url">
                  <a :href="item.url" target="_blank" rel="noopener">{{ item.title }}</a>
                  <span>{{ item.source }}</span>
                </li>
              </ul>
            </section>
          </div>
        </div>
        <figure v-else-if="slides[current].step" class="step-slide" :aria-label="slides[current].alt">
          <figcaption>
            {{ slides[current].step.title }}
            <a v-if="slides[current].step.link" :href="slides[current].step.link.url" target="_blank" rel="noopener">{{ slides[current].step.link.label }} ↗</a>
          </figcaption>
          <picture v-if="slides[current].step.imagePortrait">
            <source media="(max-aspect-ratio: 1/1)" :srcset="slides[current].step.imagePortrait">
            <img :src="slides[current].step.image" :alt="slides[current].alt">
          </picture>
          <video v-else-if="slides[current].step.video" :key="slides[current].step.video" :src="slides[current].step.video"
                 :poster="slides[current].step.image" :aria-label="slides[current].alt" autoplay loop muted playsinline
                 @click="toggleVideo"></video>
          <img v-else :src="slides[current].step.image" :alt="slides[current].alt">
        </figure>

        <img v-else :src="slides[current].src" :alt="slides[current].alt">
      </div>
      <footer class="presentation-controls">
        <button type="button" aria-label="Previous slide" @click="previous">← <span>Previous</span></button>
        <div class="presentation-dots" aria-label="Choose slide">
          <button v-for="(slide, index) in slides" :key="slide.src || slide.key || index" type="button" :class="{ active: current === index }"
                  :aria-label="`Go to slide ${index + 1}`" :aria-current="current === index ? 'true' : undefined" @click="current = index"></button>
        </div>
        <button type="button" aria-label="Next slide" @click="next"><span>Next</span> →</button>
      </footer>
    </dialog>
  </Teleport>
</template>
