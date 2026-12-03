import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { EmailConfirmation } from "@/components/email-confirmation";

export const metadata: Metadata = {
  title: "Confirm your email | IRES",
  robots: { index: false, follow: true },
};
export default function Page() {
  return (
    <PageShell active="confirm">
      <main id="main" className="section utility-page">
        <div className="shell legal">
          <p className="eyebrow">Email confirmation</p>
          <EmailConfirmation />
        </div>
      </main>
    </PageShell>
  );
}
