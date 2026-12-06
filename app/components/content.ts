export const github = "https://github.com/mherediaUru";
export const workbenchRepo = `${github}/agent-workbench`;
export const workbenchDemo = "/workbench-demo/";
export const hostedWorkbench = process.env.NEXT_PUBLIC_WORKBENCH_URL;
export const email = "herediasanchezmatias@gmail.com";
export const cv = "/matias-heredia-resume.pdf";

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
    label: "Portfolio project",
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
    result: "After the team migration, the platform supported 20M+ monthly users and the recurring scaling-related outages stopped.",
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
  {
    dates: "Jun 2026–present", company: "Ambassador Software", role: "Software Engineering Team Lead", case: "hiro-ai",
    description: "Lead six senior engineers, set release priorities with Product, mentor through design and code reviews, and ship across the stack.",
    highlights: [
      "Built Hiro AI’s visual editor agent with LangGraph and LangChain. Evaluated prompt changes against expected edits and monitored the workflow in production.",
      "Made passing Playwright checks a requirement for merges and deployments. Built QA Report to seed test data, run browser and API checks, and turn Jira tickets into test guides and documentation drafts.",
      "Built Claude-powered weekly reports to give stakeholders visibility into delivery, roadmap status, and test coverage.",
    ],
  },
  {
    dates: "Aug 2023–May 2026", company: "Ambassador Software", role: "Senior Software Engineer", case: "ambassador",
    description: "Built customer-facing SaaS features across Django and Next.js. Contributed Terraform and deployment changes to the team’s move from EC2 to ECS, after which the platform supported 20M+ monthly users and recurring scaling-related outages stopped.",
  },
  {
    dates: "Jan 2021–Jul 2023", company: "Slice · via Intive", role: "Senior Software Engineer", case: "slice",
    description: "Delivered redesign and backend refactoring for a high-traffic ordering platform. Identified performance bottlenecks, proposed improvements, and helped onboard engineers.",
  },
  {
    dates: "Jun 2017–Dec 2020", company: "MILC Group · via CodigoDelSur", role: "Full Stack Developer",
    description: "Designed cloud services connecting dairy operations, field sensors, and iOS and Android apps. Added offline synchronization to maintain workflows during connectivity loss and worked directly with US clients.",
  },
  {
    dates: "Feb 2016–Jun 2017", company: "Icitelco", role: "Junior Developer",
    description: "Built business management features and REST and SOAP integrations using Java EE, JavaScript, and PostgreSQL.",
  },
] as const;

export const expertise = [
  { area: "Engineering leadership", details: "Mentoring, architecture reviews, product planning, and release quality" },
  { area: "Full-stack & cloud", details: "TypeScript, React, Next.js, Python, Django, PostgreSQL, AWS, and Terraform" },
  { area: "Applied AI & quality", details: "LangGraph, LangChain, RAG, prompt evaluation, production monitoring, and Playwright" },
] as const;
