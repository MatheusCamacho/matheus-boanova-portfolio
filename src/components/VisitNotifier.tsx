"use client";

import { useEffect } from "react";

const SESSION_KEY = "portfolio-visit-pinged";
let visitPending = false;

export function VisitNotifier() {
  useEffect(() => {
    async function notifyWhenVisible() {
      if (document.visibilityState !== "visible" || visitPending) return;
      try {
        if (window.sessionStorage.getItem(SESSION_KEY)) return;
      } catch {
        // O limite de envio também é aplicado no servidor.
      }

      visitPending = true;
      try {
        const response = await fetch("/api/visit", {
          method: "POST",
          mode: "same-origin",
          credentials: "omit",
          referrerPolicy: "same-origin",
          keepalive: true,
        });
        if (response.ok) window.sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // O aviso é opcional e não interfere na navegação.
      } finally {
        visitPending = false;
      }
    }

    document.addEventListener("visibilitychange", notifyWhenVisible);
    void notifyWhenVisible();
    return () => document.removeEventListener("visibilitychange", notifyWhenVisible);
  }, []);

  return null;
}
