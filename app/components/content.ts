export const github = "https://github.com/mherediaUru";
export const workbenchRepo = `${github}/agent-workbench`;
export const workbenchDemo = process.env.NEXT_PUBLIC_WORKBENCH_URL || "/workbench-demo/";
export const email = "herediasanchezmatias@gmail.com";
export const resume = "/matias-heredia-resume.pdf";

export const work = [
  {
    slug: "hiro-ai",
    title: "Hiro AI",
    label: "Production AI",
    headline: "An editing agent that lets people review every change.",
    summary: "I built a LangGraph agent that proposes and applies edits to emails and widgets inside Ambassador.",
    contribution: "I built the visual editing workflow with LangGraph and LangChain. The agent turns a natural-language request into a plan, validates the target and proposed edit, and asks for approval before updating the content.",
    decision: "The user sees the proposed edit before it takes effect. They can ask for a revision or reject it. I evaluated prompt changes against expected edits, including cases where the model targeted the wrong content block.",
    result: "The workflow shipped at Ambassador. I also contributed to its retrieval workflow and monitored its behavior in production.",
    stack: ["LangGraph", "LangChain", "Human approval", "Prompt evaluation"],
  },
  {
    slug: "agent-workbench",
    title: "Agent Workbench",
    label: "Open-source project",
    headline: "From a prompt change to a release decision.",
    summary: "A studio for configuring agents, testing them in chat, and comparing versions before release.",
    contribution: "Agent Workbench shares a runtime across three workflows: handling customer support, reporting on order data, and acting on orders. The operations workflow can apply a tag using a Shopify development store.",
    decision: "A run stays on its original agent version. An order change pauses for review, and approval applies to that specific order and tag. Offline evaluations use isolated fixtures and compare the candidate and baseline using the same cases.",
    result: "The source includes a guided storefront demo, a reproducible local setup, and regression tests for workflow behavior. The release screen records the evaluation result used to promote a version.",
    stack: ["Next.js", "TypeScript", "LangGraph", "Postgres", "Shopify"],
  },
  {
    slug: "ambassador",
    title: "Ambassador",
    label: "Infrastructure",
    headline: "A more reliable deployment path for Ambassador.",
    summary: "I contributed to the Terraform configuration and deployment scripts for the move from EC2 to ECS.",
    contribution: "I helped update infrastructure and deployments during the migration, while continuing to ship customer-facing features across Django and Next.js.",
    decision: "The migration targeted recurring scaling incidents. My piece of the work focused on configuration and deployment changes that the team could maintain through subsequent releases.",
    result: "Following the broader team migration, the platform supported 20M+ monthly users and the recurring scaling-related outages cited in my résumé stopped.",
    stack: ["AWS ECS", "Terraform", "Django", "Next.js"],
  },
  {
    slug: "slice",
    title: "Slice",
    label: "Commerce",
    headline: "Building for a busy ordering platform.",
    summary: "I worked on the frontend redesign and backend refactoring for Slice, an ordering platform for independent pizzerias.",
    contribution: "As a senior engineer at Intive, I shipped work across React and Node.js for Slice. I also identified performance bottlenecks and coached new teammates through the codebase.",
    decision: "I took improvement proposals to stakeholders with the implementation tradeoffs attached, so the team could choose where to spend time within a release.",
    result: "The work supported product releases across the redesign and backend refactoring, including changes to production ordering workflows.",
    stack: ["React", "Node.js", "AWS", "Performance"],
  },
] as const;

export const experience = [
  { dates: "Jun 2026–present", company: "Ambassador Software", role: "Software Engineering Team Lead", description: "Lead six senior engineers, set release priorities with Product, and ship across the stack. Built the Hiro AI editing agent.", case: "hiro-ai" },
  { dates: "Aug 2023–May 2026", company: "Ambassador Software", role: "Senior Software Engineer", description: "Built SaaS features with Django and Next.js and contributed to the AWS migration from EC2 to ECS.", case: "ambassador" },
  { dates: "Jan 2021–Jul 2023", company: "Slice · via Intive", role: "Senior Software Engineer", description: "Delivered redesign and backend refactoring work for a high-traffic ordering platform.", case: "slice" },
  { dates: "Jun 2017–Dec 2020", company: "MILC Group · via CodigoDelSur", role: "Full Stack Developer", description: "Built cloud and offline features for dairy operations, field sensors, and mobile apps." },
  { dates: "Feb 2016–Jun 2017", company: "Icitelco", role: "Junior Developer", description: "Built business management features and REST and SOAP integrations." },
] as const;
