import site from '../data/site.json';
import { areas, toolbox } from '../data/work';
import { certifications, projects, timeline } from '../data/story';
import { routes, stations } from '../data/routes';

const $ = <T extends Element = HTMLElement>(sel: string) => document.querySelector<T>(sel)!;
const term = $('#term');
const out = $('#term-out');
const form = $<HTMLFormElement>('#term-form');
const input = $<HTMLInputElement>('#term-input');
const promptLabel = $('#term-prompt');
const pathLabel = $('#term-path');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const home = term.dataset.home!;
const resume = term.dataset.resume!;

type Style = 'strong' | 'soft' | 'accent' | 'bad';
type Part = string | Node;

const el = (tag: string, text: Part, style?: Style) => {
  const node = document.createElement(tag);
  node.append(text);
  if (style) node.className = style;
  return node;
};
const anchor = (href: string, text: string) => Object.assign(document.createElement('a'), { href, textContent: text });
/** A command shown as text that also runs when chosen. */
const command = (text: string) => {
  const b = Object.assign(document.createElement('button'), { type: 'button', textContent: text });
  b.dataset.run = text;
  return b;
};

let block = out;
const print = (text: Part = '', style?: Style) => block.append(el('p', text, style));
const heading = (text: string) => print(text, 'accent');
/** Two aligned columns, such as a command and what it does. */
const table = (rows: [Part, Part][]) => {
  const dl = document.createElement('dl');
  for (const [a, b] of rows) {
    const row = document.createElement('div');
    row.append(el('dt', a), el('dd', b));
    dl.append(row);
  }
  block.append(dl);
};
const fail = (text: string) => print(text, 'bad');

/* A small file system: three folders and four files. */
const folders: Record<string, string[]> = {
  work: projects.map((p) => p.id),
  skills: areas.map((a) => a.id),
};
const files = ['about.md', 'journey.log', 'certs.txt', 'contact.txt'];
let cwd = '';
const names = (dir: string) => (dir ? folders[dir] : [...Object.keys(folders).map((f) => `${f}/`), ...files]);

/** Turns "work/gitops", "~/work" or "../skills" into a folder and a file name. */
function resolve(path: string): { dir: string; name: string } | null {
  let dir = cwd;
  let name = '';
  for (const part of path.replace(/^(~|\/)(\/portfolio)?/, () => ((dir = ''), '')).split('/')) {
    if (!part || part === '.' || part === '~') continue;
    if (name) return null;
    if (part === '..') dir = '';
    else if (part in folders) dir = part;
    else name = part;
  }
  return { dir, name };
}

const show = {
  about() {
    print(site.name, 'strong');
    print(site.headline, 'accent');
    print(site.intro);
    print(`${site.now.what}. ${site.now.how}. ${site.location}.`, 'soft');
  },
  project(id: string) {
    const p = projects.find((x) => x.id === id)!;
    print(p.title, 'strong');
    print(p.text);
    print(p.tools.join(', '), 'soft');
    print(anchor(`${home}work/#${p.id}`, 'See the drawing'));
  },
  area(id: string) {
    const a = areas.find((x) => x.id === id)!;
    print(a.name, 'strong');
    print(a.summary, 'soft');
    for (const i of a.items) print(`- ${i.title}`);
    print(anchor(`${home}skills/?area=${a.id}`, 'Read the detail'));
  },
  journey() {
    table([...timeline].reverse().map((t) => [t.period, t.title]));
  },
  certs() {
    for (const c of certifications) print(anchor(c.url, c.name));
  },
  contact() {
    const { email, phone, linkedin, github } = site.contact;
    table([
      ['email', anchor(`mailto:${email}`, email)],
      ['phone', anchor(`tel:${phone.replace(/[^+\d]/g, '')}`, phone)],
      ['linkedin', anchor(linkedin, linkedin.replace('https://www.', ''))],
      ['github', anchor(github, github.replace('https://', ''))],
    ]);
  },
};

const pageNames = ['about', 'work', 'pipeline', 'skills', 'journey', 'terminal', 'contact'];
const deploys: Record<string, (typeof routes)[number]> = { app: routes[0], infra: routes[1], database: routes[2], secret: routes[3] };
let running = 0;

async function deploy(kind: string) {
  const route = deploys[kind];
  const mine = ++running;
  const into = block;
  const wait = () => new Promise((r) => setTimeout(r, calm.matches ? 0 : 420));
  heading(`${route.name}: ${route.stops.length} stages`);
  for (const id of route.stops) {
    const line = el('p', '');
    line.append(el('span', '…', 'soft'), ` ${stations[id].name}`);
    into.append(line);
    bottom();
    await wait();
    if (mine !== running) {
      line.firstElementChild!.replaceWith(el('span', '✗', 'bad'));
      return;
    }
    line.firstElementChild!.replaceWith(el('span', '✓', 'accent'));
    line.append(el('span', `  ${stations[id].what}`, 'soft'));
  }
  into.append(el('p', `${route.arrived} (simulated)`, 'strong'));
  running = 0;
  bottom();
}

