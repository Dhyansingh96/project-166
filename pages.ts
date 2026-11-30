export interface PageMeta {
  path: string;
  index: number;
  short: string;
  navLabel: string;
  section?: string;
}

export const pages: PageMeta[] = [
  { path: '/', index: 1, short: 'Home & Overview', navLabel: 'Home & Overview' },
  { path: '/origins', index: 2, short: 'Origins, Dates & Methods', navLabel: 'Origins, Dates & Methods' },
  { path: '/milieu', index: 3, short: 'Social & Political Milieu', navLabel: 'Social & Political Milieu' },
  { path: '/concepts', index: 4, short: 'Core Concepts & Vocabulary', navLabel: 'Core Concepts & Vocabulary' },
  { path: '/limitations', index: 5, short: 'Limitations, Critiques & Examples', navLabel: 'Limitations, Critiques & Examples', section: 'Part A' },
  { path: '/bibliographies', index: 6, short: 'Part B — Annotated Bibliographies', navLabel: 'Annotated Bibliographies', section: 'Part B' },
  { path: '/scenario', index: 7, short: 'Scenario Interpretation — Learning to Climb', navLabel: 'Scenario: Learning to Climb', section: 'Part B' },
  { path: '/references', index: 8, short: 'References & Closing', navLabel: 'References & Closing' },
];

export function getPage(path: string): PageMeta | undefined {
  return pages.find((p) => p.path === path);
}
