import { pageMap, type PageKind } from "@/data/page-map";

const WIDE = 96;
const NARROW = 48;

const kinds: { kind: PageKind; label: string; fill: string }[] = [
  { kind: "T", label: "The table being recovered", fill: "var(--color-ember)" },
  { kind: "I", label: "Other indexes", fill: "#d9d8d2" },
  { kind: "U", label: "Undo log", fill: "#8fa3ab" },
  { kind: "S", label: "System pages", fill: "#56666c" },
  { kind: ".", label: "Empty", fill: "#262c2e" },
];

/** One path per page type keeps 1,152 squares down to five DOM nodes. */
const pathFor = (kind: PageKind, columns: number) =>
  pageMap
    .map((k, i) => (k === kind ? `M${i % columns} ${Math.floor(i / columns)}h.84v.84h-.84z` : ""))
    .join("");

const count = (kind: PageKind) => pageMap.filter((k) => k === kind).length;

function Grid({ columns, className }: { columns: number; className: string }) {
  return (
    <svg
      viewBox={`0 0 ${columns} ${Math.ceil(pageMap.length / columns)}`}
      className={`w-full ${className}`}
      role="img"
      aria-label={`Map of all ${pageMap.length} pages in a MySQL data file. ${count("T")} pages scattered through the first third belong to the table being recovered.`}
    >
      {kinds.map(({ kind, fill }) => (
        <path key={kind} d={pathFor(kind, columns)} fill={fill} />
      ))}
    </svg>
  );
}

export function PageMap() {
  return (
    <figure>
      <Grid columns={WIDE} className="hidden md:block" />
      <Grid columns={NARROW} className="md:hidden" />
      <figcaption className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ash">
        {kinds.map(({ kind, label, fill }) => (
          <span key={kind} className="inline-flex items-center gap-2">
            <span aria-hidden className="size-3" style={{ background: fill }} />
            {label} <span className="tabular-nums">({count(kind).toLocaleString("en")})</span>
          </span>
        ))}
      </figcaption>
    </figure>
  );
}
