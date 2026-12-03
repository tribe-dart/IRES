"use client";
import { useEffect } from "react";

export function LegacyRedirect({ destination }: { destination: string }) {
  useEffect(() => {
    window.location.replace(
      destination + window.location.search + window.location.hash,
    );
  }, [destination]);
  return (
    <main id="main" className="section utility-page">
      <div className="shell">
        <h1>This page has moved.</h1>
        <p>
          <a href={destination}>
            Continue to{" "}
            {destination.includes("financing")
              ? "Financing"
              : "the IRES website"}
          </a>
        </p>
      </div>
    </main>
  );
}
