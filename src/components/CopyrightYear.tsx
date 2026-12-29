"use client";

// Static export bakes this in at build time, which goes stale if the site
// isn't redeployed across a year boundary. Rendering it client-side keeps it
// correct using the visitor's own clock instead.
export default function CopyrightYear() {
  return <span suppressHydrationWarning>{new Date().getFullYear()}</span>;
}
