import type { Metadata } from "next";
import "@fontsource/geist/latin-400.css";
import "@fontsource/geist/latin-500.css";
import "@fontsource/geist/latin-600.css";
import "@fontsource/geist/latin-700.css";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "./site.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://mherediauru.github.io"),
  title: { default: "Matias Heredia · Software Engineering Team Lead", template: "%s · Matias Heredia" },
  description: "Matias Heredia leads engineers and builds production AI agents and SaaS products.",
  openGraph: { type: "website", siteName: "Matias Heredia" },
  icons: { icon: "/mark.svg" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-type="software">
      <body>
        <a className="skip" href="#content">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