interface Command {
  about: string;
  run: (args: string[], raw: string) => void;
  /** Words that can follow the command, for Tab. */
  next?: () => string[];
  hidden?: boolean;
}

const commands: Record<string, Command> = {
  about: { about: 'Who I am and what I look after', run: () => show.about() },
  work: { about: 'Projects, with what changed', run: () => table(projects.map((p) => [command(`cat work/${p.id}`), p.title])) },
  skills: {
    about: 'Areas of work and the tools in each',
    run: () => {
      table(toolbox.map((g) => [g.area, g.tools.join(', ')]));
      print('To see where I used one, try: find terraform', 'soft');
    },
  },
  find: {
    about: 'Search all my work, such as: find istio',
    next: () => toolbox.flatMap((g) => g.tools),
    run: (_, raw) => {
      const query = raw.toLowerCase();
      if (!query) return fail('find: say what to look for, such as: find istio');
      const hits = areas.flatMap((a) => a.items.filter((i) => `${i.title} ${i.text} ${i.tools.join(' ')}`.toLowerCase().includes(query)).map((i) => ({ area: a.name, ...i })));
      if (!hits.length) return print(`Nothing mentions "${raw}".`);
      heading(`${hits.length} ${hits.length === 1 ? 'piece' : 'pieces'} of work`);
      for (const h of hits) {
        print(h.title, 'strong');
        print(h.text, 'soft');
      }
    },
  },
  deploy: {
    about: 'Run a change through the pipeline (app, infra, database, secret)',
    next: () => Object.keys(deploys),
    run: ([kind = 'app']) => {
      if (!(kind in deploys)) return fail(`deploy: choose one of ${Object.keys(deploys).join(', ')}`);
      void deploy(kind);
    },
  },
  journey: { about: 'Two years, quarter by quarter', run: () => show.journey() },
  certs: { about: 'Certifications, with links to verify', run: () => show.certs() },
  contact: { about: 'Ways to reach me', run: () => show.contact() },
  resume: {
    about: 'Get my résumé',
    run: () => (resume ? print(anchor(resume, 'Download the PDF')) : print(`Not online yet. Ask me for it: ${site.contact.email}`)),
  },
  ls: {
    about: 'List files and folders',
    next: () => Object.keys(folders),
    run: ([path = '']) => {
      const at = resolve(path);
      if (!at || (at.name && !names(at.dir).includes(at.name))) return fail(`ls: ${path}: no such file or folder`);
      if (at.name) return print(at.name);
      const list = el('p', '');
      list.className = 'files';
      for (const n of names(at.dir)) list.append(n.endsWith('/') ? el('span', n, 'accent') : el('span', n));
      block.append(list);
    },
  },
  cd: {
    about: 'Change folder',
    next: () => [...Object.keys(folders), '..'],
    run: ([path = '~']) => {
      const at = resolve(path);
      if (!at || at.name) return fail(`cd: ${path}: no such folder`);
      cwd = at.dir;
      promptLabel.textContent = promptText();
      pathLabel.textContent = `~/portfolio${cwd && `/${cwd}`}`;
    },
  },
  cat: {
    about: 'Read a file, such as: cat work/gitops',
    next: () => (cwd ? folders[cwd] : [...files, ...Object.entries(folders).flatMap(([f, list]) => list.map((n) => `${f}/${n}`))]),
    run: ([path]) => {
      if (!path) return fail('cat: say which file, such as: cat about.md');
      const at = resolve(path);
      if (at && !at.name) return fail(`cat: ${path}: is a folder, try ls`);
      if (!at || !names(at.dir).includes(at.name)) return fail(`cat: ${path}: no such file`);
      if (at.dir === 'work') return show.project(at.name);
      if (at.dir === 'skills') return show.area(at.name);
      ({ 'about.md': show.about, 'journey.log': show.journey, 'certs.txt': show.certs, 'contact.txt': show.contact })[at.name]!();
    },
  },
  open: {
    about: 'Go to a page, such as: open work',
    next: () => pageNames,
    run: ([page]) => {
      if (!page || !pageNames.includes(page)) return fail(`open: choose one of ${pageNames.join(', ')}`);
      print(`Opening ${page}`);
      location.href = page === 'about' ? home : `${home}${page}/`;
    },
  },
  theme: {
    about: 'Switch between light and dark',
    next: () => ['light', 'dark'],
    run: ([want]) => {
      const root = document.documentElement;
      const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
      if (want !== (dark ? 'dark' : 'light')) $('#theme').click();
      print(`Theme: ${root.dataset.theme ?? want}`);
    },
  },
  history: { about: 'Commands you have run', run: () => past.forEach((p, i) => print(`${String(i + 1).padStart(3)}  ${p}`)) },
  clear: { about: 'Clear the screen', run: () => out.replaceChildren() },
  help: {
    about: 'Show this list',
    run: () => {
      heading('Commands');
      table(Object.entries(commands).filter(([, c]) => !c.hidden).map(([name, c]) => [command(name), c.about]));
    },
  },
  whoami: { about: '', hidden: true, run: () => print(`visitor, looking at the work of ${site.name}`) },
  pwd: { about: '', hidden: true, run: () => print(`/home/bheru/portfolio${cwd && `/${cwd}`}`) },
  echo: { about: '', hidden: true, run: (_, raw) => print(raw) },
  date: { about: '', hidden: true, run: () => print(new Date().toString()) },
  exit: { about: '', hidden: true, run: () => commands.open.run(['about'], 'about') },
  sudo: { about: '', hidden: true, run: () => fail('visitor is not in the sudoers file. Access here goes through review, like everything else.') },
  terraform: { about: '', hidden: true, run: () => print('No changes. Your infrastructure matches the configuration.', 'accent') },
  kubectl: {
    about: '',
    hidden: true,
    run: () => {
      table([[el('span', 'NAME', 'soft'), el('span', 'STATUS', 'soft')], ...areas.map((a): [Part, Part] => [a.id, 'Running'])]);
    },
  },
};

