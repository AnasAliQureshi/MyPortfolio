import type { StaticImageData } from "next/image";
import hospitalModel from "../../public/work/hospital-model.webp";
import innodbForm from "../../public/work/innodb-form.webp";
import innodbResult from "../../public/work/innodb-result.webp";
import nextradeHome from "../../public/work/nextrade-home.webp";
import poultryPurchases from "../../public/work/poultry-purchases.webp";
import poultryRoles from "../../public/work/poultry-roles.webp";
import poultrySale from "../../public/work/poultry-sale.webp";
import poultryStock from "../../public/work/poultry-stock.webp";
import saFeatures from "../../public/work/superaccounts-features.webp";
import saHome from "../../public/work/superaccounts-home.webp";
import trzLogin from "../../public/work/trz-login.webp";

export interface Shot {
  src: StaticImageData;
  alt: string;
  caption: string;
}

export interface CaseStudy {
  slug: string;
  name: string;
  category: string;
  years: string;
  summary: string;
  contribution: string;
  /** Omitted when the stack isn't documented anywhere we can point to. */
  stack?: string[];
  capabilities: string[];
  links: { label: string; href: string }[];
  /** Where the facts on the page come from, shown to readers. */
  provenance: string;
  overview: string;
  challenge: string;
  solution: string;
  role: string[];
  architecture: { layer: string; parts: string[] }[];
  engineering: { title: string; body: string }[];
  outcome: string;
  code?: { file: string; caption: string; source: string };
  shots: Shot[];
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "hospital-erp",
    name: "Hospital ERP",
    category: "Hospital management system for the Pakistan Red Crescent Society",
    years: "2018 to 2023",
    summary:
      "One system for an entire hospital branch, from the reception desk to the finance office. Designed, built and run in-house for five years.",
    contribution: "Designed and developed the complete system, then kept it running",
    capabilities: ["Clinical, store and finance in one system", "Role-based access", "Reporting for management"],
    links: [],
    provenance:
      "This is internal software for a humanitarian organisation, so there are no screenshots or source code to show. The picture here is an illustration, not a screen from the product.",
    overview:
      "The Sindh, Hyderabad branch of the Pakistan Red Crescent Society needed its clinical, operational, store and finance departments working from the same records. The result was a complete hospital management system covering eight areas of the organisation.",
    challenge:
      "A hospital is several businesses under one roof. Reception, wards, the lab, the pharmacy, the store and accounts each have their own routine, yet a single patient visit can touch all of them. Records kept separately by each department have to be reconciled by hand.",
    solution:
      "Requirements were gathered and workflows planned with each department in turn, then built as modules over shared data. A department sees its own process on screen, while management sees the organisation as a whole.",
    role: [
      "Gathered requirements and planned workflows with every department",
      "Designed and developed the complete system",
      "Maintained and upgraded it, keeping data accurate and consistent across modules",
      "Set up backups, data management and secure role-based use",
      "Led IT support for the branch’s daily operations",
    ],
    architecture: [
      { layer: "Clinical", parts: ["Reception & registration", "OPD & IPD", "Laboratory", "Pharmacy"] },
      { layer: "Operations", parts: ["Store & inventory", "Warehouse & procurement"] },
      { layer: "Control", parts: ["Accounts & finance", "Roles, permissions & reporting"] },
    ],
    engineering: [
      {
        title: "Consistency between departments",
        body: "Medicine leaves the warehouse, passes through the store and is dispensed at the pharmacy. Keeping those figures in agreement across modules was a standing responsibility, not a one-off feature.",
      },
      {
        title: "Access that follows the job",
        body: "Clinical, store and finance staff share one system, so what each person can see and change is controlled by role.",
      },
      {
        title: "Living with the result",
        body: "The developer was also the IT in-charge. Every design decision came back as a support call or didn’t, which is an unusually honest form of code review.",
      },
    ],
    outcome:
      "The system covered the organisation’s clinical, operational, store and finance departments, and supplied the records and reports used by management and hospital staff.",
    shots: [
      {
        src: hospitalModel,
        alt: "Plaster-style 3D model of a hospital joined by a red thread to a stack of red account books",
        caption: "Illustration. This is private internal software, so its screens can’t be shown.",
      },
    ],
  },
  {
    slug: "superaccounts",
    name: "SuperAccounts",
    category: "Cloud accounting platform (SaaS)",
    years: "Live product",
    summary:
      "Subscription accounting software for small and medium-sized businesses: invoicing, expenses, multi-branch books and financial statements.",
    contribution: "Architected and developed the platform",
    stack: ["Laravel", "Vue.js", "Vite"],
    capabilities: ["Subscriptions with card payments", "Double-entry chart of accounts", "Multi-branch and multi-currency"],
    links: [{ label: "Visit superaccounts.co", href: "https://superaccounts.co" }],
    provenance:
      "The source code is private and belongs to the client. Screenshots are of the public website, and the feature list is limited to what the product itself advertises.",
    overview:
      "SuperAccounts gives small businesses professional invoicing, expense tracking and on-demand financial statements in one place. It is a commercial product with public sign-up, a free trial and paid plans.",
    challenge:
      "Accounting software has to satisfy two people at once. The owner wants to send an invoice in a minute. Whoever reviews the books wants proper double-entry records underneath. A SaaS version adds subscriptions, payments and many companies on one platform.",
    solution:
      "A web application where everyday actions such as invoices and expenses feed a real chart of accounts. Balance sheets, income statements and trial balances are then generated from the records instead of being assembled by hand.",
    role: [
      "Architected and developed the platform for the client",
      "Built registration, account management and subscription management with card payments",
      "Built real-time financial insights and reporting",
    ],
    architecture: [
      { layer: "Customer", parts: ["Sign-up & trial", "Subscriptions & card payments", "Account management"] },
      { layer: "Bookkeeping", parts: ["Invoicing", "Expenses", "Chart of accounts", "Multi-currency"] },
      { layer: "Insight", parts: ["Balance sheet", "Income statement", "Trial balance", "Branch consolidation"] },
    ],
    engineering: [
      {
        title: "Reports come from the books",
        body: "Financial statements are produced on demand from the underlying records, so the books and the reports share one source.",
      },
      {
        title: "Branches that add up",
        body: "Businesses manage several locations from one account, with reporting for a single branch or for the whole company.",
      },
      {
        title: "Billing is part of the product",
        body: "Trials, plans and card payments decide what a customer can use, so subscription state had to be designed alongside the accounting features.",
      },
    ],
    outcome:
      "The platform is live and open for public sign-up at superaccounts.co, with a 14-day trial and paid plans.",
    shots: [
      {
        src: saHome,
        alt: "SuperAccounts home page with the headline ‘The Accounting Platform Built for Growing Businesses’ beside a view of the product dashboard",
        caption: "The live public site at superaccounts.co.",
      },
      {
        src: saFeatures,
        alt: "SuperAccounts feature grid listing invoicing, expense tracking, financial reports, multi-branch, chart of accounts and multi-currency",
        caption: "What the product covers, from the live site.",
      },
    ],
  },
  {
    slug: "poultry-erp",
    name: "Poultry Trading ERP",
    category: "Business management system for a poultry, feed and medicine trader",
    years: "2024 to 2026",
    summary:
      "Purchases, sales, returns, stock by expiry date, ledgers and profit reporting for a business that trades feed, medicine, chicks and live birds.",
    contribution: "Lead contributor, with 69 of the 105 commits",
    stack: ["PHP 8", "Laravel 9", "MySQL", "Blade", "jQuery", "mPDF"],
    capabilities: ["Stock by item and expiry date", "Automatic ledger posting", "76 individual permissions"],
    links: [],
    provenance:
      "Based on a review of the code and its Git history. Screenshots come from a local copy filled with invented demo data, so no real customer or price appears.",
    overview:
      "A trading business buys from feed mills and medicine companies and sells to farms, mostly on account. This ERP runs that cycle: invoices in and out, returns, stock adjustments, cash and payment books, expenses, account ledgers and income reports.",
    challenge:
      "Medicine expires. Feed, medicine, chicks and birds are measured and priced differently. Customers carry running balances and send goods back. If stock, invoices and ledgers are kept separately, they drift apart, and nobody notices until year end.",
    solution:
      "Every invoice line is also a stock movement and a ledger entry. Saving a sale checks availability, writes the lines, posts the customer’s ledger and produces a PDF invoice that can be sent over WhatsApp, all in one operation.",
    role: [
      "Built the medicine purchase, sale and return cycle with validation and ledger posting",
      "Built available stock, near-expiry, low-stock and best-seller reports",
      "Built income reporting and PDF output",
      "Added sales commissions, role-based permissions and single-session login",
      "Reviewed and merged a teammate’s work through pull requests",
    ],
    architecture: [
      { layer: "Trading", parts: ["Purchases", "Sales", "Returns", "Stock adjustments"] },
      { layer: "Money", parts: ["Account ledgers", "Cash book", "Payment book", "Expenses"] },
      { layer: "Control", parts: ["Stock & expiry reports", "Income report", "Roles & permissions", "PDF & WhatsApp"] },
    ],
    engineering: [
      {
        title: "Stock is calculated, not stored",
        body: "Sales are saved as negative quantities and purchases as positive ones. Stock on hand is the sum for each item and expiry date, so there is no separate counter that can fall out of step with the invoices.",
      },
      {
        title: "All or nothing",
        body: "Invoice lines and ledger entries are written inside one database transaction. If any line fails, nothing is saved, and a customer’s balance never reflects half an invoice.",
      },
      {
        title: "One person, one session",
        body: "Signing in issues a new token that ends any earlier session. Shared passwords stop being practical, and actions can be tied to a person.",
      },
    ],
    outcome:
      "The codebase has been developed in two phases, May to November 2024 and June to July 2026. The second phase added commissions, permissions and full purchase and sale returns.",
    code: {
      file: "app/Traits/StockTrait.php",
      caption: "Stock on hand, average cost and value from a single grouped query (shortened).",
      source: `$this->select(
    'item_id',
    'expiry_date',
    DB::raw('SUM(quantity) as total_quantity'),
    DB::raw('SUM(total_cost) as total_cost'),
    DB::raw('CASE WHEN SUM(quantity) != 0
        THEN SUM(total_cost) / SUM(quantity)
        ELSE 0 END as average_price'),
)
->groupBy('item_id', 'expiry_date')
->with(['item:id,name,category_id,company_id', 'item.category:id,name']);`,
    },
    shots: [
      {
        src: poultryStock,
        alt: "Available stock screen listing demo medicines with quantity, sale price, purchase price, value and expiry date",
        caption: "Available stock, by item and expiry date. Demo data.",
      },
      {
        src: poultryPurchases,
        alt: "Purchase register with search filters by account, invoice, item and date above a table of demo purchase invoices",
        caption: "The purchase register. Demo data.",
      },
      {
        src: poultrySale,
        alt: "Medicine sale form with account, transport and vehicle details and a line item table with discount and commission columns",
        caption: "Entering a sale with discount and commission. Demo data.",
      },
      {
        src: poultryRoles,
        alt: "Role editor with access, create, edit and delete checkboxes for each area of the system",
        caption: "Building a role from individual permissions. Demo data.",
      },
    ],
  },
  {
    slug: "innodb-recovery",
    name: "InnoDB Row Recovery",
    category: "Data recovery tool for crashed MySQL databases",
    years: "2026",
    summary:
      "When MySQL won’t start, the rows are often still on disk. This tool reads them straight out of the raw database file, without the server and without changing a byte.",
    contribution: "Sole author, published as open source",
    stack: ["Node.js", "JavaScript", "InnoDB file format", "HTML & CSS"],
    capabilities: ["Strictly read-only", "No runtime dependencies", "Command line, browser UI or single .exe"],
    links: [{ label: "View the source on GitHub", href: "https://github.com/BM-Soft/innodb-ibdata1-recovery" }],
    provenance:
      "Checked by running it. For this site, a MySQL 5.5.9 server holding 5,000 demo rows was killed, and the tool rebuilt the table from its data file. The page map and screenshots come from that run.",
    overview:
      "InnoDB Row Recovery opens a damaged ibdata1 file, finds a table through MySQL’s own internal catalogue, and exports every row it can decode to CSV and SQL, along with a report of exactly what it found.",
    challenge:
      "MySQL’s built-in recovery mode still needs the server to start. When the redo log or the startup catalogue is corrupted, it can’t, even though the pages holding the data are intact. For a business without a recent backup, that is the difference between a bad day and closing the books by hand.",
    solution:
      "Skip the server. The tool detects the page size, maps every page in the file, reads InnoDB’s catalogue to learn the table’s exact layout, then decodes each record byte by byte.",
    role: [
      "Designed and wrote the page scanner, catalogue reader and record decoders",
      "Built the command line, the local browser interface and the standalone executable",
      "Documented what is supported, what is refused, and why",
    ],
    architecture: [
      { layer: "Read", parts: ["Page-size detection", "Full page map", "Read-only file access"] },
      { layer: "Understand", parts: ["Internal catalogue", "Column layout", "COMPACT & REDUNDANT records"] },
      { layer: "Deliver", parts: ["Version de-duplication", "CSV & SQL export", "Recovery report"] },
    ],
    engineering: [
      {
        title: "Finding the current version of a row",
        body: "InnoDB leaves old versions of rows behind after updates and crashes. The demo file held 10,000 physical records for 5,000 rows. The tool keeps the version with the highest transaction ID for each primary key.",
      },
      {
        title: "Refusing to guess",
        body: "Multi-byte text, off-page columns and multi-column keys are refused with a specific error. A recovery tool that is quietly wrong is worse than one that stops.",
      },
      {
        title: "Usable on somebody else’s broken server",
        body: "It can be packed into a single executable with nothing to install, and its web interface only listens on the local machine.",
      },
    ],
    outcome:
      "The project’s documentation reports recovering 16,569 of 16,569 rows from a real crashed MySQL 6.0 database. In the independent run for this site it recovered 5,000 of 5,000, and the column totals matched the original.",
    code: {
      file: "lib/extract.js",
      caption: "Resolving leftover row versions while walking the pages (shortened).",
      source: `const onRecord = (fields, infoBits) => {
  const trxId = fields[1] ? fields[1].readUIntBE(0, 6) : 0;
  const row = { _trxId: trxId, _deleted: (infoBits & 0x20) !== 0 };

  for (let c = 0; c < defs.length; c++) {
    if (!defs[c].sys) row[defs[c].name] = decodeField(defs[c], fields[c]);
  }

  const existing = byPk.get(row[pkDef.name]);
  if (!existing || trxId >= existing._trxId) byPk.set(row[pkDef.name], row);
};`,
    },
    shots: [
      {
        src: innodbResult,
        alt: "InnoDB Recovery interface after a completed run, reporting 5,000 rows recovered, no gaps in the primary key and links to CSV, SQL and report files",
        caption: "A finished run on demo data: 5,000 rows, no gaps, 46 data pages read.",
      },
      {
        src: innodbForm,
        alt: "InnoDB Recovery form with fields for the data file, database, table and output folder",
        caption: "Point it at the damaged file, name the table and press Recover.",
      },
    ],
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((p) => p.slug === slug);

export interface Product {
  name: string;
  kind: string;
  body: string;
  stack?: string;
  link?: { label: string; href: string };
  shots?: Shot[];
}

/** Client systems that are live or deployed. */
export const products: Product[] = [
  {
    name: "NexTrade Industries",
    kind: "SKU-based inventory management",
    body: "Inventory for a distributor of PVC automotive leather, with an admin panel for warehouse operations and stock tracked across multiple locations.",
    link: { label: "nextradeindustries.com", href: "https://nextradeindustries.com" },
    shots: [
      {
        src: nextradeHome,
        alt: "NexTrade Industries home page showing rolls of automotive leather stacked in a warehouse",
        caption: "The public storefront.",
      },
    ],
  },
  {
    name: "TRZ Cooling Tea",
    kind: "Inventory and sales",
    body: "SKU-level tracking, central warehouse management, order processing and sales reporting for an international client.",
    link: { label: "trzcoolingtea.com", href: "https://trzcoolingtea.com" },
    shots: [
      {
        src: trzLogin,
        alt: "Sign-in screen of the TRZ Cooling Tea system",
        caption: "A private system, so the sign-in screen is as far as visitors get.",
      },
    ],
  },
];

/** Smaller or older work, labelled for what it is. */
export const otherWork: Product[] = [
  {
    name: "Weighbridge application",
    kind: "Deployed desktop software",
    body: "Fully computerised weighbridge operation, used across multiple industries.",
  },
  {
    name: "Commission Agent",
    kind: "Point-of-sale module",
    body: "Adds sales targets, fixed or percentage commissions and goal reports to an existing point-of-sale platform.",
    stack: "Laravel",
    link: { label: "Source", href: "https://github.com/AnasAliQureshi/CommisionAgentPackage" },
  },
  {
    name: "RS-232 communicator",
    kind: "Utility",
    body: "Finds the COM ports on a Windows machine and checks that a serial device is talking.",
    stack: "Visual Basic 6",
    link: { label: "Source", href: "https://github.com/AnasAliQureshi/RS232" },
  },
  {
    name: "Restaurant management system",
    kind: "Master’s final project",
    body: "The final project of my Master of Information Technology, graded 4.0 out of 4.0.",
    stack: "PHP, MySQL",
  },
];
