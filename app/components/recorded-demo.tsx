"use client";

import { useState } from "react";
import recording from "./recorded-demo.json";

type Scenario = keyof typeof recording;
type RecordedAnswer = {
  text: string;
  facts?: {
    order?: { number: string };

    report?: { rows: { channel: string; orders: number; grossCents: number }[] };
    citations?: { id: string; title: string; text: string }[];
  };
};

const labels: Record<Scenario, string> = { operations: "Order operations", analytics: "Commerce analytics", support: "Customer support" };
const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export function RecordedDemo() {
  const [scenario, setScenario] = useState<Scenario>("operations");
  const [decision, setDecision] = useState<"approve" | "reject" | null>(null);
  const example = recording[scenario];
  const answer: RecordedAnswer = decision === "reject" && scenario === "operations" ? recording.operations.rejected : example.outcome;
  const pending = scenario === "operations" && !decision;
  const steps = decision === "reject" ? recording.operations.rejectedSteps
    : example.steps.filter((step) => !pending || !step.startsWith("Apply approved tag"));

  return <div className="replay">
    <div className="replay-controls" aria-label="Recorded workflows">
      {(Object.keys(labels) as Scenario[]).map((key) => <button key={key} type="button" className="button secondary" aria-pressed={key === scenario} onClick={() => { setScenario(key); setDecision(null); }}>{labels[key]}</button>)}
    </div>
    <div className="replay-grid">
      <section className="replay-panel" aria-labelledby="conversation-title">
        <h2 id="conversation-title">Conversation</h2>
        <div className="replay-message"><strong>User</strong><p>{example.message}</p></div>
        <div aria-live="polite">
          {pending ? <div className="replay-message">
            <strong>Approval required</strong><p>Add <code>needs-review</code> to order <b>#1042</b>.</p>
            <div className="actions"><button type="button" className="button primary" onClick={() => setDecision("approve")}>Approve change</button><button type="button" className="button secondary" onClick={() => setDecision("reject")}>Reject change</button></div>
          </div> : <div className="replay-message">
            <strong>Agent</strong><p>{answer.text}</p>
            {answer.facts?.report && (
              <table><caption>Gross revenue in USD by channel</caption><thead><tr><th scope="col">Channel</th><th scope="col">Orders</th><th scope="col">Revenue</th></tr></thead>
                <tbody>{answer.facts.report?.rows.map((row) => <tr key={row.channel}><th scope="row">{row.channel}</th><td>{row.orders}</td><td>{currency.format(row.grossCents / 100)}</td></tr>)}</tbody>
              </table>
            )}
            {answer.facts?.citations && (
              <ul className="replay-sources">{answer.facts.citations?.map((citation) => <li key={citation.id}><details><summary>{citation.title}</summary><p>{citation.text}</p></details></li>)}</ul>
            )}
            {decision && <button type="button" className="button secondary replay-reset" onClick={() => setDecision(null)}>Replay the decision</button>}
          </div>}
        </div>
      </section>
      <aside className="replay-panel" aria-labelledby="trace-title">
        <h2 id="trace-title">Execution trace</h2>
        <ol>{steps.map((step) => <li key={step}>{step}</li>)}</ol>
      </aside>
    </div>
  </div>;
}
