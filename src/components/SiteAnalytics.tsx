"use client";

import { useEffect } from "react";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { track } from "@vercel/analytics";

declare global {
  interface Window {
    umami?: {
      track: (
        eventName: string,
        data?: Record<string, string | number | boolean>
      ) => void;
    };
  }
}

const UMAMI_WEBSITE_ID = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;
const UMAMI_SCRIPT_URL =
  process.env.NEXT_PUBLIC_UMAMI_SCRIPT_URL || "https://cloud.umami.is/script.js";

function sanitizeLabel(raw: string | null | undefined, maxLen = 80): string {
  if (!raw) return "";
  return raw.replace(/\s+/g, " ").trim().slice(0, maxLen);
}

function emitEvent(
  name: string,
  payload: Record<string, string | number | boolean>
) {
  track(name, payload);
  if (typeof window !== "undefined" && typeof window.umami?.track === "function") {
    window.umami.track(name, payload);
  }
}

export function SiteAnalytics() {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;

      const interactive = target.closest<HTMLElement>("a[href], button");
      if (!interactive) return;

      const isLink = interactive.tagName === "A";
      const label = sanitizeLabel(
        interactive.getAttribute("data-analytics-label") ||
          interactive.getAttribute("aria-label") ||
          interactive.textContent
      );

      if (isLink) {
        const anchor = interactive as HTMLAnchorElement;
        const href = anchor.getAttribute("href") || "";
        const isExternal = /^https?:\/\//i.test(href);

        emitEvent(isExternal ? "external_link_click" : "internal_link_click", {
          label: label || href.slice(0, 80),
          href: href.slice(0, 120),
          page: window.location.pathname,
        });
        return;
      }

      if (label) {
        emitEvent("button_click", {
          label,
          page: window.location.pathname,
        });
      }
    };

    document.addEventListener("click", handleClick, { passive: true });
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return (
    <>
      <Analytics />
      {UMAMI_WEBSITE_ID ? (
        <Script
          src={UMAMI_SCRIPT_URL}
          data-website-id={UMAMI_WEBSITE_ID}
          strategy="afterInteractive"
        />
      ) : null}
    </>
  );
}
