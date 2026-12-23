import { routes, stations, type Route, type RouteId } from '../data/routes';

const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel)!;
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => [...root.querySelectorAll<T>(sel)];

const map = $('#route-map');
const run = $<HTMLButtonElement>('#map-run');
const panel = $('#map-panel');
const slot = $('#map-slot');
const train = $<SVGGElement>('#map-train');
const status = $('#map-status');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const wide = matchMedia('(min-width: 960px)');

const DWELL = 2200;

interface Track {
  path: SVGPathElement;
  length: number;
  stops: number[];
}

/** Measure where along each line its stations sit. */
function measure(route: Route): Track {
  const path = $<SVGPathElement>(`[data-line="${route.id}"] .done`);
  const length = path.getTotalLength();
  const samples = Array.from({ length: 601 }, (_, i) => {
    const at = (i / 600) * length;
    return { at, x: path.getPointAtLength(at).x };
  });
  const stops = route.stops.map((id) => {
    const x = stations[id].x;
    return samples.reduce((best, s) => (Math.abs(s.x - x) < Math.abs(best.x - x) ? s : best)).at;
  });
  path.style.strokeDasharray = `${length} ${length}`;
  return { path, length, stops };
}

const tracks = Object.fromEntries(routes.map((r) => [r.id, measure(r)])) as Record<RouteId, Track>;

let route = routes[0];
let stop = 0;
let at = tracks.a.stops[0];
let playing = false;
let frame = 0;
let timer = 0;

function place(distance: number) {
  at = distance;
  const { path, length } = tracks[route.id];
  path.style.strokeDashoffset = String(length - distance);
  const p = path.getPointAtLength(distance);
  const ahead = path.getPointAtLength(Math.min(length, distance + 2));
  const behind = path.getPointAtLength(Math.max(0, distance - 2));
  const angle = (Math.atan2(ahead.y - behind.y, ahead.x - behind.x) * 180) / Math.PI;
  train.setAttribute('transform', `translate(${p.x} ${p.y}) rotate(${angle})`);
}

function show() {
  const id = route.stops[stop];
  const s = stations[id];
  $('#panel-name').textContent = s.name;
  $('#panel-what').textContent = s.what;
  $('#panel-mine').replaceChildren(...s.mine.map((text) => Object.assign(document.createElement('li'), { textContent: text })));
  $('#panel-tools').replaceChildren(
    ...s.tools.map((tool) => {
      const b = Object.assign(document.createElement('button'), { type: 'button', className: 'chip', textContent: tool });
      b.dataset.tool = tool;
      return b;
    }),
  );
  for (const b of $$('[data-station]', map)) {
    if (b.dataset.station === id) b.setAttribute('aria-current', 'step');
    else b.removeAttribute('aria-current');
  }
  for (const li of $$(`[data-strip="${route.id}"] > li`)) {
    const i = route.stops.indexOf(li.dataset.stop!);
    li.classList.toggle('passed', i < stop);
    li.classList.toggle('here', i === stop);
  }
  for (const m of $$('[data-mark]', map)) m.classList.toggle('here', m.dataset.mark === id);
  status.textContent = `Stop ${stop + 1} of ${route.stops.length} on ${route.name}`;
  dock();
}

/** The panel sits under the map on wide screens, and inside the open stop on narrow ones. */
function dock() {
  const home = wide.matches ? slot : $(`[data-strip="${route.id}"] > .here`);
  if (home && panel.parentElement !== home) home.append(panel);
}

function setPlaying(next: boolean) {
  playing = next;
  clearTimeout(timer);
  run.classList.toggle('is-playing', next);
  $('span', run).textContent = next ? 'Pause' : stop === route.stops.length - 1 ? 'Run it again' : stop > 0 ? 'Keep going' : 'Run it';
}

function arrive(index: number) {
  stop = index;
  place(tracks[route.id].stops[index]);
  show();
  if (!playing) return setPlaying(false);
  if (index === route.stops.length - 1) {
    status.textContent = `Arrived. ${route.arrived}`;
    return setPlaying(false);
  }
  timer = window.setTimeout(() => travel(index + 1), DWELL);
}

function travel(index: number) {
  cancelAnimationFrame(frame);
  clearTimeout(timer);
  const to = tracks[route.id].stops[index];
  const from = at;
  if (calm.matches || !wide.matches || from === to) return arrive(index);
  const span = Math.min(1100, 320 + Math.abs(to - from) * 2.2);
  const began = performance.now();
  const step = (now: number) => {
    const t = Math.min(1, (now - began) / span);
    place(from + (to - from) * (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2));
    if (t < 1) frame = requestAnimationFrame(step);
    else arrive(index);
  };
  frame = requestAnimationFrame(step);
}

function choose(id: RouteId, index = 0) {
  cancelAnimationFrame(frame);
  route = routes.find((r) => r.id === id)!;
  map.dataset.route = id;
  for (const b of $$('[data-pick]', map)) b.setAttribute('aria-pressed', String(b.dataset.pick === id));
  for (const g of $$<SVGGElement>('[data-line]', map)) g.classList.toggle('on', g.dataset.line === id);
  for (const el of $$('.stn, .mark', map)) el.classList.toggle('off', !route.stops.includes(el.dataset.station ?? el.dataset.mark ?? ''));
  for (const ol of $$('[data-strip]', map)) ol.hidden = ol.dataset.strip !== id;
  // Draw the chosen line last so it sits on top where lines cross.
  const chosen = $(`[data-line="${id}"]`, map);
  $('.mark', map).before(chosen);
  arrive(index);
}

map.addEventListener('click', (event) => {
  const target = event.target as Element;
  const pick = target.closest<HTMLElement>('[data-pick]');
  if (pick) {
    setPlaying(false);
    return choose(pick.dataset.pick as RouteId);
  }
  const station = target.closest<HTMLElement>('[data-station]');
  if (station) {
    const id = station.dataset.station!;
    const before = station.getBoundingClientRect().top;
    setPlaying(false);
    if (route.stops.includes(id)) {
      travel(route.stops.indexOf(id));
      // On narrow screens the panel moves into this stop, so keep the stop under the finger.
      if (!wide.matches) scrollBy({ top: station.getBoundingClientRect().top - before, behavior: 'instant' });
      return;
    }
    const other = routes.find((r) => r.stops.includes(id))!;
    choose(other.id, other.stops.indexOf(id));
  }
});

run.addEventListener('click', () => {
  if (playing) {
    cancelAnimationFrame(frame);
    // Settle on the nearest station so the train never stops between two.
    const { stops } = tracks[route.id];
    const nearest = stops.reduce((best, d, i) => (Math.abs(d - at) < Math.abs(stops[best] - at) ? i : best), 0);
    setPlaying(false);
    return travel(nearest);
  }
  const restart = stop === route.stops.length - 1;
  setPlaying(true);
  if (restart) return arrive(0);
  travel(stop + 1);
});

wide.addEventListener('change', () => {
  setPlaying(false);
  cancelAnimationFrame(frame);
  arrive(stop);
});

choose('a');
map.classList.add('ready');
