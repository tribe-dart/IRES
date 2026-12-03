"use client";

import { useEffect, useRef, useState } from "react";

export function EmailConfirmation() {
  const started = useRef(false);
  const [state, setState] = useState({
    title: "Confirming your email.",
    message: "One moment.",
    success: false,
  });
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const params = new URLSearchParams(window.location.search);
    if (!params.get("token") || !params.get("email")) {
      setState({
        title: "That link did not work.",
        message: "Please open the full confirmation link from your email.",
        success: false,
      });
      return;
    }
    void fetch("https://api-crm.iresglobal.com/api/auth/confirm", {
      method: "POST",
      credentials: "include",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        token: params.get("token") || "",
        email: params.get("email") || "",
      }),
    })
      .then(async (response) => {
        const data: unknown = await response.json().catch(() => ({}));
        const record = typeof data === "object" && data !== null ? data : {};
        if (!response.ok)
          throw new Error(
            "error" in record && typeof record.error === "string"
              ? record.error
              : "We could not confirm that email.",
          );
        let name = "";
        if (
          "user" in record &&
          typeof record.user === "object" &&
          record.user !== null &&
          "name" in record.user &&
          typeof record.user.name === "string"
        )
          name = record.user.name;
        setState({
          title: "Your email is confirmed.",
          message: `Hello${name ? `, ${name}` : ""}. You are signed in. Open the CRM, or stay on the website.`,
          success: true,
        });
        window.history.replaceState({}, "", "/confirm.html");
      })
      .catch((error: unknown) =>
        setState({
          title: "That link did not work.",
          message: `${error instanceof Error ? error.message : "We could not confirm that email."} You can request a new one from the account page.`,
          success: false,
        }),
      );
  }, []);
  return (
    <>
      <h1>{state.title}</h1>
      <p className="lede">{state.message}</p>
      {state.success && (
        <div className="btn-row">
          <a className="btn btn-primary" href="https://crm.iresglobal.com">
            Go to the CRM
          </a>
          <a className="btn btn-ghost" href="/index.html">
            Stay on the website
          </a>
        </div>
      )}
    </>
  );
}
