export type ModuleId = "ledger" | "warehouse" | "gate" | "counter" | "ward" | "reports";

export interface BusinessModule {
  id: ModuleId;
  label: string;
  caption: string;
  link: { label: string; href: string };
}

/** The buildings in the hero model. Each one is a kind of system Anas has delivered. */
export const modules: BusinessModule[] = [
  {
    id: "ledger",
    label: "Accounts",
    caption: "Every transaction in the business ends up here, so every other module is wired to it.",
    link: { label: "SuperAccounts", href: "/work/superaccounts" },
  },
  {
    id: "warehouse",
    label: "Inventory",
    caption: "Stock by SKU, batch, expiry date and location.",
    link: { label: "Poultry trading ERP", href: "/work/poultry-erp" },
  },
  {
    id: "gate",
    label: "Weighbridge",
    caption: "A computerised weighbridge desktop application, used across several industries.",
    link: { label: "Other deployed systems", href: "/#more-work" },
  },
  {
    id: "counter",
    label: "Sales",
    caption: "Orders, invoices, returns and commissions for traders and distributors.",
    link: { label: "Poultry trading ERP", href: "/work/poultry-erp" },
  },
  {
    id: "ward",
    label: "Hospital",
    caption: "Reception to pharmacy to finance: one ERP for a whole hospital.",
    link: { label: "Hospital ERP", href: "/work/hospital-erp" },
  },
  {
    id: "reports",
    label: "Reporting",
    caption: "Balance sheets, income statements and stock reports that managers act on.",
    link: { label: "SuperAccounts", href: "/work/superaccounts" },
  },
];

/** What the model reveals when it separates into its three layers, top to bottom. */
export const layers = [
  { title: "What people use", short: "the screens people use every day." },
  { title: "What enforces the rules", short: "the rules, so nobody sells stock that isn’t there." },
  { title: "What must never be wrong", short: "the records, which must always balance." },
] as const;
