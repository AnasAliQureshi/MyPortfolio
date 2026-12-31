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

/** What the model reveals when it separates into its three layers. */
export const layers = [
  {
    title: "What people use",
    body: "Screens shaped around how a storekeeper, a cashier or a ward clerk already works.",
  },
  {
    title: "What enforces the rules",
    body: "Permissions, validation and business logic, so nobody can sell stock that isn’t there.",
  },
  {
    title: "What must never be wrong",
    body: "Relational data and double-entry records that still balance years later.",
  },
] as const;
