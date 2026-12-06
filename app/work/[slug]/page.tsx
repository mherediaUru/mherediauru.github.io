import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hostedWorkbench, work, workbenchDemo, workbenchRepo } from "../../components/content";
import { SiteNav } from "../../components/nav";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return work.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = work.find((entry) => entry.slug === slug);
  return item ? { title: item.title, description: item.summary } : {};
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const item = work.find((entry) => entry.slug === slug);
  if (!item) notFound();

  return (
    <>
      <SiteNav />
      <main id="content" tabIndex={-1} className="shell case-main">
        <a className="text-link" href="/#work">← Selected work</a>
        <div className="case-head" data-enter>
          <p className="eyebrow">{item.label}</p>
          <h1>{item.title}</h1>
          <p className="case-lede">{item.headline}</p>
          <ul className="tags" aria-label="Technologies">{item.stack.map((tag) => <li key={tag}>{tag}</li>)}</ul>
          {item.slug === "agent-workbench" && (
            <div className="actions">
              {hostedWorkbench && <a className="button primary" href={hostedWorkbench}>Open Workbench ↗</a>}
              <a className={hostedWorkbench ? "button secondary" : "button primary"} href={workbenchDemo}>Watch the workflow replay ↗</a>
              <a className="button secondary" href={workbenchRepo}>View source ↗</a>
            </div>
          )}
        </div>
        {item.slug === "hiro-ai" && (
          <ol className="case-workflow" aria-label="Hiro AI editing steps">
            <li><strong>Request</strong><span>The user describes a change.</span></li>
            <li><strong>Propose</strong><span>The agent validates the exact block and drafts the edit.</span></li>
            <li><strong>Review</strong><span>The user can revise, reject, or approve the proposal.</span></li>
            <li><strong>Apply</strong><span>The approved edit updates the selected block.</span></li>
          </ol>
        )}
        {item.slug === "agent-workbench" && (
          <div className="case-workflow" aria-label="Agent delivery workflow">
            {["Configure", "Test in chat", "Compare versions", "Publish"].map((step) => <span key={step}>{step}</span>)}
          </div>
        )}
        <div className="case-details">
          <section><h2>{item.slug === "agent-workbench" ? "The workflow" : "My contribution"}</h2><p>{item.contribution}</p></section>
          <section><h2>Engineering decisions</h2><p>{item.decision}</p></section>
          <section><h2>Outcome</h2><p>{item.result}</p></section>
          {item.slug === "agent-workbench" && <section><h2>What the first run caught</h2><p>The first end-to-end run failed before showing an approval. A graph node and a checkpoint field shared the same name. I renamed the node and added coverage that pauses the graph, restores it from a checkpoint, and applies the approved tag exactly once. The fixture suite now checks 24 scenarios and invariants, including ambiguous order requests, empty reports and unsupported support requests.</p></section>}
        </div>
        <a className="text-link case-back" href="/#work">← Back to selected work</a>
      </main>
    </>
  );
}
