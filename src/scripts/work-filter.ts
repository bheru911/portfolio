const $ = <T extends Element = HTMLElement>(sel: string) => document.querySelector<T>(sel)!;
const section = $('#skills');
const card = $('#detail');
const slot = $('#card-slot');
const title = $('#detail-name');
const about = $('#detail-about');
const none = $('#detail-none');
const wide = matchMedia('(min-width: 1000px)');

const chips = [...section.querySelectorAll<HTMLElement>('[data-tool]')];
const areas = [...section.querySelectorAll<HTMLElement>('button[data-area]')];
const items = [...card.querySelectorAll<HTMLElement>('li')].map((el) => ({
  el,
  area: el.dataset.area!,
  tools: JSON.parse(el.dataset.tools!) as string[],
}));

let chosen: HTMLElement;

/** The card stays beside the tools on wide screens, and opens under the chosen group on narrow ones. */
function dock() {
  const group = chosen.closest('.group');
  if (wide.matches) slot.append(card);
  else if (group) group.append(card);
  else section.querySelector('.filters')!.after(card);
}

function choose(button: HTMLElement) {
  chosen = button;
  const { tool, area } = button.dataset;
  let shown = 0;
  for (const item of items) {
    const match = tool ? item.tools.includes(tool) : item.area === area;
    item.el.hidden = !match;
    item.el.querySelector('details')!.open = false;
    if (match) shown++;
  }
  const lit = new Set(tool ? [] : items.filter((i) => i.area === area).flatMap((i) => i.tools));
  for (const c of chips) {
    c.setAttribute('aria-pressed', String(c === button));
    c.classList.toggle('lit', lit.has(c.dataset.tool!));
  }
  for (const a of areas) a.setAttribute('aria-pressed', String(a === button));

  title.textContent = tool ?? button.textContent;
  about.textContent = tool ? (shown ? `Used in ${shown} ${shown === 1 ? 'piece' : 'pieces'} of work` : button.dataset.group!) : button.dataset.about!;
  none.hidden = shown > 0;
  dock();

  const url = new URL(location.href);
  url.search = '';
  if (tool) url.searchParams.set('find', tool);
  else if (area) url.searchParams.set('area', area);
  return url;
}

section.addEventListener('click', (event) => {
  const hit = (event.target as Element).closest<HTMLElement>('[data-tool], button[data-area]');
  if (!hit) return;
  // Keep the pressed button under the finger when the card moves on narrow screens.
  const before = hit.getBoundingClientRect().top;
  history.replaceState(null, '', choose(hit));
  scrollBy({ top: hit.getBoundingClientRect().top - before, behavior: 'instant' });
});

wide.addEventListener('change', dock);

const asked = new URL(location.href).searchParams;
const tool = chips.find((c) => c.dataset.tool!.toLowerCase() === asked.get('find')?.trim().toLowerCase());
const area = areas.find((a) => a.dataset.area === asked.get('area'));
choose(tool ?? area ?? areas.find((a) => a.getAttribute('aria-pressed') === 'true')!);
if (tool && !wide.matches) tool.scrollIntoView({ block: 'center', behavior: 'instant' });

export {};
