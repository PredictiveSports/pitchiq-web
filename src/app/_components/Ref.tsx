"use client";

import { useEffect, useSyncExternalStore } from "react";
import { currentRef, rememberRef } from "@/lib/ref";

/** Rendered once in the layout: notes the `?ref=` a visit lands with. */
export function RefCapture() {
  useEffect(rememberRef, []);
  return null;
}

const noSubscribe = () => () => {};

const EARLY_ACCESS_EMAIL = "hello@predictivesports.io";
const EARLY_ACCESS_SUBJECT = "PitchIQ for my team: early access";

/** The console's sign-up, or before teams are live, an early-access email. Either carries the ref. */
function coachSignupHref(signupUrl: string | null, ref: string | null): string {
  if (signupUrl) {
    return ref ? `${signupUrl}?ref=${encodeURIComponent(ref)}` : signupUrl;
  }
  const subject = `subject=${encodeURIComponent(EARLY_ACCESS_SUBJECT)}`;
  const body = ref ? `&body=${encodeURIComponent(`ref: ${ref}`)}` : "";
  return `mailto:${EARLY_ACCESS_EMAIL}?${subject}${body}`;
}

/**
 * A link to coach sign-up that carries the visit's ref. `signupUrl` is
 * `LIVE_COACH_SIGNUP_URL` from the server: the team console once teams are
 * live, `null` before then, which makes it an early-access email. The static
 * HTML has the link without a ref; the ref is added once the page is running in
 * the browser.
 */
export function CoachSignupLink({
  signupUrl,
  className,
  children,
}: {
  signupUrl: string | null;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useSyncExternalStore(noSubscribe, currentRef, () => null);
  return (
    <a className={className} href={coachSignupHref(signupUrl, ref)}>
      {children}
    </a>
  );
}
