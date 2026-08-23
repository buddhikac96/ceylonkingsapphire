/**
 * The collection island. Client-side only, no framework, no network.
 *
 * Contract with collection.astro:
 *   #filter-form   holds every control
 *   [data-stone]   cards carrying variety/colour/shape/treatment/carat/status/search
 *   #grid          the card container (sorting re-appends children)
 *   #result-count  live region
 *   #empty-state   shown when nothing matches
 *
 * State is mirrored into the query string so a filtered view can be pasted into
 * an Instagram DM and land on the same result.
 */

type Sort = 'newest' | 'carat-asc' | 'carat-desc';

const form = document.getElementById('filter-form') as HTMLFormElement | null;
const grid = document.getElementById('grid');
if (form && grid) {
  const cards = Array.from(grid.querySelectorAll<HTMLElement>('[data-stone]'));
  const countEls = Array.from(document.querySelectorAll<HTMLElement>('[data-result-count]'));
  const emptyEl = document.getElementById('empty-state');
  const search = form.querySelector<HTMLInputElement>('input[name="q"]')!;
  const caratMin = document.getElementById('carat-min') as HTMLInputElement;
  const caratMax = document.getElementById('carat-max') as HTMLInputElement;
  const caratReadout = document.getElementById('carat-readout');
  const hideSold = document.getElementById('hide-sold') as HTMLInputElement;
  const sortSelect = document.getElementById('sort') as HTMLSelectElement;
  const clearBtn = document.getElementById('clear-all');
  const activeCount = document.getElementById('active-count');

  const groups = ['variety', 'colour', 'shape', 'treatment'] as const;
  type Group = (typeof groups)[number];

  const boxes = (group: Group) =>
    Array.from(form.querySelectorAll<HTMLInputElement>(`input[name="${group}"]`));

  const checked = (group: Group) =>
    boxes(group)
      .filter((b) => b.checked)
      .map((b) => b.value);

  const ABSOLUTE_MIN = Number(caratMin.min);
  const ABSOLUTE_MAX = Number(caratMax.max);

  /* --------------------------------------------------------------- filtering */

  function apply(pushUrl = true) {
    const q = search.value.trim().toLowerCase();
    const selected: Record<Group, string[]> = {
      variety: checked('variety'),
      colour: checked('colour'),
      shape: checked('shape'),
      treatment: checked('treatment'),
    };

    // Guard against the thumbs crossing over.
    let lo = Number(caratMin.value);
    let hi = Number(caratMax.value);
    if (lo > hi) [lo, hi] = [hi, lo];

    let visible = 0;
    for (const card of cards) {
      const d = card.dataset;
      const match =
        (!q || (d.search ?? '').includes(q) || (d.sku ?? '').toLowerCase().includes(q)) &&
        (!selected.variety.length || selected.variety.includes(d.variety ?? '')) &&
        (!selected.colour.length || selected.colour.includes(d.colour ?? '')) &&
        (!selected.shape.length || selected.shape.includes(d.shape ?? '')) &&
        (!selected.treatment.length || selected.treatment.includes(d.treatment ?? '')) &&
        Number(d.carat) >= lo &&
        Number(d.carat) <= hi &&
        (!hideSold.checked || d.status !== 'sold');

      card.classList.toggle('hidden', !match);
      if (match) visible += 1;
    }

    const label = `${visible} ${visible === 1 ? 'stone' : 'stones'}`;
    countEls.forEach((el) => {
      el.textContent = label;
    });
    emptyEl?.classList.toggle('hidden', visible > 0);

    const filtersOn =
      (q ? 1 : 0) +
      groups.reduce((n, g) => n + selected[g].length, 0) +
      (lo > ABSOLUTE_MIN || hi < ABSOLUTE_MAX ? 1 : 0) +
      (hideSold.checked ? 0 : 1);
    if (activeCount) {
      activeCount.textContent = filtersOn ? String(filtersOn) : '';
      activeCount.classList.toggle('hidden', filtersOn === 0);
    }
    clearBtn?.classList.toggle('invisible', filtersOn === 0);

    if (caratReadout) {
      caratReadout.textContent = `${lo.toFixed(2)} – ${hi.toFixed(2)} ct`;
    }

    if (pushUrl) syncUrl(q, selected, lo, hi);
  }

  /* ----------------------------------------------------------------- sorting */

  function applySort() {
    const mode = (sortSelect?.value ?? 'newest') as Sort;
    const ordered = cards.slice().sort((a, b) => {
      if (mode === 'carat-asc') return Number(a.dataset.carat) - Number(b.dataset.carat);
      if (mode === 'carat-desc') return Number(b.dataset.carat) - Number(a.dataset.carat);
      return cards.indexOf(a) - cards.indexOf(b); // server order: available first, newest first
    });
    const frag = document.createDocumentFragment();
    ordered.forEach((card) => frag.appendChild(card));
    grid!.appendChild(frag);
  }

  /* --------------------------------------------------------------------- url */

  function syncUrl(q: string, selected: Record<Group, string[]>, lo: number, hi: number) {
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    for (const g of groups) if (selected[g].length) params.set(g, selected[g].join(','));
    if (lo > ABSOLUTE_MIN) params.set('cmin', String(lo));
    if (hi < ABSOLUTE_MAX) params.set('cmax', String(hi));
    if (!hideSold.checked) params.set('sold', 'show');
    if (sortSelect && sortSelect.value !== 'newest') params.set('sort', sortSelect.value);
    const qs = params.toString();
    history.replaceState(null, '', qs ? `?${qs}` : location.pathname);
  }

  function hydrateFromUrl() {
    const params = new URLSearchParams(location.search);
    search.value = params.get('q') ?? '';
    for (const g of groups) {
      const wanted = (params.get(g) ?? '').split(',').filter(Boolean);
      // Case-insensitive so hand-written links like ?variety=sapphire still work.
      const lower = wanted.map((w) => w.toLowerCase());
      boxes(g).forEach((b) => {
        b.checked = lower.includes(b.value.toLowerCase());
      });
    }
    if (params.has('cmin')) caratMin.value = params.get('cmin')!;
    if (params.has('cmax')) caratMax.value = params.get('cmax')!;
    hideSold.checked = params.get('sold') !== 'show';
    if (sortSelect && params.has('sort')) sortSelect.value = params.get('sort')!;
  }

  /* ------------------------------------------------------------------ wiring */

  form.addEventListener('input', () => apply());
  form.addEventListener('change', () => apply());
  form.addEventListener('submit', (event) => {
    event.preventDefault(); // never round-trip; filtering is local
    apply();
  });

  sortSelect?.addEventListener('change', () => {
    applySort();
    apply();
  });

  clearBtn?.addEventListener('click', () => {
    form.reset();
    caratMin.value = String(ABSOLUTE_MIN);
    caratMax.value = String(ABSOLUTE_MAX);
    hideSold.checked = true;
    apply();
    search.focus();
  });

  // Mobile filter panel.
  const panel = document.getElementById('filter-panel');
  const panelToggle = document.getElementById('filter-toggle');
  panelToggle?.addEventListener('click', () => {
    const nowOpen = panel?.classList.toggle('hidden') === false;
    panelToggle.setAttribute('aria-expanded', String(nowOpen));
  });

  hydrateFromUrl();
  applySort();
  apply(false);
}
