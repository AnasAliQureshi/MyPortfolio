export interface Role {
  title: string;
  organisation: string;
  start: number;
  /** Omitted while the role is current. */
  end?: number;
  body: string;
  points: string[];
}

export const TIMELINE_START = 2017;

export const roles: Role[] = [
  {
    title: "Independent Application Developer",
    organisation: "Project-based work, Pakistan",
    start: 2017,
    body: "Custom business systems, sold and delivered directly to the people who use them.",
    points: [
      "Deployed systems in 30+ firms across sugar, paper, textiles, chemicals, poultry, trading and distribution",
      "Sales and inventory systems for traders in batteries, oil, ghee and mobile accessories",
      "A weighbridge desktop application used across several industries",
    ],
  },
  {
    title: "Software Developer & IT In-Charge",
    organisation: "Pakistan Red Crescent Society, Hyderabad",
    start: 2018,
    end: 2023,
    body: "Designed, built and ran the organisation’s complete hospital ERP.",
    points: [
      "Clinical, store, warehouse and finance departments in one system",
      "Workflows planned with each department",
      "Backups, data management and daily IT support",
    ],
  },
  {
    title: "Project Manager / Full-Stack Developer",
    organisation: "Alphinex Solutions, remote",
    start: 2023,
    body: "Leads several software projects from first requirements to post-launch support.",
    points: [
      "Directs development teams on system design and application structure",
      "Turns client requirements into documentation, workflows and technical plans",
      "Owns timelines, client communication and quality control before every release",
    ],
  },
];

export const clients = [
  "Faran Sugar Mills",
  "Dewan Sugar Mills",
  "Archroma Industries",
  "Fatima Paper Mills",
  "Sapphire Textile",
];

export const education = {
  degree: "Master of Information Technology",
  school: "Virtual University of Pakistan",
  year: 2022,
};
