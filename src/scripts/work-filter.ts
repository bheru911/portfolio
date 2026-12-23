const work = document.querySelector<HTMLElement>('#work')!;
const input = document.querySelector<HTMLInputElement>('#find-input')!;
const statusLine = document.querySelector<HTMLElement>('#find-status')!;
const clear = document.querySelector<HTMLButtonElement>('#find-clear')!;
const empty = document.querySelector<HTMLElement>('#find-empty')!;
const total = Number(work.dataset.total);
const calm = matchMedia('(prefers-reduced-motion: reduce)');

const areas = [...work.querySelectorAll<HTMLDetailsElement>('.area')].map((el) => ({
  el,
  items: [...el.querySelectorAll<HTMLLIElement>('li')].map((li) => ({
    el: li,
    tools: JSON.parse(li.dataset.tools!) as string[],
    text: `${li.querySelector('p')!.textContent} ${JSON.parse(li.dataset.tools!).join(' ')}`.toLowerCase(),
  })),
}));
const allTools = new Set(areas.flatMap((a) => a.items.flatMap((i) => i.tools)));
const everything = statusLine.textContent!;

/** Which areas were open before a search began, so clearing puts them back. */
let openBefore: boolean[] | null = null;

const startsWord = (text: string, query: string) => {
  for (let i = text.indexOf(query); i !== -1; i = text.indexOf(query, i + 1)) {
    if (i === 0 || !/[a-z0-9]/.test(text[i - 1])) return true;
  }
  return false;
};

function apply(raw: string) {
  const query = raw.trim();
  const lower = query.toLowerCase();
  const tool = [...allTools].find((t) => t.toLowerCase() === lower);
  const active = query !== '';

  if (active && !openBefore) openBefore = areas.map((a) => a.el.open);

  let hits = 0;
  areas.forEach((area, i) => {
    let shown = 0;
    for (const item of area.items) {
      const match = !active || (tool ? item.tools.includes(tool) : startsWord(item.text, lower));
      item.el.hidden = !match;
      if (match) shown++;
    }
    hits += shown;
    area.el.hidden = shown === 0;
    if (active) area.el.open = shown > 0;
    else if (openBefore) area.el.open = openBefore[i];
  });
  if (!active) openBefore = null;

  for (const b of document.querySelectorAll<HTMLElement>('[data-tool]')) {
    const on = b.dataset.tool === tool;
    b.classList.toggle('on', on);
    if (b.hasAttribute('aria-pressed')) b.setAttribute('aria-pressed', String(on));
  }

  clear.hidden = !active;
  empty.hidden = hits > 0;
  empty.textContent = hits ? '' : `Nothing matches “${query}”. Try a tool name, such as Istio or Terraform.`;
  statusLine.textContent = !active ? everything : `${hits} of ${total} ${tool ? `use ${tool}` : `mention “${query}”`}`;

  const url = new URL(location.href);
  if (active) url.searchParams.set('find', query);
  else url.searchParams.delete('find');
  history.replaceState(null, '', url);
}

function pick(tool: string, from: Element) {
  const same = input.value === tool && from.closest('#work');
  input.value = same ? '' : tool;
  apply(input.value);
  if (!from.closest('.work-side')) {
    document.querySelector('#work')!.scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth' });
  }
}

document.addEventListener('click', (event) => {
  const chip = (event.target as Element).closest<HTMLElement>('[data-tool]');
  if (chip) pick(chip.dataset.tool!, chip);
});
input.addEventListener('input', () => apply(input.value));
document.querySelector('#find')!.addEventListener('submit', (event) => event.preventDefault());
clear.addEventListener('click', () => {
  input.value = '';
  apply('');
  input.focus();
});

const initial = new URL(location.href).searchParams.get('find');
if (initial) {
  input.value = initial;
  apply(initial);
}
