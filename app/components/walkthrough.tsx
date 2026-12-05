"use client";

import { useState } from "react";

const steps = [
  { label: "Request", detail: "The user describes a change to the primary button.", status: "Request received" },
  { label: "Proposal", detail: "The agent identifies the button and prepares a change to its label.", status: "Edit proposed" },
  { label: "Review", detail: "The user sees the target and the proposed text before approving the edit.", status: "Awaiting approval" },
  { label: "Applied", detail: "The approved label is applied to the selected content block.", status: "Change applied" },
];

export function Walkthrough() {
  const [selected, setSelected] = useState(0);
  const step = steps[selected];
  return (
    <div className="walkthrough" aria-label="Illustrative Hiro AI editing walkthrough">
      <div className="flow-header"><span>Editing workflow</span><span>Illustrative example</span></div>
      <div className="flow-display">
        <div className="flow-state" key={selected} aria-live="polite">
          <span className="flow-status"><i />{step.status}</span>
          <p>{step.detail}</p>
        </div>
        <div className="flow-preview" aria-label="Example content block">
          <span className="preview-label">Primary button</span>
          {selected === 1 || selected === 2 ? <span className="old-label">Shop now</span> : null}
          <span className="preview-button">{selected === 0 ? "Shop now" : "Explore the collection"}</span>
        </div>
      </div>
      <div className="flow-controls" aria-label="Walkthrough steps">
        {steps.map(({ label }, index) => (
          <button key={label} type="button" aria-pressed={index === selected} onClick={() => setSelected(index)}>{label}</button>
        ))}
      </div>
    </div>
  );
}
