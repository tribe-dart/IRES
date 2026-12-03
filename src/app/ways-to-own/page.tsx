import type { Metadata } from "next";
import { LegacyRedirect } from "@/components/legacy-redirect";

export const metadata: Metadata = {
  title: "Financing | IRES",
  alternates: { canonical: "https://iresglobal.com/financing/" },
};
export default function Page() {
  return <LegacyRedirect destination="/financing/" />;
}
