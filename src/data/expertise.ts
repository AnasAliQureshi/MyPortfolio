export interface Discipline {
  name: string;
  statement: string;
  tools: string[];
  proof: { text: string; href?: string };
}

export const disciplines: Discipline[] = [
  {
    name: "Backend engineering",
    statement: "Business rules that hold up under real use: validated input, transactions, clear errors, and APIs other systems can rely on.",
    tools: ["PHP", "Laravel", "CodeIgniter", "Java", "Spring Boot", "RESTful APIs", "Payment integrations"],
    proof: { text: "Invoice and ledger posting in the poultry ERP", href: "/work/poultry-erp" },
  },
  {
    name: "Frontend engineering",
    statement: "Interfaces for people who use them all day, where speed of entry and readable tables matter more than decoration.",
    tools: ["React", "Vue.js", "JavaScript", "Tailwind CSS", "Bootstrap", "HTML5 & CSS3"],
    proof: { text: "The SuperAccounts web application", href: "/work/superaccounts" },
  },
  {
    name: "Database engineering",
    statement: "Relational models designed for reporting from the first day, and the knowledge of what happens beneath the SQL.",
    tools: ["MySQL", "SQL Server", "SQL", "Schema design", "Backups & recovery", "Crystal Reports", "Jasper Reports"],
    proof: { text: "Reading InnoDB pages byte by byte", href: "/work/innodb-recovery" },
  },
  {
    name: "Software architecture",
    statement: "Systems divided the way the business is divided, so a change in one department stays in one module.",
    tools: ["System design", "Modular ERP design", "MVC", "Third-party integrations", "Role-based access"],
    proof: { text: "Eight hospital departments on shared data", href: "/work/hospital-erp" },
  },
  {
    name: "SaaS & multi-tenancy",
    statement: "Products that many companies share: accounts, plans, payments and data that stays with its owner.",
    tools: ["Subscription billing", "Card payments", "Account management", "Multi-branch data"],
    proof: { text: "SuperAccounts, open for public sign-up", href: "/work/superaccounts" },
  },
  {
    name: "Delivery & deployment",
    statement: "Getting software onto real sites and keeping it there, from cloud products to desktop machines.",
    tools: ["Git & GitHub", "CI/CD pipelines", "Post-launch support", "Standalone executables"],
    proof: { text: "Systems deployed in 30+ firms", href: "/#career" },
  },
  {
    name: "Project management",
    statement: "Requirements, plans, timelines and clients. The work that decides whether good code turns into a finished product.",
    tools: ["Requirements analysis", "Technical planning", "Team leadership", "Quality assurance", "Hubstaff", "Discord"],
    proof: { text: "Leading projects at Alphinex Solutions", href: "/#career" },
  },
  {
    name: "AI-assisted engineering",
    statement: "AI speeds up building, debugging and learning unfamiliar codebases. Architecture, review and accountability stay with the engineer.",
    tools: ["Claude Code", "Cursor AI", "Model Context Protocol", "Staffvertex"],
    proof: { text: "every AI-written change, reviewed and tested before release" },
  },
];
