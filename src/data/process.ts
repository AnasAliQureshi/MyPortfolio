export const steps = [
  {
    title: "Understand the business",
    body: "Sit with the people who do the work. Learn what gets written down, who checks it and where it goes wrong.",
    output: "Documented requirements",
  },
  {
    title: "Plan the architecture",
    body: "Decide the modules, the data they share and the rules between them, before anyone writes a screen.",
    output: "Data model and technical plan",
  },
  {
    title: "Design the workflow",
    body: "Lay out each screen in the order the job happens, and agree it with the people who will use it.",
    output: "Agreed workflow designs",
  },
  {
    title: "Build in modules",
    body: "Break requirements into tasks and deliver working pieces, using AI tools for speed and code review for safety.",
    output: "Working, reviewed software",
  },
  {
    title: "Test before release",
    body: "Check the figures, the permissions and the awkward cases. Nothing ships without a quality pass.",
    output: "A release that can be trusted",
  },
  {
    title: "Deploy and stay",
    body: "Put it into live use, support the people using it, and keep improving it as the business changes.",
    output: "Support and steady updates",
  },
] as const;
