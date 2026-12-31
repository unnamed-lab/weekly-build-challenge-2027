/**
 * Curated Saturday showcase entries.
 *
 * Entries are added only after a submission PR is reviewed and approved.
 * Keep this list empty until real projects have been submitted — do not
 * fabricate participants, links, or results.
 */
export interface ShowcaseEntry {
  developerOrTeam: string;
  weekNumber: number;
  projectTitle: string;
  deployedUrl: string;
  repositoryUrl: string;
  demoUrl?: string;
  summary: string;
  decisions: string[];
}

export const SHOWCASE_ENTRIES: ShowcaseEntry[] = [];
