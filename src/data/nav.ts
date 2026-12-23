const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Address of a page or file on this site, whatever folder it is published under. */
export const link = (path = '') => `${base}/${path}`;

/** The sidebar, in order. Icons are 24 x 24 line drawings. */
export const pages = [
  { id: 'about', path: '', name: 'About', icon: 'M12 4a4 4 0 100 8 4 4 0 000-8zM4.5 20c0-7 15-7 15 0' },
  { id: 'work', path: 'work/', name: 'Work', icon: 'M4 4h6.5v6.5H4zM13.5 4H20v6.5h-6.5zM4 13.5h6.5V20H4zM13.5 13.5H20V20h-6.5z' },
  { id: 'pipeline', path: 'pipeline/', name: 'Pipeline', icon: 'M5 9.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5zM19 3.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5zM19 15.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5zM7.5 12H11l3-6h2.5M11 12l3 6h2.5' },
  { id: 'skills', path: 'skills/', name: 'Skills', icon: 'M12 3l9 4.8-9 4.8-9-4.8zM3 12l9 4.8 9-4.8M3 16.2L12 21l9-4.8' },
  { id: 'journey', path: 'journey/', name: 'Journey', icon: 'M5 21V4M5 4h13l-3 4.5 3 4.5H5' },
  { id: 'terminal', path: 'terminal/', name: 'Terminal', icon: 'M4 6l6 6-6 6M12 18h8' },
  { id: 'contact', path: 'contact/', name: 'Contact', icon: 'M3 5.5h18v13H3zM3 6.5l9 7 9-7' },
] as const;

export type PageId = (typeof pages)[number]['id'];
