import type { Metadata } from "next";
import { SiteNav } from "../components/nav";
import { RecordedDemo } from "../components/recorded-demo";

export const metadata: Metadata = { title: "Agent Workbench demo", description: "Explore recorded runs from a commerce agent workbench." };

export default function Demo() {
  return <>
    <SiteNav />
    <main id="content" tabIndex={-1} className="shell case-main">
      <a className="text-link" href="/work/agent-workbench/">← Agent Workbench case study</a>
      <div className="case-head">
        <p className="eyebrow">Workflow replay</p>
        <h1>Agent Workbench</h1>
        <p className="case-lede">Replay three recorded executions from a fictional storefront.</p>
      </div>
      <RecordedDemo />
    </main>
  </>;
}
