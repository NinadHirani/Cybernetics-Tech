export type Service = {
  slug: string;
  title: string;
  summary: string;
  scope: readonly string[];
  deliverables: readonly string[];
  acceptance: readonly string[];
};
export const services = [
  {
    slug: "web-development", title: "Web Development",
    summary: "Responsive business websites and web application prototypes, built around a clear user journey.",
    scope: ["Landing pages", "Business websites", "Web application prototypes"],
    deliverables: ["Agreed page and content checklist", "Responsive implementation", "Source handover and deployment instructions"],
    acceptance: ["Agreed pages and links work", "Mobile and desktop layouts reviewed", "Contact and user flows tested"],
  },
  {
    slug: "app-development", title: "App Development",
    summary: "Scoped mobile prototypes and cross-platform applications with a practical test plan.",
    scope: ["Mobile prototypes", "Cross-platform UI", "API integration"],
    deliverables: ["User flow and screen inventory", "Working test build", "Setup and handover notes"],
    acceptance: ["Core flows work on agreed devices", "Permissions and failures handled", "Store release scope agreed separately"],
  },
  {
    slug: "software-development", title: "Software Development",
    summary: "Internal tools, workflow automation and data dashboards for clearly defined business problems.",
    scope: ["Workflow tools", "Reporting dashboards", "API integrations"],
    deliverables: ["Requirements and acceptance checks", "Tested implementation", "Configuration and maintenance notes"],
    acceptance: ["Agreed workflow succeeds on test data", "Errors are handled", "Access and maintenance responsibilities documented"],
  },
  {
    slug: "graphics-design", title: "Graphics Design",
    summary: "Original digital assets and interface visuals, with usage rights agreed before handover.",
    scope: ["Interface assets", "Brand concepts", "Social graphics"],
    deliverables: ["Agreed original design concepts", "Approved export formats", "Asset-rights and usage notes"],
    acceptance: ["Required dimensions and formats supplied", "Final visual approved", "Third-party asset rights checked"],
  },
  {
    slug: "seo-service", title: "SEO Service",
    summary: "Technical website review and search discoverability improvements without ranking promises.",
    scope: ["Technical checks", "Page metadata", "Indexing and content improvements"],
    deliverables: ["Audit findings", "Prioritized fixes", "Implementation and measurement notes"],
    acceptance: ["Agreed technical checks re-run", "Changes documented", "No guaranteed search position"],
  },
] as const satisfies readonly Service[];
export function getService(slug: string): Service | undefined {
  return services.find(service => service.slug === slug);
}
export const engagementExamples = [
  { title: "A service booking website", description: "A site that explains services and helps visitors make an inquiry.", service: "web-development" },
  { title: "A mobile task prototype", description: "A simple mobile experience for organizing a team's daily tasks.", service: "app-development" },
  { title: "An internal reporting dashboard", description: "A dashboard to summarize data and reduce repetitive reporting.", service: "software-development" },
] as const;
