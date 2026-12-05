"use client";

import { useEffect, useState } from "react";

const sections = [
  ["work", "Work"],
  ["experience", "Experience"],
  ["contact", "Contact"],
];

export function SiteNav({ home = false }: { home?: boolean }) {
  const [active, setActive] = useState("");
  useEffect(() => {
    if (!home) return;
    const update = () => {
      const next = [...sections].reverse().find(([id]) => {
        const section = document.getElementById(id);
        return section && section.getBoundingClientRect().top <= window.innerHeight * 0.44;
      });
      setActive(next?.[0] ?? "");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [home]);
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <a className="wordmark" href="/" aria-label="Matias Heredia, home">MH<span>.</span></a>
        <nav aria-label="Main navigation">
          {sections.map(([id, label]) => (
            <a key={id} href={`${home ? "" : "/"}#${id}`} aria-current={active === id ? "location" : undefined}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}
