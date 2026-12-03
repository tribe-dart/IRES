import type { Metadata } from "next";
import { LegacyRedirect } from "@/components/legacy-redirect";

export const metadata: Metadata = {
  title: "IRES — Earth becomes home.",
  robots: { index: false, follow: true },
};
// Public account signup remains closed, matching the existing website.
export default function Page() {
  return <LegacyRedirect destination="/index.html" />;
}
