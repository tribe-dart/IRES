type AnalyticsProps = Record<string, string | number>;

declare global {
  interface Window {
    plausible?: (name: string, options: { props: AnalyticsProps }) => void;
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export function trackEvent(name: string, props: AnalyticsProps = {}): void {
  try {
    if (typeof window.plausible === "function")
      window.plausible(name, { props });
    else window.dataLayer?.push({ event: name, ...props });
    document.dispatchEvent(
      new CustomEvent("ires:analytics", { detail: { name, props } }),
    );
  } catch {
    /* Analytics never blocks an enquiry. */
  }
}