const promptText = () => `visitor@bheru:~${cwd && `/${cwd}`}$`;
const bottom = () => (out.scrollTop = out.scrollHeight);
const past: string[] = [];
let back = 0;

function run(line: string) {
  const text = line.trim();
  running = 0;
  block = document.createElement('div');
  const echo = el('p', el('span', promptText(), 'accent'));
  echo.append(` ${text}`);
  block.append(echo);
  out.append(block);
  if (text) {
    past.push(text);
    const [name, ...args] = text.split(/\s+/);
    const cmd = Object.hasOwn(commands, name.toLowerCase()) ? commands[name.toLowerCase()] : null;
    if (cmd) cmd.run(args, text.slice(name.length).trim());
    else fail(`${name}: command not found. Type help to see what works.`);
  }
  back = past.length;
  // Long answers are read from the top, so start at the command, not the end.
  out.scrollTop = Math.min(block.offsetTop - out.offsetTop - 8, out.scrollHeight);
}

/** Completes the current word. Returns false when there is nothing to complete, so Tab can move on. */
function complete() {
  const value = input.value;
  if (!value.trim()) return false;
  const [name, ...rest] = value.trimStart().split(/\s+/);
  const naming = rest.length === 0;
  const typed = naming ? name : value.trimStart().slice(name.length).trimStart();
  const pool = naming ? Object.keys(commands).filter((c) => !commands[c].hidden) : (commands[name]?.next?.() ?? []);
  const hits = pool.filter((p) => p.toLowerCase().startsWith(typed.toLowerCase()));
  if (!hits.length || (hits.length === 1 && hits[0] === typed)) return false;
  let shared = hits[0];
  for (const h of hits) while (!h.toLowerCase().startsWith(shared.toLowerCase())) shared = shared.slice(0, -1);
  if (hits.length > 1 && shared.length === typed.length) {
    block = document.createElement('div');
    print(hits.join('   '), 'soft');
    out.append(block);
    bottom();
    return true;
  }
  input.value = `${naming ? '' : `${name} `}${shared}${naming && hits.length === 1 ? ' ' : ''}`;
  return true;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  run(input.value);
  input.value = '';
});

input.addEventListener('keydown', (event) => {
  if (event.key === 'Tab' && !event.shiftKey) {
    if (complete()) event.preventDefault();
  } else if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
    event.preventDefault();
    back = Math.max(0, Math.min(past.length, back + (event.key === 'ArrowUp' ? -1 : 1)));
    input.value = past[back] ?? '';
  } else if (event.ctrlKey && event.key.toLowerCase() === 'l') {
    event.preventDefault();
    out.replaceChildren();
  } else if (event.ctrlKey && event.key.toLowerCase() === 'c' && input.selectionStart === input.selectionEnd) {
    running = 0;
    input.value = '';
  }
});

document.addEventListener('click', (event) => {
  const hit = (event.target as Element).closest<HTMLElement>('main [data-run]');
  if (hit) return run(hit.dataset.run!);
  // A click in the window starts typing, unless it was selecting text or following a link.
  if ((event.target as Element).closest('#term') && !(event.target as Element).closest('a, button') && !getSelection()?.toString()) input.focus({ preventScroll: true });
});

print(site.name, 'strong');
print(site.role, 'accent');
print();
commands.help.run([], '');
if (matchMedia('(hover: hover)').matches) input.focus({ preventScroll: true });
