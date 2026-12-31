export interface RepoSnapshot {
  fullName: string;
  displayName: string;
  description: string;
  language: string;
  pushedAt: string;
}

/**
 * Only repositories worth a visitor’s time are listed. The values double as the
 * fallback when the GitHub API is unavailable. Checked on 31 December 2026.
 */
export const selectedRepos: RepoSnapshot[] = [
  {
    fullName: "BM-Soft/innodb-ibdata1-recovery",
    displayName: "innodb-ibdata1-recovery",
    description: "Recover table rows from a corrupted InnoDB file, read-only and without MySQL.",
    language: "JavaScript",
    pushedAt: "2026-09-02",
  },
  {
    fullName: "AnasAliQureshi/CommisionAgentPackage",
    displayName: "CommisionAgentPackage",
    description: "Sales targets and commission reports as a Laravel module.",
    language: "PHP",
    pushedAt: "2025-01-21",
  },
  {
    fullName: "AnasAliQureshi/RS232",
    displayName: "RS232",
    description: "Serial port tester for Windows.",
    language: "Visual Basic 6",
    pushedAt: "2023-07-10",
  },
];
