/**
 * Every 16 KB page of the demo ibdata1 file used to verify the recovery tool,
 * in file order and run-length encoded.
 * T: pages of the recovered table, I: other indexes, U: undo log, S: system, ".": empty.
 */
const encoded =
  "S4I1S3I5.32S19I8S1U2S1T1U1S1T7U1T5U1T6U1T5S196U1I4U1I1U1I7U1I3U1T1U2T5U1T2U1T5U1T6U1T5.801";

export type PageKind = "T" | "I" | "U" | "S" | ".";

export const pageMap: PageKind[] = [...encoded.matchAll(/([TIUS.])(\d+)/g)].flatMap(([, kind, count]) =>
  Array<PageKind>(Number(count)).fill(kind as PageKind),
);
